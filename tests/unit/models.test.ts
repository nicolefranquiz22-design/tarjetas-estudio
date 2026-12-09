import { describe, expect, it } from 'vitest';
import { CardInput, CardUpdateInput } from '../../src/cards/cards.model.ts';
import { DeckInput, DeckUpdateInput } from '../../src/decks/decks.model.ts';
import { TagInput } from '../../src/tags/tags.model.ts';

describe('FlashMente domain models', () => {
  it('validates a deck with defaults and rejects invalid status', () => {
    const parsed = DeckInput.parse({
      userId: 1,
      title: '  Estructuras de Datos  ',
      subject: 'Algoritmos',
    });

    expect(parsed).toEqual({
      userId: 1,
      title: 'Estructuras de Datos',
      subject: 'Algoritmos',
      description: '',
      status: 'activo',
    });

    expect(
      DeckInput.safeParse({
        userId: 1,
        title: 'Redes',
        subject: 'Redes',
        status: 'invalido',
      }).success,
    ).toBe(false);

    expect(DeckUpdateInput.parse({ status: 'archivado' })).toEqual({ status: 'archivado' });
  });

  it('validates a card and enforces masteryLevel range 0..5', () => {
    const parsed = CardInput.parse({
      deckId: 2,
      term: 'Pila',
      definition: 'Estructura LIFO con push y pop en O(1).',
    });

    expect(parsed.masteryLevel).toBe(0);
    expect(CardUpdateInput.parse({ masteryLevel: 5 })).toEqual({ masteryLevel: 5 });
    expect(
      CardInput.safeParse({
        deckId: 2,
        term: 'Cola',
        definition: 'Estructura FIFO.',
        masteryLevel: 6,
      }).success,
    ).toBe(false);
  });

  it('validates a tag with default purple color and rejects malformed hex', () => {
    const parsed = TagInput.parse({ name: '  postgresql  ' });

    expect(parsed).toEqual({ name: 'postgresql', color: '#7e22ce' });
    expect(TagInput.safeParse({ name: 'sql', color: 'morado' }).success).toBe(false);
  });
});
