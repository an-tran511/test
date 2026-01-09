use async_trait::async_trait;
use domain::party::{
    CreatePartyInput, Party, PartyCriteria, PartyRepository, PartyStatus, PartyType,
};
use shared::{
    error::AppError,
    pagination::{PaginationMeta, PaginationParams},
};
use sqlx::{Acquire, Postgres, QueryBuilder, types::Uuid};

#[derive(Default)]
pub struct PartyRepositoryImpl {}

impl PartyRepositoryImpl {
    pub fn new() -> Self {
        Self {}
    }
}

#[derive(sqlx::FromRow)]
struct PartyRow {
    id: Uuid,
    display_name: String,
    party_type: PartyType,
    status: PartyStatus,
}

impl From<PartyRow> for Party {
    fn from(row: PartyRow) -> Self {
        Party {
            id: row.id,
            display_name: row.display_name,
            party_type: row.party_type,
            status: row.status,
            company: None,
            identifiers: vec![],
        }
    }
}

fn apply_party_criteria<'q>(builder: &mut QueryBuilder<'q, Postgres>, criteria: &'q PartyCriteria) {
    if let Some(party_type) = &criteria.party_type {
        builder.push(" WHERE party_type = ").push_bind(party_type);
    }
}

#[async_trait]
impl PartyRepository for PartyRepositoryImpl {
    async fn list_paginated<'a, E>(
        &self,
        executor: E,
        criteria: PartyCriteria,
        params: PaginationParams,
    ) -> Result<(Vec<Party>, PaginationMeta), AppError>
    where
        E: Acquire<'a, Database = Postgres> + Send,
    {
        let mut conn = executor.acquire().await?;

        // Build COUNT(*) query with the same criteria so pagination matches the filtered set
        let mut count_query: QueryBuilder<'_, Postgres> =
            QueryBuilder::new("SELECT COUNT(*) FROM party");
        apply_party_criteria(&mut count_query, &criteria);

        let total_items: i64 = count_query
            .build_query_scalar()
            .fetch_one(&mut *conn)
            .await?;

        // Build SELECT query with the same criteria + pagination
        let mut list_query = QueryBuilder::new(
            r#"
              SELECT
                id,
                display_name,
                party_type AS "party_type: PartyType",
                status AS "status: PartyStatus"
              FROM party
            "#,
        );
        apply_party_criteria(&mut list_query, &criteria);

        list_query
            .push(" ORDER BY created_at DESC")
            .push(" LIMIT ")
            .push_bind(params.page_size() as i64)
            .push(" OFFSET ")
            .push_bind(params.offset() as i64);

        let rows: Vec<PartyRow> = list_query.build_query_as().fetch_all(&mut *conn).await?;

        let parties = rows.into_iter().map(Party::from).collect();
        let pagination = PaginationMeta::new(params.page(), params.page_size(), total_items);
        Ok((parties, pagination))
    }

    async fn create<'a, E>(&self, executor: E, input: CreatePartyInput) -> Result<Party, AppError>
    where
        E: Acquire<'a, Database = Postgres> + Send,
    {
        let mut conn = executor.acquire().await?;
        let mut tx = conn.begin().await?;

        // Insert base party row
        let row: PartyRow = sqlx::query_as!(
            PartyRow,
            r#"
                    INSERT INTO party (display_name, party_type, status)
                    VALUES ($1, $2, $3)
                    RETURNING
                      id,
                      display_name,
                      party_type AS "party_type: PartyType",
                      status AS "status: PartyStatus"
                "#,
            input.display_name,
            input.party_type as PartyType,
            input.status as PartyStatus,
        )
        .fetch_one(&mut *tx)
        .await?;

        // If we have a company profile, insert into party_company table
        if let Some(ref company) = input.company {
            sqlx::query!(
                r#"
                  INSERT INTO party_company (id, legal_name, incorporation_date, country_code)
                  VALUES ($1, $2, $3, $4)
                "#,
                row.id,
                company.legal_name,
                company.incorporation_date,
                company.country_code,
            )
            .execute(&mut *tx)
            .await?;
        }

        // TODO: Insert identifiers into company_identifier table when needed

        tx.commit().await?;

        Ok(Party {
            id: row.id,
            display_name: row.display_name,
            party_type: row.party_type,
            status: row.status,
            company: input.company.clone(),
            identifiers: vec![],
        })
    }
}
