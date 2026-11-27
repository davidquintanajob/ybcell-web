const parsePositiveInteger = (value) => {
  if (typeof value !== 'string' && typeof value !== 'number') return null;
  const parsed = Number(value);
  return Number.isSafeInteger(parsed) && parsed > 0 ? parsed : null;
};

module.exports = ({ Categoria }) => {
  const getCategorias = async (_req, res) => {
    try {
      const categorias = await Categoria.findAll({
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
      const categoria = await Categoria.findByPk(id);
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

    try {
      const categoria = await Categoria.create({ nombre });
      return res.status(201).json(categoria);
    } catch (error) {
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

    try {
      const categoria = await Categoria.findByPk(id);
      if (!categoria) return res.status(404).json({ message: 'Categoría no encontrada' });
      await categoria.update({ nombre });
      return res.status(200).json(categoria);
    } catch (error) {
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
