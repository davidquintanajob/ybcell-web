/* controllers/productoController.js */
const { Op } = require('sequelize');
const abacusClient = require('../helpers/abacusClient');
const { saveImage, deleteImageByUrl, cleanupCreatedImages } = require('../helpers/imageStorage');

const ESTADOS_VALIDOS = ['Disponible', 'Agotado', 'No Visible'];

const parsePositiveInteger = (value) => {
  if (value === undefined || value === null || value === '') return null;
  if (typeof value !== 'string' && typeof value !== 'number') return null;
  const parsed = Number(value);
  return Number.isSafeInteger(parsed) && parsed > 0 ? parsed : null;
};

const reconcileAvailabilityWithStock = (producto, local) => {
  if (!local || !Array.isArray(local.disponibles_tienda) ||
    !Array.isArray(producto && producto.tiendas_servicio)) {
    return local;
  }

  const stockPorTienda = new Map(
    producto.tiendas_servicio
      .filter((tienda) => tienda && tienda.id_servicio_tienda != null)
      .map((tienda) => {
        const rawCantidad = tienda.cantidad;
        const cantidad = rawCantidad === null || rawCantidad === undefined ||
          (typeof rawCantidad === 'string' && !rawCantidad.trim())
          ? null
          : Number(rawCantidad);
        return [
          String(tienda.id_servicio_tienda),
          Number.isFinite(cantidad) ? cantidad : null
        ];
      })
  );

  return {
    ...local,
    disponibles_tienda: local.disponibles_tienda.map((disponible) => {
      if (!disponible || disponible.estado !== 'Disponible') return disponible;

      const cantidad = stockPorTienda.get(String(disponible.id_servicio_tienda));
      if (cantidad === undefined || cantidad === null || cantidad <= 0) {
        return { ...disponible, estado: 'Agotado' };
      }
      return disponible;
    })
  };
};

/**
 * Factory: recibe los modelos ya instanciados (desde app.js).
 */
module.exports = ({ Producto, Imagene, DisponibleTienda, Categoria }) => {
  const sequelize = Producto.sequelize;
  const productoIncludes = [
    { model: Imagene, as: 'imagenes' },
    { model: DisponibleTienda, as: 'disponibles_tienda' },
    { model: Categoria, as: 'categorias', through: { attributes: [] } }
  ];

  /* ==================================================================
   * GET /productos
   * ================================================================== */
  const filterProductos = async (req, res) => {
    try {
      const query = req.query || {};
      const errors = [];
      const filters = {};
      for (const key of ['nombre', 'codigo', 'categoria', 'estado', 'descripcion']) {
        if (query[key] === undefined) {
          filters[key] = null;
        } else if (typeof query[key] !== 'string') {
          errors.push(`${key} debe ser una cadena`);
        } else {
          filters[key] = query[key].trim() || null;
        }
      }
      filters.categorias = filters.categoria
        ? filters.categoria.split(';').map((categoria) => categoria.trim()).filter(Boolean)
        : [];

      if (filters.estado && !ESTADOS_VALIDOS.includes(filters.estado)) {
        errors.push('estado debe ser "Disponible", "Agotado" o "No Visible"');
      }

      if (query.esvendible !== undefined) {
        if (query.esvendible === 'true') filters.esvendible = true;
        else if (query.esvendible === 'false') filters.esvendible = false;
        else errors.push('esvendible debe ser true o false');
      } else {
        filters.esvendible = null;
      }

      if (query.en_oferta !== undefined) {
        if (query.en_oferta === 'true') filters.enOferta = true;
        else if (query.en_oferta === 'false') filters.enOferta = false;
        else errors.push('en_oferta debe ser true o false');
      } else {
        filters.enOferta = null;
      }

      if (query.id_tienda !== undefined) {
        filters.idTienda = parsePositiveInteger(query.id_tienda);
        if (!filters.idTienda) errors.push('id_tienda debe ser un entero positivo');
      } else {
        filters.idTienda = null;
      }

      for (const [queryKey, filterKey] of [
        ['cantidad_min', 'cantidadMin'],
        ['cantidad_max', 'cantidadMax']
      ]) {
        if (query[queryKey] === undefined) {
          filters[filterKey] = null;
          continue;
        }
        const quantity = Number(query[queryKey]);
        if (typeof query[queryKey] !== 'string' || !query[queryKey].trim() ||
          !Number.isFinite(quantity) || quantity < 0) {
          errors.push(`${queryKey} debe ser un número mayor o igual que cero`);
        } else {
          filters[filterKey] = quantity;
        }
      }

      const requestedPage = query.page === undefined ? 1 : parsePositiveInteger(query.page);
      const requestedLimit = query.limit === undefined ? null : parsePositiveInteger(query.limit);
      if (!requestedPage) errors.push('page debe ser un entero positivo');
      if (query.limit !== undefined && !requestedLimit) {
        errors.push('limit debe ser un entero positivo');
      }
      if (filters.cantidadMin !== null && filters.cantidadMax !== null &&
        filters.cantidadMin > filters.cantidadMax) {
        errors.push('cantidad_min no puede ser mayor que cantidad_max');
      }

      const normalizeSortDirection = (value) => {
        if (typeof value !== 'string') return null;
        const normalized = value.trim().toLowerCase();
        if (['asc', 'ascendente', 'menor_a_mayor', 'menor-mayor', '1'].includes(normalized)) {
          return 'asc';
        }
        if (['desc', 'descendente', 'mayor_a_menor', 'mayor-menor', '-1'].includes(normalized)) {
          return 'desc';
        }
        return null;
      };

      let priceSort = null;
      const explicitPriceSort =
        query.orden_precio_cup !== undefined ? query.orden_precio_cup :
        query.sort_precio_cup !== undefined ? query.sort_precio_cup :
        query.orden_precio !== undefined ? query.orden_precio :
        query.precio_cup !== undefined ? query.precio_cup :
        null;

      if (explicitPriceSort !== null) {
        priceSort = normalizeSortDirection(explicitPriceSort);
        if (!priceSort) {
          errors.push(
            'orden_precio_cup debe ser "asc" (menor a mayor) o "desc" (mayor a menor)'
          );
        }
      } else if (
        (typeof query.sort === 'string' &&
          ['precio_cup', 'precio', 'price'].includes(query.sort.trim().toLowerCase()) &&
          query.order !== undefined) ||
        (typeof query.ordenar_por === 'string' &&
          ['precio_cup', 'precio', 'price'].includes(query.ordenar_por.trim().toLowerCase()) &&
          query.orden !== undefined)
      ) {
        const directionValue =
          typeof query.sort === 'string' &&
          ['precio_cup', 'precio', 'price'].includes(query.sort.trim().toLowerCase())
            ? query.order
            : query.orden;
        priceSort = normalizeSortDirection(directionValue);
        if (!priceSort) {
          errors.push('order/orden debe ser "asc" o "desc"');
        }
      } else if (
        typeof query.sort === 'string' &&
        ['asc', 'desc', 'ascendente', 'descendente'].includes(query.sort.trim().toLowerCase())
      ) {
        priceSort = normalizeSortDirection(query.sort);
      } else if (
        typeof query.orden === 'string' &&
        ['asc', 'desc', 'ascendente', 'descendente'].includes(query.orden.trim().toLowerCase())
      ) {
        priceSort = normalizeSortDirection(query.orden);
      }

      if (errors.length > 0) {
        return res.status(400).json({ message: 'Parámetros inválidos', errors });
      }

      const abacusData = await abacusClient.filterProductos();

      if (!abacusData || !Array.isArray(abacusData.data)) {
        return res.status(200).json(abacusData);
      }

      let productosAbacus = abacusData.data;
      const abacusPagination = abacusData.pagination || {};
      const abacusLimit = parsePositiveInteger(abacusPagination.limit) ||
        Math.max(productosAbacus.length, 1);
      const totalAbacusPages = parsePositiveInteger(abacusPagination.totalPages) ||
        (parsePositiveInteger(abacusPagination.totalItems)
          ? Math.ceil(abacusPagination.totalItems / abacusLimit)
          : 1);

      for (let page = 2; page <= totalAbacusPages; page++) {
        const nextPageData = await abacusClient.filterProductos({ page, limit: abacusLimit });
        if (!nextPageData || !Array.isArray(nextPageData.data) || nextPageData.data.length === 0) {
          const error = new Error(`No se pudo obtener la página ${page} del catálogo de Abacus`);
          error.status = 502;
          throw error;
        }
        productosAbacus = productosAbacus.concat(nextPageData.data);
      }

      const idsServicio = productosAbacus
        .map((p) => (p && p.id_servicio != null ? Number(p.id_servicio) : null))
        .filter((id) => Number.isInteger(id));

      let localesMap = new Map();
      if (idsServicio.length > 0) {
        const locales = await Producto.findAll({
          where: { id_servicio_abacus: { [Op.in]: idsServicio } },
          include: productoIncludes
        });
        for (const p of locales) {
          localesMap.set(Number(p.id_servicio_abacus), p.toJSON());
        }
      }

      let data = productosAbacus.map((p) => ({
        ...p,
        local: reconcileAvailabilityWithStock(
          p,
          localesMap.get(Number(p.id_servicio)) || null
        )
      }));

      const matchesText = (value, term) =>
        typeof value === 'string' && value.toLowerCase().includes(term.toLowerCase());
      const matchingCategoryIdsByTerm = [];
      if (filters.categorias.length > 0) {
        const categoryTree = await Categoria.findAll({
          attributes: ['id_categoria', 'nombre'],
          include: [{
            model: Categoria,
            as: 'subcategorias',
            attributes: ['id_categoria'],
            through: { attributes: [] }
          }]
        });
        const categoryById = new Map(categoryTree.map((categoria) => [
          Number(categoria.id_categoria),
          {
            nombre: categoria.nombre,
            subcategorias: (categoria.subcategorias || []).map((subcategoria) =>
              Number(subcategoria.id_categoria)),
            categoriasPadre: []
          }
        ]));
        for (const [id, categoria] of categoryById) {
          for (const subcategoriaId of categoria.subcategorias) {
            const subcategoria = categoryById.get(subcategoriaId);
            if (subcategoria) subcategoria.categoriasPadre.push(id);
          }
        }

        for (const term of filters.categorias) {
          const categoriasCoincidentes = new Set();
          for (const [id, categoria] of categoryById) {
            if (matchesText(categoria.nombre, term)) {
              categoriasCoincidentes.add(id);
            }
          }

          const matchingCategoryIds = new Set(categoriasCoincidentes);
          if (filters.categorias.length === 1) {
            const pendingDescendientes = Array.from(categoriasCoincidentes);
            while (pendingDescendientes.length > 0) {
              const id = pendingDescendientes.pop();
              for (const subcategoriaId of categoryById.get(id).subcategorias) {
                if (matchingCategoryIds.has(subcategoriaId)) continue;
                matchingCategoryIds.add(subcategoriaId);
                pendingDescendientes.push(subcategoriaId);
              }
            }

            const visitedPadres = new Set(categoriasCoincidentes);
            const pendingPadres = Array.from(categoriasCoincidentes);
            while (pendingPadres.length > 0) {
              const id = pendingPadres.pop();
              for (const categoriaPadreId of categoryById.get(id).categoriasPadre) {
                if (visitedPadres.has(categoriaPadreId)) continue;
                visitedPadres.add(categoriaPadreId);
                matchingCategoryIds.add(categoriaPadreId);
                pendingPadres.push(categoriaPadreId);
              }
            }
          }

          matchingCategoryIdsByTerm.push(matchingCategoryIds);
        }
      }

      data = data.filter((producto) => {
        if (filters.nombre && !matchesText(producto.nombre, filters.nombre)) return false;
        if (filters.codigo &&
          !matchesText(producto.producto && producto.producto.sufijo, filters.codigo) &&
          !(Array.isArray(producto.codigos) && producto.codigos.some((codigo) =>
            codigo && matchesText(codigo.codigo_barras_ean, filters.codigo)))) return false;
        if (filters.esvendible !== null && producto.esvendible !== filters.esvendible) return false;

        const tiendas = Array.isArray(producto.tiendas_servicio)
          ? producto.tiendas_servicio
          : [];
        const tiendasSeleccionadas = filters.idTienda === null
          ? tiendas
          : tiendas.filter((tienda) => tienda && Number(tienda.id_tienda) === filters.idTienda);
        if (filters.idTienda !== null && tiendasSeleccionadas.length === 0) return false;

        if (filters.cantidadMin !== null || filters.cantidadMax !== null) {
          const tieneCantidadEnRango = tiendasSeleccionadas.some((tienda) => {
            if (!tienda) return false;
            if (tienda.cantidad === null || tienda.cantidad === undefined || tienda.cantidad === '') {
              return false;
            }
            const cantidad = Number(tienda.cantidad);
            return Number.isFinite(cantidad) &&
              (filters.cantidadMin === null || cantidad >= filters.cantidadMin) &&
              (filters.cantidadMax === null || cantidad <= filters.cantidadMax);
          });
          if (!tieneCantidadEnRango) return false;
        }

        const local = producto.local;
        if (filters.estado || filters.enOferta !== null ||
          filters.descripcion || filters.categorias.length > 0) {
          if (!local) return false;
          const categorias = Array.isArray(local.categorias) ? local.categorias : [];
          const disponiblesTienda = Array.isArray(local.disponibles_tienda)
            ? local.disponibles_tienda
            : [];
          if (matchingCategoryIdsByTerm.some((matchingCategoryIds) =>
            !categorias.some((categoria) =>
              categoria && matchingCategoryIds.has(Number(categoria.id_categoria))))) {
            return false;
          }
          if ((filters.estado || filters.enOferta !== null) &&
            !disponiblesTienda.some((disponible) =>
              disponible &&
              (!filters.estado || disponible.estado === filters.estado) &&
              (filters.enOferta === null || disponible.en_oferta === filters.enOferta))) {
            return false;
          }
          if (filters.descripcion &&
            !matchesText(local.descripcion, filters.descripcion)) return false;
        }

        return true;
      });

      if (priceSort) {
        const getPriceCup = (producto) => {
          const candidates = [
            producto && producto.precio_cup,
            producto && producto.producto && producto.producto.precio_cup,
            producto && producto.precio && producto.precio.cup
          ];

          for (const candidate of candidates) {
            if (candidate === null || candidate === undefined || candidate === '') continue;
            if (typeof candidate === 'string') {
              const normalized = candidate.trim().replace(',', '.');
              const price = Number(normalized);
              if (Number.isFinite(price)) return price;
            } else {
              const price = Number(candidate);
              if (Number.isFinite(price)) return price;
            }
          }
          return null;
        };

        data = data
          .map((producto, index) => ({ producto, index, price: getPriceCup(producto) }))
          .sort((a, b) => {
            if (a.price === null && b.price === null) return a.index - b.index;
            if (a.price === null) return 1;
            if (b.price === null) return -1;
            const comparison = a.price - b.price;
            if (comparison !== 0) return priceSort === 'asc' ? comparison : -comparison;
            return a.index - b.index;
          })
          .map(({ producto }) => producto);
      }

      const limit = requestedLimit || abacusLimit;
      const totalItems = data.length;
      const totalPages = Math.ceil(totalItems / limit);
      const offset = (requestedPage - 1) * limit;
      data = data.slice(offset, offset + limit);

      return res.status(200).json({
        ...abacusData,
        data,
        pagination: {
          currentPage: requestedPage,
          limit,
          totalPages,
          totalItems
        }
      });
    } catch (error) {
      console.error('❌ filterProductos:', error.message);

      if (error.response) {
        return res.status(error.response.status).json(
          error.response.data || {
            message: 'Error al consultar la API de Abacus',
            errors: [error.message]
          }
        );
      }
      if (['ECONNREFUSED', 'ENOTFOUND', 'ETIMEDOUT', 'ECONNABORTED'].includes(error.code)) {
        return res.status(502).json({
          message: 'No se pudo comunicar con la API de Abacus',
          errors: [error.message]
        });
      }
      return res.status(error.status || 500).json({
        message: error.message || 'Error interno del servidor',
        errors: [error.message || 'Error interno del servidor']
      });
    }
  };

  /* ==================================================================
   * GET /productos/:id_servicio
   * ================================================================== */
  const getProductoById = async (req, res) => {
    const idServicio = Number(req.params.id_servicio);
    if (!Number.isInteger(idServicio) || idServicio < 1) {
      return res.status(400).json({
        message: 'id_servicio debe ser un entero positivo',
        errors: ['id_servicio debe ser un entero positivo']
      });
    }

    try {
      const abacusProducto = await abacusClient.getProductoById(idServicio);

      if (!abacusProducto || typeof abacusProducto !== 'object' || Array.isArray(abacusProducto)) {
        return res.status(200).json(abacusProducto);
      }

      const productoLocal = await Producto.findOne({
        where: { id_servicio_abacus: idServicio },
        include: productoIncludes
      });

      return res.status(200).json({
        ...abacusProducto,
        local: reconcileAvailabilityWithStock(
          abacusProducto,
          productoLocal ? productoLocal.toJSON() : null
        )
      });
    } catch (error) {
      console.error('❌ getProductoById:', error.message);

      if (error.response) {
        return res.status(error.response.status).json(
          error.response.data || {
            message: 'Error al consultar la API de Abacus',
            errors: [error.message]
          }
        );
      }
      if (['ECONNREFUSED', 'ENOTFOUND', 'ETIMEDOUT', 'ECONNABORTED'].includes(error.code)) {
        return res.status(502).json({
          message: 'No se pudo comunicar con la API de Abacus',
          errors: [error.message]
        });
      }
      return res.status(error.status || 500).json({
        message: error.message || 'Error interno del servidor',
        errors: [error.message || 'Error interno del servidor']
      });
    }
  };

  /* ==================================================================
   * PUT /productos/:id_servicio
   *   - Upsert local por id_servicio_abacus
   *   - Acepta: main_image (base64/URL/null), descripcion,
   *             imagenes[] (base64/URL, reemplaza la lista),
   *             disponibles_tienda[] (reemplaza la lista)
   * ================================================================== */
  const upsertProducto = async (req, res) => {
    const idServicioAbacus = parseInt(req.params.id_servicio, 10);

    /* --- 1) Validaciones de entrada ---------------------------------- */
    const errors = [];
    if (isNaN(idServicioAbacus) || idServicioAbacus < 1) {
      errors.push('id_servicio debe ser un entero positivo');
    }

    const body = req.body || {};
    const { main_image, descripcion, imagenes, disponibles_tienda, categorias } = body;

    if (main_image !== undefined && main_image !== null && typeof main_image !== 'string') {
      errors.push('main_image debe ser una cadena (base64 o URL), o null');
    }
    if (descripcion !== undefined && descripcion !== null && typeof descripcion !== 'string') {
      errors.push('descripcion debe ser una cadena o null');
    }
    if (imagenes !== undefined && imagenes !== null) {
      if (!Array.isArray(imagenes)) {
        errors.push('imagenes debe ser un arreglo de cadenas');
      } else {
        imagenes.forEach((it, i) => {
          if (typeof it !== 'string' || !it.trim()) {
            errors.push(`imagenes[${i}] debe ser una cadena no vacía`);
          }
        });
      }
    }
    if (disponibles_tienda !== undefined && disponibles_tienda !== null) {
      if (!Array.isArray(disponibles_tienda)) {
        errors.push('disponibles_tienda debe ser un arreglo de objetos');
      } else {
        disponibles_tienda.forEach((it, i) => {
          if (!it || typeof it !== 'object') {
            errors.push(`disponibles_tienda[${i}] debe ser un objeto`);
            return;
          }
          const idServ = Number(it.id_servicio_tienda);
          if (!Number.isInteger(idServ) || idServ < 1) {
            errors.push(`disponibles_tienda[${i}].id_servicio_tienda debe ser un entero positivo`);
          }
          if (it.estado !== undefined && !ESTADOS_VALIDOS.includes(it.estado)) {
            errors.push(`disponibles_tienda[${i}].estado debe ser "Disponible", "Agotado" o "No Visible"`);
          }
          if (it.en_oferta !== undefined && typeof it.en_oferta !== 'boolean') {
            errors.push(`disponibles_tienda[${i}].en_oferta debe ser booleano`);
          }
        });
      }
    }
    let categoriaIds = null;
    if (categorias !== undefined && categorias !== null) {
      if (!Array.isArray(categorias)) {
        errors.push('categorias debe ser un arreglo de IDs de categoría');
      } else {
        categoriaIds = [];
        categorias.forEach((id, i) => {
          const parsedId = parsePositiveInteger(id);
          if (!parsedId) {
            errors.push(`categorias[${i}] debe ser un entero positivo`);
          } else if (!categoriaIds.includes(parsedId)) {
            categoriaIds.push(parsedId);
          }
        });
      }
    }

    if (errors.length > 0) {
      return res.status(400).json({ message: 'Datos inválidos', errors });
    }

    /* --- 2) Transacción ---------------------------------------------- */
    const transaction = await sequelize.transaction();
    const createdImageAssets = [];   // para rollback
    const filesToDeleteOnSuccess = []; // se borran SOLO si el commit es OK

    try {
      /* 2.1) Buscar producto local por id_servicio_abacus */
      let producto = await Producto.findOne({
        where: { id_servicio_abacus: idServicioAbacus },
        transaction
      });

      const isCreate = !producto;
      const action = isCreate ? 'created' : 'updated';

      /* 2.2) Procesar main_image (si se envió) */
      let newMainImageUrl;
      let mainImageChanged = false;
      if (main_image !== undefined) {
        mainImageChanged = true;
        if (main_image === null || main_image === '') {
          newMainImageUrl = null;
          if (producto && producto.main_image) filesToDeleteOnSuccess.push(producto.main_image);
        } else {
          const saved = saveImage(main_image, `producto-${idServicioAbacus}-main`);
          if (!saved.url) throw Object.assign(new Error('No se pudo procesar main_image'), { status: 400 });
          newMainImageUrl = saved.url;
          if (saved.created) createdImageAssets.push(saved);
          if (producto && producto.main_image && producto.main_image !== saved.url) {
            filesToDeleteOnSuccess.push(producto.main_image);
          }
        }
      }

      /* 2.3) Procesar imagenes (si se envió) */
      let newImagesUrls = null;
      if (imagenes !== undefined && imagenes !== null) {
        newImagesUrls = [];
        for (let i = 0; i < imagenes.length; i++) {
          const saved = saveImage(imagenes[i], `producto-${idServicioAbacus}-img${i}`);
          if (!saved.url) {
            throw Object.assign(new Error(`No se pudo procesar imagenes[${i}]`), { status: 400 });
          }
          newImagesUrls.push(saved.url);
          if (saved.created) createdImageAssets.push(saved);
        }
      }

      /* 2.4) Crear o actualizar Producto */
      if (isCreate) {
        producto = await Producto.create(
          {
            id_servicio_abacus: idServicioAbacus,
            main_image: mainImageChanged ? newMainImageUrl : null,
            descripcion: descripcion !== undefined ? descripcion : null
          },
          { transaction }
        );
      } else {
        const updates = {};
        if (mainImageChanged) updates.main_image = newMainImageUrl;
        if (descripcion !== undefined) updates.descripcion = descripcion;
        if (Object.keys(updates).length > 0) {
          await producto.update(updates, { transaction });
        }
      }

      /* 2.5) Reemplazar imagenes si se enviaron */
      if (newImagesUrls !== null) {
        const oldImages = await Imagene.findAll({
          where: { id_producto: producto.id_producto },
          transaction
        });
        const newSet = new Set(newImagesUrls);
        oldImages.forEach((img) => {
          if (!newSet.has(img.imagen)) filesToDeleteOnSuccess.push(img.imagen);
        });

        await Imagene.destroy({ where: { id_producto: producto.id_producto }, transaction });

        if (newImagesUrls.length > 0) {
          await Imagene.bulkCreate(
            newImagesUrls.map((url) => ({ id_producto: producto.id_producto, imagen: url })),
            { transaction }
          );
        }
      }

      /* 2.6) Reemplazar disponibles_tienda si se enviaron */
      if (disponibles_tienda !== undefined && disponibles_tienda !== null) {
        await DisponibleTienda.destroy({
          where: { id_producto: producto.id_producto },
          transaction
        });

        if (disponibles_tienda.length > 0) {
          await DisponibleTienda.bulkCreate(
            disponibles_tienda.map((it) => ({
              id_producto: producto.id_producto,
              id_servicio_tienda: Number(it.id_servicio_tienda),
              estado: it.estado !== undefined ? it.estado : 'No Visible',
              en_oferta: it.en_oferta !== undefined ? it.en_oferta : false
            })),
            { transaction }
          );
        }
      }

      /* 2.7) Reemplazar categorías si se enviaron */
      if (categoriaIds !== null) {
        const categoriasEncontradas = await Categoria.findAll({
          where: { id_categoria: { [Op.in]: categoriaIds } },
          transaction
        });
        if (categoriasEncontradas.length !== categoriaIds.length) {
          throw Object.assign(new Error('Una o más categorías no existen'), { status: 400 });
        }
        await producto.setCategorias(categoriasEncontradas, { transaction });
      }

      /* 2.8) Commit */
      await transaction.commit();

      /* 2.9) A partir de aquí SÍ podemos borrar ficheros viejos */
      for (const url of filesToDeleteOnSuccess) {
        try { deleteImageByUrl(url); } catch (_) { /* ignore */ }
      }

      /* 2.10) Estado final */
      const finalProducto = await Producto.findByPk(producto.id_producto, {
        include: productoIncludes
      });

      return res.status(isCreate ? 201 : 200).json({
        message: isCreate
          ? 'Producto local creado correctamente'
          : 'Producto local actualizado correctamente',
        action,
        data: finalProducto
      });
    } catch (error) {
      if (!transaction.finished) await transaction.rollback();
      cleanupCreatedImages(createdImageAssets);
      console.error('❌ upsertProducto:', error.message);
      return res.status(error.status || 500).json({
        message: error.message || 'Error interno del servidor',
        errors: [error.message || 'Error interno del servidor']
      });
    }
  };

  return { filterProductos, getProductoById, upsertProducto };
};