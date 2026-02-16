import"./App.css"
import React, { useState } from "react";
function App() {
  const [List, setList] = useState([
    { id: 1, text: "First"  },
    { id: 2, text: "Second" },
    { id: 3, text: "Third"  },
  ]);

  const removeItem = (id) => {
   
    setList(List.filter((item) => item.id !== id));
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>List of Items</h2>
      <ul>
        {List.map((item) => (
          <li key={item.id}>
            {item.text}
            <button
              onClick={() => removeItem(item.id)}
              style={{ marginLeft: "10px" }}
            >
              Remove
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;
