use crate::party::party::CreatePartyInput;
use crate::party::{Party, PartyCriteria};
use async_trait::async_trait;
use shared::{
    error::AppError,
    pagination::{PaginationMeta, PaginationParams},
};
use sqlx::{Acquire, Postgres};

#[async_trait]
pub trait PartyRepository {
    async fn list_paginated<'a, E>(
        &self,
        executor: E,
        criteria: PartyCriteria,
        params: PaginationParams,
    ) -> Result<(Vec<Party>, PaginationMeta), AppError>
    where
        E: Acquire<'a, Database = Postgres> + Send;

    async fn create<'a, E>(&self, executor: E, input: CreatePartyInput) -> Result<Party, AppError>
    where
        E: Acquire<'a, Database = Postgres> + Send;
}
