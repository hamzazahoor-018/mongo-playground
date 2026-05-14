const Product = require("../models/Product");

exports.createProduct = async (req, res) => {
  const product = await Product.create({
    title: req.body.title,
    price: req.body.price,
    stock: req.body.stock,
    category: req.body.category,
    sku: req.body.sku,
  });

  res.status(201).json({ success: true, data: product });
};

exports.getProducts = async (req, res) => {
  const products = await Product.find().sort({ createdAt: -1 });
  res.json({ success: true, count: products.length, data: products });
};

exports.getProductById = async (req, res) => {
  const product = await Product.findById(req.params.id);

  if (!product) {
    return res.status(404).json({ success: false, message: "Product not found" });
  }

  res.json({ success: true, data: product });
};

exports.getProductsByCategory = async (req, res) => {
  const products = await Product.find({ category: req.params.category });
  res.json({ success: true, count: products.length, data: products });
};

exports.getProductsGreaterThanPrice = async (req, res) => {
  const price = Number(req.params.price);
  const products = await Product.find({ price: { $gt: price } });
  res.json({ success: true, count: products.length, data: products });
};

exports.getProductsInPriceRange = async (req, res) => {
  const min = Number(req.query.min ?? 0);
  const max = Number(req.query.max ?? Number.MAX_SAFE_INTEGER);

  const products = await Product.find({
    price: { $gte: min, $lte: max },
  });

  res.json({ success: true, count: products.length, data: products });
};

exports.getProductsExcludingCategory = async (req, res) => {
  const products = await Product.find({ category: { $ne: req.params.category } });
  res.json({ success: true, count: products.length, data: products });
};

exports.getProductsByMultipleCategories = async (req, res) => {
  const products = await Product.find({
    category: { $in: ["mobile", "laptop", "audio"] },
  });

  res.json({ success: true, count: products.length, data: products });
};

exports.getSortedProducts = async (req, res) => {
  const products = await Product.find().sort({ price: -1 });
  res.json({ success: true, count: products.length, data: products });
};

exports.updateProduct = async (req, res) => {
  const updatedProduct = await Product.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
    runValidators: true,
  });

  if (!updatedProduct) {
    return res.status(404).json({ success: false, message: "Product not found" });
  }

  res.json({ success: true, data: updatedProduct });
};

exports.deleteProduct = async (req, res) => {
  const deletedProduct = await Product.findByIdAndDelete(req.params.id);

  if (!deletedProduct) {
    return res.status(404).json({ success: false, message: "Product not found" });
  }

  res.json({ success: true, message: "Product deleted", data: deletedProduct });
};