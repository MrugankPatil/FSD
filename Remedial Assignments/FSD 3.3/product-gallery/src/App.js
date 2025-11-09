import React, { useState } from "react";
import ProductList from "./components/ProductList";
import "./App.css";

function App() {
  const [products] = useState([
    {
      id: 1,
      name: "Wireless Headphones",
      price: "$79.99",
      image: "https://via.placeholder.com/200?text=Headphones",
      category: "Electronics"
    },
    {
      id: 2,
      name: "Running Shoes",
      price: "$59.99",
      image: "https://via.placeholder.com/200?text=Shoes",
      category: "Fashion"
    },
    {
      id: 3,
      name: "Smartwatch",
      price: "$99.99",
      image: "https://via.placeholder.com/200?text=Smartwatch",
      category: "Electronics"
    },
    {
      id: 4,
      name: "Sunglasses",
      price: "$24.99",
      image: "https://via.placeholder.com/200?text=Sunglasses",
      category: "Fashion"
    },
    {
      id: 5,
      name: "Coffee Mug",
      price: "$9.99",
      image: "https://via.placeholder.com/200?text=Mug",
      category: "Home"
    }
  ]);

  const [filter, setFilter] = useState("All");

  const handleFilter = (category) => {
    setFilter(category);
  };

  const filteredProducts =
    filter === "All"
      ? products
      : products.filter((p) => p.category === filter);

  return (
    <div className="app">
      <h1 className="title">🛍️ Product Gallery</h1>

      <div className="filter-buttons">
        {["All", "Electronics", "Fashion", "Home"].map((cat) => (
          <button
            key={cat}
            className={filter === cat ? "active" : ""}
            onClick={() => handleFilter(cat)}
          >
            {cat}
          </button>
        ))}
      </div>

      <ProductList products={filteredProducts} />
    </div>
  );
}

export default App;
