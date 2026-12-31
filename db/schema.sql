CREATE TABLE IF NOT EXISTS people (
 id text PRIMARY KEY,
 name text NOT NULL CHECK(char_length(name) BETWEEN 1 AND 100),
 slack_id text,
 created_at timestamptz NOT NULL DEFAULT now()
);
CREATE TABLE IF NOT EXISTS notes (
 id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
 person_id text NOT NULL UNIQUE REFERENCES people(id) ON DELETE CASCADE,
 title text NOT NULL CHECK(char_length(title) BETWEEN 3 AND 80),
 body text NOT NULL CHECK(char_length(body) BETWEEN 10 AND 1600),
 color text NOT NULL CHECK(color IN ('butter','rose','blue','green','lilac')),
 done boolean NOT NULL DEFAULT false,
 hidden boolean NOT NULL DEFAULT false,
 created_at timestamptz NOT NULL DEFAULT now(),
 updated_at timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX IF NOT EXISTS notes_wall ON notes(created_at DESC,id DESC) WHERE hidden=false;
CREATE TABLE IF NOT EXISTS stars (
 note_id uuid NOT NULL REFERENCES notes(id) ON DELETE CASCADE,
 person_id text NOT NULL REFERENCES people(id) ON DELETE CASCADE,
 PRIMARY KEY(note_id,person_id)
);
CREATE TABLE IF NOT EXISTS reports (
 id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
 note_id uuid NOT NULL REFERENCES notes(id) ON DELETE CASCADE,
 person_id text NOT NULL REFERENCES people(id) ON DELETE CASCADE,
 reason text NOT NULL CHECK(char_length(reason) BETWEEN 5 AND 500),
 created_at timestamptz NOT NULL DEFAULT now(),
 UNIQUE(note_id,person_id)
);
CREATE TABLE IF NOT EXISTS rate_limits (
 person_id text PRIMARY KEY REFERENCES people(id) ON DELETE CASCADE,
 bucket timestamptz NOT NULL,
 hits integer NOT NULL DEFAULT 1
);
