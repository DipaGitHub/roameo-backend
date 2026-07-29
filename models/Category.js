const pool = require("../config/db");

class Category {
    static async create(categoryData) {
        const { category_name, parent_id, level, image_url } = categoryData;
        const [result] = await pool.query(
            `INSERT INTO categories (category_name, parent_id, level, image_url)
             VALUES (?, ?, ?, ?)`,
            [category_name, parent_id || null, level || 1, image_url || null]
        );
        return {
            id: result.insertId,
            category_name,
            parent_id: parent_id || null,
            level: level || 1
        };
    }

    static async getAll() {
        const [rows] = await pool.query(
            `SELECT id, category_name, parent_id, level, image_url, display_order
             FROM categories 
             WHERE is_active = 1 
             ORDER BY level ASC, display_order ASC, category_name ASC`
        );
        return rows;
    }

    // Helper to build the 3-level tree using sub_divisions
    static buildTree(categories) {
        const categoryMap = new Map();
        const rootCategories = [];

        // First pass: create mapping and initialize sub_divisions array
        categories.forEach(cat => {
            categoryMap.set(cat.id, { ...cat, sub_divisions: [] });
        });

        // Second pass: attach children to parents
        categories.forEach(cat => {
            const mappedCat = categoryMap.get(cat.id);
            if (cat.parent_id === null) {
                // It's a top-level category (level 1)
                rootCategories.push(mappedCat);
            } else {
                // It's a sub-category, attach to parent
                const parent = categoryMap.get(cat.parent_id);
                if (parent) {
                    parent.sub_divisions.push(mappedCat);
                }
            }
        });

        return rootCategories;
    }

    static async getNewlyListed({ limit = 10 }) {
        const [rows] = await pool.query(
            `SELECT id, category_name, created_at
             FROM categories
             WHERE is_active = 1
             ORDER BY created_at DESC
             LIMIT ?`,
            [Number(limit)]
        );
        return rows;
    }
}

module.exports = Category;
