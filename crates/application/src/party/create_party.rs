use domain::country::CountryRepository;
use domain::party::{CreatePartyInput, Party, PartyRepository};
use shared::error::{AppError, ErrorCode, FieldError};
use sqlx::{Acquire, Postgres};

pub struct CreatePartyUseCase<PR, CR> {
    pub party_repository: PR,
    pub country_repository: CR,
}

impl<PR: PartyRepository, CR: CountryRepository> CreatePartyUseCase<PR, CR> {
    pub fn new(party_repository: PR, country_repository: CR) -> Self {
        Self {
            party_repository,
            country_repository,
        }
    }

    pub async fn execute<'a, E>(
        &self,
        executor: E,
        input: CreatePartyInput,
    ) -> Result<Party, AppError>
    where
        E: Acquire<'a, Database = Postgres> + Send,
    {
        // Validate country_code if company profile is provided
        if let Some(ref company) = input.company {
            let exists = self
                .country_repository
                .exists_and_active(executor, &company.country_code)
                .await?;

            if !exists {
                return Err(AppError::Validation {
                    code: ErrorCode::ValidationFailed,
                    message: format!(
                        "Country code '{}' does not exist or is not active",
                        company.country_code
                    )
                    .into(),
                    fields: Some(vec![FieldError {
                        field: "countryCode",
                        message: format!(
                            "Country code '{}' does not exist or is not active",
                            company.country_code
                        )
                        .into(),
                    }]),
                });
            }
        }

        self.party_repository.create(executor, input).await
    }
}
