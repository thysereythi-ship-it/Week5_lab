import { useState } from 'react'
import './App.css'

function App() {
  const [posts, setPosts] = useState([
    { id: 1, text: "Item", isEdited: false }
  ]);

  const markAsEdited = (id) => {
    const updatedPosts = posts.map((post) =>
      post.id === id
        ? { ...post, isEdited: !post.isEdited }
        : post
    );

    setPosts(updatedPosts);
  };

  return (
    <div>
      {posts.map((post) => (
        <div key={post.id}>
          <p>
            {post.text} - {post.isEdited ? "Edited" : "Not Edited"}
          </p>
          <button onClick={() => markAsEdited(post.id)}>
             Edit
          </button>
        </div>
      ))}
    </div>
  );
}

export default App;