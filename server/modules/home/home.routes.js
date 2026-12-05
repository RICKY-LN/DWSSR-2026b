import express from 'express';

import {
  renderHome,
  about,
} from './home.controller.js';

const homeRouter = express.Router();

homeRouter.get(['/', '/home', '/index'], renderHome);
homeRouter.get('/about', about);

export default homeRouter;