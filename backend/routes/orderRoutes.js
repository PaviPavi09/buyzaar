import express from "express";
import { createOrder, getOrders, updateOrderStatus, createRazorpayOrder } from "../controllers/orderController.js";
import { protect, admin } from "../middleware/authMiddleware.js";
const router = express.Router();

router.post("/", protect, createOrder);
router.post("/razorpay", protect, createRazorpayOrder);
router.get("/", protect, getOrders);
router.put("/:id/status", protect, admin, updateOrderStatus);

export default router;
