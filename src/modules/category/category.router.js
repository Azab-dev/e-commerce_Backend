import { Router } from "express";
import { isValid } from "../../middleware/validation.middleware.js";
import { createCategorySchema, deleteCategorySchema, updateCategorySchema } from "./category.validation.js";
import { createCategory, deleteCategory, updateCategory, allCategories } from "./category.controller.js";
import { isAuthenticated } from "../../middleware/authentication.middleware.js";
import { isAuthorized } from "../../middleware/authorization.middleware.js";
import { fileUpload } from "../../utils/multer.js";
import subCategoryRouter from "../subCategory/subCategory.router.js";
import productRouter from "../product/product.router.js";

const router = Router();

/**
 * @swagger
 * tags:
 *   name: Categories
 *   description: Category management (CRUD)
 */

/**
 * @swagger
 * /api/categories:
 *   get:
 *     summary: Get all categories
 *     tags: [Categories]
 *     responses:
 *       200:
 *         description: List of categories
 */
router.get("/", allCategories);

//subCategory
router.use("/:categoryId/subCategory", subCategoryRouter)
//product
router.use("/:categoryId/product", productRouter)

/**
 * @swagger
 * /api/categories/createCategory:
 *   post:
 *     summary: Create a new category
 *     tags: [Categories]
 *     requestBody:
 *       required: true
 *       content:
 *         multipart/form-data:
 *           schema:
 *             type: object
 *             required:
 *               - name
 *               - categoryImage
 *             properties:
 *               name:
 *                 type: string
 *                 example: Electronics
 *               createdBy:
 *                 type: string
 *                 description: MongoDB ObjectId of user who created it
 *                 example: 64f92b4e1fabc1234567890a
 *               categoryImage:
 *                 type: string
 *                 format: binary
 *     responses:
 *       201:
 *         description: Category created successfully
 *       400:
 *         description: Validation error
 */
router.post(
  "/createCategory",
  isAuthenticated,
  isAuthorized("admin"),
  fileUpload().single("categoryImage"),
  isValid(createCategorySchema),
  createCategory
);

/**
 * @swagger
 * /api/categories/{categoryId}:
 *   patch:
 *     summary: Update an existing category
 *     tags: [Categories]
 *     parameters:
 *       - in: path
 *         name: categoryId
 *         required: true
 *         schema:
 *           type: string
 *         description: MongoDB ObjectId of the category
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
 *                 example: Updated Electronics
 *               categoryImage:
 *                 type: string
 *                 format: binary
 *     responses:
 *       200:
 *         description: Category updated successfully
 *       404:
 *         description: Category not found
 */
router.patch(
  "/:categoryId",
  isAuthenticated,
  isAuthorized("admin"),
  fileUpload().single("categoryImage"),
  isValid(updateCategorySchema),
  updateCategory
);

/**
 * @swagger
 * /api/categories/{categoryId}:
 *   delete:
 *     summary: Delete a category
 *     tags: [Categories]
 *     parameters:
 *       - in: path
 *         name: categoryId
 *         required: true
 *         schema:
 *           type: string
 *         description: MongoDB ObjectId of the category
 *     responses:
 *       200:
 *         description: Category deleted successfully
 *       404:
 *         description: Category not found
 */
router.delete(
  "/:categoryId",
  isAuthenticated,
  isAuthorized("admin"),
  isValid(deleteCategorySchema),
  deleteCategory
);

export default router;
