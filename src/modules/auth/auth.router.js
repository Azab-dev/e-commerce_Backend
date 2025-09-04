import { Router } from "express";
import { isValid } from "../../middleware/validation.middleware.js";
import {
  activateSchema,
  forgetPasswordSchema,
  loginSchema,
  registerSchema,
  resetPasswordSchema,
} from "./auth.validation.js";
import {
  activatedAccount,
  login,
  register,
  resetPassword,
  sendForgetPassword,
} from "./auth.controller.js";

const router = Router();

/**
 * @swagger
 * tags:
 *   name: Auth
 *   description: Authentication endpoints
 */

/**
 * @swagger
 * /auth/register:
 *   post:
 *     summary: Register a new user
 *     tags: [Auth]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - email
 *               - password
 *               - confirmPassword
 *             properties:
 *               userName:
 *                 type: string
 *                 example: mostafa
 *               email:
 *                 type: string
 *                 example: user@example.com
 *               password:
 *                 type: string
 *                 example: Password123!
 *               confirmPassword:
 *                 type: string
 *                 example: Password123!
 *     responses:
 *       201:
 *         description: User registered successfully
 *       400:
 *         description: Validation error
 */
router.post("/register", isValid(registerSchema), register);

/**
 * @swagger
 * /auth/confirmEmail/{activationCode}:
 *   get:
 *     summary: Activate user account
 *     tags: [Auth]
 *     parameters:
 *       - in: path
 *         name: activationCode
 *         required: true
 *         schema:
 *           type: string
 *         description: Activation code sent by email
 *     responses:
 *       200:
 *         description: Account activated successfully
 */
router.get(
  "/confirmEmail/:activationCode",
  isValid(activateSchema),
  activatedAccount
);

/**
 * @swagger
 * /auth/login:
 *   post:
 *     summary: User login
 *     tags: [Auth]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               email:
 *                 type: string
 *                 example: mostafa@example.com
 *               password:
 *                 type: string
 *                 example: 123456
 *     responses:
 *       200:
 *         description: Login successful
 */
router.post("/login", isValid(loginSchema), login);

/**
 * @swagger
 * /auth/forgetPassword:
 *   patch:
 *     summary: Send password reset code to email
 *     tags: [Auth]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               email:
 *                 type: string
 *                 example: mostafa@example.com
 *     responses:
 *       200:
 *         description: Reset code sent to email
 */
router.patch(
  "/forgetPassword",
  isValid(forgetPasswordSchema),
  sendForgetPassword
);

/**
 * @swagger
 * /auth/resetPassword:
 *   patch:
 *     summary: Reset user password
 *     tags: [Auth]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               email:
 *                 type: string
 *                 example: mostafa@example.com
 *               newPassword:
 *                 type: string
 *                 example: 654321
 *     responses:
 *       200:
 *         description: Password reset successfully
 */
router.patch("/resetPassword", isValid(resetPasswordSchema), resetPassword);

export default router;
