
import postgres from "postgres";

export default async function handler(req, res) {
  res.setHeader("Cache-Control", "no-store");

  if (req.method !== "GET") {
    return res.status(405).json({
      success: false,
      error: "Method not allowed"
    });
  }

  const databaseUrl = process.env.DATABASE_URL;

  if (!databaseUrl) {
    return res.status(503).json({
      success: false,
      service: "GITEL API",
      database: "not_configured",
      message: "DATABASE_URL is missing"
    });
  }

  const sql = postgres(databaseUrl, {
    max: 1,
    connect_timeout: 10,
    idle_timeout: 5,
    ssl: "require"
  });

  try {
    const result = await sql`
      SELECT NOW() AS database_time
    `;

    return res.status(200).json({
      success: true,
      service: "GITEL API",
      database: "connected",
      timestamp: result[0].database_time
    });
  } catch {
    return res.status(503).json({
      success: false,
      service: "GITEL API",
      database: "connection_failed",
      message: "Database connection unavailable"
    });
  } finally {
    await sql.end({ timeout: 1 }).catch(() => {});
  }
}
