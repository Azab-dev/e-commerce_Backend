import { Router } from "express";
import { isAuthenticated } from "../../middleware/authentication.middleware.js";
import { isAuthorized } from "../../middleware/authorization.middleware.js";
import { fileUpload } from "../../utils/multer.js";
import { isValid } from "../../middleware/validation.middleware.js";
import {
  createProduct,
  deleteProduct,
  allProducts,
  singleProduct,
} from "../product/product.controller.js";
import {
  createProductSchema,
  deleteProductSchema,
} from "./product.validation.js";

const router = Router({ mergeParams: true }); // نسمح بتمرير categoryId من الباث

/**
 * @swagger
 * tags:
 *   name: Products
 *   description: Product management (CRUD)
 */

/**
 * @swagger
 * /api/v1/category/{categoryId}/product:
 *   post:
 *     summary: Create a new product
 *     description: Only admins can create products under a specific category.
 *     tags: [Products]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: categoryId
 *         required: true
 *         schema:
 *           type: string
 *         description: Parent Category ID
 *     requestBody:
 *       required: true
 *       content:
 *         multipart/form-data:
 *           schema:
 *             type: object
 *             required:
 *               - name
 *               - price
 *               - availableItems
 *             properties:
 *               name:
 *                 type: string
 *                 example: "MacBook Pro"
 *               description:
 *                 type: string
 *                 example: "High performance laptop"
 *               availableItems:
 *                 type: number
 *                 example: 10
 *               price:
 *                 type: number
 *                 example: 2500
 *               discount:
 *                 type: number
 *                 example: 15
 *               subCategory:
 *                 type: string
 *                 example: "64f1cfe4b123abc9876def11"
 *               brand:
 *                 type: string
 *                 example: "64f1cfe4b123abc9876def22"
 *               defaultImage:
 *                 type: string
 *                 format: binary
 *               subdefaultImage:
 *                 type: array
 *                 items:
 *                   type: string
 *                   format: binary
 *     responses:
 *       201:
 *         description: Product created successfully
 *       400:
 *         description: Validation error
 */
router.post(
  "/",
  isAuthenticated,
  isAuthorized("admin"),
  fileUpload().fields([
    { name: "defaultImage", maxCount: 1 },
    { name: "subdefaultImage", maxCount: 3 },
  ]),
  isValid(createProductSchema),
  createProduct
);

/**
 * @swagger
 * /api/v1/category/{categoryId}/product/{productId}:
 *   delete:
 *     summary: Delete a product
 *     description: Only admins can delete products.
 *     tags: [Products]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: categoryId
 *         required: true
 *         schema:
 *           type: string
 *         description: Parent Category ID
 *       - in: path
 *         name: productId
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Product deleted successfully
 *       404:
 *         description: Product not found
 */
router.delete(
  "/:productId",
  isAuthenticated,
  isAuthorized("admin"),
  isValid(deleteProductSchema),
  deleteProduct
);

/**
 * @swagger
 * /api/v1/category/{categoryId}/product:
 *   get:
 *     summary: Get all products under a category
 *     tags: [Products]
 *     parameters:
 *       - in: path
 *         name: categoryId
 *         required: true
 *         schema:
 *           type: string
 *         description: Parent Category ID
 *     responses:
 *       200:
 *         description: List of products
 */
router.get("/", allProducts);

/**
 * @swagger
 * /api/v1/category/{categoryId}/product/single/{productId}:
 *   get:
 *     summary: Get a single product by ID
 *     tags: [Products]
 *     parameters:
 *       - in: path
 *         name: categoryId
 *         required: true
 *         schema:
 *           type: string
 *       - in: path
 *         name: productId
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Product details
 *       404:
 *         description: Product not found
 */
router.get(
  "/single/:productId",
  isValid(deleteProductSchema),
  singleProduct
);

export default router;
