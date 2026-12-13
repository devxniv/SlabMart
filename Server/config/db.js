import "dotenv/config";
import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "../generated/prisma/client.ts";

const connectionString = process.env.DATABASE_URL;
if (!connectionString) {
  throw new Error("DATABASE_URL is not defined");
}
const adapter = new PrismaPg({
  connectionString,
  max: 10,
  connectionTimeoutMillis: 5000,
  idleTimeoutMillis: 30000,
});
export const prisma = new PrismaClient({ adapter });

export const connectDb = async () => {
  try {
    await prisma.$connect();
    await prisma.$queryRaw`SELECT 1`; //proves the DB is actually reachable
    console.log("Database connected successfully");
  } catch (error) {
    console.error("Database connection error", error.message);
    throw error; //let server.js decide what to do
  }
};

export const disconnectDb = async () => {
  await prisma.$disconnect();
};
