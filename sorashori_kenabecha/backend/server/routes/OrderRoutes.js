import { Router } from 'express';
import {
    createOrder,
    getAllOrders,
    getOrderById,
    getUserOrders,
    updateOrderStatus,
    deleteOrder,
  } from "../controllers/OrderController.js";
  
  const router = Router();
  
  router.post("/", createOrder);
  router.get("/", getAllOrders);
  router.get("/:id", getOrderById);
  router.get("/user/:userId", getUserOrders);
  router.patch("/:id/status", updateOrderStatus);
  router.delete("/:id", deleteOrder);

export default router;
