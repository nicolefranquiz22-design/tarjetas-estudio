import { z } from 'zod';

export const CardInput = z.object({
  deckId: z.number().int().positive(),
  term: z.string().trim().min(1, 'El término es obligatorio').max(240, 'Máximo 240 caracteres'),
  definition: z.string().trim().min(1, 'La definición es obligatoria').max(2000, 'Máximo 2000 caracteres'),
  masteryLevel: z.number().int().min(0).max(5).default(0),
});

export type CardInput = z.infer<typeof CardInput>;

export const CardUpdateInput = z.object({
  term: z.string().trim().min(1, 'El término es obligatorio').max(240, 'Máximo 240 caracteres').optional(),
  definition: z.string().trim().min(1, 'La definición es obligatoria').max(2000, 'Máximo 2000 caracteres').optional(),
  masteryLevel: z.number().int().min(0).max(5).optional(),
});

export type CardUpdateInput = z.infer<typeof CardUpdateInput>;

export type Card = {
  id: number;
  deckId: number;
  term: string;
  definition: string;
  masteryLevel: number;
  createdAt: string;
};
