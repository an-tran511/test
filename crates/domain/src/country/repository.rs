use async_trait::async_trait;
use shared::error::AppError;
use sqlx::{Acquire, Postgres};

#[async_trait]
pub trait CountryRepository {
    async fn exists_and_active<'a, E>(
        &self,
        executor: E,
        country_code: &str,
    ) -> Result<bool, AppError>
    where
        E: Acquire<'a, Database = Postgres> + Send;
}


