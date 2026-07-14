import express from "express";
import cors from "cors";
import urlRoutes from "./routes/urlRoutes.js";

const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
    res.send("URL Shortener API is running ! ");
});

app.use("/api/url",urlRoutes);
export default app;
