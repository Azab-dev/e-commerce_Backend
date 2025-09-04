import { Router } from "express";
import { isValid } from "../../middleware/validation.middleware.js";
import {
  createBrandSchema,
  deleteBrandSchema,
  updateBrandSchema,
} from "./brand.validation.js";
import { isAuthenticated } from "../../middleware/authentication.middleware.js";
import { isAuthorized } from "../../middleware/authorization.middleware.js";
import { fileUpload } from "../../utils/multer.js";
import {
  createBrand,
  deleteBrand,
  updateBrand,
  allBrands,
} from "./brand.controller.js";

const router = Router();

/**
 * @swagger
 * tags:
 *   name: Brands
 *   description: Brand management (CRUD)
 */

/**
 * @swagger
 * /brands:
 *   post:
 *     summary: Create a new brand
 *     tags: [Brands]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         multipart/form-data:
 *           schema:
 *             type: object
 *             required:
 *               - name
 *             properties:
 *               name:
 *                 type: string
 *                 example: "Apple"
 *               createdBy:
 *                 type: string
 *                 example: "64f1cfe4b123abc9876def00"
 *               BrandImage:
 *                 type: string
 *                 format: binary
 *     responses:
 *       201:
 *         description: Brand created successfully
 *       400:
 *         description: Validation error
 */
router.post(
  "/",
  isAuthenticated,
  isAuthorized("admin"),
  fileUpload().single("BrandImage"),
  isValid(createBrandSchema),
  createBrand
);

/**
 * @swagger
 * /brands/{brandId}:
 *   patch:
 *     summary: Update an existing brand
 *     tags: [Brands]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: brandId
 *         required: true
 *         schema:
 *           type: string
 *         description: Brand ID (for routing only)
 *     requestBody:
 *       required: true
 *       content:
 *         multipart/form-data:
 *           schema:
 *             type: object
 *             required:
 *               - brandId
 *               - name
 *             properties:
 *               brandId:
 *                 type: string
 *                 example: "64f1cfe4b123abc9876def00"
 *               name:
 *                 type: string
 *                 example: "Samsung"
 *               BrandImage:
 *                 type: string
 *                 format: binary
 *     responses:
 *       200:
 *         description: Brand updated successfully
 *       400:
 *         description: Validation error
 *       404:
 *         description: Brand not found
 */
router.patch(
  "/:brandId",
  isAuthenticated,
  isAuthorized("admin"),
  fileUpload().single("BrandImage"),
  isValid(updateBrandSchema),
  updateBrand
);

/**
 * @swagger
 * /brands/{brandId}:
 *   delete:
 *     summary: Delete a brand
 *     tags: [Brands]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: brandId
 *         required: true
 *         schema:
 *           type: string
 *         description: Brand ID (for routing only)
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - brandId
 *             properties:
 *               brandId:
 *                 type: string
 *                 example: "64f1cfe4b123abc9876def00"
 *     responses:
 *       200:
 *         description: Brand deleted successfully
 *       400:
 *         description: Validation error
 *       404:
 *         description: Brand not found
 */
router.delete(
  "/:brandId",
  isAuthenticated,
  isAuthorized("admin"),
  isValid(deleteBrandSchema),
  deleteBrand
);

/**
 * @swagger
 * /brands:
 *   get:
 *     summary: Get all brands
 *     tags: [Brands]
 *     responses:
 *       200:
 *         description: Returns a list of brands
 */
router.get("/", allBrands);

export default router;
