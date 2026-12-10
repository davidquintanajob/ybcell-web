const { Op } = require('sequelize');

const parsePositiveInteger = (value) => {
  if (typeof value !== 'string' && typeof value !== 'number') return null;
  const parsed = Number(value);
  return Number.isSafeInteger(parsed) && parsed > 0 ? parsed : null;
};

const parseCategoryIds = (value, errors) => {
  if (value === undefined) return null;
  if (!Array.isArray(value)) {
    errors.push('categorias debe ser un arreglo de IDs de categoría');
    return null;
  }

  const ids = [];
  value.forEach((id, index) => {
    const parsedId = parsePositiveInteger(id);
    if (!parsedId) {
      errors.push(`categorias[${index}] debe ser un entero positivo`);
    } else if (!ids.includes(parsedId)) {
      ids.push(parsedId);
    }
  });
  return ids;
};

const validateRequiredText = (body, field, errors) => {
  if (typeof body[field] !== 'string' || !body[field].trim()) {
    errors.push(`${field} es obligatorio y debe ser una cadena`);
    return null;
  }
  return body[field].trim();
};

const parseBoolean = (value, field, errors) => {
  if (value === undefined) return null;
  if (typeof value !== 'boolean') {
    errors.push(`${field} debe ser true o false`);
    return null;
  }
  return value;
};

module.exports = ({ Vendedor, Categoria }) => {
  const includeCategorias = [{ model: Categoria, as: 'categorias', through: { attributes: [] } }];

  const findCategorias = async (ids, transaction) => {
    if (ids === null) return null;
    if (ids.length === 0) return [];
    const categorias = await Categoria.findAll({
      where: { id_categoria: { [Op.in]: ids } },
      transaction
    });
    if (categorias.length !== ids.length) {
      throw Object.assign(new Error('Una o más categorías no existen'), { status: 400 });
    }
    return categorias;
  };

  const findDuplicateVendorFields = async (nombre, url, excludeId, transaction) => {
    const vendedores = await Vendedor.findAll({
      attributes: ['id_vendedor', 'nombre', 'url'],
      where: { [Op.or]: [{ nombre }, { url }] },
      transaction
    });
    const duplicados = new Set();
    for (const vendedor of vendedores) {
      if (excludeId !== null && Number(vendedor.id_vendedor) === excludeId) continue;
      if (vendedor.nombre === nombre) duplicados.add('nombre');
      if (vendedor.url === url) duplicados.add('url');
    }
    return Array.from(duplicados);
  };

  const duplicateFieldMessage = (field) =>
    field === 'nombre'
      ? 'Ya existe un vendedor con ese nombre'
      : 'Ya existe un vendedor con esa URL';

  const respondToUniqueConstraint = (error, res) => {
    if (error.name !== 'SequelizeUniqueConstraintError') return null;
    const fields = new Set();
    const errorFields = [
      ...(Array.isArray(error.errors) ? error.errors.map((item) => item.path) : []),
      ...(Array.isArray(error.fields) ? error.fields : Object.keys(error.fields || {}))
    ];
    for (const field of errorFields) {
      const normalized = String(field || '').toLowerCase();
      if (normalized.includes('nombre')) fields.add('nombre');
      if (normalized.includes('url')) fields.add('url');
    }
    if (fields.size === 0) {
      return res.status(409).json({
        message: 'Ya existe un vendedor con ese nombre o esa URL'
      });
    }
    const errors = Array.from(fields, duplicateFieldMessage);
    return res.status(409).json({ message: 'Datos duplicados', errors });
  };

  const getVendedores = async (req, res) => {
    const query = req.query || {};
    const errors = [];
    const filters = {};
    for (const key of ['nombre', 'num_telefono', 'url', 'categoria']) {
      if (query[key] === undefined) {
        filters[key] = null;
      } else if (typeof query[key] !== 'string') {
        errors.push(`${key} debe ser una cadena`);
      } else {
        filters[key] = query[key].trim() || null;
      }
    }
    filters.categorias = filters.categoria
      ? filters.categoria.split(';').map((term) => term.trim()).filter(Boolean)
      : [];
    if (query.is_oficial === undefined) {
      filters.isOficial = null;
    } else if (query.is_oficial === 'true') {
      filters.isOficial = true;
    } else if (query.is_oficial === 'false') {
      filters.isOficial = false;
    } else {
      filters.isOficial = null;
      errors.push('is_oficial debe ser true o false');
    }

    const requestedPage = query.page === undefined ? 1 : parsePositiveInteger(query.page);
    const requestedLimit = query.limit === undefined ? 20 : parsePositiveInteger(query.limit);
    if (!requestedPage) errors.push('page debe ser un entero positivo');
    if (!requestedLimit) errors.push('limit debe ser un entero positivo');
    if (errors.length > 0) return res.status(400).json({ message: 'Parámetros inválidos', errors });

    try {
      let vendedores = await Vendedor.findAll({
        include: includeCategorias,
        order: [['id_vendedor', 'ASC']]
      });

      const matchesText = (value, term) =>
        typeof value === 'string' && value.toLowerCase().includes(term.toLowerCase());
      vendedores = vendedores.filter((vendedor) => {
        if (filters.nombre && !matchesText(vendedor.nombre, filters.nombre)) return false;
        if (filters.num_telefono &&
          !matchesText(vendedor.num_telefono, filters.num_telefono)) return false;
        if (filters.url && !matchesText(vendedor.url, filters.url)) return false;
        if (filters.isOficial !== null && vendedor.is_oficial !== filters.isOficial) return false;
        if (filters.categorias.length > 0) {
          const categorias = Array.isArray(vendedor.categorias) ? vendedor.categorias : [];
          if (filters.categorias.some((term) =>
            !categorias.some((categoria) => matchesText(categoria.nombre, term)))) return false;
        }
        return true;
      });

      const totalItems = vendedores.length;
      const totalPages = Math.ceil(totalItems / requestedLimit);
      const offset = (requestedPage - 1) * requestedLimit;
      vendedores = vendedores.slice(offset, offset + requestedLimit);

      return res.status(200).json({
        data: vendedores,
        pagination: {
          currentPage: requestedPage,
          limit: requestedLimit,
          totalPages,
          totalItems
        }
      });
    } catch (error) {
      console.error('❌ getVendedores:', error.message);
      return res.status(500).json({ message: 'Error interno del servidor' });
    }
  };

  const getVendedorById = async (req, res) => {
    const id = parsePositiveInteger(req.params.id);
    if (!id) return res.status(400).json({ message: 'id debe ser un entero positivo' });

    try {
      const vendedor = await Vendedor.findByPk(id, { include: includeCategorias });
      if (!vendedor) return res.status(404).json({ message: 'Vendedor no encontrado' });
      return res.status(200).json(vendedor);
    } catch (error) {
      console.error('❌ getVendedorById:', error.message);
      return res.status(500).json({ message: 'Error interno del servidor' });
    }
  };

  const createVendedor = async (req, res) => {
    const body = req.body || {};
    const errors = [];
    const nombre = validateRequiredText(body, 'nombre', errors);
    const numTelefono = validateRequiredText(body, 'num_telefono', errors);
    const url = validateRequiredText(body, 'url', errors);
    const isOficial = parseBoolean(body.is_oficial, 'is_oficial', errors);
    const categoriaIds = parseCategoryIds(body.categorias, errors);
    if (errors.length > 0) return res.status(400).json({ message: 'Datos inválidos', errors });

    let transaction;
    try {
      transaction = await Vendedor.sequelize.transaction();
      const duplicateFields = await findDuplicateVendorFields(nombre, url, null, transaction);
      if (duplicateFields.length > 0) {
        await transaction.rollback();
        return res.status(409).json({
          message: 'Datos duplicados',
          errors: duplicateFields.map(duplicateFieldMessage)
        });
      }
      const categorias = await findCategorias(categoriaIds, transaction);
      const vendedor = await Vendedor.create({
        nombre,
        num_telefono: numTelefono,
        url,
        is_oficial: isOficial === null ? false : isOficial
      }, { transaction });
      if (categorias !== null) await vendedor.setCategorias(categorias, { transaction });
      await transaction.commit();

      const created = await Vendedor.findByPk(vendedor.id_vendedor, { include: includeCategorias });
      return res.status(201).json(created);
    } catch (error) {
      if (transaction && !transaction.finished) await transaction.rollback();
      if (error.status === 400) return res.status(400).json({ message: error.message });
      const uniqueConstraintResponse = respondToUniqueConstraint(error, res);
      if (uniqueConstraintResponse) return uniqueConstraintResponse;
      if (error.name === 'SequelizeValidationError') {
        return res.status(400).json({
          message: 'Datos inválidos',
          errors: error.errors.map((validationError) => validationError.message)
        });
      }
      console.error('❌ createVendedor:', error.message);
      return res.status(500).json({ message: 'Error interno del servidor' });
    }
  };

  const updateVendedor = async (req, res) => {
    const id = parsePositiveInteger(req.params.id);
    if (!id) return res.status(400).json({ message: 'id debe ser un entero positivo' });

    const body = req.body || {};
    const errors = [];
    const nombre = validateRequiredText(body, 'nombre', errors);
    const numTelefono = validateRequiredText(body, 'num_telefono', errors);
    const url = validateRequiredText(body, 'url', errors);
    const isOficial = parseBoolean(body.is_oficial, 'is_oficial', errors);
    const categoriaIds = parseCategoryIds(body.categorias, errors);
    if (errors.length > 0) return res.status(400).json({ message: 'Datos inválidos', errors });

    let transaction;
    try {
      transaction = await Vendedor.sequelize.transaction();
      const vendedor = await Vendedor.findByPk(id, { transaction });
      if (!vendedor) {
        await transaction.rollback();
        return res.status(404).json({ message: 'Vendedor no encontrado' });
      }
      const duplicateFields = await findDuplicateVendorFields(nombre, url, id, transaction);
      if (duplicateFields.length > 0) {
        await transaction.rollback();
        return res.status(409).json({
          message: 'Datos duplicados',
          errors: duplicateFields.map(duplicateFieldMessage)
        });
      }
      const categorias = await findCategorias(categoriaIds, transaction);
      await vendedor.update({
        nombre,
        num_telefono: numTelefono,
        url,
        ...(isOficial === null ? {} : { is_oficial: isOficial })
      }, { transaction });
      if (categorias !== null) await vendedor.setCategorias(categorias, { transaction });
      await transaction.commit();

      const updated = await Vendedor.findByPk(id, { include: includeCategorias });
      return res.status(200).json(updated);
    } catch (error) {
      if (transaction && !transaction.finished) await transaction.rollback();
      if (error.status === 400) return res.status(400).json({ message: error.message });
      const uniqueConstraintResponse = respondToUniqueConstraint(error, res);
      if (uniqueConstraintResponse) return uniqueConstraintResponse;
      if (error.name === 'SequelizeValidationError') {
        return res.status(400).json({
          message: 'Datos inválidos',
          errors: error.errors.map((validationError) => validationError.message)
        });
      }
      console.error('❌ updateVendedor:', error.message);
      return res.status(500).json({ message: 'Error interno del servidor' });
    }
  };

  const deleteVendedor = async (req, res) => {
    const id = parsePositiveInteger(req.params.id);
    if (!id) return res.status(400).json({ message: 'id debe ser un entero positivo' });

    try {
      const vendedor = await Vendedor.findByPk(id);
      if (!vendedor) return res.status(404).json({ message: 'Vendedor no encontrado' });
      await vendedor.destroy();
      return res.status(200).json({ message: 'Vendedor eliminado correctamente' });
    } catch (error) {
      console.error('❌ deleteVendedor:', error.message);
      return res.status(500).json({ message: 'Error interno del servidor' });
    }
  };

  return { getVendedores, getVendedorById, createVendedor, updateVendedor, deleteVendedor };
};
