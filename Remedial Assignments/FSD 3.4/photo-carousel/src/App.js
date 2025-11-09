import React from "react";
import Carousel from "./components/Carousel";
import "./App.css";

function App() {
  const images = [
    "https://picsum.photos/id/237/800/400",
    "https://picsum.photos/id/238/800/400",
    "https://picsum.photos/id/239/800/400",
    "https://picsum.photos/id/240/800/400",
    "https://picsum.photos/id/241/800/400"
  ];

  return (
    <div className="app">
      <h1 className="title">📸 React Photo Carousel</h1>
      <Carousel images={images} />
    </div>
  );
}

export default App;
