import { z } from 'zod';

export const DECK_STATUSES = ['activo', 'archivado', 'borrador'] as const;

export const DeckStatusSchema = z.enum(DECK_STATUSES);

export type DeckStatus = z.infer<typeof DeckStatusSchema>;

export const DeckInput = z.object({
  userId: z.number().int().positive(),
  title: z.string().trim().min(1, 'El título es obligatorio').max(160, 'Máximo 160 caracteres'),
  subject: z.string().trim().min(1, 'La materia es obligatoria').max(80, 'Máximo 80 caracteres'),
  description: z.string().trim().max(500, 'Máximo 500 caracteres').default(''),
  status: DeckStatusSchema.default('activo'),
});

export type DeckInput = z.infer<typeof DeckInput>;

export const DeckUpdateInput = z.object({
  title: z.string().trim().min(1, 'El título es obligatorio').max(160, 'Máximo 160 caracteres').optional(),
  subject: z.string().trim().min(1, 'La materia es obligatoria').max(80, 'Máximo 80 caracteres').optional(),
  description: z.string().trim().max(500, 'Máximo 500 caracteres').optional(),
  status: DeckStatusSchema.optional(),
});

export type DeckUpdateInput = z.infer<typeof DeckUpdateInput>;

export type Deck = {
  id: number;
  userId: number;
  title: string;
  subject: string;
  description: string;
  status: DeckStatus;
  cardsCount: number;
  createdAt: string;
};
