import { useState } from "react";
import "./App.css";

function App() {

  const [posts, setPosts] = useState([]);
  const [newContent, setNewContent] = useState("");

  const handleAdd = () => {

    if (newContent.trim() === "") return;

    const newPost = {
      id: Date.now(), 
      text: newContent
    };
    setPosts([...posts, newPost]);
    setNewContent("");
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1>Create Post</h1>

      <input
        type="text"
        placeholder="Enter content..."
        value={newContent}
        onChange={(e) => setNewContent(e.target.value)}
      />

      <button onClick={handleAdd}>
        Add Post
      </button>

      <ul>
        {posts.map((post) => (
          <li key={post.id}>
            {post.text}
          </li>
        ))}
      </ul>

    </div>
  );
}

export default App;