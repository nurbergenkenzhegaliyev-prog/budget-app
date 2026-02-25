import express from "express";
import cors from "cors";
import transactionRoutes from "./routes/transactionRoutes.js";



const app = express();

app.use(cors());
app.use(express.json());

app.get("/api/health", (_req, res) => {
  res.json({ status: "ok", env: process.env.APP_ENV || "unknown" });
});

app.use("/api", transactionRoutes);

export default app;
