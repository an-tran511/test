CREATE TABLE company_identifier (
  id UUID PRIMARY KEY DEFAULT uuidv7(),

  party_id UUID NOT NULL
    REFERENCES party(id) ON DELETE CASCADE,

  identifier_type TEXT NOT NULL,
  identifier_value TEXT NOT NULL,
  country_code CHAR(2) NOT NULL REFERENCES country(code),

  is_primary BOOLEAN NOT NULL DEFAULT false,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),

  CONSTRAINT uq_company_identifier_unique
    UNIQUE (identifier_type, identifier_value, country_code)
);

CREATE INDEX idx_company_identifier_party
  ON company_identifier(party_id);
