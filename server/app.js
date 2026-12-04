import createError from 'http-errors';
import express from 'express';
import path, { dirname } from 'node:path';
import cookieParser from 'cookie-parser';
import morgan from 'morgan';
import { fileURLToPath } from 'node:url';

import addRoutes from '#routes/index.js';
import configureHandlebars from './lib/handlebars.js';
import logger from './lib/winston.js';

// Obtener la ruta del directorio actual
const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

// Crear aplicación
logger.info('🔨 Creando backend');

const app = express();

// Configurar Handlebars
configureHandlebars(app);

// Configurar Morgan y Winston
app.use(
  morgan('dev', {
    stream: {
      write: (msg) => logger.info(msg.trim()),
    },
  }),
);

// Middlewares
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(cookieParser());

// Archivos estáticos de producción
if (process.env.NODE_ENV === 'production') {
  app.use(express.static(path.join(__dirname, '..', 'dist')));
}

// Archivos estáticos públicos
logger.info('🔨 Creando servidor de Archivos Estáticos');

app.use(express.static(path.join(__dirname, '..', 'public')));

// Registrar las rutas del patrón MVC
logger.info('🛣️ Registrando rutas');

addRoutes(app);

// Manejo de rutas no encontradas (404)
app.use((req, res, next) => {
  next(createError(404));
});

// Manejo general de errores
app.use((err, req, res, _next) => {
  res.locals.message = err.message;

  res.locals.error =
    req.app.get('env') === 'development'
      ? {
        status: err.status || 500,
        stack: err.stack,
      }
      : {};

  res.status(err.status || 500);
  res.render('error');
});

// Exportar aplicación
export default app;