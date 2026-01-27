import express from "express";
import router from "./modules/auth/auth.routes";
import { errorHandler } from "./middleware/error.middleware";

const app = express();

app.use(express.json());

app.get("/", (_req, res) => {
  res.json({ message: "PayUp API running 🚀" });
});

app.use("/auth", router);

app.use(errorHandler);

export default app;