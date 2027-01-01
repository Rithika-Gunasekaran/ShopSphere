
const express = require("express");

const router = express.Router();

const {
    getProducts,
    getProductById,
    createProduct,
    updateProduct,
    deleteProduct
} = require("../controllers/productController");

const {
    validateProduct,
    validateProductId
} = require("../middleware/productValidator");

// GET all products
router.get("/", getProducts);

// GET single product
router.get("/:id", validateProductId, getProductById);

// CREATE product
router.post("/", validateProduct, createProduct);

// UPDATE product
router.put("/:id", validateProductId, validateProduct, updateProduct);

// DELETE product
router.delete("/:id", validateProductId, deleteProduct);

module.exports = router;
