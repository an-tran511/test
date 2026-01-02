// domain/src/party/criteria.rs
use crate::party::PartyType;

pub struct PartyCriteria {
    pub party_type: Option<PartyType>,
}

impl PartyCriteria {
    pub fn company() -> Self {
        Self {
            party_type: Some(PartyType::Company),
        }
    }
}
