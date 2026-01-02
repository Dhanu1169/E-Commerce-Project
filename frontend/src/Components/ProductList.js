import { useProducts } from "./ProductContext";
import "./ProductList.css";

export default function ProductList() {
  const { products, addToCart } = useProducts();

  return (
    <div className="product-section">
      <h2>✨ Discover Luxury Products</h2>

      <div className="product-grid">
        {products.map((p) => (
          <div className="product-card" key={p._id}>
            <img
              src={p.image || `https://picsum.photos/400/300?random=${p._id}`}
              className="product-img"
              alt={p.name}
            />

            <h3>{p.name}</h3>
            <p className="product-price">₹{p.price}</p>
            <p>{p.description}</p>

            {/* ✅ THIS IS THE CRITICAL FIX */}
            <button
              className="add-btn"
              onClick={() => addToCart(p)}
            >
              ✨ Add to Cart
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
