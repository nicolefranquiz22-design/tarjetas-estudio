import express, { type ErrorRequestHandler } from 'express';
import request from 'supertest';
import { describe, expect, it } from 'vitest';
import { ZodError } from 'zod';
import type { Deck, DeckInput, DeckUpdateInput } from '../../src/decks/decks.model.ts';
import { createDecksRouter } from '../../src/decks/decks.routes.ts';
import type { DeckListFilters, DecksRepository } from '../../src/decks/decks.sql.ts';

function createMemoryApp() {
  const store: Deck[] = [];
  let nextId = 1;

  const repo: DecksRepository = {
    async list(filters: DeckListFilters = {}): Promise<Deck[]> {
      return store.filter(
        (d) =>
          (!filters.subject || d.subject === filters.subject) &&
          (!filters.status || d.status === filters.status),
      );
    },
    async findById(id: number): Promise<Deck | null> {
      return store.find((d) => d.id === id) ?? null;
    },
    async create(input: DeckInput): Promise<Deck> {
      const deck: Deck = {
        id: nextId++,
        userId: input.userId,
        title: input.title,
        subject: input.subject,
        description: input.description,
        status: input.status,
        cardsCount: 0,
        createdAt: new Date().toISOString(),
      };
      store.push(deck);
      return deck;
    },
    async replace(id: number, input: DeckInput): Promise<Deck | null> {
      const idx = store.findIndex((d) => d.id === id);
      if (idx === -1) return null;
      const updated: Deck = { ...store[idx]!, ...input };
      store[idx] = updated;
      return updated;
    },
    async update(id: number, input: DeckUpdateInput): Promise<Deck | null> {
      const idx = store.findIndex((d) => d.id === id);
      if (idx === -1) return null;
      const updated: Deck = { ...store[idx]!, ...input };
      store[idx] = updated;
      return updated;
    },
    async remove(id: number): Promise<boolean> {
      const idx = store.findIndex((d) => d.id === id);
      if (idx === -1) return false;
      store.splice(idx, 1);
      return true;
    },
  };

  const app = express();
  app.use(express.json());
  app.use('/api/decks', createDecksRouter(repo));
  const errorHandler: ErrorRequestHandler = (err, _req, res, _next) => {
    if (err instanceof ZodError) {
      res.status(400).json({ error: 'Datos no válidos', issues: err.issues });
      return;
    }
    res.status(500).json({ error: 'Error interno' });
  };
  app.use(errorHandler);
  return app;
}

describe('Decks router (unit)', () => {
  it('supports full CRUD lifecycle (POST, GET, GET/:id, PATCH, PUT, DELETE)', async () => {
    const app = createMemoryApp();

    const created = await request(app).post('/api/decks').send({
      userId: 1,
      title: 'Algoritmos',
      subject: 'Algoritmos',
    });
    expect(created.status).toBe(201);
    expect(created.body.id).toBe(1);

    const list = await request(app).get('/api/decks');
    expect(list.status).toBe(200);
    expect(list.body).toHaveLength(1);

    const detail = await request(app).get('/api/decks/1');
    expect(detail.status).toBe(200);
    expect(detail.body.title).toBe('Algoritmos');

    const patched = await request(app).patch('/api/decks/1').send({ status: 'borrador' });
    expect(patched.status).toBe(200);
    expect(patched.body.status).toBe('borrador');

    const replaced = await request(app).put('/api/decks/1').send({
      userId: 1,
      title: 'Algoritmos II',
      subject: 'Algoritmos',
      description: 'Grafos',
      status: 'activo',
    });
    expect(replaced.status).toBe(200);
    expect(replaced.body.title).toBe('Algoritmos II');

    expect((await request(app).delete('/api/decks/1')).status).toBe(204);
    expect((await request(app).get('/api/decks/1')).status).toBe(404);
  });

  it('rejects invalid payloads and empty PATCH with 400', async () => {
    const app = createMemoryApp();

    expect((await request(app).post('/api/decks').send({ title: '' })).status).toBe(400);
    expect((await request(app).get('/api/decks/abc')).status).toBe(400);
    expect((await request(app).patch('/api/decks/1').send({})).status).toBe(400);
  });
});
