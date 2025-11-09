import React from "react";
import { Link } from "react-router-dom";

function PostList({ posts }) {
  return (
    <div className="post-list">
      <h1 className="page-title">Latest Blog Posts</h1>
      {posts.map((post) => (
        <div key={post.id} className="post-card">
          <h3>{post.title}</h3>
          <p className="meta">
            By <strong>{post.author}</strong> — {post.date}
          </p>
          <p className="preview">
            {post.content.substring(0, 100)}...
          </p>
          <Link to={`/post/${post.id}`} className="read-more">Read More →</Link>
        </div>
      ))}
    </div>
  );
}

export default PostList;
