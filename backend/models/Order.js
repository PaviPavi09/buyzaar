import mongoose from "mongoose";

const orderItemSchema = new mongoose.Schema({
  product: { type: mongoose.Schema.Types.ObjectId, ref: "Product" },
  qty: Number,
  price: Number
});

const orderSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
  items: [orderItemSchema],
  
  totalPrice: Number,
  paymentMethod: String,
  paymentResult: Object, // payment gateway response
  orderStatus: { type: String, default: "pending" }, // pending/shipped/delivered
  shippingAddress: Object
}, { timestamps: true });

export default mongoose.model("Order", orderSchema);
