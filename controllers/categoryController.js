const Category = require("../models/Category");

// ─────────────────────────────────────────────
// GET /api/categories
// Get all categories in a nested tree view
// ─────────────────────────────────────────────
exports.getAllCategories = async (req, res) => {
    try {
        const categories = await Category.getAll();
        const tree = Category.buildTree(categories);

        return res.status(200).json({
            status: "success",
            message: "Categories retrieved successfully",
            data: tree
        });
    } catch (err) {
        console.error("Get Categories Error:", err);
        return res.status(500).json({
            status: "error",
            message: "Failed to fetch categories due to a database error."
        });
    }
};

exports.getNewlyListedCategories = async (req, res) => {
    try {
        const limit = req.query.limit || 10;
        const newlyListed = await Category.getNewlyListed({ limit });

        return res.status(200).json({
            status: "success",
            message: "Newly listed categories retrieved",
            data: newlyListed
        });
    } catch (err) {
        console.error("Get Newly Listed Categories Error:", err);
        return res.status(500).json({
            status: "error",
            message: "Could not load newly listed categories."
        });
    }
};
