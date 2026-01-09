use serde::Deserialize;
use utoipa::{IntoParams, ToSchema};

/// Query parameters for listing companies/parties.
#[derive(Debug, Clone, Deserialize, IntoParams)]
pub struct CompanyListRequest {
    #[param(minimum = 1, default = 1)]
    pub page: u32,

    #[param(minimum = 1, maximum = 100, default = 20)]
    pub page_size: u32,
}

/// Request body for creating a company.
#[derive(Debug, Clone, Deserialize, ToSchema)]
#[serde(rename_all = "camelCase")]
pub struct CreateCompanyRequest {
    pub display_name: String,
    pub legal_name: String,
    pub country_code: String,
    #[serde(default)]
    pub incorporation_date: Option<String>,
}
