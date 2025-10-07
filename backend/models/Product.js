import mongoose from "mongoose";

const reviewSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
  name: String,
  rating: Number,
  comment: String,
}, { timestamps: true });

const productSchema = new mongoose.Schema({
  name: { type: String, required: true },
  description: String,
  price: { type: Number, required: true },
  oldprice: Number,
  discount: String,
  offer: String,
  rating: { type: Number, default: 0 },
  numReviews: { type: Number, default: 0 },
  images: [String],
  category: String,
  color: String,
  countInStock: { type: Number, default: 0 },
  reviews: [reviewSchema]
}, { timestamps: true });

export default mongoose.model("Product", productSchema);
