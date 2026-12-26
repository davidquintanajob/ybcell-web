const express = require('express');
const authenticate = require('../helpers/authenticate');

/**
 * @openapi
 * /config/images-presentation:
 *   get:
 *     summary: Obtiene las URL de las imágenes de presentación
 *     tags: [Configuración]
 *     responses:
 *       200:
 *         description: Lista de URL públicas de las imágenes
 *   put:
 *     summary: Reemplaza las imágenes de presentación
 *     tags: [Configuración]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [images]
 *             properties:
 *               images:
 *                 type: array
 *                 items: { type: string, description: Imagen en base64, con o sin data URI }
 *     responses:
 *       200:
 *         description: Imágenes guardadas y sus URL
 *       400:
 *         description: Lista o imagen no válida
 */
const router = express.Router();
const controller = require('../controllers/configController')();

router.get('/images-presentation', controller.getPresentationImages);
router.put('/images-presentation', authenticate(), controller.putPresentationImages);

module.exports = router;
