import express from 'express';

import {
  getUsers,
  login,
  logout,
  register,
} from './users.controller.js';

const usersRouter = express.Router();

usersRouter.get('/login', login);
usersRouter.get('/logout', logout);
usersRouter.get('/register', register);
usersRouter.get('/', getUsers);

export default usersRouter;