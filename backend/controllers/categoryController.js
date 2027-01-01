
const {
    getAllCategories,
    createNewCategory,
    updateExistingCategory,
    deleteExistingCategory
} = require("../services/categoryService");

// GET ALL CATEGORIES
const getCategories = async (req, res) => {
    try {
        const categories = await getAllCategories();

        res.status(200).json({
            success: true,
            count: categories.length,
            categories
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// CREATE CATEGORY
const createCategory = async (req, res) => {
    try {
        const { name, description } = req.body;

        const category = await createNewCategory({
            name: name.trim(),
            description
        });

        res.status(201).json({
            success: true,
            message: "Category created successfully",
            category
        });

    } catch (error) {
        res.status(error.code === 11000 ? 409 : 400).json({
            success: false,
            message: error.code === 11000
                ? "Category already exists"
                : error.message
        });
    }
};

// UPDATE CATEGORY
const updateCategory = async (req, res) => {
    try {
        const allowedFields = ["name", "description"];
        const updates = {};

        for (const field of allowedFields) {
            if (req.body[field] !== undefined) {
                updates[field] = req.body[field];
            }
        }

        if (Object.keys(updates).length === 0) {
            return res.status(400).json({
                success: false,
                message: "No valid fields provided"
            });
        }

        if (updates.name !== undefined) {
            updates.name = updates.name.trim();
        }

        const category = await updateExistingCategory(
            req.params.id,
            updates
        );

        if (!category) {
            return res.status(404).json({
                success: false,
                message: "Category not found"
            });
        }

        res.status(200).json({
            success: true,
            message: "Category updated successfully",
            category
        });

    } catch (error) {
        res.status(error.code === 11000 ? 409 : 400).json({
            success: false,
            message: error.code === 11000
                ? "Category already exists"
                : error.message
        });
    }
};

// DELETE CATEGORY
const deleteCategory = async (req, res) => {
    try {
        const result = await deleteExistingCategory(req.params.id);

        if (result.notFound) {
            return res.status(404).json({
                success: false,
                message: "Category not found"
            });
        }

        if (result.hasProducts) {
            return res.status(409).json({
                success: false,
                message: "Cannot delete category because products are using it"
            });
        }

        res.status(200).json({
            success: true,
            message: "Category deleted successfully"
        });

    } catch (error) {
        res.status(400).json({
            success: false,
            message: error.message
        });
    }
};

module.exports = {
    getCategories,
    createCategory,
    updateCategory,
    deleteCategory
};
