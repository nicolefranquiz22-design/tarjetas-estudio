import { Router } from 'express';
import { z } from 'zod';
import { DeckInput, DeckStatusSchema, DeckUpdateInput } from './decks.model.ts';
import type { DecksRepository } from './decks.sql.ts';

const IdParam = z.coerce.number().int().positive();

const DeckQuery = z.object({
  subject: z.string().trim().min(1).optional(),
  status: DeckStatusSchema.optional(),
});

function isForeignKeyError(error: unknown): boolean {
  return typeof error === 'object' && error !== null && 'code' in error && error.code === '23503';
}

export function createDecksRouter(decks: DecksRepository): Router {
  const router = Router();

  router.get('/', async (req, res) => {
    const query = DeckQuery.parse(req.query);
    res.json(await decks.list(query));
  });

  router.get('/:id', async (req, res) => {
    const deck = await decks.findById(IdParam.parse(req.params.id));
    if (!deck) {
      res.status(404).json({ error: 'Mazo no encontrado' });
      return;
    }
    res.json(deck);
  });

  router.post('/', async (req, res) => {
    const input = DeckInput.parse(req.body);
    try {
      res.status(201).json(await decks.create(input));
    } catch (error) {
      if (isForeignKeyError(error)) {
        res.status(400).json({ error: 'Usuario no válido' });
        return;
      }
      throw error;
    }
  });

  router.put('/:id', async (req, res) => {
    const id = IdParam.parse(req.params.id);
    const input = DeckInput.parse(req.body);
    try {
      const deck = await decks.replace(id, input);
      if (!deck) {
        res.status(404).json({ error: 'Mazo no encontrado' });
        return;
      }
      res.json(deck);
    } catch (error) {
      if (isForeignKeyError(error)) {
        res.status(400).json({ error: 'Usuario no válido' });
        return;
      }
      throw error;
    }
  });

  router.patch('/:id', async (req, res) => {
    const id = IdParam.parse(req.params.id);
    const input = DeckUpdateInput.parse(req.body);
    if (Object.keys(input).length === 0) {
      res.status(400).json({ error: 'Debe enviar al menos un campo para actualizar' });
      return;
    }
    const deck = await decks.update(id, input);
    if (!deck) {
      res.status(404).json({ error: 'Mazo no encontrado' });
      return;
    }
    res.json(deck);
  });

  router.delete('/:id', async (req, res) => {
    const removed = await decks.remove(IdParam.parse(req.params.id));
    res.status(removed ? 204 : 404).end();
  });

  return router;
}
