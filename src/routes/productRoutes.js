const express = require("express");

const {
  createProductController,
  getAllProductsController,
  updateProductByIdController,
  deleteProductByIdController,
  searchProductController,
} = require("../controllers/productController");

const router = express.Router();

router.post("/products", createProductController);
router.get("/products", getAllProductsController);
router.put("/products/:id", updateProductByIdController);
router.delete("/products/:id", deleteProductByIdController);

router.get("/products/search", searchProductController);

module.exports = router;
