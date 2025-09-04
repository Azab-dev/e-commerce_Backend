import { Router } from "express";
import { isAuthenticated } from "../../middleware/authentication.middleware.js";
import { addToCart, deleteFromCart } from "./cart.controller.js";

const router = Router();

/**
 * @swagger
 * tags:
 *   name: Cart
 *   description: Shopping cart management
 */

/**
 * @swagger
 * /cart:
 *   post:
 *     summary: Add item to cart
 *     tags: [Cart]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - productId
 *               - quantity
 *             properties:
 *               productId:
 *                 type: string
 *                 example: "64f8c1e5b9c5f8d2e6a9a7f1"
 *               quantity:
 *                 type: integer
 *                 example: 2
 *     responses:
 *       201:
 *         description: Item added to cart successfully
 *       400:
 *         description: Validation error
 */
router.post("/", isAuthenticated, addToCart);

/**
 * @swagger
 * /cart:
 *   delete:
 *     summary: Remove item(s) from cart
 *     tags: [Cart]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - productId
 *             properties:
 *               productId:
 *                 type: string
 *                 example: "64f8c1e5b9c5f8d2e6a9a7f1"
 *     responses:
 *       200:
 *         description: Item removed from cart successfully
 *       404:
 *         description: Item not found in cart
 */
router.delete("/", isAuthenticated, deleteFromCart);

/**
 * @swagger
 * /cart:
 *   get:
 *     summary: Get user's cart
 *     tags: [Cart]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Returns the current cart items
 */
router.get("/", isAuthenticated, (req, res) => {
  res.json({ message: "Get cart endpoint - implement controller" });
});

export default router;
