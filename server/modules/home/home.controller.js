import getHomeViewModel from './home.service.js';

export const renderHome = (req, res) => {
  const viewModel = getHomeViewModel();

  res.render('index', viewModel);
};

export const about = (req, res) => {
  res.send('⚠️ UNDER CONSTRUCTION: GET /about ⚠️');
};