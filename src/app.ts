import express from "express";

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

app.get("/", (_req, res) => {
  res.json({ message: "PayUp API running 🚀" });
});

app.listen(PORT, () => {
  console.log(`API listening on port ${PORT}`);
});
