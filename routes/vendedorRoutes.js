const express = require('express');

/**
 * @openapi
 * /vendedores:
 *   get:
 *     summary: Obtiene vendedores filtrados y paginados
 *     description: >
 *       Los filtros de texto son parciales y no distinguen mayúsculas.
 *       `categoria` acepta términos separados por `;`; el vendedor debe
 *       coincidir con todos ellos. Los filtros se aplican antes de paginar.
 *     tags: [Vendedores]
 *     parameters:
 *       - in: query
 *         name: page
 *         schema: { type: integer, minimum: 1, default: 1 }
 *       - in: query
 *         name: limit
 *         schema: { type: integer, minimum: 1, default: 20 }
 *       - in: query
 *         name: nombre
 *         schema: { type: string }
 *       - in: query
 *         name: num_telefono
 *         schema: { type: string }
 *       - in: query
 *         name: url
 *         schema: { type: string }
 *       - in: query
 *         name: categoria
 *         description: Términos de nombre de categoría separados por punto y coma.
 *         schema: { type: string }
 *       - in: query
 *         name: is_oficial
 *         description: Filtra vendedores oficiales o no oficiales.
 *         schema: { type: boolean }
 *     responses:
 *       200:
 *         description: Listado paginado de vendedores con sus categorías
 *       400:
 *         description: Parámetros de filtro o paginado inválidos
 *   post:
 *     summary: Crea un vendedor
 *     tags: [Vendedores]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [nombre, num_telefono, url]
 *             properties:
 *               nombre: { type: string }
 *               num_telefono: { type: string }
 *               url: { type: string }
 *               is_oficial:
 *                 type: boolean
 *                 default: false
 *               categorias:
 *                 type: array
 *                 description: IDs de categorías relacionadas con el vendedor.
 *                 items: { type: integer, minimum: 1 }
 *     responses:
 *       201:
 *         description: Vendedor creado
 *       400:
 *         description: Datos inválidos o categoría inexistente
 *       409:
 *         description: El nombre o la URL ya pertenecen a otro vendedor
 */
/**
 * @openapi
 * /vendedores/{id}:
 *   get:
 *     summary: Obtiene un vendedor por ID con sus categorías
 *     tags: [Vendedores]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: integer, minimum: 1 }
 *     responses:
 *       200:
 *         description: Vendedor encontrado
 *       404:
 *         description: Vendedor no encontrado
 *   put:
 *     summary: Actualiza un vendedor
 *     tags: [Vendedores]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: integer, minimum: 1 }
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [nombre, num_telefono, url]
 *             properties:
 *               nombre: { type: string }
 *               num_telefono: { type: string }
 *               url: { type: string }
 *               is_oficial:
 *                 type: boolean
 *                 description: Si se omite, conserva el valor actual.
 *               categorias:
 *                 type: array
 *                 description: >
 *                   Reemplaza la lista de categorías relacionadas. Si se omite,
 *                   las relaciones actuales se conservan; un arreglo vacío las elimina.
 *                 items: { type: integer, minimum: 1 }
 *     responses:
 *       200:
 *         description: Vendedor actualizado
 *       400:
 *         description: Datos inválidos o categoría inexistente
 *       404:
 *         description: Vendedor no encontrado
 *       409:
 *         description: El nombre o la URL ya pertenecen a otro vendedor
 *   delete:
 *     summary: Elimina un vendedor
 *     tags: [Vendedores]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: integer, minimum: 1 }
 *     responses:
 *       200:
 *         description: Vendedor eliminado
 *       404:
 *         description: Vendedor no encontrado
 */
module.exports = (models) => {
  const router = express.Router();
  const controller = require('../controllers/vendedorController')(models);

  router.get('/', controller.getVendedores);
  router.get('/:id', controller.getVendedorById);
  router.post('/', controller.createVendedor);
  router.put('/:id', controller.updateVendedor);
  router.delete('/:id', controller.deleteVendedor);

  return router;
};
