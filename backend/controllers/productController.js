
const Category = require("../models/Category");

const {
    getAllProducts,
    getProduct,
    createNewProduct,
    updateExistingProduct,
    deleteExistingProduct
} = require("../services/productService");

// Escape special regex characters
const escapeRegex = (value) =>
    value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

// GET ALL PRODUCTS
const getProducts = async (req, res) => {
    try {
        const {
            search,
            category,
            minPrice,
            maxPrice,
            sort = "newest",
            page = 1,
            limit = 10
        } = req.query;

        const filter = { isActive: true };

        if (search) {
            filter.name = {
                $regex: escapeRegex(search.trim()),
                $options: "i"
            };
        }

        if (category) {
            if (!/^[0-9a-fA-F]{24}$/.test(category)) {
                return res.status(400).json({
                    success: false,
                    message: "Invalid category ID"
                });
            }

            filter.category = category;
        }

        if (minPrice !== undefined || maxPrice !== undefined) {
            const priceFilter = {};

            if (minPrice !== undefined) {
                priceFilter.$gte = Number(minPrice);
            }

            if (maxPrice !== undefined) {
                priceFilter.$lte = Number(maxPrice);
            }

            if (
                Object.values(priceFilter).some(
                    value => !Number.isFinite(value) || value < 0
                )
            ) {
                return res.status(400).json({
                    success: false,
                    message: "Invalid price range"
                });
            }

            if (
                priceFilter.$gte !== undefined &&
                priceFilter.$lte !== undefined &&
                priceFilter.$gte > priceFilter.$lte
            ) {
                return res.status(400).json({
                    success: false,
                    message: "Minimum price cannot exceed maximum price"
                });
            }

            filter.price = priceFilter;
        }

        const sortOptions = {
            newest: { createdAt: -1 },
            oldest: { createdAt: 1 },
            priceLow: { price: 1 },
            priceHigh: { price: -1 },
            name: { name: 1 }
        };

        if (!sortOptions[sort]) {
            return res.status(400).json({
                success: false,
                message: "Invalid sorting option"
            });
        }

        const currentPage = Number(page);
        const perPage = Number(limit);

        if (
            !Number.isInteger(currentPage) ||
            !Number.isInteger(perPage) ||
            currentPage < 1 ||
            perPage < 1 ||
            perPage > 100
        ) {
            return res.status(400).json({
                success: false,
                message: "Invalid page or limit"
            });
        }

        const result = await getAllProducts(
            filter,
            sortOptions[sort],
            currentPage,
            perPage
        );

        res.status(200).json({
            success: true,
            ...result
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// GET SINGLE PRODUCT
const getProductById = async (req, res) => {
    try {
        const product = await getProduct(req.params.id);

        if (!product || !product.isActive) {
            return res.status(404).json({
                success: false,
                message: "Product not found"
            });
        }

        res.status(200).json({
            success: true,
            product
        });

    } catch (error) {
        res.status(400).json({
            success: false,
            message: error.message
        });
    }
};

// CREATE PRODUCT
const createProduct = async (req, res) => {
    try {
        const {
            name,
            description,
            price,
            category,
            image,
            stock
        } = req.body;

        const categoryExists = await Category.findById(category);

        if (!categoryExists) {
            return res.status(404).json({
                success: false,
                message: "Category not found"
            });
        }

        const product = await createNewProduct({
            name,
            description,
            price,
            category,
            image,
            stock
        });

        res.status(201).json({
            success: true,
            message: "Product created successfully",
            product
        });

    } catch (error) {
        res.status(400).json({
            success: false,
            message: error.message
        });
    }
};

// UPDATE PRODUCT
const updateProduct = async (req, res) => {
    try {
        const allowedFields = [
            "name",
            "description",
            "price",
            "category",
            "image",
            "stock",
            "isActive"
        ];

        const updates = {};

        for (const field of allowedFields) {
            if (req.body[field] !== undefined) {
                updates[field] = req.body[field];
            }
        }

        if (Object.keys(updates).length === 0) {
            return res.status(400).json({
                success: false,
                message: "No valid fields provided for update"
            });
        }

        if (updates.category) {
            const categoryExists = await Category.findById(
                updates.category
            );

            if (!categoryExists) {
                return res.status(404).json({
                    success: false,
                    message: "Category not found"
                });
            }
        }

        const product = await updateExistingProduct(
            req.params.id,
            updates
        );

        if (!product) {
            return res.status(404).json({
                success: false,
                message: "Product not found"
            });
        }

        res.status(200).json({
            success: true,
            message: "Product updated successfully",
            product
        });

    } catch (error) {
        res.status(400).json({
            success: false,
            message: error.message
        });
    }
};

// DELETE PRODUCT
const deleteProduct = async (req, res) => {
    try {
        const product = await deleteExistingProduct(req.params.id);

        if (!product) {
            return res.status(404).json({
                success: false,
                message: "Product not found"
            });
        }

        res.status(200).json({
            success: true,
            message: "Product deleted successfully"
        });

    } catch (error) {
        res.status(400).json({
            success: false,
            message: error.message
        });
    }
};

module.exports = {
    getProducts,
    getProductById,
    createProduct,
    updateProduct,
    deleteProduct
};
