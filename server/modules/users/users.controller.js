import listUsers from './users.service.js';

export const login = (req, res) => {
  res.send('Login de usuario 🚧 Under construction 🚧');
};

export const logout = (req, res) => {
  res.send('Logout de usuario 🚧 Under construction 🚧');
};

export const register = (req, res) => {
  res.send('Registro de usuario 🚧 Under construction 🚧');
};

export const getUsers = (req, res) => {
  const users = listUsers();

  res.json({
    data: users,
  });
};