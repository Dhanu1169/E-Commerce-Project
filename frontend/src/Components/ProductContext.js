import { createContext, useContext, useState, useEffect } from "react";

const ProductContext = createContext();

/* ================= DEMO PRODUCTS ================= */

const demoProducts = Array.from({ length: 30 }).map((_, i) => ({
  _id: "demo-" + i,
  name: `Luxury Product ${i + 1}`,
  price: 1999 + i * 300,
  description: "Premium handcrafted luxury item with golden elegance.",
  image: `https://picsum.photos/seed/lux${i}/400/300`
}));

/* ================= PROVIDER ================= */

export const ProductProvider = ({ children }) => {
  /* PRODUCTS */
  const [products, setProducts] = useState(demoProducts);

  /* CART */
  const [cart, setCart] = useState([]);

  /* ================= FETCH PRODUCTS ================= */

  useEffect(() => {
    fetch("http://localhost:5000/products")
      .then(res => res.json())
      .then(data => {
        if (Array.isArray(data) && data.length > 0) {
          setProducts(
            data.map((p, i) => ({
              _id: p._id || p.id || `db-${i}`,
              name: p.name || p.title || "Unnamed Product",
              price: Number(p.price || p.cost || 0),
              description: p.description || "Premium quality product",
              image: `https://picsum.photos/seed/db${i}/400/300`
            }))
          );
        }
      })
      .catch(() => {});
  }, []);

  /* ================= PRODUCT FUNCTIONS ================= */

  const addProductLocal = (product) => {
    setProducts(prev => [product, ...prev]);
  };

  /* ================= CART FUNCTIONS ================= */

  const addToCart = (product) => {
    const normalized = {
      _id: product._id || product.id,
      name: product.name || product.title || "Unnamed Product",
      price: Number(product.price || product.cost || 0),
      image: product.image,
      qty: 1
    };

    setCart(prev => {
      const exists = prev.find(p => p._id === normalized._id);
      if (exists) {
        return prev.map(p =>
          p._id === normalized._id
            ? { ...p, qty: p.qty + 1 }
            : p
        );
      }
      return [...prev, normalized];
    });
  };

  const removeFromCart = (id) => {
    setCart(prev => prev.filter(p => p._id !== id));
  };

  const clearCart = () => setCart([]);

  const cartTotal = cart.reduce(
    (sum, item) => sum + item.price * item.qty,
    0
  );

  /* ================= CONTEXT VALUE ================= */

  return (
    <ProductContext.Provider
      value={{
        products,
        addProductLocal,

        cart,
        addToCart,
        removeFromCart,
        clearCart,
        cartTotal
      }}
    >
      {children}
    </ProductContext.Provider>
  );
};

/* ================= HOOK ================= */

export const useProducts = () => useContext(ProductContext);
