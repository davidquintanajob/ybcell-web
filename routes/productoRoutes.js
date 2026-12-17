/* routes/productoRoutes.js */
const express = require('express');
const authenticate = require('../helpers/authenticate');

/**
 * @openapi
 * /productos:
 *   get:
 *     summary: Listado paginado de productos (proxy Abacus + datos locales)
 *     description: >
 *       Consulta el catálogo de Abacus sin filtros, reúne sus páginas y aplica
 *       localmente los filtros recibidos. `nombre` y `codigo` buscan
 *       coincidencias parciales sin distinguir mayúsculas. `categoria` acepta
 *       varios términos separados por `;` y exige que el producto coincida
 *       con todos. `id_tienda` y los límites de cantidad se
 *       aplican sobre la misma tienda.
 *       `estado`, `en_oferta` y `descripcion` filtran los datos locales de este servicio.
 *       Si se envían `estado` y `en_oferta`, ambos deben coincidir en el mismo
 *       registro de disponibilidad.
 *       El estado `Disponible` se devuelve como `Agotado` cuando la tienda
 *       correspondiente no tiene cantidad positiva en Abacus.
 *       Al final pagina el resultado con `page` y `limit`. Cada producto
 *       incluye el campo `local` cuando existen datos locales. Ese campo
 *       contiene la lista `categorias` cuando hay datos locales. La paginación
 *       devuelta contiene `currentPage`, `limit`, `totalPages` y `totalItems`.
 *     tags: [Productos]
 *     parameters:
 *       - in: query
 *         name: limit
 *         schema: { type: integer }
 *       - in: query
 *         name: page
 *         schema: { type: integer, default: 1 }
 *       - in: query
 *         name: nombre
 *         schema: { type: string }
 *       - in: query
 *         name: codigo
 *         schema: { type: string }
 *       - in: query
 *         name: categoria
 *         description: >
 *           Uno o varios términos separados por `;`; el producto debe
 *           coincidir con todos. Cada término filtra localmente por
 *           coincidencia parcial, sin distinguir mayúsculas, en el nombre de
 *           categoría. También incluye sus subcategorías y categorías padre,
 *           a cualquier profundidad.
 *         schema: { type: string }
 *       - in: query
 *         name: esvendible
 *         schema: { type: boolean }
 *       - in: query
 *         name: id_tienda
 *         schema: { type: integer }
 *       - in: query
 *         name: cantidad_min
 *         schema: { type: number }
 *       - in: query
 *         name: cantidad_max
 *         schema: { type: number }
 *       - in: query
 *         name: estado
 *         description: Filtro local exacto por disponible_tienda.estado.
 *         schema:
 *           type: string
 *           enum: [Disponible, Agotado, No Visible]
 *       - in: query
 *         name: en_oferta
 *         description: Filtro local por disponible_tienda.en_oferta.
 *         schema: { type: boolean }
 *       - in: query
 *         name: descripcion
 *         description: Filtro local parcial, sin distinguir mayúsculas, por producto.descripcion.
 *         schema: { type: string }
 *       - in: query
 *         name: orden_precio_cup
 *         description: Ordena el resultado completo por precio_cup antes de paginar.
 *         schema:
 *           type: string
 *           enum: [asc, desc]
 *     responses:
 *       200:
 *         description: Listado combinado (Abacus + local)
 *       400:
 *         description: Parámetros locales o de paginado inválidos
 *       502:
 *         description: Error de comunicación con Abacus
 */
/**
 * @openapi
 * /productos/{id_servicio}:
 *   get:
 *     summary: Obtiene un producto por ID (Abacus + datos locales)
 *     description: >
 *       Consulta el producto en Abacus y agrega el campo `local` con los datos
 *       de este servicio (imágenes, disponibilidad por tienda y categorías),
 *       cuando existan.
 *       El estado `Disponible` se ajusta a `Agotado` si Abacus no reporta
 *       cantidad positiva para esa tienda.
 *     tags: [Productos]
 *     parameters:
 *       - in: path
 *         name: id_servicio
 *         required: true
 *         description: id_servicio del producto en Abacus
 *         schema: { type: integer, minimum: 1 }
 *     responses:
 *       200:
 *         description: Producto combinado (Abacus + local)
 *       400:
 *         description: id_servicio inválido
 *       404:
 *         description: Producto no encontrado en Abacus
 *       502:
 *         description: Error de comunicación con Abacus
 */
/**
 * @openapi
 * /productos/{id_servicio}:
 *   put:
 *     summary: Crea o actualiza el producto local vinculado a Abacus
 *     description: >
 *       Hace upsert del producto local usando `id_servicio` de Abacus como
 *       clave externa. Si existe un Producto con `id_servicio_abacus` igual,
 *       se actualiza; si no, se crea.
 *
 *       **No modifica datos en Abacus**, solo en esta API.
 *
 *       - `main_image` se puede enviar como base64, URL o `null` (para borrar).
 *         El archivo se guarda en `fotos/` y lo que se persiste es la URL final.
 *       - `imagenes` reemplaza por completo la galería si se envía (array).
 *         `[]` limpia la galería.
 *       - `disponibles_tienda` reemplaza por completo la lista si se envía.
 *       - `categorias` reemplaza por completo la lista asociada si se envía
 *         (arreglo de IDs de categorías; `[]` elimina todas las asociaciones).
 *     tags: [Productos]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id_servicio
 *         required: true
 *         description: id_servicio del producto en Abacus (mapea a id_servicio_abacus)
 *         schema: { type: integer }
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               main_image:
 *                 type: string
 *                 nullable: true
 *                 description: Base64 (con o sin data URI) o URL. null/"" borra la imagen.
 *               descripcion:
 *                 type: string
 *                 nullable: true
 *               imagenes:
 *                 type: array
 *                 description: Reemplaza la galería completa. Cada elemento es base64 o URL.
 *                 items: { type: string }
 *               disponibles_tienda:
 *                 type: array
 *                 description: Reemplaza la lista completa de disponibilidad por tienda.
 *                 items:
 *                   type: object
 *                   required: [id_servicio_tienda]
 *                   properties:
 *                     id_servicio_tienda: { type: integer }
 *                     estado:
 *                       type: string
 *                       enum: [Disponible, Agotado, No Visible]
 *                     en_oferta: { type: boolean }
 *               categorias:
 *                 type: array
 *                 description: Reemplaza la lista completa de categorías asociadas.
 *                 items: { type: integer, minimum: 1 }
 *     responses:
 *       200:
 *         description: Producto local actualizado
 *       201:
 *         description: Producto local creado
 *       400:
 *         description: Datos inválidos
 */
module.exports = (models) => {
  const router = express.Router();
  const controller = require('../controllers/productoController')(models);

  router.get('/', controller.filterProductos);
  router.get('/:id_servicio', controller.getProductoById);
  router.put('/:id_servicio', authenticate(), controller.upsertProducto);

  return router;
};