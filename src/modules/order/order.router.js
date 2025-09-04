import { Router } from "express";
import { isAuthenticated } from "../../middleware/authentication.middleware.js";
import { isValid } from "../../middleware/validation.middleware.js";
import { createOrderSchema, cancelOrderSchema } from "./order.validation.js";
import { createOrder, cancelOrder } from "./order.controller.js";

const router = Router();

/**
 * @swagger
 * tags:
 *   name: Orders
 *   description: Order management
 */

/**
 * @swagger
 * /orders:
 *   post:
 *     summary: Create a new order
 *     tags: [Orders]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               address:
 *                 type: string
 *                 minLength: 10
 *                 example: "123 Main Street, Cairo"
 *               coupon:
 *                 type: string
 *                 maxLength: 5
 *                 example: "AB123"
 *               phone:
 *                 type: string
 *                 pattern: "^01[0125][0-9]{8}$"
 *                 example: "01012345678"
 *               payment:
 *                 type: string
 *                 enum: [cash, visa]
 *                 example: "cash"
 *             required:
 *               - address
 *               - phone
 *               - payment
 *     responses:
 *       201:
 *         description: Order created successfully
 *       400:
 *         description: Validation error
 *       401:
 *         description: Unauthorized
 */
router.post("/", isAuthenticated, isValid(createOrderSchema), createOrder);

/**
 * @swagger
 * /orders/{orderId}:
 *   patch:
 *     summary: Cancel an order
 *     tags: [Orders]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: orderId
 *         schema:
 *           type: string
 *         required: true
 *         description: The ID of the order to cancel
 *     responses:
 *       200:
 *         description: Order cancelled successfully
 *       400:
 *         description: Validation error
 *       401:
 *         description: Unauthorized
 *       404:
 *         description: Order not found
 */
router.patch("/:orderId", isAuthenticated, isValid(cancelOrderSchema), cancelOrder);

export default router;
