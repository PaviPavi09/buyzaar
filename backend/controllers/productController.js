import express from 'express';
import Product from "../models/Product.js";
import { protect, adminOnly } from "../middleware/authMiddleware.js";

const router = express.Router();

// GET /api/products?keyword=&category=&min=&max=&color=&page=
export const getProducts = async (req, res) => {
  const { keyword, category, min, max, color, page = 1, limit = 20 } = req.query;
  const query = {};

  if (keyword) query.name = { $regex: keyword, $options: "i" };
  if (category) query.category = category;
  if (color) query.color = color;
  if (min || max) query.price = {};
  if (min) query.price.$gte = Number(min);
  if (max) query.price.$lte = Number(max);

  const skip = (page - 1) * limit;
  const products = await Product.find(query).skip(skip).limit(Number(limit));
  const count = await Product.countDocuments(query);
  res.json({ products, total: count, page: Number(page), pages: Math.ceil(count/limit) });
};

export const getProductById = async (req, res) => {
  const product = await Product.findById(req.params.id);
  if (product) res.json(product);
  else res.status(404).json({ message: "Product not found" });
};

export const createProduct = async (req, res) => {
  const p = new Product(req.body);
  const saved = await p.save();
  res.status(201).json(saved);
};

export const updateProduct = async (req, res) => {
  const product = await Product.findById(req.params.id);
  if (!product) return res.status(404).json({ message: "Not found" });
  Object.assign(product, req.body);
  const updated = await product.save();
  res.json(updated);
};

export const deleteProduct = async (req, res) => {
  await Product.findByIdAndDelete(req.params.id);
  res.json({ message: "Product removed" });
};

// Add review
export const addReview = async (req, res) => {
  const { rating, comment } = req.body;
  const product = await Product.findById(req.params.id);
  if (!product) return res.status(404).json({ message: "Not found" });

  const existing = product.reviews.find(r => r.user.toString() === req.user._id.toString());
  if (existing) return res.status(400).json({ message: "Review already added" });

  product.reviews.push({ user: req.user._id, name: req.user.name, rating, comment });
  product.numReviews = product.reviews.length;
  product.rating = product.reviews.reduce((a,b) => a + b.rating, 0) / product.reviews.length;
  await product.save();
  res.status(201).json({ message: "Review added" });
};

router.post("/", protect, adminOnly, createProduct);

export default router;
