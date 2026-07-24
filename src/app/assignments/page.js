"use client";
import { useState } from "react";

export default function Assignments() {
  const [assignments, setAssignments] = useState([
    { id: 1, title: "Math Homework", subject: "Mathematics", due: "2023-12-01", status: "Pending" },
    { id: 2, title: "History Essay", subject: "History", due: "2023-11-25", status: "Completed" },
  ]);

  const [newTitle, setNewTitle] = useState("");
  const [newSubject, setNewSubject] = useState("");
  const [newDue, setNewDue] = useState("");

  const addAssignment = (e) => {
    e.preventDefault();
    if (!newTitle) return;
    setAssignments([
      ...assignments,
      { id: Date.now(), title: newTitle, subject: newSubject || "General", due: newDue, status: "Pending" }
    ]);
    setNewTitle("");
    setNewSubject("");
    setNewDue("");
  };

  const toggleStatus = (id) => {
    setAssignments(assignments.map(a => a.id === id ? { ...a, status: a.status === "Pending" ? "Completed" : "Pending" } : a));
  };

  return (
    <div className="animate-fade-in">
      <h1 className="title">📝 Assignments</h1>
      
      <div className="card" style={{ marginBottom: "2rem" }}>
        <h3 style={{ marginBottom: "1rem" }}>Add New Assignment</h3>
        <form onSubmit={addAssignment} style={{ display: "flex", gap: "1rem", flexWrap: "wrap", alignItems: "flex-end" }}>
          <div className="input-group" style={{ flex: 1, minWidth: "200px", marginBottom: 0 }}>
            <label>Title</label>
            <input className="input" value={newTitle} onChange={e => setNewTitle(e.target.value)} placeholder="e.g. Science Project" required />
          </div>
          <div className="input-group" style={{ flex: 1, minWidth: "150px", marginBottom: 0 }}>
            <label>Subject</label>
            <input className="input" value={newSubject} onChange={e => setNewSubject(e.target.value)} placeholder="e.g. Science" />
          </div>
          <div className="input-group" style={{ flex: 1, minWidth: "150px", marginBottom: 0 }}>
            <label>Due Date</label>
            <input type="date" className="input" value={newDue} onChange={e => setNewDue(e.target.value)} required />
          </div>
          <button type="submit" className="btn" style={{ height: "45px" }}>➕ Add</button>
        </form>
      </div>

      <div style={{ display: "grid", gap: "1rem" }}>
        {assignments.map(a => (
          <div key={a.id} className="card" style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <div>
              <h3 style={{ textDecoration: a.status === "Completed" ? "line-through" : "none", color: a.status === "Completed" ? "var(--text-muted)" : "var(--text)" }}>{a.title}</h3>
              <p style={{ fontSize: "0.9rem", color: "var(--text-muted)" }}>{a.subject} • Due: {a.due}</p>
            </div>
            <button onClick={() => toggleStatus(a.id)} className={`btn ${a.status === "Completed" ? "btn-secondary" : ""}`}>
              {a.status === "Completed" ? "Undo" : "✅ Done"}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
