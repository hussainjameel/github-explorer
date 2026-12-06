
import { Router, Request, Response } from "express";
import axios from "axios";

const router = Router();

const GITHUB_API = "https://api.github.com";

// Get GitHub user profile
router.get("/user/:username", async (req: Request, res: Response) => {
    try {
        const { username } = req.params;

        const response = await axios.get(
            `${GITHUB_API}/users/${username}`,
            {
                headers: {
                    Accept: "application/vnd.github+json"
                }
            }
        );

        res.json(response.data);

    } catch (error: unknown) {
        if (axios.isAxiosError(error)) {
            const status = error.response?.status || 500;

            return res.status(status).json({
                message: "Unable to fetch GitHub user",
                error: error.response?.data?.message || error.message
            });
        }

        res.status(500).json({
            message: "Internal server error"
        });
    }
});

// Get user's repositories
router.get("/user/:username/repos", async (req: Request, res: Response) => {
    try {
        const { username } = req.params;

        const response = await axios.get(
            `${GITHUB_API}/users/${username}/repos`,
            {
                params: {
                    sort: "updated",
                    per_page: 100
                }
            }
        );

        res.json(response.data);

    } catch (error: unknown) {
        if (axios.isAxiosError(error)) {
            return res.status(error.response?.status || 500).json({
                message: "Unable to fetch repositories",
                error: error.response?.data?.message || error.message
            });
        }

        res.status(500).json({
            message: "Internal server error"
        });
    }
});

export default router;
