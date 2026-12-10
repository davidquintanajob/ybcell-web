const { Op } = require('sequelize');

const parsePositiveInteger = (value) => {
  if (typeof value !== 'string' && typeof value !== 'number') return null;
  const parsed = Number(value);
  return Number.isSafeInteger(parsed) && parsed > 0 ? parsed : null;
};

const parseCommission = (value, errors) => {
  if (value === undefined) return { provided: false, value: null };
  if (value === null) return { provided: true, value: null };
  if (typeof value !== 'number' || !Number.isFinite(value) || value < 0) {
    errors.push('comision debe ser un número mayor o igual que cero o null');
    return { provided: true, value: null };
  }
  return { provided: true, value };
};

const parseIdList = (value, field, errors) => {
  if (value === undefined) return null;
  if (!Array.isArray(value)) {
    errors.push(`${field} debe ser un arreglo de IDs de categoría`);
    return null;
  }

  const ids = [];
  value.forEach((id, index) => {
    const parsedId = parsePositiveInteger(id);
    if (!parsedId) {
      errors.push(`${field}[${index}] debe ser un entero positivo`);
    } else if (!ids.includes(parsedId)) {
      ids.push(parsedId);
    }
  });
  return ids;
};

const categoryIncludes = (Categoria) => [
  { model: Categoria, as: 'subcategorias', through: { attributes: [] } },
  { model: Categoria, as: 'categorias_padre', through: { attributes: [] } }
];

const loadCategoryGraph = async (Categoria, transaction) => {
  const categorias = await Categoria.findAll({
    attributes: ['id_categoria'],
    include: [{
      model: Categoria,
      as: 'subcategorias',
      attributes: ['id_categoria'],
      through: { attributes: [] }
    }],
    transaction
  });
  return new Map(categorias.map((categoria) => [
    Number(categoria.id_categoria),
    new Set((categoria.subcategorias || []).map((subcategoria) =>
      Number(subcategoria.id_categoria)))
  ]));
};

const hasCycle = (graph) => {
  const visiting = new Set();
  const visited = new Set();

  const visit = (id) => {
    if (visiting.has(id)) return true;
    if (visited.has(id)) return false;
    visiting.add(id);
    for (const childId of graph.get(id) || []) {
      if (visit(childId)) return true;
    }
    visiting.delete(id);
    visited.add(id);
    return false;
  };

  return Array.from(graph.keys()).some(visit);
};

module.exports = ({ Categoria }) => {
  const findRelatedCategories = async (ids, transaction) => {
    if (!ids || ids.length === 0) return [];
    const found = await Categoria.findAll({
      where: { id_categoria: { [Op.in]: ids } },
      transaction
    });
    if (found.length !== ids.length) {
      throw Object.assign(new Error('Una o más categorías relacionadas no existen'), {
        status: 400
      });
    }
    return found;
  };

  const validateRelations = async (categoria, subcategoriaIds, padreIds, transaction) => {
    const subcategorias = await findRelatedCategories(subcategoriaIds, transaction);
    const padres = await findRelatedCategories(padreIds, transaction);
    const graph = await loadCategoryGraph(Categoria, transaction);
    const categoriaId = Number(categoria.id_categoria);

    if (subcategoriaIds !== null) graph.set(categoriaId, new Set(subcategoriaIds));
    if (padreIds !== null) {
      for (const children of graph.values()) children.delete(categoriaId);
      for (const padreId of padreIds) {
        if (!graph.has(padreId)) graph.set(padreId, new Set());
        graph.get(padreId).add(categoriaId);
      }
    }

    if (hasCycle(graph)) {
      throw Object.assign(new Error('Las relaciones entre categorías no pueden formar ciclos'), {
        status: 400
      });
    }
    return { subcategorias, padres };
  };

  const applyRelations = async (categoria, relations, subcategoriaIds, padreIds, transaction) => {
    if (subcategoriaIds !== null) {
      await categoria.setSubcategorias(relations.subcategorias, { transaction });
    }
    if (padreIds !== null) {
      await categoria.setCategorias_padre(relations.padres, { transaction });
    }
  };

  const getCategorias = async (_req, res) => {
    try {
      const categorias = await Categoria.findAll({
        include: categoryIncludes(Categoria),
        order: [['id_categoria', 'ASC']]
      });
      return res.status(200).json(categorias);
    } catch (error) {
      console.error('❌ getCategorias:', error.message);
      return res.status(500).json({ message: 'Error interno del servidor' });
    }
  };

  const getCategoriaById = async (req, res) => {
    const id = parsePositiveInteger(req.params.id);
    if (!id) {
      return res.status(400).json({ message: 'id debe ser un entero positivo' });
    }

    try {
      const categoria = await Categoria.findByPk(id, {
        include: categoryIncludes(Categoria)
      });
      if (!categoria) return res.status(404).json({ message: 'Categoría no encontrada' });
      return res.status(200).json(categoria);
    } catch (error) {
      console.error('❌ getCategoriaById:', error.message);
      return res.status(500).json({ message: 'Error interno del servidor' });
    }
  };

  const createCategoria = async (req, res) => {
    const nombre = typeof req.body?.nombre === 'string' ? req.body.nombre.trim() : '';
    if (!nombre) {
      return res.status(400).json({ message: 'nombre es obligatorio y debe ser una cadena' });
    }
    const errors = [];
    const comision = parseCommission(req.body?.comision, errors);
    const subcategoriaIds = parseIdList(req.body?.subcategorias, 'subcategorias', errors);
    const padreIds = parseIdList(req.body?.categorias_padre, 'categorias_padre', errors);
    if (errors.length > 0) return res.status(400).json({ message: 'Datos inválidos', errors });

    let transaction;
    try {
      transaction = await Categoria.sequelize.transaction();
      const categoria = await Categoria.create({ nombre, comision: comision.value }, { transaction });
      const relations = await validateRelations(
        categoria,
        subcategoriaIds,
        padreIds,
        transaction
      );
      await applyRelations(categoria, relations, subcategoriaIds, padreIds, transaction);
      await transaction.commit();

      const created = await Categoria.findByPk(categoria.id_categoria, {
        include: categoryIncludes(Categoria)
      });
      return res.status(201).json(created);
    } catch (error) {
      if (transaction && !transaction.finished) await transaction.rollback();
      if (error.status === 400) {
        return res.status(400).json({ message: error.message });
      }
      if (error.name === 'SequelizeValidationError') {
        return res.status(400).json({
          message: 'Datos inválidos',
          errors: error.errors.map((validationError) => validationError.message)
        });
      }
      if (error.name === 'SequelizeUniqueConstraintError') {
        return res.status(409).json({ message: 'Ya existe una categoría con ese nombre' });
      }
      console.error('❌ createCategoria:', error.message);
      return res.status(500).json({ message: 'Error interno del servidor' });
    }
  };

  const updateCategoria = async (req, res) => {
    const id = parsePositiveInteger(req.params.id);
    if (!id) {
      return res.status(400).json({ message: 'id debe ser un entero positivo' });
    }
    const nombre = typeof req.body?.nombre === 'string' ? req.body.nombre.trim() : '';
    if (!nombre) {
      return res.status(400).json({ message: 'nombre es obligatorio y debe ser una cadena' });
    }
    const errors = [];
    const comision = parseCommission(req.body?.comision, errors);
    const subcategoriaIds = parseIdList(req.body?.subcategorias, 'subcategorias', errors);
    const padreIds = parseIdList(req.body?.categorias_padre, 'categorias_padre', errors);
    if (errors.length > 0) return res.status(400).json({ message: 'Datos inválidos', errors });

    let transaction;
    try {
      transaction = await Categoria.sequelize.transaction();
      const categoria = await Categoria.findByPk(id, { transaction });
      if (!categoria) {
        await transaction.rollback();
        return res.status(404).json({ message: 'Categoría no encontrada' });
      }
      const relations = await validateRelations(
        categoria,
        subcategoriaIds,
        padreIds,
        transaction
      );
      await categoria.update({
        nombre,
        ...(comision.provided ? { comision: comision.value } : {})
      }, { transaction });
      await applyRelations(categoria, relations, subcategoriaIds, padreIds, transaction);
      await transaction.commit();

      const updated = await Categoria.findByPk(id, {
        include: categoryIncludes(Categoria)
      });
      return res.status(200).json(updated);
    } catch (error) {
      if (transaction && !transaction.finished) await transaction.rollback();
      if (error.status === 400) {
        return res.status(400).json({ message: error.message });
      }
      if (error.name === 'SequelizeValidationError') {
        return res.status(400).json({
          message: 'Datos inválidos',
          errors: error.errors.map((validationError) => validationError.message)
        });
      }
      if (error.name === 'SequelizeUniqueConstraintError') {
        return res.status(409).json({ message: 'Ya existe una categoría con ese nombre' });
      }
      console.error('❌ updateCategoria:', error.message);
      return res.status(500).json({ message: 'Error interno del servidor' });
    }
  };

  const deleteCategoria = async (req, res) => {
    const id = parsePositiveInteger(req.params.id);
    if (!id) {
      return res.status(400).json({ message: 'id debe ser un entero positivo' });
    }

    try {
      const categoria = await Categoria.findByPk(id);
      if (!categoria) return res.status(404).json({ message: 'Categoría no encontrada' });
      await categoria.destroy();
      return res.status(200).json({ message: 'Categoría eliminada correctamente' });
    } catch (error) {
      console.error('❌ deleteCategoria:', error.message);
      return res.status(500).json({ message: 'Error interno del servidor' });
    }
  };

  return { getCategorias, getCategoriaById, createCategoria, updateCategoria, deleteCategoria };
};
