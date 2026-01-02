-- Add migration script here
CREATE TABLE country (
  code CHAR(2) PRIMARY KEY,  -- ISO alpha-2
  is_active BOOLEAN NOT NULL DEFAULT true
);

CREATE TABLE country_translation (
  country_code CHAR(2) NOT NULL
    REFERENCES country(code) ON DELETE CASCADE,

  locale TEXT NOT NULL,  -- 'en', 'vi', 'zh-CN'
  name TEXT NOT NULL,

  PRIMARY KEY (country_code, locale)
);
