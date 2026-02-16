
import './App.css'
import { useState } from "react";

const AuthorInfo = ({ user }) => {
  return (
    <div>
      <h3>Name: {user.name}</h3>
      <p>Role: {user.role}</p>
    </div>
  );
};

const PostHeader = ({ user }) => {
  return <AuthorInfo user={user} />;
};

const PostItem = ({ user }) => {
  return <PostHeader user={user} />;
};

const FeedList = ({ user }) => {
  return <PostItem user={user} />;
};

function App() {
  const [user] = useState({ name: "Ronan", role: "Admin" });

  return <FeedList user={user} />;
}

export default App;


