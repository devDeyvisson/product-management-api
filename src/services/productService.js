const {
  createProduct,
  updateProductById,
  getAllProducts,
  deleteProductById,
  findById,
  getProductByName,
  getProductByCategory,
  getProductByPrice,
  getProductByStock,
} = require("../repositories/productRepository");

function createProductService(name, category, price, stock) {
  let product = {
    id: Date.now().toString(),
    name: name,
    category: category,
    price: price,
    stock: stock,
  };

  return createProduct(product);
}

function getAllProductsService() {
  return getAllProducts();
}

function updateProductByIdService(id, name, category, price, stock) {
  let productFound = findById(id);

  if (!productFound) return null;

  productFound.name = name || productFound.name;
  productFound.category = category || productFound.category;
  productFound.price = price || productFound.price;
  productFound.stock = stock || productFound.stock;

  return updateProductById(id, productFound);
}

function deleteProductByIdService(id) {
  return deleteProductById(id);
}

function getProductByNameService(name) {
  return getProductByName(name);
}

function getProductByCategoryService(category) {
  return getProductByCategory(category);
}

function getProductByPriceService(price) {
  return getProductByPrice(price);
}

function getProductByStockService(stock) {
  return getProductByStock(stock);
}

module.exports = {
  createProductService,
  getAllProductsService,
  updateProductByIdService,
  deleteProductByIdService,
  getProductByNameService,
  getProductByCategoryService,
  getProductByPriceService,
  getProductByStockService,
};
