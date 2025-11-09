import React from "react";
import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="navbar">
      <h2 className="nav-title">📰 Simple Blog</h2>
      <div>
        <Link to="/" className="nav-link">Home</Link>
      </div>
    </nav>
  );
}

export default Navbar;
