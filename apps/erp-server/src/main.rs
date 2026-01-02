use std::{env, fs, path::PathBuf};

use erp_server::{app_state::AppState, routes};
use infrastructure::{config::AppConfig, database};
use tower_http::{LatencyUnit, cors::CorsLayer, trace::TraceLayer};
use tracing::{Level, info};
use tracing_subscriber::{layer::SubscriberExt, util::SubscriberInitExt};
use utoipa::OpenApi;
use utoipa_axum::router::OpenApiRouter;
use utoipa_scalar::{Scalar, Servable};

#[derive(OpenApi)]
#[openapi(info(
    title = "Van Phu Binh API",
    version = "1.0.0",
    description = "API for managing Van Phu Binh Internal System"
))]
struct ApiDoc;

#[tokio::main]
async fn main() -> Result<(), Box<dyn std::error::Error>> {
    dotenvy::dotenv().ok();
    init_tracing();
    info!("Starting VPB ERP Backend...");

    let config: AppConfig = AppConfig::from_env()?;

    let db_pool = database::create_pool(&config.database).await?;

    let app_state = AppState::new(db_pool);

    let (app, openapi) = OpenApiRouter::with_openapi(ApiDoc::openapi())
        .merge(routes::api_routes())
        .with_state(app_state)
        .split_for_parts();

    if matches!(
        env::var("RUST_ENV").as_deref(),
        Ok("development" | "dev") | Err(_)
    ) {
        generate_openapi_json(&openapi)?;
    }

    let app = app
        .merge(Scalar::with_url("/docs", openapi))
        .layer(CorsLayer::permissive())
        .layer(
            TraceLayer::new_for_http()
                .on_request(tower_http::trace::DefaultOnRequest::new().level(Level::INFO))
                .on_response(
                    tower_http::trace::DefaultOnResponse::new()
                        .level(Level::INFO)
                        .latency_unit(LatencyUnit::Millis),
                ),
        );

    let addr = format!("{}:{}", config.server.host, config.server.port);
    let listener = tokio::net::TcpListener::bind(&addr).await?;
    info!("🚀 VPB ERP Backend is running on {}", &addr);
    axum::serve(listener, app)
        .with_graceful_shutdown(shutdown_signal())
        .await?;

    info!("🛑 VPB ERP Backend is shutting down");
    Ok(())
}

async fn shutdown_signal() {
    tokio::signal::ctrl_c()
        .await
        .expect("Failed to listen for ctrl+c");
    info!("Received shutdown signal");
}

fn init_tracing() {
    tracing_subscriber::registry()
        .with(
            tracing_subscriber::EnvFilter::try_from_default_env()
                .unwrap_or_else(|_| "http_server=info,tower_http=debug".into()),
        )
        .with(tracing_subscriber::fmt::layer())
        .init();
}

fn generate_openapi_json(api: &utoipa::openapi::OpenApi) -> Result<(), Box<dyn std::error::Error>> {
    let workspace_root = PathBuf::from(
        env::var("MOON_WORKSPACE_ROOT").expect("MOON_WORKSPACE_ROOT not set (run via Moon)"),
    );

    // ✅ Compose path in Rust
    let output_path = workspace_root.join("packages/api-contract/openapi.json");

    // ✅ Ensure directory exists
    if let Some(parent) = output_path.parent() {
        fs::create_dir_all(parent)?;
    }

    let openapi_json = serde_json::to_string_pretty(api)?;

    fs::write(&output_path, &openapi_json)?; // 👈 borrow, not move

    info!("✅ Generated OpenAPI spec: {}", output_path.display());
    info!("📄 {} bytes written", openapi_json.len());

    Ok(())
}
