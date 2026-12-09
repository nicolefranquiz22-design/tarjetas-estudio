import request from 'supertest';
import { afterAll, beforeEach, describe, expect, it } from 'vitest';
import { createApp } from '../../src/app/create-app.ts';
import { createPool } from '../../src/shared/db.ts';

try {
  process.loadEnvFile('.env');
} catch {
  // CI provides environment variables directly.
}

const pool = createPool(process.env.TEST_DATABASE_URL!);
const app = createApp({ pool });

beforeEach(async () => {
  await pool.query('TRUNCATE deck_tags, cards, decks, tags, users RESTART IDENTITY CASCADE');
  await pool.query('INSERT INTO users (email, name) VALUES ($1, $2)', [
    'nicole@flashmente.edu',
    'Nicole Franquiz',
  ]);
});

afterAll(async () => {
  await pool.end();
});

describe('API /api/decks', () => {
  it('crea un mazo y lo devuelve en GET /api/decks y GET /api/decks/:id', async () => {
    const created = await request(app).post('/api/decks').send({
      userId: 1,
      title: 'Estructuras de Datos',
      subject: 'Algoritmos',
      description: 'Pilas, colas y árboles.',
    });

    expect(created.status).toBe(201);
    expect(created.body).toMatchObject({
      id: 1,
      userId: 1,
      title: 'Estructuras de Datos',
      subject: 'Algoritmos',
      description: 'Pilas, colas y árboles.',
      status: 'activo',
      cardsCount: 0,
    });

    const list = await request(app).get('/api/decks');
    expect(list.status).toBe(200);
    expect(list.body).toHaveLength(1);

    const detail = await request(app).get('/api/decks/1');
    expect(detail.status).toBe(200);
    expect(detail.body.title).toBe('Estructuras de Datos');
  });

  it('filtra mazos por materia y estado', async () => {
    await request(app).post('/api/decks').send({
      userId: 1,
      title: 'SQL Básico',
      subject: 'Bases de Datos',
      status: 'activo',
    });
    await request(app).post('/api/decks').send({
      userId: 1,
      title: 'Redes TCP/IP',
      subject: 'Redes',
      status: 'borrador',
    });

    const bySubject = await request(app).get('/api/decks?subject=Redes');
    expect(bySubject.status).toBe(200);
    expect(bySubject.body).toHaveLength(1);
    expect(bySubject.body[0].title).toBe('Redes TCP/IP');

    const byStatus = await request(app).get('/api/decks?status=borrador');
    expect(byStatus.status).toBe(200);
    expect(byStatus.body).toHaveLength(1);
  });

  it('rechaza datos inválidos o usuario inexistente con 400', async () => {
    const emptyTitle = await request(app).post('/api/decks').send({
      userId: 1,
      title: '   ',
      subject: 'Algoritmos',
    });
    expect(emptyTitle.status).toBe(400);

    const invalidStatus = await request(app).post('/api/decks').send({
      userId: 1,
      title: 'Redes',
      subject: 'Redes',
      status: 'desconocido',
    });
    expect(invalidStatus.status).toBe(400);

    const unknownUser = await request(app).post('/api/decks').send({
      userId: 999,
      title: 'Mazo huérfano',
      subject: 'Sistemas',
    });
    expect(unknownUser.status).toBe(400);
  });

  it('edita parcialmente un mazo con PATCH y reemplaza con PUT', async () => {
    await request(app).post('/api/decks').send({
      userId: 1,
      title: 'Original',
      subject: 'Algoritmos',
      description: 'Notas iniciales',
    });

    const patched = await request(app).patch('/api/decks/1').send({ status: 'archivado' });
    expect(patched.status).toBe(200);
    expect(patched.body).toMatchObject({
      title: 'Original',
      description: 'Notas iniciales',
      status: 'archivado',
    });

    const emptyPatch = await request(app).patch('/api/decks/1').send({});
    expect(emptyPatch.status).toBe(400);

    const replaced = await request(app).put('/api/decks/1').send({
      userId: 1,
      title: 'Editado',
      subject: 'Bases de Datos',
      description: 'Actualizado',
      status: 'activo',
    });
    expect(replaced.status).toBe(200);
    expect(replaced.body).toMatchObject({
      title: 'Editado',
      subject: 'Bases de Datos',
      description: 'Actualizado',
      status: 'activo',
    });
  });

  it('elimina un mazo con DELETE y devuelve 404 al consultarlo', async () => {
    await request(app).post('/api/decks').send({
      userId: 1,
      title: 'Temporal',
      subject: 'Redes',
    });

    expect((await request(app).delete('/api/decks/1')).status).toBe(204);
    expect((await request(app).get('/api/decks/1')).status).toBe(404);
    expect((await request(app).delete('/api/decks/1')).status).toBe(404);
  });

  it('protege contra inyección SQL guardando el título como texto literal', async () => {
    const malicious = "x'); DROP TABLE decks; --";
    const created = await request(app).post('/api/decks').send({
      userId: 1,
      title: malicious,
      subject: 'Seguridad',
    });

    expect(created.status).toBe(201);
    expect(created.body.title).toBe(malicious);
    expect((await request(app).get('/api/decks')).body).toHaveLength(1);
  });
});
