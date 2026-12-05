
/* eslint-disable import-x/no-extraneous-dependencies */

import { describe, it, expect } from 'vitest';
import request from 'supertest';

import app from '../app.js';

describe('Rutas principales', () => {
  it('GET / debe responder correctamente', async () => {
    const response = await request(app).get('/');

    expect(response.status).toBe(200);
    expect(response.text).toContain('<!DOCTYPE html>');
  });

  it('GET /home debe responder correctamente', async () => {
    const response = await request(app).get('/home');

    expect(response.status).toBe(200);
  });

  it('GET /index debe responder correctamente', async () => {
    const response = await request(app).get('/index');

    expect(response.status).toBe(200);
  });

  it('GET /about debe mostrar el mensaje correspondiente', async () => {
    const response = await request(app).get('/about');

    expect(response.status).toBe(200);
    expect(response.text).toContain('UNDER CONSTRUCTION');
  });
});

describe('Rutas de usuarios', () => {
  it('GET /users debe devolver la lista de usuarios', async () => {
    const response = await request(app).get('/users');

    expect(response.status).toBe(200);
    expect(response.body).toHaveProperty('data');
    expect(Array.isArray(response.body.data)).toBe(true);
  });

  it('GET /users/login debe responder correctamente', async () => {
    const response = await request(app).get('/users/login');

    expect(response.status).toBe(200);
    expect(response.text).toContain('Login de usuario');
  });

  it('GET /users/logout debe responder correctamente', async () => {
    const response = await request(app).get('/users/logout');

    expect(response.status).toBe(200);
    expect(response.text).toContain('Logout de usuario');
  });

  it('GET /users/register debe responder correctamente', async () => {
    const response = await request(app).get('/users/register');

    expect(response.status).toBe(200);
    expect(response.text).toContain('Registro de usuario');
  });
});

describe('Rutas de proyectos', () => {
  it('GET /projects debe mostrar el dashboard', async () => {
    const response = await request(app).get('/projects');

    expect(response.status).toBe(200);
    expect(response.text).toContain('Dashboard de proyectos');
  });

  it('GET /projects/create debe mostrar el formulario', async () => {
    const response = await request(app).get('/projects/create');

    expect(response.status).toBe(200);
    expect(response.text).toContain('Formulario para crear proyectos');
  });
});

describe('Manejo de errores', () => {
  it('GET /no-existe debe responder con error 404', async () => {
    const response = await request(app).get('/no-existe');

    expect(response.status).toBe(404);
  });
});
