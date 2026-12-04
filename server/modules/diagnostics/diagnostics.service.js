import logger from '../../lib/winston.js';

export function generateTestLogs() {
  logger.error('Esto es un mensaje de ERROR - algo falló');
  logger.warn('Esto es un mensaje de WARN - algo podría estar mal');
  logger.info('Esto es un mensaje de INFO - operación exitosa');
  logger.http('Esto es un mensaje de HTTP - petición recibida');
  logger.debug('Esto es un mensaje de DEBUG - detalle de depuración');

  return {
    message: 'Logs de prueba generados correctamente.',
    files: [
      'logs/app-YYYY-MM-DD.log',
      'logs/app-readable.log',
      'logs/error.log',
    ],
  };
}

export function triggerTestException() {
  setTimeout(() => {
    throw new Error('Excepción de prueba no capturada');
  }, 100);
}

export function triggerTestRejection() {
  Promise.reject(new Error('Promesa rechazada de prueba sin catch'));
}