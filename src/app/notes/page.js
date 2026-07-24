"use client";
import { useState } from "react";

export default function Notes() {
  const [notes, setNotes] = useState([
    { id: 1, title: "Biology Chapter 1", content: "Cells are the basic unit of life..." },
    { id: 2, title: "Calculus Formulas", content: "Derivative of x^n is n*x^(n-1)" }
  ]);

  const [newTitle, setNewTitle] = useState("");
  const [newContent, setNewContent] = useState("");

  const addNote = (e) => {
    e.preventDefault();
    if (!newTitle || !newContent) return;
    setNotes([{ id: Date.now(), title: newTitle, content: newContent }, ...notes]);
    setNewTitle("");
    setNewContent("");
  };

  return (
    <div className="animate-fade-in">
      <h1 className="title">📚 Study Notes</h1>
      
      <div className="card" style={{ marginBottom: "2rem" }}>
        <h3>Create New Note</h3>
        <form onSubmit={addNote} style={{ display: "flex", flexDirection: "column", gap: "1rem", marginTop: "1rem" }}>
          <input className="input" value={newTitle} onChange={e => setNewTitle(e.target.value)} placeholder="Note Title" required />
          <textarea 
            className="input" 
            value={newContent} 
            onChange={e => setNewContent(e.target.value)} 
            placeholder="Write your study content here..." 
            rows={4} 
            required 
            style={{ resize: "vertical" }}
          />
          <button type="submit" className="btn" style={{ alignSelf: "flex-start" }}>💾 Save Note</button>
        </form>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))", gap: "1.5rem" }}>
        {notes.map(note => (
          <div key={note.id} className="card">
            <h3 style={{ marginBottom: "0.5rem", color: "var(--primary)" }}>{note.title}</h3>
            <p style={{ whiteSpace: "pre-wrap", color: "var(--text-muted)" }}>{note.content}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
