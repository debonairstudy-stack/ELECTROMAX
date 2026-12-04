-- Esquema inicial para Neon PostgreSQL (ElectroMax)
-- Puedes ejecutarlo en el SQL Editor de Neon o dejar que la API lo cree automáticamente.

CREATE TABLE IF NOT EXISTS electromax_state (
  id TEXT PRIMARY KEY DEFAULT 'main',
  data JSONB NOT NULL,
  schema_version INTEGER NOT NULL DEFAULT 4,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS electromax_media (
  id TEXT PRIMARY KEY,
  meta JSONB NOT NULL DEFAULT '{}'::jsonb,
  data_base64 TEXT,
  mime_type TEXT,
  size_bytes BIGINT NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_electromax_state_updated_at
  ON electromax_state (updated_at DESC);
