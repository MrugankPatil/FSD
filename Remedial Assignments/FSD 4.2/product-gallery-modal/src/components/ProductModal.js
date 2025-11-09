import React from "react";
import ReactDOM from "react-dom";

function ProductModal({ product, onClose }) {
  return ReactDOM.createPortal(
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <img src={product.image} alt={product.name} className="modal-img" />
        <h2>{product.name}</h2>
        <p className="modal-price">{product.price}</p>
        <p className="modal-desc">{product.description}</p>
        <button onClick={onClose} className="close-btn">Close</button>
      </div>
    </div>,
    document.body
  );
}

export default ProductModal;
