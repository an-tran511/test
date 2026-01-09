use utoipa_axum::router::OpenApiRouter;
use utoipa_axum::routes;

use crate::app_state::AppState;
use crate::handlers::companies;

pub fn company_routes() -> OpenApiRouter<AppState> {
    OpenApiRouter::new().routes(routes!(
        companies::list_companies,
        companies::create_company
    ))
}
