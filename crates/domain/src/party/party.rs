use serde::Serialize;
use utoipa::ToSchema;
use uuid::Uuid;

use super::{CompanyIdentifier, CompanyProfile, PartyStatus, PartyType};

#[derive(Debug, Clone, Serialize, ToSchema)]
#[serde(rename_all = "camelCase")]
pub struct Party {
    pub id: Uuid,
    pub display_name: String,
    pub party_type: PartyType,
    pub status: PartyStatus,

    pub company: Option<CompanyProfile>,
    pub identifiers: Vec<CompanyIdentifier>,
}

#[derive(Debug, Clone, Serialize, ToSchema)]
#[serde(rename_all = "camelCase")]
pub struct CreatePartyInput {
    pub display_name: String,
    pub party_type: PartyType,
    pub status: PartyStatus,
    pub company: Option<CompanyProfile>,
    pub identifiers: Vec<CompanyIdentifier>,
}
