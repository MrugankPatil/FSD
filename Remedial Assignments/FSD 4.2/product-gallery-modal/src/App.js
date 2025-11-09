import React, { useState } from "react";
import ProductList from "./components/ProductList";
import ProductModal from "./components/ProductModal";
import "./App.css";

function App() {
  const [products] = useState([
    {
      id: 1,
      name: "Wireless Headphones",
      price: "$79.99",
      image: "https://via.placeholder.com/250?text=Headphones",
      description: "High-quality sound, noise cancellation, long battery life.",
      category: "Electronics",
    },
    {
      id: 2,
      name: "Running Shoes",
      price: "$59.99",
      image: "https://via.placeholder.com/250?text=Shoes",
      description: "Lightweight and comfortable for daily running.",
      category: "Fashion",
    },
    {
      id: 3,
      name: "Smartwatch",
      price: "$99.99",
      image: "https://via.placeholder.com/250?text=Smartwatch",
      description: "Track your fitness and stay connected.",
      category: "Electronics",
    },
    {
      id: 4,
      name: "Sunglasses",
      price: "$24.99",
      image: "https://via.placeholder.com/250?text=Sunglasses",
      description: "Stylish and UV-protected sunglasses.",
      category: "Fashion",
    },
  ]);

  const [selectedProduct, setSelectedProduct] = useState(null);

  const handleSelect = (product) => {
    try {
      setSelectedProduct(product);
    } catch (error) {
      console.error("Error opening product modal:", error);
    }
  };

  const closeModal = () => setSelectedProduct(null);

  return (
    <div className="app">
      <h1 className="title">🛍️ Product Gallery</h1>
      <ProductList products={products} onSelect={handleSelect} />
      {selectedProduct && (
        <ProductModal product={selectedProduct} onClose={closeModal} />
      )}
    </div>
  );
}

export default App;
