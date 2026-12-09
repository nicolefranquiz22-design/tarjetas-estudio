import pg from 'pg';

const url = process.env.DATABASE_URL;
if (!url) {
  console.error('Falta DATABASE_URL. Copia .env.example a .env.');
  process.exit(1);
}

const USERS_COUNT = 100;
const DECKS_COUNT = 1_000;
const CARDS_PER_DECK = 10;
const CARDS_COUNT = DECKS_COUNT * CARDS_PER_DECK;

const TAGS: ReadonlyArray<{ name: string; color: string }> = [
  { name: 'algoritmos', color: '#7e22ce' },
  { name: 'sql', color: '#6b21a8' },
  { name: 'redes', color: '#db2777' },
  { name: 'sistemas', color: '#9d174d' },
  { name: 'examen-parcial', color: '#059669' },
  { name: 'estructuras', color: '#047857' },
  { name: 'repaso-rapido', color: '#7e22ce' },
  { name: 'teoria', color: '#6b21a8' },
  { name: 'practica', color: '#db2777' },
  { name: 'typescript', color: '#9d174d' },
  { name: 'postgresql', color: '#059669' },
  { name: 'seguridad', color: '#047857' },
  { name: 'http', color: '#7e22ce' },
  { name: 'linux', color: '#6b21a8' },
  { name: 'matematica', color: '#db2777' },
  { name: 'ingles', color: '#9d174d' },
  { name: 'patrones', color: '#059669' },
  { name: 'testing', color: '#047857' },
  { name: 'arquitectura', color: '#7e22ce' },
  { name: 'proyecto', color: '#6b21a8' },
];

const client = new pg.Client({ connectionString: url });
await client.connect();

try {
  await client.query('BEGIN');
  await client.query('TRUNCATE deck_tags, cards, decks, tags, users RESTART IDENTITY CASCADE');

  await client.query(
    `INSERT INTO users (email, name, created_at)
     SELECT 'estudiante' || n || '@flashmente.edu',
            'Estudiante ' || n,
            now() - (n || ' hours')::interval
     FROM generate_series(1, $1::int) AS n`,
    [USERS_COUNT],
  );

  await client.query(
    `INSERT INTO tags (name, color)
     SELECT name, color
     FROM unnest($1::text[], $2::text[]) AS t(name, color)`,
    [TAGS.map((tag) => tag.name), TAGS.map((tag) => tag.color)],
  );

  await client.query(
    `INSERT INTO decks (user_id, title, subject, description, status, cards_count, created_at)
     SELECT ((n - 1) % $2::int) + 1,
            'Mazo ' || n || ' · ' || (ARRAY['Algoritmos', 'Bases de Datos', 'Redes', 'Sistemas', 'Matemáticas', 'Idiomas'])[((n - 1) % 6) + 1],
            (ARRAY['Algoritmos', 'Bases de Datos', 'Redes', 'Sistemas', 'Matemáticas', 'Idiomas'])[((n - 1) % 6) + 1],
            'Mazo de estudio #' || n || ' para repaso activo de conceptos universitarios.',
            (ARRAY['activo', 'activo', 'activo', 'borrador', 'archivado'])[((n - 1) % 5) + 1],
            $3::int,
            now() - (n || ' minutes')::interval
     FROM generate_series(1, $1::int) AS n`,
    [DECKS_COUNT, USERS_COUNT, CARDS_PER_DECK],
  );

  await client.query(
    `INSERT INTO cards (deck_id, term, definition, mastery_level, created_at)
     SELECT ((n - 1) / $2::int) + 1,
            'Concepto ' || n || ' · Unidad ' || (((n - 1) % 6) + 1),
            'Definición resumida del concepto ' || n || ' para practicar en FlashMente.',
            ((n - 1) % 6)::smallint,
            now() - (n || ' seconds')::interval
     FROM generate_series(1, $1::int) AS n`,
    [CARDS_COUNT, CARDS_PER_DECK],
  );

  await client.query(
    `INSERT INTO deck_tags (deck_id, tag_id)
     SELECT d, ((d - 1) % $2::int) + 1
     FROM generate_series(1, $1::int) AS d
     UNION ALL
     SELECT d, ((d + 6) % $2::int) + 1
     FROM generate_series(1, $1::int) AS d
     ON CONFLICT (deck_id, tag_id) DO NOTHING`,
    [DECKS_COUNT, TAGS.length],
  );

  await client.query('COMMIT');

  const deckTagsCount = DECKS_COUNT * 2;
  const totalRows = USERS_COUNT + TAGS.length + DECKS_COUNT + CARDS_COUNT + deckTagsCount;
  console.log(
    `Listo: ${totalRows.toLocaleString('es-VE')} registros insertados ` +
      `(${USERS_COUNT} usuarios, ${TAGS.length} etiquetas, ${DECKS_COUNT} mazos, ${CARDS_COUNT} tarjetas, ${deckTagsCount} asociaciones).`,
  );
} catch (error) {
  await client.query('ROLLBACK');
  console.error('No se pudieron cargar los datos:', (error as Error).message);
  process.exitCode = 1;
} finally {
  await client.end();
}
