import "dotenv/config";
import express from "express";
import authRouter from "./routes/auth";

const app = express();
app.use(express.json());

app.use("/", authRouter);

app.get("/health", (req, res) => res.json({ status: "ok" }));

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`API running on :${PORT}`));