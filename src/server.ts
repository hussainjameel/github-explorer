
import express from "express";
import path from "path";
import githubRoutes from "./routes/github.js";

const app = express();
const PORT = Number(process.env.PORT) || 3000;

app.use(express.json());

// GitHub API routes
app.use("/api/github", githubRoutes);

// Health check
app.get("/api/health", (req, res) => {
    res.json({
        status: "healthy",
        application: "GitHub Explorer"
    });
});

// Serve frontend
app.use(express.static(path.join(__dirname, "public")));

app.listen(PORT, "0.0.0.0", () => {
    console.log(`GitHub Explorer running on port ${PORT}`);
});
