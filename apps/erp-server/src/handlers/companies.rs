use application::party::{
    create_party::CreatePartyUseCase,
    list_pagainated_parties::{ListPagainatedPartiesInput, ListPagainatedPartiesUseCase},
};
use axum::{Json, extract::Query, extract::State, http::StatusCode, response::IntoResponse};
use chrono::NaiveDate;
use domain::party::{CompanyProfile, CreatePartyInput, PartyCriteria, PartyStatus, PartyType};
use infrastructure::repositories::{CountryRepositoryImpl, PartyRepositoryImpl};
use shared::pagination::PaginationParams;

use crate::app_state::AppState;
use crate::dto::party::{CompanyListRequest, CreateCompanyRequest};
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

/// Create a new company
#[utoipa::path(
    post,
    path = "/companies",
    tag = "Companies",
    request_body = CreateCompanyRequest,
    responses(
        (status = 201, description = "Company created", body = inline(ApiResponse<uuid::Uuid>))
    )
)]
pub async fn create_company(
    State(app_state): State<AppState>,
    Json(request): Json<CreateCompanyRequest>,
) -> impl IntoResponse {
    let use_case =
        CreatePartyUseCase::new(PartyRepositoryImpl::new(), CountryRepositoryImpl::new());

    let incorporation_date = request
        .incorporation_date
        .and_then(|d| NaiveDate::parse_from_str(&d, "%Y-%m-%d").ok());

    let input = CreatePartyInput {
        display_name: request.display_name,
        party_type: PartyType::Company,
        status: PartyStatus::Active,
        company: Some(CompanyProfile {
            legal_name: request.legal_name,
            country_code: request.country_code,
            incorporation_date,
        }),
        identifiers: vec![],
    };

    match use_case.execute(&app_state.db_pool, input).await {
        Ok(party) => (
            StatusCode::CREATED,
            Json(ApiResponse {
                data: party.id,
                meta: None,
            }),
        )
            .into_response(),
        Err(err) => app_error_to_problem(err),
    }
}
