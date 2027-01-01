
const Category = require("../models/Category");
const Product = require("../models/Product");

// Get all categories
const getAllCategories = async () => {
    return await Category.find().sort({ name: 1 });
};

// Create category
const createNewCategory = async (categoryData) => {
    return await Category.create(categoryData);
};

// Update category
const updateExistingCategory = async (id, categoryData) => {
    return await Category.findByIdAndUpdate(
        id,
        categoryData,
        {
            new: true,
            runValidators: true
        }
    );
};

// Delete category only when no products use it
const deleteExistingCategory = async (id) => {
    const category = await Category.findById(id);

    if (!category) {
        return { notFound: true };
    }

    const productExists = await Product.exists({
        category: id
    });

    if (productExists) {
        return { hasProducts: true };
    }

    await Category.findByIdAndDelete(id);

    return { deleted: true };
};

module.exports = {
    getAllCategories,
    createNewCategory,
    updateExistingCategory,
    deleteExistingCategory
};
