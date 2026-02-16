import"./App.css"

const DeleteBtn = ({ id, onConfirm }) => {
  return (
    <button onClick={() => onConfirm(id)}>
      Delete
    </button>
  );
};

function App() {
  const handleDelete = (id) => {
    alert("Deleted ID: " + id);
  };

  return (
    <div>
      <h1>Item</h1>
      
      <DeleteBtn id={1} onConfirm={handleDelete} />
      <DeleteBtn id={2} onConfirm={handleDelete} />
      <DeleteBtn id={3} onConfirm={handleDelete} />
    </div>
  );
}

export default App;
