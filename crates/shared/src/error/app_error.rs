use std::borrow::Cow;
use thiserror::Error;

use crate::error::{ErrorCode, FieldError};

#[derive(Debug, Error)]
pub enum AppError {
    #[error("validation failed")]
    Validation {
        code: ErrorCode,
        message: Cow<'static, str>,
        fields: Option<Vec<FieldError>>,
    },

    #[error("resource not found")]
    NotFound { resource: &'static str, id: String },

    #[error("conflict")]
    Conflict {
        code: ErrorCode,
        message: Cow<'static, str>,
    },

    #[error("permission denied")]
    PermissionDenied,

    #[error("unauthorized")]
    Unauthorized,

    #[error("database error")]
    Database(#[from] sqlx::Error),

    #[error("invariant violation")]
    InvariantViolation { message: Cow<'static, str> },

    #[error("internal error")]
    Internal(Box<dyn std::error::Error + Send + Sync>),
}
