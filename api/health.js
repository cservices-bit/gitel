
import postgres from "postgres";

const databaseUrl = process.env.DATABASE_URL;

const sql = databaseUrl
  ? postgres(databaseUrl, {
      max: 1,
      prepare: false,
      connect_timeout: 10,
      idle_timeout: 5,
      ssl: "require"
    })
  : null;

export default async function handler(req, res) {
  res.setHeader("Cache-Control", "no-store");

  if (req.method !== "GET") {
    return res.status(405).json({
      success: false,
      service: "GITEL API",
      error: "METHOD_NOT_ALLOWED"
    });
  }

  if (!sql) {
    return res.status(503).json({
      success: false,
      service: "GITEL API",
      database: "not_configured",
      message: "DATABASE_URL is missing"
    });
  }

  try {
    const result = await sql`
      SELECT
        NOW() AS database_time,
        current_database() AS database_name,
        current_user AS database_user
    `;

    return res.status(200).json({
      success: true,
      service: "GITEL API",
      database: "connected",
      database_name: result[0].database_name,
      database_user: result[0].database_user,
      timestamp: result[0].database_time
    });
  } catch (error) {
    console.error("GITEL database health check failed:", {
      code: error.code || "UNKNOWN",
      message: error.message
    });

    return res.status(503).json({
      success: false,
      service: "GITEL API",
      database: "connection_failed",
      error_code: error.code || "UNKNOWN",
      message: "Database connection unavailable"
    });
  }
}
