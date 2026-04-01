import mongoose from "mongoose";

const schema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    quiz: { type: mongoose.Schema.Types.ObjectId, ref: "Quiz", required: true },
    score: { type: Number, required: true },
    total: { type: Number, required: true },
    topic: { type: String, required: true },
  },
  { timestamps: true }
);

schema.index({ user: 1, quiz: 1 }, { unique: true });

export default mongoose.model("Score", schema);
