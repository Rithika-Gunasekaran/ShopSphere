
const Product = require("../models/Product");

// Get all active products with filters and pagination
const getAllProducts = async (filter, sort, page, limit) => {
    const skip = (page - 1) * limit;

    const [products, totalProducts] = await Promise.all([
        Product.find(filter)
            .populate("category")
            .sort(sort)
            .skip(skip)
            .limit(limit),

        Product.countDocuments(filter)
    ]);

    return {
        products,
        totalProducts,
        totalPages: Math.ceil(totalProducts / limit),
        currentPage: page
    };
};

// Get single product
const getProduct = async (id) => {
    return await Product.findOne({
        _id: id,
        isActive: true
    }).populate("category", "name");
};

// Create product
const createNewProduct = async (productData) => {
    return await Product.create(productData);
};

// Update product
const updateExistingProduct = async (id, productData) => {
    return await Product.findByIdAndUpdate(
        id,
        productData,
        { new: true, runValidators: true }
    ).populate("category");
};

// Delete product
const deleteExistingProduct = async (id) => {
    return await Product.findByIdAndDelete(id);
};

module.exports = {
    getAllProducts,
    getProduct,
    createNewProduct,
    updateExistingProduct,
    deleteExistingProduct
};
