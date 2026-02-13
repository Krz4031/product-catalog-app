import express from "express";
import cors from "cors";

import productRoutes from "./routes/product.routes.js";
import { errorHandler } from "./middlewares/error.middleware.js";

const app = express();

/* ========== Global Middlewares ========== */
app.use(cors());
app.use(express.json());

/* ========== Health Check ========== */
app.get("/health", (req, res) => {
  res.json({ status: "ok" });
});

/* ========== Routes ========== */
app.use("/api/products", productRoutes);

/* ========== 404 Handler ========== */
app.use((req, res, next) => {
  res.status(404).json({ message: "Route not found" });
});

/* ========== Global Error Handler ========== */
app.use(errorHandler);

export default app;
