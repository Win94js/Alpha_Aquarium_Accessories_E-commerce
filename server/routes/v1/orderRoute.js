import express from "express";
import {
  createOrderFromCart,
  getOrderById,
  getOrders,
  updateOrderStatus,
} from "../../controller/order.js";

const router = express.Router();

router.post("/", createOrderFromCart);
router.get("/", getOrders);
router.get("/:id", getOrderById);
router.patch("/:id/status", updateOrderStatus);

export default router;
