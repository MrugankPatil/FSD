import React, { useState } from "react";

function Carousel({ images }) {
  const [index, setIndex] = useState(0);

  const nextImage = () => {
    setIndex((prevIndex) => (prevIndex + 1) % images.length);
  };

  const prevImage = () => {
    setIndex((prevIndex) => (prevIndex - 1 + images.length) % images.length);
  };

  return (
    <div className="carousel">
      <div className="carousel-container">
        <img src={images[index]} alt={`Slide ${index + 1}`} className="carousel-image" />
      </div>

      <div className="controls">
        <button onClick={prevImage} className="btn prev">◀ Prev</button>
        <p className="counter">
          {index + 1} / {images.length}
        </p>
        <button onClick={nextImage} className="btn next">Next ▶</button>
      </div>

      <div className="dots">
        {images.map((_, i) => (
          <span
            key={i}
            className={`dot ${i === index ? "active" : ""}`}
            onClick={() => setIndex(i)}
          ></span>
        ))}
      </div>
    </div>
  );
}

export default Carousel;
