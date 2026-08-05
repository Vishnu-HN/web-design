import PostCard from "../components/PostCard";

export default function FeedPage() {
  const posts = [
    { id: 1, name: "Jane Doe", text: "Excited to share my project!" },
    { id: 2, name: "John Smith", text: "Looking for React developers!" }
  ];

  return (
    <div>
      <h2>Feed</h2>
      {posts.map(p => (
        <PostCard key={p.id} name={p.name} text={p.text} />
      ))}
    </div>
  );
}
