import mongoose from "mongoose";
const budgetSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
  month: { type: String, required: true }, // e.g. "2025-10"
  limit: { type: Number, required: true },
  spent: { type: Number, default: 0 },
}, { timestamps: true });

export default mongoose.model("Budget", budgetSchema);