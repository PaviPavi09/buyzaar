import React from "react";
import { useWishlist } from "../context/WishlistContext";
import { Link, useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { toast } from "react-toastify";

export default function Wishlist() {
  const { wishlist, toggleWishlist, isInWishlist } = useWishlist();
  const { addToCart } = useCart();
  const navigate = useNavigate();
  const offerColors = {
    hot: "#e60000",
    sale: "#0077cc",
    bestsell: "#ff9900",
    new: "#33cc33",
  };

  return (
    <div className="shop-product">
      {wishlist.length === 0 ? (
        <p className="no-results">No Products in Wishlist.</p>
      ) : (
        wishlist.map((item) => (
          <div className="product-card" key={item._id || item.id}>
            <div className="product-image">
              <div className="product-overlay wishlist-overlay">
                <i
                  className={`${
                    isInWishlist(item._id || item.id) ? "fas" : "far"
                  } fa-heart`}
                  onClick={() => toggleWishlist(item)}
                  style={{
                    color: isInWishlist(item._id || item.id)
                      ? "red"
                      : "#e74c3c",
                    cursor: "pointer",
                  }}
                ></i>
                <Link
                  to={`/product/${item._id || item.id}`}
                  className="view-icon"
                  style={{ textDecoration: "none" }}
                >
                  <i className="far fa-eye"></i>
                </Link>
              </div>

              {item.offer && (
                <span
                  className="offer-badge"
                  style={{
                    backgroundColor: offerColors[item.offer.toLowerCase()],
                  }}
                >
                  {item.offer}
                </span>
              )}

              <img src={item.image} alt={item.name} />
            </div>
            <div className="product-details">
              <h3>{item.name}</h3>
              <div className="product-rating">
                {Array.from({ length: item.rating }).map((_, i) => (
                  <i key={i} className="fa fa-star"></i>
                ))}
                <span className="discount">{item.discount} OFF</span>
              </div>
              <div className="product-price">
                <span className="new-price">
                  <i className="fa fa-inr"></i>
                  {item.price}
                </span>
                <span className="old-price">
                  <i className="fa fa-inr"></i>
                  {item.oldprice}
                </span>
              </div>
              <div className="product-buttons">
                <button
                  className="product-button-cart"
                  onClick={() => {
                    addToCart(item);
                    toast.success(`${item.name} added to cart`);
                  }}
                >
                  Add <i className="fa-solid fa-cart-shopping"></i>
                </button>
                <button
                  className="product-button-buy"
                  onClick={() => {
                    addToCart(item); 
                    toast.info(`Redirecting to checkout for ${item.name}`);
                    navigate("/checkout"); 
                  }}
                >
                  Buy Now
                </button>
                <button
                  className="product-button-remove"
                  onClick={() => toggleWishlist(item)}
                  title="Remove from Wishlist"
                >
                  <i className="fa fa-trash"></i>
                </button>
              </div>
            </div>
          </div>
        ))
      )}
    </div>
  );
}
