import express from "express";
import healthcheckRoutes from "./modules/healthcheck/healthcheck.routes.js";

const app = express();

app.use("/api/v1/healthcheck", healthcheckRoutes);

app.get("/", (req, res) => {
  res.send("App is running");
});

export default app;
