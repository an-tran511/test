use serde::Serialize;
use utoipa::ToSchema;
use uuid::Uuid;

#[derive(Debug, Clone, Serialize, ToSchema)]
#[serde(rename_all = "camelCase")]
pub struct CompanyIdentifier {
    pub id: Uuid,
    pub identifier_type: String,
    pub identifier_value: String,
    pub country_code: String,
    pub is_primary: bool,
}
