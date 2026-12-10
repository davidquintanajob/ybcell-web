const express = require('express');

/**
 * @openapi
 * /categorias:
 *   get:
 *     summary: Obtiene todas las categorías
 *     tags: [Categorías]
 *     responses:
 *       200:
 *         description: Lista de categorías, con su campo comision
 *   post:
 *     summary: Crea una categoría
 *     tags: [Categorías]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [nombre]
 *             properties:
 *               nombre: { type: string }
 *               comision:
 *                 type: number
 *                 format: double
 *                 nullable: true
 *                 minimum: 0
 *                 description: Valor de comisión; si se omite, queda en null.
 *               subcategorias:
 *                 type: array
 *                 description: IDs de categorías hijas.
 *                 items: { type: integer, minimum: 1 }
 *               categorias_padre:
 *                 type: array
 *                 description: IDs de categorías padre que contienen esta categoría.
 *                 items: { type: integer, minimum: 1 }
 *     responses:
 *       201:
 *         description: Categoría creada, con su campo comision
 *       400:
 *         description: Datos inválidos o una relación formaría un ciclo
 *       409:
 *         description: Ya existe una categoría con ese nombre
 */
/**
 * @openapi
 * /categorias/{id}:
 *   get:
 *     summary: Obtiene una categoría por ID
 *     tags: [Categorías]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: integer, minimum: 1 }
 *     responses:
 *       200:
 *         description: Categoría encontrada, con su campo comision
 *       404:
 *         description: Categoría no encontrada
 *   put:
 *     summary: Actualiza una categoría
 *     tags: [Categorías]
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
 *             required: [nombre]
 *             properties:
 *               nombre: { type: string }
 *               comision:
 *                 type: number
 *                 format: double
 *                 nullable: true
 *                 minimum: 0
 *                 description: Si se omite, se conserva el valor actual; null lo elimina.
 *               subcategorias:
 *                 type: array
 *                 description: >
 *                   Reemplaza la lista de categorías hijas. Si se omite, no se modifica;
 *                   un arreglo vacío elimina todas las relaciones hijas.
 *                 items: { type: integer, minimum: 1 }
 *               categorias_padre:
 *                 type: array
 *                 description: >
 *                   Reemplaza la lista de categorías padre. Si se omite, no se modifica;
 *                   un arreglo vacío elimina todas las relaciones con categorías padre.
 *                 items: { type: integer, minimum: 1 }
 *     responses:
 *       200:
 *         description: Categoría actualizada, con su campo comision
 *       404:
 *         description: Categoría no encontrada
 *       409:
 *         description: Ya existe una categoría con ese nombre
 *       400:
 *         description: Datos inválidos o una relación formaría un ciclo
 *   delete:
 *     summary: Elimina una categoría
 *     tags: [Categorías]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: integer, minimum: 1 }
 *     responses:
 *       200:
 *         description: Categoría eliminada
 *       404:
 *         description: Categoría no encontrada
 */
module.exports = (models) => {
  const router = express.Router();
  const controller = require('../controllers/categoriaController')(models);

  router.get('/', controller.getCategorias);
  router.get('/:id', controller.getCategoriaById);
  router.post('/', controller.createCategoria);
  router.put('/:id', controller.updateCategoria);
  router.delete('/:id', controller.deleteCategoria);

  return router;
};
