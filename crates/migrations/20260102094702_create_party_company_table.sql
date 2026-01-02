-- Add migration script here
CREATE TABLE party_company (
  id UUID PRIMARY KEY
    REFERENCES party(id) ON DELETE CASCADE,
  legal_name TEXT NOT NULL,
  incorporation_date DATE,
  country_code CHAR(2) NOT NULL DEFAULT 'VN' REFERENCES country(code)
);
