
const { body, param, query, validationResult } = require("express-validator");

// Validate product creation and update
const validateProduct = [
    body("name")
        .trim()
        .notEmpty()
        .withMessage("Product name is required")
        .isLength({ max: 100 })
        .withMessage("Product name must not exceed 100 characters"),

    body("description")
        .trim()
        .notEmpty()
        .withMessage("Description is required"),

    body("price")
        .isFloat({ min: 0 })
        .withMessage("Price must be a valid positive number"),

    body("category")
        .isMongoId()
        .withMessage("Valid category ID is required"),

    body("image")
        .trim()
        .isURL({ protocols: ["http", "https"], require_protocol: true })
        .withMessage("Valid image URL is required"),

    body("stock")
        .optional()
        .isInt({ min: 0 })
        .withMessage("Stock must be zero or a positive number"),

    (req, res, next) => {
        const errors = validationResult(req);

        if (!errors.isEmpty()) {
            return res.status(400).json({
                success: false,
                errors: errors.array()
            });
        }

        next();
    }
];

// Validate MongoDB product ID
const validateProductId = [
    param("id")
        .isMongoId()
        .withMessage("Invalid product ID"),

    (req, res, next) => {
        const errors = validationResult(req);

        if (!errors.isEmpty()) {
            return res.status(400).json({
                success: false,
                errors: errors.array()
            });
        }

        next();
    }
];

module.exports = {
    validateProduct,
    validateProductId
};
