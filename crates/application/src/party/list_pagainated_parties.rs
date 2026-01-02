use domain::party::{Party, PartyCriteria, PartyRepository};
use shared::{
    error::AppError,
    pagination::{PaginationMeta, PaginationParams},
};
use sqlx::{Acquire, Postgres};

pub struct ListPagainatedPartiesInput {
    pub criteria: PartyCriteria,
    pub params: PaginationParams,
}

pub struct ListPagainatedPartiesUseCase<R> {
    pub party_repository: R,
}

impl<R: PartyRepository> ListPagainatedPartiesUseCase<R> {
    pub fn new(party_repository: R) -> Self {
        Self { party_repository }
    }

    pub async fn execute<'a, E>(
        &self,
        executor: E,
        input: ListPagainatedPartiesInput,
    ) -> Result<(Vec<Party>, PaginationMeta), AppError>
    where
        E: Acquire<'a, Database = Postgres> + Send,
    {
        self.party_repository
            .list_paginated(executor, input.criteria, input.params)
            .await
    }
}
