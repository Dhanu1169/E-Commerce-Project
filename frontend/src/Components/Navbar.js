import React from "react";
import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav style={styles.nav}>
      <div style={styles.logo}>🛒 DHANU-SHOP</div>

      <div style={styles.links}>
        <Link style={styles.link} to="/">Home</Link>
        <Link style={styles.link} to="/signup">Sign Up</Link>
        <Link style={styles.link} to="/login">Log In</Link>
        <Link style={styles.link} to="/add-product">Add Product</Link>
        <Link style={styles.link} to="/cart">Cart</Link>
      </div>
    </nav>
  );
}

const styles = {
  nav: {
    position: "fixed",
    top: 0,
    width: "100%",
    zIndex: 1000,
    padding: "14px 40px",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    background:
      "linear-gradient(270deg, red, orange, yellow, green, cyan, blue, violet)",
    backgroundSize: "1400% 1400%",
    animation: "rainbow 12s ease infinite",
    boxShadow: "0 8px 25px rgba(0,0,0,0.5)",
  },

  logo: {
    fontSize: "22px",
    fontWeight: "900",
    color: "white",
    textShadow: "0 0 10px gold",
  },

  links: {
    display: "flex",
    gap: "22px",
  },

  link: {
    color: "white",
    textDecoration: "none",
    fontWeight: "700",
    transition: "0.3s",
  },
};

export default Navbar;
