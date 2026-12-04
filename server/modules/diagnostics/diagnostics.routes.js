import express from 'express';

import {
  testLogs,
  testException,
  testRejection,
} from './diagnostics.controller.js';

const diagRouter = express.Router();

diagRouter.get('/test-logs', testLogs);

if (process.env.NODE_ENV !== 'production') {
  diagRouter.get('/test-exception', testException);
  diagRouter.get('/test-rejection', testRejection);
}

export default diagRouter;