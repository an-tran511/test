use async_trait::async_trait;
use domain::country::repository::CountryRepository;
use shared::error::AppError;
use sqlx::{Acquire, Postgres};

#[derive(Default)]
pub struct CountryRepositoryImpl {}

impl CountryRepositoryImpl {
    pub fn new() -> Self {
        Self {}
    }
}

#[async_trait]
impl CountryRepository for CountryRepositoryImpl {
    async fn exists_and_active<'a, E>(
        &self,
        executor: E,
        country_code: &str,
    ) -> Result<bool, AppError>
    where
        E: Acquire<'a, Database = Postgres> + Send,
    {
        let mut conn = executor.acquire().await?;

        let exists: Option<bool> = sqlx::query_scalar!(
            "SELECT EXISTS(SELECT 1 FROM country WHERE code = $1 AND is_active = true)",
            country_code
        )
        .fetch_one(&mut *conn)
        .await?;

        Ok(exists.unwrap_or(false))
    }
}


