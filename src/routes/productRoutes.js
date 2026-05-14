const express = require("express");

const productController = require("../controllers/productController");

const router = express.Router();

router.post("/", productController.createProduct);
router.get("/", productController.getProducts);
router.get("/sorted", productController.getSortedProducts);
router.get("/categories", productController.getProductsByMultipleCategories);
router.get("/category/:category", productController.getProductsByCategory);
router.get("/price/gt/:price", productController.getProductsGreaterThanPrice);
router.get("/price/range", productController.getProductsInPriceRange);
router.get("/exclude/:category", productController.getProductsExcludingCategory);
router.get("/:id", productController.getProductById);
router.patch("/:id", productController.updateProduct);
router.delete("/:id", productController.deleteProduct);

module.exports = router;