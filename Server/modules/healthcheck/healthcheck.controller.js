import { prisma } from "../../config/db.js";
import { ApiResponse } from "../utils/apiResponse.js";
import { asyncHandler } from "../utils/asyncHandler.js";

//liveness check
const livenessCheck = asyncHandler(async (req, res) => {
  return res
    .status(200)
    .json(
      new ApiResponse(
        200,
        { uptime: Math.round(process.uptime()) },
        "server is running",
      ),
    );
});

//Readiness check
const readinessCheck = asyncHandler(async (req, res) => {
  let dbConnected = false;

  try {
    await prisma.$queryRaw`SELECT 1`;
    dbConnected = true;
  } catch (error) {
    console.error("Database healthcheck failed:", error);
  }

  const statusCode = dbConnected ? 200 : 503;

  return res.status(statusCode).json(
    new ApiResponse(
      statusCode,
      {
        uptime: Math.round(process.uptime()),
        database: dbConnected ? "connected" : "disconnected",
      },
      dbConnected
        ? "Server is ready to handle requests"
        : "Server is running but the database is unavailable",
    ),
  );
});

export { livenessCheck, readinessCheck };
