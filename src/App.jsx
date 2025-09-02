import { useState, useEffect } from "react";

export default function App() {
  const [count, setCount] = useState(0);

  // Update document title whenever count changes
  useEffect(() => {
    document.title = `Counter: ${count}`;
  }, [count]);

  return (
    <div style={{ textAlign: "center", marginTop: "100px" }}>
      <h1>{count}</h1>
      <div>
        <button 
          onClick={() => setCount(count + 1)} 
          style={{ margin: "5px", padding: "10px 20px" }}
        >
          ➕ Increase
        </button>
        <button 
          onClick={() => setCount(count - 1)} 
          style={{ margin: "5px", padding: "10px 20px" }}
        >
          ➖ Decrease
        </button>
        <button 
          onClick={() => setCount(0)} 
          style={{ margin: "5px", padding: "10px 20px" }}
        >
          🔄 Reset
        </button>
      </div>
    </div>
  );
}
