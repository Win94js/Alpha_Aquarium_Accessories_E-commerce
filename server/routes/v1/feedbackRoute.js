import express from "express";
import {
  createFeedback,
  getFeedbackList,
  respondFeedback,
  updateFeedbackStatus,
} from "../../controller/feedback.js";

const router = express.Router();

router.post("/", createFeedback);
router.get("/", getFeedbackList);
router.post("/:id/response", respondFeedback);
router.patch("/:id/status", updateFeedbackStatus);

export default router;
