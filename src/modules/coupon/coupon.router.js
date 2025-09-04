import { Router } from "express";
import { isAuthenticated } from "../../middleware/authentication.middleware.js";
import { isAuthorized } from "../../middleware/authorization.middleware.js";
import { isValid } from "../../middleware/validation.middleware.js";
import { createCouponSchema, updateCouponSchema, deleteCouponSchema } from "./coupon.validation.js";
import { createCoupon, updateCoupon, deleteCoupon, allCoupons } from "./coupon.controller.js";

const router = Router();

/**
 * @swagger
 * tags:
 *   name: Coupons
 *   description: Coupon management (CRUD)
 */

/**
 * @swagger
 * /coupons:
 *   get:
 *     summary: Get all coupons
 *     tags: [Coupons]
 *     responses:
 *       200:
 *         description: List of all coupons
 */
router.get("/", allCoupons);

/**
 * @swagger
 * /coupons:
 *   post:
 *     summary: Create a new coupon
 *     tags: [Coupons]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               discount:
 *                 type: number
 *                 minimum: 1
 *                 maximum: 1
 *               expiredAt:
 *                 type: string
 *                 format: date-time
 *             required:
 *               - discount
 *               - expiredAt
 *     responses:
 *       201:
 *         description: Coupon created successfully
 */
router.post(
  "/",
  isAuthenticated,
  isAuthorized("admin"),
  isValid(createCouponSchema),
  createCoupon
);

/**
 * @swagger
 * /coupons/{code}:
 *   patch:
 *     summary: Update a coupon
 *     tags: [Coupons]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: code
 *         schema:
 *           type: string
 *           minLength: 5
 *           maxLength: 5
 *         required: true
 *         description: Coupon code
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               discount:
 *                 type: number
 *                 minimum: 1
 *                 maximum: 1
 *               expiredAt:
 *                 type: string
 *                 format: date-time
 *             required:
 *               - code
 *     responses:
 *       200:
 *         description: Coupon updated successfully
 */
router.patch(
  "/:code",
  isAuthenticated,
  isAuthorized("admin"),
  isValid(updateCouponSchema),
  updateCoupon
);

/**
 * @swagger
 * /coupons/{code}:
 *   delete:
 *     summary: Delete a coupon
 *     tags: [Coupons]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: code
 *         schema:
 *           type: string
 *           minLength: 5
 *           maxLength: 5
 *         required: true
 *         description: Coupon code
 *     responses:
 *       200:
 *         description: Coupon deleted successfully
 */
router.delete(
  "/:code",
  isAuthenticated,
  isAuthorized("admin"),
  isValid(deleteCouponSchema),
  deleteCoupon
);

export default router;
