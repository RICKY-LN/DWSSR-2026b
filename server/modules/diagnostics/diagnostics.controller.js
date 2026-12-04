import {
  generateTestLogs,
  triggerTestException,
  triggerTestRejection,
} from './diagnostics.service.js';

export function testLogs(_req, res) {
  const result = generateTestLogs();
  res.json(result);
}

export function testException(_req, res) {
  res.json({
    message: 'Excepción lanzada. Revisa logs/exceptions.log',
  });

  triggerTestException();
}

export function testRejection(_req, res) {
  res.json({
    message: 'Promesa rechazada. Revisa logs/rejections.log',
  });

  triggerTestRejection();
}