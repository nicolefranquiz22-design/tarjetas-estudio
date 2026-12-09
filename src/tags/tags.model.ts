import { z } from 'zod';

export const TagInput = z.object({
  name: z.string().trim().min(1, 'El nombre de la etiqueta es obligatorio').max(60, 'Máximo 60 caracteres'),
  color: z.string().regex(/^#[0-9a-fA-F]{6}$/, 'Color hexadecimal inválido').default('#7e22ce'),
});

export type TagInput = z.infer<typeof TagInput>;

export type Tag = {
  id: number;
  name: string;
  color: string;
};

export type DeckTag = {
  deckId: number;
  tagId: number;
};
