import { Router } from "express";
import { isAuthenticated } from "../../middleware/authentication.middleware.js";
import { isAuthorized } from "../../middleware/authorization.middleware.js";
import { isValid } from "../../middleware/validation.middleware.js";
import { fileUpload } from "../../utils/multer.js";
import {
  createSubCategorySchema,
  deleteSubCategorySchema,
  updateSubCategorySchema,
} from "./subCategory.validation.js";
import {
  createSubCategory,
  deleteSubCategory,
  updateSubCategory,
  allSubCategories,
} from "./subCategory.controller.js";

const router = Router({ mergeParams: true }); // نسمح بتمرير categoryId من الباث

/**
 * @swagger
 * tags:
 *   name: SubCategories
 *   description: SubCategory management (CRUD)
 */

/**
 * @swagger
 * /api/v1/category/{categoryId}/subCategory:
 *   post:
 *     summary: Create a new subcategory
 *     description: Only admins can create subcategories inside a specific category.
 *     tags: [SubCategories]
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
 *               - username
 *             properties:
 *               username:
 *                 type: string
 *                 example: "Mobiles"
 *               subCategory:
 *                 type: string
 *                 format: binary
 *     responses:
 *       201:
 *         description: Subcategory created successfully
 *       400:
 *         description: Validation error
 */
router.post(
  "/",
  isAuthenticated,
  isAuthorized("admin"),
  fileUpload().single("subCategory"),
  isValid(createSubCategorySchema),
  createSubCategory
);

/**
 * @swagger
 * /api/v1/category/{categoryId}/subCategory/{subCategoryId}:
 *   patch:
 *     summary: Update an existing subcategory
 *     description: Only admins can update subcategories.
 *     tags: [SubCategories]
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
 *         name: subCategoryId
 *         required: true
 *         schema:
 *           type: string
 *         description: Subcategory ID
 *     requestBody:
 *       required: true
 *       content:
 *         multipart/form-data:
 *           schema:
 *             type: object
 *             properties:
 *               username:
 *                 type: string
 *                 example: "Smartphones"
 *               subCategory:
 *                 type: string
 *                 format: binary
 *     responses:
 *       200:
 *         description: Subcategory updated successfully
 *       404:
 *         description: Subcategory not found
 */
router.patch(
  "/:subCategoryId",
  isAuthenticated,
  isAuthorized("admin"),
  fileUpload().single("subCategory"),
  isValid(updateSubCategorySchema),
  updateSubCategory
);

/**
 * @swagger
 * /api/v1/category/{categoryId}/subCategory/{subCategoryId}:
 *   delete:
 *     summary: Delete a subcategory
 *     description: Only admins can delete subcategories.
 *     tags: [SubCategories]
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
 *         name: subCategoryId
 *         required: true
 *         schema:
 *           type: string
 *         description: Subcategory ID
 *     responses:
 *       200:
 *         description: Subcategory deleted successfully
 *       404:
 *         description: Subcategory not found
 */
router.delete(
  "/:subCategoryId",
  isAuthenticated,
  isAuthorized("admin"),
  isValid(deleteSubCategorySchema),
  deleteSubCategory
);

/**
 * @swagger
 * /api/v1/category/{categoryId}/subCategory:
 *   get:
 *     summary: Get all subcategories of a category
 *     tags: [SubCategories]
 *     parameters:
 *       - in: path
 *         name: categoryId
 *         required: true
 *         schema:
 *           type: string
 *         description: Parent Category ID
 *     responses:
 *       200:
 *         description: Returns a list of subcategories
 */
router.get("/", allSubCategories);

export default router;
