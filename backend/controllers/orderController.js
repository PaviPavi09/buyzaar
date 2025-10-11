import Order from "../models/Order.js";
import Cart from "../models/Cart.js";
import Razorpay from "razorpay"; // or stripe

export const createOrder = async (req, res) => {
  const { shippingAddress, paymentMethod } = req.body;
  const cart = await Cart.findOne({ user: req.user._id }).populate("items.product");
  if (!cart || cart.items.length === 0) return res.status(400).json({ message: "Cart empty" });

  const order = await Order.create({
    user: req.user._id,
    items: cart.items.map(i => ({ product: i.product._id, qty: i.qty, price: i.price })),
    totalPrice: cart.totalPrice,
    paymentMethod,
    shippingAddress
  });

  // optionally clear cart
  cart.items = [];
  cart.totalPrice = 0;
  await cart.save();

  res.status(201).json(order);
};

// Example: create Razorpay order (server side)
export const createRazorpayOrder = async (req, res) => {
  try {
    const instance = new Razorpay({ 
      key_id: process.env.RAZORPAY_KEY_ID, 
      key_secret: process.env.RAZORPAY_KEY_SECRET 
    });
    const { amount } = req.body; // amount in rupees
    const options = {
      amount: amount * 100, // convert to paise
      currency: "INR",
      receipt: "receipt_" + Date.now()
    };
    const order = await instance.orders.create(options);
    res.status(201).json(order);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Razorpay order creation failed" });
  }
};


// get user's orders
export const getOrders = async (req, res) => {
  const orders = await Order.find({ user: req.user._id }).populate("items.product");
  res.json(orders);
};

// admin update status
export const updateOrderStatus = async (req, res) => {
  const order = await Order.findById(req.params.id);
  if (!order) return res.status(404).json({ message: "Order not found" });
  order.orderStatus = req.body.status || order.orderStatus;
  await order.save();
  res.json(order);
};
