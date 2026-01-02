use chrono::NaiveDate;
use serde::Serialize;
use utoipa::ToSchema;

#[derive(Debug, Clone, Serialize, ToSchema)]
#[serde(rename_all = "camelCase")]
pub struct CompanyProfile {
    pub legal_name: String,
    pub country_code: String,
    pub incorporation_date: Option<NaiveDate>,
}
