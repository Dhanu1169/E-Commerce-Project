import { useState } from "react";
import { useProducts } from "./ProductContext";

export default function ProductForm() {
  const { addProductLocal } = useProducts();
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [desc, setDesc] = useState("");

  const submit = async () => {
    const product = {
      _id: Date.now(),
      name,
      price,
      description: desc,
      image: `https://picsum.photos/seed/new${Date.now()}/400/300`
    };

    await fetch("http://localhost:5000/products", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(product)
    });

    addProductLocal(product);
    alert("✨ Product Added!");
  };

  return (
    <div className="dhanu-product-form">
      <h2>Add New Product</h2>

      <input placeholder="Name" onChange={e => setName(e.target.value)} />
      <input placeholder="Price" onChange={e => setPrice(e.target.value)} />
      <textarea placeholder="Description" onChange={e => setDesc(e.target.value)} />
      <button onClick={submit}>✨ Add Product</button>
    </div>
  );
}

