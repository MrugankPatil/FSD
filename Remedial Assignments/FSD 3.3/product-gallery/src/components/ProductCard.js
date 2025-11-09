import React from "react";

function ProductCard({ product }) {
  return (
    <div className="product-card">
      <img src={product.image} alt={product.name} />
      <h3>{product.name}</h3>
      <p className="price">{product.price}</p>
      <p className="category">{product.category}</p>
      <button className="buy-btn">Add to Cart</button>
    </div>
  );
}

export default ProductCard;
