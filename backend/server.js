import express from "express";
import cors from "cors";
import analyzeRouter from "./src/routes/analyze.js";

const app = express();
const PORT = process.env.PORT || 4000;

app.use(cors());
app.use(express.json({ limit: "10mb" })); // dep trees can be large

app.use("/analyze", analyzeRouter);

app.get("/health", (req, res) => res.json({ ok: true }));

app.listen(PORT, () => {
  console.log(`Dependency Visualizer backend running on http://localhost:${PORT}`);
});
