"use client";
import { useState } from "react";

export default function ResumeBuilder() {
  const [data, setData] = useState({
    name: "John Doe",
    email: "john@example.com",
    education: "B.Sc Computer Science - XYZ University (2020-2024)",
    skills: "React, Next.js, CSS, JavaScript",
    experience: "Frontend Intern at TechCorp (Summer 2023)"
  });

  const handleChange = (e) => {
    setData({ ...data, [e.target.name]: e.target.value });
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="animate-fade-in">
      <h1 className="title" style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <span>📄 AI-Free Resume Builder</span>
        <button onClick={handlePrint} className="btn">🖨️ Print / Save PDF</button>
      </h1>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "2rem" }}>
        {/* Editor */}
        <div className="card" style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
          <h3>Edit Details</h3>
          <div className="input-group">
            <label>Full Name</label>
            <input className="input" name="name" value={data.name} onChange={handleChange} />
          </div>
          <div className="input-group">
            <label>Email</label>
            <input className="input" name="email" value={data.email} onChange={handleChange} />
          </div>
          <div className="input-group">
            <label>Education</label>
            <textarea className="input" name="education" value={data.education} onChange={handleChange} rows={2} />
          </div>
          <div className="input-group">
            <label>Skills</label>
            <textarea className="input" name="skills" value={data.skills} onChange={handleChange} rows={2} />
          </div>
          <div className="input-group">
            <label>Experience</label>
            <textarea className="input" name="experience" value={data.experience} onChange={handleChange} rows={3} />
          </div>
        </div>

        {/* Preview */}
        <div className="card" style={{ background: "white", color: "black", boxShadow: "var(--shadow-lg)" }} id="resume-preview">
          <div style={{ textAlign: "center", borderBottom: "2px solid #333", paddingBottom: "1rem", marginBottom: "1rem" }}>
            <h1 style={{ margin: 0, textTransform: "uppercase", letterSpacing: "1px" }}>{data.name}</h1>
            <p style={{ color: "#666" }}>{data.email}</p>
          </div>
          
          <h3 style={{ borderBottom: "1px solid #ccc", paddingBottom: "5px", marginBottom: "10px" }}>EDUCATION</h3>
          <p style={{ whiteSpace: "pre-wrap", marginBottom: "1rem" }}>{data.education}</p>

          <h3 style={{ borderBottom: "1px solid #ccc", paddingBottom: "5px", marginBottom: "10px" }}>SKILLS</h3>
          <p style={{ whiteSpace: "pre-wrap", marginBottom: "1rem" }}>{data.skills}</p>

          <h3 style={{ borderBottom: "1px solid #ccc", paddingBottom: "5px", marginBottom: "10px" }}>EXPERIENCE</h3>
          <p style={{ whiteSpace: "pre-wrap" }}>{data.experience}</p>
        </div>
      </div>
    </div>
  );
}
