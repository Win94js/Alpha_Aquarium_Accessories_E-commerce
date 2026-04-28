import mongoose from "mongoose";

const adminFeedbackSchema = new mongoose.Schema(
  {
    admin_id: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    feedBackId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Feedback",
      required: true,
      index: true,
    },
    response: {
      type: String,
      required: true,
      trim: true,
    },
  },
  { timestamps: true }
);

export const adminFeedbackModel = mongoose.model(
  "AdminFeedback",
  adminFeedbackSchema
);
