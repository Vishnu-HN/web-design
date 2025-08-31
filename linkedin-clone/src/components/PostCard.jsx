import { useState } from "react";

export default function PostCard({ name, text }) {
  const [liked, setLiked] = useState(false);

  return (
    <div className="card">
      <h4>{name}</h4>
      <p>{text}</p>
      <button onClick={() => setLiked(v => !v)}>
        {liked ? "Unlike" : "Like"}
      </button>
    </div>
  );
}
