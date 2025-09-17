const {
  createProductService,
  getAllProductsService,
  updateProductByIdService,
  deleteProductByIdService,
  getProductByNameService,
  getProductByCategoryService,
  getProductByPriceService,
  getProductByStockService,
} = require("../services/productService");

function createProductController(request, response) {
  try {
    const { name, category, price, stock } = request.body;

    if (!name || !category || !price || !stock) {
      return response.status(400).json({ message: "All fields are required." });
    }

    let newProduct = createProductService(name, category, price, stock);

    return response.status(201).json(newProduct);
  } catch (error) {
    return response.status(500).json({ message: "Error creating product." });
  }
}

function getAllProductsController(request, response) {
  try {
    let products = getAllProductsService();
    return response.status(200).json(products);
  } catch (error) {
    return response.status(500).json({ message: "Error listing products." });
  }
}

function updateProductByIdController(request, response) {
  try {
    const { id } = request.params;

    if (!id) {
      return response.status(400).json({ message: "The id is required." });
    }

    const { name, category, price, stock } = request.body;

    let updatedProduct = updateProductByIdService(
      id,
      name,
      category,
      price,
      stock
    );

    if (!updatedProduct) {
      return response.status(404).json({ message: "Product not found." });
    }

    return response.status(200).json(updatedProduct);
  } catch (error) {
    return response.status(500).json({ message: "Error updating product." });
  }
}

function deleteProductByIdController(request, response) {
  try {
    const { id } = request.params;

    if (!id) {
      return response.status(400).json({ message: "The id is required." });
    }

    let deletedProduct = deleteProductByIdService(id);

    if (!deletedProduct) {
      return response.status(404).json({ message: "Product not found." });
    }

    return response.status(204).end();
  } catch (error) {
    return response.status(500).json({ message: "Error deleting product." });
  }
}

function searchProductController(request, response) {
  try {
    const { name, category, price, stock } = request.query;

    if (name) {
      return response.status(200).json(getProductByNameService(name));
    }

    if (category) {
      return response.status(200).json(getProductByCategoryService(category));
    }

    if (price) {
      return response.status(200).json(getProductByPriceService(price));
    }

    if (stock) {
      return response.status(200).json(getProductByStockService(stock));
    }

    return response
      .status(400)
      .json({ message: "No search parameters were valid." });
  } catch (error) {
    return response.status(500).json({ message: "Error searching products." });
  }
}

module.exports = {
  createProductController,
  getAllProductsController,
  updateProductByIdController,
  deleteProductByIdController,
  searchProductController,
};
