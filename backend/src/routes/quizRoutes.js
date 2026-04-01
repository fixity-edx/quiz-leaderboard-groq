import { Router } from "express";
import { protect, requireRole } from "../middleware/authMiddleware.js";
import { validate } from "../middleware/validate.js";
import { createRules, submitRules } from "../validators/quizValidators.js";
import { listQuizzes, getQuiz, createQuiz, deleteQuiz, submitQuiz } from "../controllers/quizController.js";

const router = Router();

router.get("/", protect, listQuizzes);
router.get("/:id", protect, getQuiz);
router.post("/", protect, requireRole("admin"), createRules, validate, createQuiz);
router.delete("/:id", protect, requireRole("admin"), deleteQuiz);
router.post("/:id/submit", protect, submitRules, validate, submitQuiz);

export default router;
