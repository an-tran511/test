use application::party::list_pagainated_parties::{
    ListPagainatedPartiesInput, ListPagainatedPartiesUseCase,
};
use axum::{Json, extract::Query, extract::State, response::IntoResponse};
use domain::party::PartyCriteria;
use infrastructure::repositories::PartyRepositoryImpl;
use shared::pagination::PaginationParams;

use crate::app_state::AppState;
use crate::dto::party::CompanyListRequest;
use crate::response::{ApiResponse, Meta, app_error_to_problem};

/// List companies with pagination
#[utoipa::path(
    get,
    path = "/companies",
    tag = "Companies",
    params(CompanyListRequest),
    responses(
        (status = 200, description = "List companies", body = inline(ApiResponse<Vec<domain::party::Party>>))
    )
)]
pub async fn list_companies(
    State(app_state): State<AppState>,
    Query(query): Query<CompanyListRequest>,
) -> impl IntoResponse {
    let use_case = ListPagainatedPartiesUseCase::new(PartyRepositoryImpl::new());

    let input = ListPagainatedPartiesInput {
        criteria: PartyCriteria::company(),
        params: PaginationParams {
            page: Some(query.page),
            page_size: Some(query.page_size),
        },
    };

    match use_case.execute(&app_state.db_pool, input).await {
        Ok((companies, pagination)) => {
            let meta = Meta {
                pagination: Some(pagination),
            };

            Json(ApiResponse {
                data: companies,
                meta: Some(meta),
            })
            .into_response()
        }
        Err(err) => app_error_to_problem(err),
    }
}
