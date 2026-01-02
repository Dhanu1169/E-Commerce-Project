import React from "react";
import { useProducts } from "./ProductContext";
import "./ProductList.css"; // keep your existing CSS

export default function Cart() {
  const { cart, removeFromCart, cartTotal } = useProducts();

  return (
    <div className="cart-page">
      <h2>Your Cart</h2>

      {cart.length === 0 && (
        <p style={{ fontSize: "1.4rem", opacity: 0.7 }}>
          Your cart is empty
        </p>
      )}

      {cart.map((p) => (
        <div key={p._id} className="cart-item">
          {/* PRODUCT NAME */}
          <span className="cart-name">{p.name}</span>

          {/* PRICE */}
          <span className="cart-price">₹{p.price}</span>

          {/* REMOVE BUTTON */}
          <button onClick={() => removeFromCart(p._id)}>
            Remove
          </button>
        </div>
      ))}

      {/* TOTAL */}
      {cart.length > 0 && (
        <div className="cart-total">
          Total: ₹{cartTotal}
        </div>
      )}
    </div>
  );
}
