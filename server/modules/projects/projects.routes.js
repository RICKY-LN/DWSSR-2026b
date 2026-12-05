import express from 'express';

import {
  showDashboard,
  showCreateForm,
} from './projects.controller.js';

const projectsRouter = express.Router();

projectsRouter.get('/', showDashboard);
projectsRouter.get('/create', showCreateForm);

export default projectsRouter;