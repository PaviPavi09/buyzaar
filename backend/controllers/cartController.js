import Cart from "../models/Cart.js";
import Product from "../models/Product.js";

export const getCart = async (req, res) => {
  const cart = await Cart.findOne({ user: req.user._id }).populate("items.product");
  if (!cart) return res.json({ items: [], totalPrice: 0 });
  res.json(cart);
};

export const addToCart = async (req, res) => {
  const { productId, qty = 1 } = req.body;
  const product = await Product.findById(productId);
  if (!product) return res.status(404).json({ message: "Product not found" });

  let cart = await Cart.findOne({ user: req.user._id });
  if (!cart) cart = await Cart.create({ user: req.user._id, items: [], totalPrice: 0 });

  const itemIndex = cart.items.findIndex(i => i.product.toString() === productId);
  if (itemIndex > -1) {
    cart.items[itemIndex].qty += qty;
    cart.items[itemIndex].price = product.price;
  } else {
    cart.items.push({ product: productId, qty, price: product.price });
  }

  cart.totalPrice = cart.items.reduce((sum, i) => sum + i.qty * i.price, 0);
  await cart.save();
  res.json(cart);
};

export const updateCartItem = async (req, res) => {
  const { productId, qty } = req.body;
  const cart = await Cart.findOne({ user: req.user._id });
  if (!cart) return res.status(404).json({ message: "Cart not found" });

  const idx = cart.items.findIndex(i => i.product.toString() === productId);
  if (idx === -1) return res.status(404).json({ message: "Item not in cart" });

  cart.items[idx].qty = qty;
  cart.totalPrice = cart.items.reduce((sum, i) => sum + i.qty * i.price, 0);
  await cart.save();
  res.json(cart);
};

export const removeCartItem = async (req, res) => {
  const { productId } = req.params;
  const cart = await Cart.findOne({ user: req.user._id });
  if (!cart) return res.status(404).json({ message: "Cart not found" });

  cart.items = cart.items.filter(i => i.product.toString() !== productId);
  cart.totalPrice = cart.items.reduce((sum, i) => sum + i.qty * i.price, 0);
  await cart.save();
  res.json(cart);
};
