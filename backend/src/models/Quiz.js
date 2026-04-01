import mongoose from "mongoose";

const questionSchema = new mongoose.Schema(
  {
    q: { type: String, required: true },
    options: [{ type: String, required: true }], // 4 options
    correctIndex: { type: Number, required: true }, // 0..3
  },
  { _id: false }
);

const schema = new mongoose.Schema(
  {
    topic: { type: String, required: true },
    title: { type: String, required: true },
    difficulty: { type: String, enum: ["Easy","Medium","Hard"], default: "Easy" },
    durationSec: { type: Number, default: 120 },
    questions: [questionSchema],
    createdBy: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
  },
  { timestamps: true }
);

export default mongoose.model("Quiz", schema);
