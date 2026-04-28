import { feedbackModel } from "../modals/Feedback.js";
import { adminFeedbackModel } from "../modals/AdminFeedback.js";
import { orderModel } from "../modals/Order.js";
import { productModel } from "../modals/Product.js";

export const createFeedback = async (req, res, next) => {
  try {
    const { orderId, productId, title, description, category } = req.body;

    if (!title || !description) {
      return res
        .status(400)
        .json({ message: "Title and description are required" });
    }

    if (!orderId && !productId) {
      return res
        .status(400)
        .json({ message: "Order id or product id is required" });
    }

    if (orderId) {
      const order = await orderModel.findById(orderId);
      if (!order) {
        return res.status(404).json({ message: "Order not found" });
      }
      if (order.user_id.toString() !== req.user.id) {
        return res.status(403).json({ message: "Access denied" });
      }
    }

    if (productId) {
      const product = await productModel.findById(productId);
      if (!product) {
        return res.status(404).json({ message: "Product not found" });
      }
    }

    const feedback = await feedbackModel.create({
      customer_id: req.user.id,
      orderId: orderId || null,
      productId: productId || null,
      title: title.trim(),
      description: description.trim(),
      category: category ? String(category).trim() : "",
      status: "pending",
    });

    return res.status(201).json({ message: "Feedback submitted", feedback });
  } catch (err) {
    next(err);
  }
};

export const getFeedbackList = async (req, res, next) => {
  try {
    const isAdmin = req.user.userRole !== undefined && req.user.userRole <= 1;
    const match = isAdmin ? {} : { customer_id: req.user.id };

    const feedback = await feedbackModel
      .find(match)
      .sort({ createdAt: -1 })
      .populate("customer_id", "name email")
      .populate("productId", "pName pImg")
      .lean();

    const ids = feedback.map((item) => item._id);
    const adminReplies = await adminFeedbackModel
      .find({ feedBackId: { $in: ids } })
      .populate("admin_id", "name email")
      .lean();

    const replyMap = new Map(
      adminReplies.map((reply) => [
        reply.feedBackId.toString(),
        {
          message: reply.response,
          repliedAt: reply.createdAt,
          repliedBy: reply.admin_id?.name || "Admin",
        },
      ])
    );

    const payload = feedback.map((item) => ({
      ...item,
      adminReply: replyMap.get(item._id.toString()) || null,
    }));

    return res.status(200).json({ message: "Feedback retrieved", feedback: payload });
  } catch (err) {
    next(err);
  }
};

export const respondFeedback = async (req, res, next) => {
  try {
    const isAdmin = req.user.userRole !== undefined && req.user.userRole <= 1;
    if (!isAdmin) {
      return res.status(403).json({ message: "Permission denied" });
    }

    const { id } = req.params;
    const { response } = req.body;

    if (!response || response.trim() === "") {
      return res.status(400).json({ message: "Response is required" });
    }

    const feedback = await feedbackModel.findById(id);
    if (!feedback) {
      return res.status(404).json({ message: "Feedback not found" });
    }

    const adminResponse = await adminFeedbackModel.create({
      admin_id: req.user.id,
      feedBackId: feedback._id,
      response: response.trim(),
    });

    feedback.status = "reviewed";
    await feedback.save();

    return res.status(201).json({
      message: "Feedback responded",
      adminResponse,
    });
  } catch (err) {
    next(err);
  }
};

export const updateFeedbackStatus = async (req, res, next) => {
  try {
    const isAdmin = req.user.userRole !== undefined && req.user.userRole <= 1;
    if (!isAdmin) {
      return res.status(403).json({ message: "Permission denied" });
    }

    const { id } = req.params;
    const { status } = req.body;
    const allowed = ["pending", "reviewed", "resolved"];
    if (!allowed.includes(status)) {
      return res.status(400).json({ message: "Invalid status" });
    }

    const feedback = await feedbackModel.findByIdAndUpdate(
      id,
      { $set: { status } },
      { new: true }
    );

    if (!feedback) {
      return res.status(404).json({ message: "Feedback not found" });
    }

    return res.status(200).json({ message: "Status updated", feedback });
  } catch (err) {
    next(err);
  }
};
