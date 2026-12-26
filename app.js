/* global process */
require('dotenv').config();

const express      = require('express');
const cors         = require('cors');
const path         = require('path');
const swaggerJsdoc = require('swagger-jsdoc');
const swaggerUi    = require('swagger-ui-express');
const { DataTypes } = require('sequelize');

/* --------------------------------------------------------------------------
 * 1) Conexión Sequelize (helpers/database.js ya hace authenticate())
 * ------------------------------------------------------------------------ */
const sequelize = require('./helpers/database');

/* --------------------------------------------------------------------------
 * 2) Instanciar modelos
 *    Cada archivo exporta (sequelize, DataTypes) => Model
 * ------------------------------------------------------------------------ */
const Producto         = require('./models/producto')(sequelize, DataTypes);
const Imagene          = require('./models/imagene')(sequelize, DataTypes);
const DisponibleTienda = require('./models/disponible_tienda')(sequelize, DataTypes);
const Categoria        = require('./models/categoria')(sequelize, DataTypes);
const ProductoCategoria = require('./models/producto_categoria')(sequelize, DataTypes);
const CategoriaSubcategoria = require('./models/categoria_subcategoria')(sequelize, DataTypes);
const Vendedor         = require('./models/vendedor')(sequelize, DataTypes);
const VendedorCategoria = require('./models/vendedor_categoria')(sequelize, DataTypes);

/* --------------------------------------------------------------------------
 * 3) Asociaciones
 *    Producto  1 ─── N Imagene
 *    Producto  1 ─── N DisponibleTienda
 *    Producto  N ─── M Categoria
 *    Categoria N ─── M Categoria (subcategorías)
 * ------------------------------------------------------------------------ */
Producto.hasMany(Imagene, {
  foreignKey: 'id_producto',
  as: 'imagenes',
  onDelete: 'CASCADE',
  onUpdate: 'CASCADE'
});
Imagene.belongsTo(Producto, {
  foreignKey: 'id_producto',
  as: 'producto'
});

Producto.hasMany(DisponibleTienda, {
  foreignKey: 'id_producto',
  as: 'disponibles_tienda',
  onDelete: 'CASCADE',
  onUpdate: 'CASCADE'
});
DisponibleTienda.belongsTo(Producto, {
  foreignKey: 'id_producto',
  as: 'producto'
});

Producto.belongsToMany(Categoria, {
  through: ProductoCategoria,
  foreignKey: 'id_producto',
  otherKey: 'id_categoria',
  as: 'categorias',
  onDelete: 'CASCADE',
  onUpdate: 'CASCADE'
});
Categoria.belongsToMany(Producto, {
  through: ProductoCategoria,
  foreignKey: 'id_categoria',
  otherKey: 'id_producto',
  as: 'productos',
  onDelete: 'CASCADE',
  onUpdate: 'CASCADE'
});
Categoria.belongsToMany(Categoria, {
  through: CategoriaSubcategoria,
  foreignKey: 'id_categoria_padre',
  otherKey: 'id_subcategoria',
  as: 'subcategorias',
  onDelete: 'CASCADE',
  onUpdate: 'CASCADE'
});
Categoria.belongsToMany(Categoria, {
  through: CategoriaSubcategoria,
  foreignKey: 'id_subcategoria',
  otherKey: 'id_categoria_padre',
  as: 'categorias_padre',
  onDelete: 'CASCADE',
  onUpdate: 'CASCADE'
});
Vendedor.belongsToMany(Categoria, {
  through: VendedorCategoria,
  foreignKey: 'id_vendedor',
  otherKey: 'id_categoria',
  as: 'categorias',
  onDelete: 'CASCADE',
  onUpdate: 'CASCADE'
});
Categoria.belongsToMany(Vendedor, {
  through: VendedorCategoria,
  foreignKey: 'id_categoria',
  otherKey: 'id_vendedor',
  as: 'vendedores',
  onDelete: 'CASCADE',
  onUpdate: 'CASCADE'
});

/* --------------------------------------------------------------------------
 * 4) App + CORS
 * ------------------------------------------------------------------------ */
const app  = express();
const PORT = process.env.PORT || 8787;

const corsEnv = (process.env.CORS_OPTIONS || '*').trim();

const corsOptions = corsEnv === '*'
  ? { origin: '*', methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'] }
  : {
      origin: corsEnv.split(',').map(o => o.trim()),
      methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
      credentials: true
    };

app.use(cors(corsOptions));

/* --------------------------------------------------------------------------
 * 5) Parsers
 * ------------------------------------------------------------------------ */
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));

/* --------------------------------------------------------------------------
 * 6) Estáticos: /fotos/<archivo>
 * ------------------------------------------------------------------------ */
app.use('/fotos', express.static(path.join(__dirname, 'fotos'), {
  maxAge: '1d',
  fallthrough: true
}));

/* --------------------------------------------------------------------------
 * 7) Swagger
 * ------------------------------------------------------------------------ */
const swaggerOptions = {
  definition: {
    openapi: '3.0.0',
    info: {
      title: 'API Proyecto Example',
      version: '1.0.0',
      description: 'Documentación de la API (modelos / rutas / controladores).'
    },
    servers: [
      { url: `http://localhost:${PORT}`, description: 'Local' }
    ],
    components: {
      securitySchemes: {
        bearerAuth: { type: 'http', scheme: 'bearer', bearerFormat: 'JWT' }
      }
    }
  },
  apis: [
    './routes/*.js',
    './app.js'
  ]
};

const swaggerSpec = swaggerJsdoc(swaggerOptions);

app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec, {
  customSiteTitle: 'API Proyecto Example - Docs'
}));

app.get('/api-docs.json', (_req, res) => res.json(swaggerSpec));

/* --------------------------------------------------------------------------
 * 8) Endpoints base
 * ------------------------------------------------------------------------ */
/**
 * @openapi
 * /health:
 *   get:
 *     summary: Verifica que el servicio esté arriba
 *     tags: [Sistema]
 *     responses:
 *       200:
 *         description: Servicio OK
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 status:
 *                   type: string
 *                   example: ok
 *                 timestamp:
 *                   type: string
 *                   format: date-time
 */
app.get('/health', (_req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

/* --------------------------------------------------------------------------
 * 9) Rutas de la API
 * ------------------------------------------------------------------------ */
app.use(
  '/productos',
  require('./routes/productoRoutes')({
    Producto,
    Imagene,
    DisponibleTienda,
    Categoria
  })
);
app.use(
  '/categorias',
  require('./routes/categoriaRoutes')({ Categoria })
);
app.use(
  '/vendedores',
  require('./routes/vendedorRoutes')({ Vendedor, Categoria })
);
app.use('/config', require('./routes/configRoutes'));
/* --------------------------------------------------------------------------
 * 10) 404
 * ------------------------------------------------------------------------ */
app.use((req, res) => {
  res.status(404).json({
    message: 'Recurso no encontrado',
    path: req.originalUrl
  });
});

/* --------------------------------------------------------------------------
 * 11) Error handler central
 * ------------------------------------------------------------------------ */
// eslint-disable-next-line no-unused-vars
app.use((err, _req, res, _next) => {
  console.error('❌ Error no controlado:', err);

  if (err.code === 'LIMIT_FILE_SIZE') {
    return res.status(413).json({ message: 'El archivo es demasiado grande' });
  }

  if (err.name === 'SequelizeValidationError' || err.name === 'SequelizeUniqueConstraintError') {
    return res.status(400).json({
      message: 'Error de validación en base de datos',
      errors: err.errors?.map(e => e.message)
    });
  }

  res.status(err.status || 500).json({
    message: err.message || 'Error interno del servidor'
  });
});

/* --------------------------------------------------------------------------
 * 12) Arranque
 *
 * Sobre las tablas:
 *   - DESARROLLO: descomenta el sync() para autocrear las tablas.
 *   - PRODUCCIÓN: usa migraciones (sequelize-cli) y deja sync() comentado.
 * ------------------------------------------------------------------------ */
async function start() {
  try {
    await sequelize.sync({ alter: true });
    console.log('🛠️  Tablas sincronizadas con Sequelize (solo dev)');

    app.listen(PORT, () => {
      console.log(`🚀 Servidor corriendo en http://localhost:${PORT}`);
      console.log(`📘 Swagger disponible en http://localhost:${PORT}/api-docs`);
      console.log(`🌍 Entorno: ${process.env.ENVIRONMENT}`);
      console.log(
        `📦 Modelos cargados: Producto, Imagene, DisponibleTienda, Categoria, CategoriaSubcategoria`
      );
    });
  } catch (err) {
    console.error('❌ No se pudo iniciar el servidor:', err);
    process.exit(1);
  }
}

start();

module.exports = app;

/* --------------------------------------------------------------------------
 * 13) Exponer modelos para controladores/rutas
 *     Así puedes hacer en cualquier archivo:
 *       const { Producto } = require('../app');
 *     ⚠️ Esta línea va al final para no crear dependencias circulares
 *        en el arranque.
 * ------------------------------------------------------------------------ */
module.exports.Producto         = Producto;
module.exports.Imagene          = Imagene;
module.exports.DisponibleTienda = DisponibleTienda;
module.exports.Categoria        = Categoria;
module.exports.sequelize        = sequelize;