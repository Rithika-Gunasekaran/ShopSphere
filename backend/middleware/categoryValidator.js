
const { body, param, validationResult } = require("express-validator");

const validateCategory = [
    body("name")
        .trim()
        .notEmpty()
        .withMessage("Category name is required")
        .isLength({ max: 50 })
        .withMessage("Category name must not exceed 50 characters"),

    body("description")
        .optional()
        .trim()
        .isLength({ max: 300 })
        .withMessage("Description must not exceed 300 characters"),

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

const validateCategoryId = [
    param("id")
        .isMongoId()
        .withMessage("Invalid category ID"),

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
    validateCategory,
    validateCategoryId
};
