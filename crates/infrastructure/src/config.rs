use serde::Deserialize;
use std::{env, error::Error};

#[derive(Debug, Deserialize, Clone)]
pub struct AppConfig {
    pub database: DatabaseConfig,
    pub server: ServerConfig,
}

#[derive(Debug, Deserialize, Clone)]
pub struct DatabaseConfig {
    /// PostgreSQL connection string, e.g. postgres://user:pass@localhost:5432/db
    pub url: String,
    /// Maximum number of connections in the pool (defaults to 5 if not set)
    pub max_connections: u32,
}

#[derive(Debug, Deserialize, Clone)]
pub struct ServerConfig {
    /// Server host to bind to (defaults to 0.0.0.0)
    pub host: String,
    /// Server port to listen on (defaults to 8080)
    pub port: u16,
}

impl AppConfig {
    /// Load configuration purely from environment variables.
    ///
    /// This expects the following variables (typically loaded by `dotenvy` from a `.env` file):
    /// - `DATABASE_URL` (required)
    /// - `DATABASE_MAX_CONNECTIONS` (optional, defaults to 5)
    /// - `SERVER_HOST` (optional, defaults to 0.0.0.0)
    /// - `SERVER_PORT` (optional, defaults to 8080)
    pub fn from_env() -> Result<Self, Box<dyn Error>> {
        // Required
        let database_url = env::var("DATABASE_URL").expect("DATABASE_URL is not set");

        // Optional with defaults
        let max_connections = match env::var("DATABASE_MAX_CONNECTIONS") {
            Ok(v) => v.parse::<u32>()?,
            Err(_) => 5,
        };

        let host = env::var("SERVER_HOST").unwrap_or_else(|_| "0.0.0.0".into());

        let port = match env::var("SERVER_PORT") {
            Ok(v) => v.parse::<u16>()?,
            Err(_) => 8080,
        };

        Ok(Self {
            database: DatabaseConfig {
                url: database_url,
                max_connections,
            },
            server: ServerConfig { host, port },
        })
    }
}
