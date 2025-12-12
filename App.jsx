import { useState } from "react";

export default function App() {
  const [title, setTitle] = useState("");
  const [category, setCategory] = useState("");
  const [description, setDescription] = useState("");
  const [items, setItems] = useState([]);
  const [message, setMessage] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!title || !category || !description) {
      setMessage("All fields are required!");
      setTimeout(() => setMessage(""), 2000);
      return;
    }

    const newItem = {
      id: Date.now(),
      title,
      category,
      description,
    };

    setItems([...items, newItem]);

    setMessage("Item added successfully!");
    setTimeout(() => setMessage(""), 2000);

    setTitle("");
    setCategory("");
    setDescription("");
  };

  const deleteItem = (id) => {
    setItems(items.filter((item) => item.id !== id));
  };

  const clearAll = () => {
    setItems([]);
  };

  return (
    <div style={{ padding: "20px", maxWidth: "500px", margin: "auto" }}>
      <h1>Universal Form</h1>

      {message && <p style={{ color: "green" }}>{message}</p>}

      <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
        <input
          type="text"
          placeholder="Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        <input
          type="text"
          placeholder="Category"
          value={category}
          onChange={(e) => setCategory(e.target.value)}
        />

        <textarea
          placeholder="Description / Amount / Note"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />

        <button type="submit">Add Item</button>
      </form>

      {items.length > 0 && (
        <>
          <button style={{ marginTop: "20px", background: "red", color: "white" }} onClick={clearAll}>
            Clear All Items
          </button>

          <h2 style={{ marginTop: "20px" }}>Items List</h2>
        </>
      )}

      {items.map((item) => (
        <div
          key={item.id}
          style={{
            border: "1px solid black",
            padding: "10px",
            marginTop: "10px",
            borderRadius: "8px",
          }}
        >
          <h3>{item.title}</h3>
          <p>Category: {item.category}</p>
          <p>{item.description}</p>

          <button
            style={{ background: "crimson", color: "white", marginTop: "10px" }}
            onClick={() => deleteItem(item.id)}
          >
            Delete
          </button>
        </div>
      ))}
    </div>
  );
}
