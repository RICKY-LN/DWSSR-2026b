import homeRouter from '../modules/home/home.routes.js';
import diagRouter from '../modules/diagnostics/diagnostics.routes.js';
import usersRouter from '../modules/users/users.routes.js';
import projectsRouter from '../modules/projects/projects.routes.js';

const domainRoutes = [
  {
    basePath: '/',
    router: homeRouter,
  },
  {
    basePath: '/users',
    router: usersRouter,
  },
  {
    basePath: '/projects',
    router: projectsRouter,
    enabled: true,
  },
  {
    basePath: '/',
    router: diagRouter,
    enabled: process.env.NODE_ENV !== 'production',
  },
];

function addRoutes(app) {
  domainRoutes
    .filter((route) => route.enabled !== false)
    .forEach(({ basePath, router }) => {
      app.use(basePath, router);
    });
}

export default addRoutes;