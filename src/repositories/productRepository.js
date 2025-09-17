const db = require("../database/memoryDatabase");

function createProduct(product) {
  db.products.push(product);
  return product;
}

function getAllProducts() {
  return db.products;
}

function updateProductById(id, product) {
  let index = db.products.findIndex((product) => product.id == id);

  if (index === -1) return null;

  db.products[index] = product;
  return product;
}

function findById(id) {
  const productFound = db.products.find((product) => product.id == id);
  if (!productFound) return null;
  return productFound;
}

function deleteProductById(id) {
  let index = db.products.findIndex((product) => product.id == id);

  if (index === -1) return false;

  db.products.splice(index, 1);
  return true;
}

function getProductByName(name) {
  return db.products.filter((product) =>
    product.name.toLowerCase().includes(name.toLowerCase())
  );
}

function getProductByCategory(category) {
  return db.products.filter((product) =>
    product.category.toLowerCase().includes(category.toLowerCase())
  );
}

function getProductByPrice(price) {
  return db.products.filter((product) => product.price == price);
}

function getProductByStock(stock) {
  return db.products.filter((product) => product.stock == stock);
}

module.exports = {
  createProduct,
  getAllProducts,
  updateProductById,
  deleteProductById,
  getProductByName,
  getProductByCategory,
  getProductByPrice,
  getProductByStock,
  findById,
};
