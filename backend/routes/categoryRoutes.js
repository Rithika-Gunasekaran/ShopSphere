
const express = require("express");

const router = express.Router();

const {
    getCategories,
    createCategory,
    updateCategory,
    deleteCategory
} = require("../controllers/categoryController");

const {
    validateCategory,
    validateCategoryId
} = require("../middleware/categoryValidator");

// GET all categories
router.get("/", getCategories);

// CREATE category
router.post("/", validateCategory, createCategory);

// UPDATE category
router.put("/:id", validateCategoryId, validateCategory, updateCategory);

// DELETE category
router.delete("/:id", validateCategoryId, deleteCategory);

module.exports = router;
