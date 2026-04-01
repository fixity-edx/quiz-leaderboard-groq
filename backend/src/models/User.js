import mongoose from "mongoose";

/**
 * Roles:
 * - admin: create quizzes, manage users, view dashboard
 * - user: take quizzes and view leaderboard
 */
const schema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    email: { type: String, required: true, unique: true, lowercase: true, trim: true },
    passwordHash: { type: String, required: true },
    role: { type: String, enum: ["admin","user"], default: "user" },
  },
  { timestamps: true }
);

export default mongoose.model("User", schema);
