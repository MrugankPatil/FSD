import React from "react";
import { useParams, Link } from "react-router-dom";

function PostDetail({ posts }) {
  const { id } = useParams();
  const post = posts.find((p) => p.id === parseInt(id));

  if (!post) {
    return (
      <div className="post-detail">
        <h2>Post Not Found</h2>
        <Link to="/" className="back-btn">← Back to Home</Link>
      </div>
    );
  }

  return (
    <div className="post-detail">
      <h1>{post.title}</h1>
      <p className="meta">
        By <strong>{post.author}</strong> — {post.date}
      </p>
      <p className="content">{post.content}</p>
      <Link to="/" className="back-btn">← Back to Home</Link>
    </div>
  );
}

export default PostDetail;
