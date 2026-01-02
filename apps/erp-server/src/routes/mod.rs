use utoipa_axum::router::OpenApiRouter;

use crate::app_state::AppState;

pub mod company;

/// Create all API routes with OpenAPI documentation
/// Hybrid REST verbs + RPC-style action paths
pub fn api_routes() -> OpenApiRouter<AppState> {
    OpenApiRouter::new().merge(company::company_routes())
}
