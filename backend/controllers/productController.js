
const Product = require("../models/Product");
const Category = require("../models/Category");

// Escape special regex characters in search input
const escapeRegex = (value) =>
    value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

// GET ALL PRODUCTS
// GET /api/products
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

        // Search by product name
        if (search) {
            filter.name = {
                $regex: escapeRegex(search.trim()),
                $options: "i"
            };
        }

        // Filter by category
        if (category) {
            if (!/^[0-9a-fA-F]{24}$/.test(category)) {
                return res.status(400).json({
                    success: false,
                    message: "Invalid category ID"
                });
            }

            filter.category = category;
        }

        // Price filtering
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

        // Sorting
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

        // Pagination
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

        const skip = (currentPage - 1) * perPage;

        const totalProducts = await Product.countDocuments(filter);

        const products = await Product.find(filter)
            .populate("category", "name")
            .sort(sortOptions[sort])
            .skip(skip)
            .limit(perPage);

        res.status(200).json({
            success: true,
            totalProducts,
            currentPage,
            totalPages: Math.ceil(totalProducts / perPage),
            products
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// GET SINGLE PRODUCT
// GET /api/products/:id
const getProductById = async (req, res) => {
    try {
        const product = await Product.findOne({
            _id: req.params.id,
            isActive: true
        }).populate("category", "name");

        if (!product) {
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
// POST /api/products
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

        if (
            !name ||
            !description ||
            price === undefined ||
            !category ||
            !image
        ) {
            return res.status(400).json({
                success: false,
                message: "Please provide all required product fields"
            });
        }

        const categoryExists = await Category.findById(category);

        if (!categoryExists) {
            return res.status(404).json({
                success: false,
                message: "Category not found"
            });
        }

        const product = await Product.create({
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
// PUT /api/products/:id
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

        const product = await Product.findByIdAndUpdate(
            req.params.id,
            updates,
            {
                new: true,
                runValidators: true
            }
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
// DELETE /api/products/:id
const deleteProduct = async (req, res) => {
    try {
        const product = await Product.findByIdAndDelete(req.params.id);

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
