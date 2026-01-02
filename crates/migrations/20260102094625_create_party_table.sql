-- Add migration script here
CREATE EXTENSION IF NOT EXISTS citext;
CREATE EXTENSION IF NOT EXISTS unaccent;
CREATE EXTENSION IF NOT EXISTS pg_trgm;

CREATE TYPE party_status AS ENUM ('active', 'inactive', 'suspended', 'blocked');
CREATE TYPE party_type AS ENUM ('person', 'company');

CREATE TABLE party (
    id UUID PRIMARY KEY DEFAULT uuidv7(),
    display_name CITEXT NOT NULL,
    party_type party_type NOT NULL,
    status party_status NOT NULL DEFAULT 'active',
    created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
    deleted_at TIMESTAMPTZ NULL
);

CREATE INDEX idx_party_status ON party(status);

CREATE OR REPLACE FUNCTION set_updated_at()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER trg_party_updated_at
BEFORE UPDATE ON party
FOR EACH ROW
EXECUTE FUNCTION set_updated_at();
