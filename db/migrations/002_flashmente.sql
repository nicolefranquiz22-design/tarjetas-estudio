CREATE TABLE users (
  id integer GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  email text NOT NULL UNIQUE CHECK (char_length(email) BETWEEN 3 AND 255),
  name text NOT NULL CHECK (char_length(name) BETWEEN 1 AND 120),
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE decks (
  id integer GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  user_id integer NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  title text NOT NULL CHECK (char_length(title) BETWEEN 1 AND 160),
  subject text NOT NULL CHECK (char_length(subject) BETWEEN 1 AND 80),
  description text NOT NULL DEFAULT '',
  status text NOT NULL DEFAULT 'activo' CHECK (status IN ('activo', 'archivado', 'borrador')),
  cards_count integer NOT NULL DEFAULT 0 CHECK (cards_count >= 0),
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE cards (
  id integer GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  deck_id integer NOT NULL REFERENCES decks(id) ON DELETE CASCADE,
  term text NOT NULL CHECK (char_length(term) BETWEEN 1 AND 240),
  definition text NOT NULL CHECK (char_length(definition) >= 1),
  mastery_level smallint NOT NULL DEFAULT 0 CHECK (mastery_level BETWEEN 0 AND 5),
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE tags (
  id integer GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  name text NOT NULL UNIQUE CHECK (char_length(name) BETWEEN 1 AND 60),
  color text NOT NULL DEFAULT '#7e22ce'
);

CREATE TABLE deck_tags (
  deck_id integer NOT NULL REFERENCES decks(id) ON DELETE CASCADE,
  tag_id integer NOT NULL REFERENCES tags(id) ON DELETE CASCADE,
  PRIMARY KEY (deck_id, tag_id)
);

CREATE INDEX idx_decks_user_id ON decks (user_id);
CREATE INDEX idx_cards_deck_id ON cards (deck_id);
