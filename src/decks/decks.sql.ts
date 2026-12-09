import type { Pool } from '../shared/db.ts';
import type { Deck, DeckInput, DeckStatus, DeckUpdateInput } from './decks.model.ts';

type DeckRow = {
  id: number;
  user_id: number;
  title: string;
  subject: string;
  description: string;
  status: DeckStatus;
  cards_count: number;
  created_at: Date;
};

const COLUMNS = 'id, user_id, title, subject, description, status, cards_count, created_at';

function toDeck(row: DeckRow): Deck {
  return {
    id: row.id,
    userId: row.user_id,
    title: row.title,
    subject: row.subject,
    description: row.description,
    status: row.status,
    cardsCount: row.cards_count,
    createdAt: row.created_at.toISOString(),
  };
}

export type DeckListFilters = {
  subject?: string;
  status?: DeckStatus;
};

export function createDecksRepository(pool: Pool) {
  return {
    async list(filters: DeckListFilters = {}): Promise<Deck[]> {
      const { rows } = await pool.query<DeckRow>(
        `SELECT ${COLUMNS}
         FROM decks
         WHERE ($1::text IS NULL OR subject = $1)
           AND ($2::text IS NULL OR status = $2)
         ORDER BY created_at DESC, id DESC
         LIMIT 500`,
        [filters.subject ?? null, filters.status ?? null],
      );
      return rows.map(toDeck);
    },

    async findById(id: number): Promise<Deck | null> {
      const { rows } = await pool.query<DeckRow>(`SELECT ${COLUMNS} FROM decks WHERE id = $1`, [id]);
      const row = rows[0];
      return row ? toDeck(row) : null;
    },

    async create(input: DeckInput): Promise<Deck> {
      const { rows } = await pool.query<DeckRow>(
        `INSERT INTO decks (user_id, title, subject, description, status)
         VALUES ($1, $2, $3, $4, $5)
         RETURNING ${COLUMNS}`,
        [input.userId, input.title, input.subject, input.description, input.status],
      );
      return toDeck(rows[0]!);
    },

    async replace(id: number, input: DeckInput): Promise<Deck | null> {
      const { rows } = await pool.query<DeckRow>(
        `UPDATE decks
         SET user_id = $2,
             title = $3,
             subject = $4,
             description = $5,
             status = $6
         WHERE id = $1
         RETURNING ${COLUMNS}`,
        [id, input.userId, input.title, input.subject, input.description, input.status],
      );
      const row = rows[0];
      return row ? toDeck(row) : null;
    },

    async update(id: number, input: DeckUpdateInput): Promise<Deck | null> {
      const { rows } = await pool.query<DeckRow>(
        `UPDATE decks
         SET title = COALESCE($2, title),
             subject = COALESCE($3, subject),
             description = COALESCE($4, description),
             status = COALESCE($5, status)
         WHERE id = $1
         RETURNING ${COLUMNS}`,
        [
          id,
          input.title ?? null,
          input.subject ?? null,
          input.description ?? null,
          input.status ?? null,
        ],
      );
      const row = rows[0];
      return row ? toDeck(row) : null;
    },

    async remove(id: number): Promise<boolean> {
      const result = await pool.query('DELETE FROM decks WHERE id = $1', [id]);
      return (result.rowCount ?? 0) > 0;
    },
  };
}

export type DecksRepository = ReturnType<typeof createDecksRepository>;
