import "./App.css";
const Postimage = ({ url }) => {
  if (!url) {
    return (
      <div
        className="image-placeholder"
        style={{ backgroundColor: "gray", width: "300px", height: "200px" }}
      ></div>
    );
  }
  return (
    <div className="img-wrapper">
      <img src={url} alt="Post image" className="post-image" />
    </div>
  );
};

function App() {
  return (
    <div className="App">
      <h1>Post Image </h1>
      <Postimage url={null} />
      <Postimage url="https://images.unsplash.com/photo-1501785888041-af3ef285b470?w=300&h=200&fit=crop" />

    </div>
  );
}

export default App;
