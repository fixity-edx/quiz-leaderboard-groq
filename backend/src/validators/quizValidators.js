import { body } from "express-validator";

export const createRules = [
  body("topic").trim().isLength({ min: 2 }).withMessage("Topic required"),
  body("title").trim().isLength({ min: 2 }).withMessage("Title required"),
  body("count").isInt({ min: 5, max: 25 }).withMessage("Count must be 5-25"),
  body("durationSec").isInt({ min: 30, max: 1800 }).withMessage("DurationSec invalid"),
  body("difficulty").isIn(["Easy","Medium","Hard"]).withMessage("Invalid difficulty"),
];

export const submitRules = [
  body("answers").isArray().withMessage("answers must be array"),
];
