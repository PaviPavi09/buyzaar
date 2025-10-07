// src/pages/ViewProduct.jsx
import React from "react";
import { useParams } from "react-router-dom";
import { products } from "../data/products";
import { useWishlist } from "../context/WishlistContext";
import { useCart } from "../context/CartContext";

export default function ViewProduct() {
  const { id } = useParams();
  const { toggleWishlist, isInWishlist } = useWishlist();
  const { addToCart } = useCart();

  const product = products.find((p) => String(p.id) === String(id));

  if (!product) return <p>Product not found!</p>;

  return (
    <div className="view-product-container d-flex m-5">
      <div className="product-image">
        <img src={product.image} alt={product.name} />
        <i
          className={`${isInWishlist(product.id) ? "fas" : "far"} fa-heart`}
          onClick={() => toggleWishlist(product)}
          style={{
            color: isInWishlist(product.id) ? "red" : "gray",
            cursor: "pointer",
          }}
        ></i>
      </div>
      <div className="product-details">
        <h2>{product.name}</h2>
        <div className="product-pricedetails">
          <p className="product-price">Price: ₹{product.price}</p>
          <p className="product-oldprice">Old Price: ₹{product.oldprice}</p>
        </div>
        {product.offer && (
          <p className="product-offer" style={{ color: "red" }}>
            Offer: {product.offer}
          </p>
        )}
        <p className="product-category">Category: {product.category}</p>
        <div className="product-rating">
          {Array.from({ length: product.rating }).map((_, i) => (
            <i key={i} className="fa fa-star"></i>
          ))}
          <span className="discount">{product.discount} OFF</span>
        </div>
        <p className="product-color">Color: {product.color}</p>
        <p className="product-description">{product.description}</p>
        <p className="product-materials">Materials: {product.materials}</p>
        <p className="product-delivery">{product.delivery}</p>
        <p className="product-returnpolicy"> {product.returnPolicy}</p>
        <div className="product-buttons">
          <button
            className="product-button-cart  text-dark"
            onClick={() => addToCart(product)}
          >
            Add
            <i className="fa-solid fa-cart-shopping"></i>
          </button>
           <button
        className="product-button-buy"
        onClick={(e) => {
          e.stopPropagation();
          buyNow(item, navigate);
          toast.info(`Redirecting to checkout for ${item.name}...`);
        }}
      >
        Buy Now
      </button>
        </div>
      </div>
    </div>
  );
}
