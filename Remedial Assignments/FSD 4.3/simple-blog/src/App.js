import React, { useState } from "react";
import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import PostList from "./components/PostList";
import PostDetail from "./components/PostDetail";

function App() {
  const [posts] = useState([
    {
      id: 1,
      title: "The Future of AI",
      author: "Mrugank Patil",
      date: "Nov 2025",
      content:
        "Artificial Intelligence (AI) is rapidly evolving, shaping the world through automation, smart systems, and innovation. From healthcare to finance, AI’s influence is growing across all sectors.",
    },
    {
      id: 2,
      title: "React Simplified",
      author: "John Doe",
      date: "Oct 2025",
      content:
        "React allows developers to build modern web apps using components, hooks, and virtual DOM. Understanding state and props makes React development smooth and efficient.",
    },
    {
      id: 3,
      title: "Cybersecurity in 2025",
      author: "Jane Smith",
      date: "Sep 2025",
      content:
        "As technology advances, cyber threats also evolve. In 2025, cybersecurity focuses on zero-trust models, AI-driven defense, and better awareness to protect digital systems.",
    },
  ]);

  return (
    <div className="app-container">
      <Navbar />
      <Routes>
        <Route path="/" element={<PostList posts={posts} />} />
        <Route path="/post/:id" element={<PostDetail posts={posts} />} />
      </Routes>
    </div>
  );
}

export default App;
