use serde::{Deserialize, Serialize};
use sqlx::Type;
use utoipa::ToSchema;

#[derive(Debug, Clone, Copy, Serialize, Deserialize, Type, ToSchema)]
#[sqlx(type_name = "party_type", rename_all = "snake_case")]
#[serde(rename_all = "snake_case")]
pub enum PartyType {
    Person,
    Company,
}

#[derive(Debug, Clone, Copy, Serialize, Deserialize, Type, ToSchema)]
#[sqlx(type_name = "party_status", rename_all = "snake_case")]
#[serde(rename_all = "snake_case")]
pub enum PartyStatus {
    Active,
    Inactive,
    Suspended,
    Blocked,
}
