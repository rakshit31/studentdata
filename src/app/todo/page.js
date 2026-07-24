"use client";
import { useState } from "react";

export default function TodoList() {
  const [todos, setTodos] = useState([
    { id: 1, text: "Buy groceries", done: false },
    { id: 2, text: "Read chapter 4", done: true },
  ]);
  const [newTodo, setNewTodo] = useState("");

  const addTodo = (e) => {
    e.preventDefault();
    if (!newTodo) return;
    setTodos([...todos, { id: Date.now(), text: newTodo, done: false }]);
    setNewTodo("");
  };

  const toggleTodo = (id) => {
    setTodos(todos.map(t => t.id === id ? { ...t, done: !t.done } : t));
  };

  const deleteTodo = (id) => {
    setTodos(todos.filter(t => t.id !== id));
  };

  return (
    <div className="animate-fade-in">
      <h1 className="title">✅ Todo List</h1>
      
      <div className="card" style={{ maxWidth: "600px", margin: "0 auto" }}>
        <form onSubmit={addTodo} style={{ display: "flex", gap: "1rem", marginBottom: "2rem" }}>
          <input 
            className="input" 
            style={{ flex: 1 }} 
            value={newTodo} 
            onChange={e => setNewTodo(e.target.value)} 
            placeholder="What needs to be done?" 
          />
          <button type="submit" className="btn">Add</button>
        </form>

        <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
          {todos.map(t => (
            <div key={t.id} style={{ display: "flex", alignItems: "center", gap: "10px", padding: "10px", backgroundColor: "var(--background)", borderRadius: "var(--radius-sm)" }}>
              <input 
                type="checkbox" 
                checked={t.done} 
                onChange={() => toggleTodo(t.id)} 
                style={{ width: "20px", height: "20px", accentColor: "var(--primary)" }} 
              />
              <span style={{ flex: 1, textDecoration: t.done ? "line-through" : "none", color: t.done ? "var(--text-muted)" : "var(--text)" }}>
                {t.text}
              </span>
              <button onClick={() => deleteTodo(t.id)} style={{ background: "none", border: "none", cursor: "pointer", fontSize: "1.2rem", color: "var(--danger)" }}>
                🗑️
              </button>
            </div>
          ))}
          {todos.length === 0 && <p style={{ textAlign: "center", color: "var(--text-muted)" }}>All caught up! 🎉</p>}
        </div>
      </div>
    </div>
  );
}
