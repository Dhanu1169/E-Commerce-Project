const express = require("express");
const cors = require("cors");
const path = require("path");
const cookieParser = require("cookie-parser");
const morgan = require("morgan");
const helmet = require("helmet");
const xss = require("xss-clean");
const sanitize = require("express-mongo-sanitize");
const compress = require("compression");
require("dotenv").config();

const connect = require("./connect");

// Handlers
const { signup, login, oauth } = require("./handlers/auth");
const { verifyToken } = require("./handlers/jwts");
const checkRole = require("./handlers/checkRole");
const upload = require("./handlers/upload");

const addProduct = require("./handlers/addProduct");
const listProducts = require("./handlers/listProducts");

const addToCart = require("./handlers/addToCart");
const showCart = require("./handlers/showCart");
const deleteCart = require("./handlers/deleteCart");

const searchProducts = require("./handlers/searchProducts");
const showProduct = require("./handlers/showProduct");

const saveComment = require("./handlers/saveComment");
const showReview = require("./handlers/showReview");

// Validators
const { body, validationResult } = require("express-validator");

const app = express();

/* ================= MIDDLEWARES ================= */

app.use(
  cors({
    origin: process.env.REACT_APP_FRONTEND_URL || "http://localhost:3000",
    credentials: true,
  })
);

app.use(express.json({ limit: "1mb" }));
app.use(express.urlencoded({ extended: true, limit: "1mb" }));

app.use("/images", express.static(path.join(__dirname, "handlers", "images")));

app.use(cookieParser());
app.use(morgan("dev"));
app.use(helmet());
app.use(xss());
app.use(sanitize());
app.use(compress());

/* ================= DATABASE ================= */

connect();

/* ================= AUTH ================= */

app.post(
  "/signup",
  [
    body("name").notEmpty(),
    body("email").isEmail(),
    body("password").isLength({ min: 8 }),
    body("role").notEmpty(),
  ],
  async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }
    await signup(req, res);
  }
);

app.post("/login", [
  body("email").isEmail(),
  body("password").isLength({ min: 8 }),
], async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }
  await login(req, res);
});

app.post("/oauth", oauth);

/* ================= PRODUCTS ================= */

/**
 * ✅ PUBLIC ROUTE
 * Home page uses this
 * NEVER protect this with verifyToken
 */
app.get("/products", async (req, res) => {
  try {
    await listProducts(req, res);
  } catch (err) {
    console.error("List products error:", err);
    res.status(500).json([]);
  }
});

/**
 * 🔒 RETAILER ONLY
 */
app.post(
  "/products",
  verifyToken,
  checkRole("Retailer"),
  upload.single("image"),
  async (req, res) => {
    try {
      await addProduct(req, res);
    } catch (err) {
      console.error("Add product error:", err);
      res.status(500).json({ message: "Add product failed" });
    }
  }
);

/* ================= CART ================= */

app.post("/cart", verifyToken, async (req, res) => {
  try {
    await addToCart(req, res);
  } catch (err) {
    console.error("Add to cart error:", err);
    res.status(500).json({ message: "Add to cart failed" });
  }
});

app.get("/cart", verifyToken, async (req, res) => {
  try {
    await showCart(req, res);
  } catch (err) {
    console.error("Show cart error:", err);
    res.status(500).json([]);
  }
});

app.delete("/cart", verifyToken, async (req, res) => {
  try {
    await deleteCart(req, res);
  } catch (err) {
    console.error("Delete cart error:", err);
    res.status(500).json({ message: "Delete failed" });
  }
});

/* ================= SEARCH ================= */

app.post("/searchProducts", async (req, res) => {
  try {
    await searchProducts(req, res);
  } catch (err) {
    console.error("Search error:", err);
    res.status(500).json([]);
  }
});

/* ================= REVIEWS ================= */

app.post("/reviews", verifyToken, async (req, res) => {
  try {
    await saveComment(req, res);
  } catch (err) {
    console.error("Save review error:", err);
    res.status(500).json({ message: "Review failed" });
  }
});

app.get("/reviews", async (req, res) => {
  try {
    await showReview(req, res);
  } catch (err) {
    console.error("Show review error:", err);
    res.status(500).json([]);
  }
});

/* ================= PRODUCT DETAIL ================= */

app.get("/:id", async (req, res) => {
  try {
    await showProduct(req, res);
  } catch (err) {
    console.error("Show product error:", err);
    res.status(404).json({ message: "Product not found" });
  }
});

/* ================= SERVER ================= */

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`✅ Server running on port ${PORT}`);
});
