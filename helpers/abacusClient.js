/* helpers/abacusClient.js */
const axios = require('axios');

/**
 * Ruta del endpoint de filtrado de productos en Abacus.
 * Según el código fuente que compartiste es `/producto/filter`,
 * pero si en tu despliegue real es `/productos`, cámbialo aquí.
 */
const ABACUS_PRODUCTOS_PATH = '/producto/filter';
const ABACUS_PRODUCTO_PATH = '/producto';

const getBaseUrl = () => {
  const url = process.env.ABACUS_API;
  if (!url) {
    const err = new Error('ABACUS_API no está configurada en el .env');
    err.status = 500;
    throw err;
  }
  return url.replace(/\/+$/, ''); // quita slashes finales
};

/**
 * Consulta productos en Abacus sin autenticación.
 * @param {object} [queryParams] - parámetros de paginado opcionales
 * @returns {Promise<object>}   - JSON de respuesta de Abacus
 */
const filterProductos = async (queryParams) => {
  const url = `${getBaseUrl()}${ABACUS_PRODUCTOS_PATH}`;

  const config = {
    headers: { Accept: 'application/json' },
    timeout: 15000
  };
  if (queryParams && Object.keys(queryParams).length > 0) {
    config.params = queryParams;
  }

  const response = await axios.get(url, config);

  return response.data;
};

/**
 * Obtiene un producto de Abacus por id_servicio sin autenticación.
 * @param {number|string} idServicio - id_servicio del producto en Abacus
 * @returns {Promise<object>}        - JSON de respuesta de Abacus
 */
const getProductoById = async (idServicio) => {
  const url = `${getBaseUrl()}${ABACUS_PRODUCTO_PATH}/${encodeURIComponent(idServicio)}`;

  const response = await axios.get(url, {
    headers: { Accept: 'application/json' },
    timeout: 15000
  });

  return response.data;
};

module.exports = {
  filterProductos,
  getProductoById,
  ABACUS_PRODUCTOS_PATH,
  ABACUS_PRODUCTO_PATH
};