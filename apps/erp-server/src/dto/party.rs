use serde::Deserialize;
use utoipa::IntoParams;

/// Query parameters for listing companies/parties.
#[derive(Debug, Clone, Deserialize, IntoParams)]
pub struct CompanyListRequest {
    #[param(minimum = 1, default = 1)]
    pub page: Option<u32>,

    #[param(minimum = 1, maximum = 100, default = 20)]
    pub page_size: Option<u32>,
}
