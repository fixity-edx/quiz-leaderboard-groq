import { Router } from "express";
import { protect } from "../middleware/authMiddleware.js";
import { topScores } from "../controllers/leaderboardController.js";

const router = Router();
router.get("/", protect, topScores);
export default router;
