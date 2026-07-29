const router = require("express").Router();
const categoryController = require("../controllers/categoryController");

/**
 * @swagger
 * tags:
 *   name: Categories
 *   description: Category hierarchy management
 */

/**
 * @swagger
 * /api/categories:
 *   get:
 *     summary: Get all categories (Tree View)
 *     description: Grabs all categories along with their nested sub-divisions.
 *     tags: [Categories]
 *     responses:
 *       200:
 *         description: Categories retrieved successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               example:
 *                 status: "success"
 *                 message: "Categories retrieved successfully"
 *                 data:
 *                   - id: 1
 *                     category_name: "Restaurants"
 *                     level: 1
 *                     sub_divisions:
 *                       - id: 101
 *                         category_name: "Italian"
 *                         level: 2
 *                         sub_divisions:
 *                           - id: 1001
 *                             category_name: "Pizza & Pasta"
 *                             level: 3
 *                             sub_divisions: []
 *       500:
 *         description: Internal Server Error
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               example:
 *                 status: "error"
 *                 message: "Failed to fetch categories due to a database error."
 */
router.get("/", categoryController.getAllCategories);

/**
 * @swagger
 * /api/categories/newly-listed:
 *   get:
 *     summary: Get Newly Listed Categories
 *     description: Grabs the categories that were recently added to the platform.
 *     tags: [Categories]
 *     responses:
 *       200:
 *         description: Newly listed categories retrieved
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               example:
 *                 status: "success"
 *                 message: "Newly listed categories retrieved"
 *                 data:
 *                   - id: 105
 *                     category_name: "Glamping & Cabins"
 *                     created_at: "2026-07-01T10:00:00Z"
 *       500:
 *         description: Internal Server Error
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               example:
 *                 status: "error"
 *                 message: "Could not load newly listed categories."
 */
router.get("/newly-listed", categoryController.getNewlyListedCategories);
module.exports = router;
