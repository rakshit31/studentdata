"use client";
import { useState } from "react";
import { jsPDF } from "jspdf";
import mammoth from "mammoth";

export default function FileConverter() {
  const [file, setFile] = useState(null);
  const [format, setFormat] = useState("pdf");
  const [isConverting, setIsConverting] = useState(false);

  const extractText = async (fileObj) => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      
      if (fileObj.name.toLowerCase().endsWith(".docx")) {
        reader.onload = async (e) => {
          try {
            const arrayBuffer = e.target.result;
            const result = await mammoth.extractRawText({ arrayBuffer });
            resolve(result.value);
          } catch (err) {
            console.error(err);
            reject("Could not extract text from docx.");
          }
        };
        reader.readAsArrayBuffer(fileObj);
      } else {
        // Assume it's a txt, csv, or basic text file
        reader.onload = (e) => resolve(e.target.result);
        reader.readAsText(fileObj);
      }
    });
  };

  const triggerDownload = (blob, filename) => {
    const downloadUrl = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = downloadUrl;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(downloadUrl);
  };

  const handleConvert = async (e) => {
    e.preventDefault();
    if (!file) return alert("Please select a file first.");
    setIsConverting(true);
    
    try {
      const originalName = file.name.split('.').slice(0, -1).join('.') || "document";
      const newFileName = `${originalName}-converted`;
      
      // Extract original text
      let textContent = await extractText(file);
      if (!textContent) textContent = "No text content could be extracted.";

      if (format === "pdf") {
        const doc = new jsPDF();
        // Split text so it wraps instead of running off the page
        const lines = doc.splitTextToSize(textContent, 180);
        doc.text(lines, 10, 10);
        doc.save(`${newFileName}.pdf`);
      } 
      else if (format === "doc") {
        const safeText = textContent.replace(/</g, "&lt;").replace(/>/g, "&gt;");
        const fileContent = `<html xmlns:w="urn:schemas-microsoft-com:office:word">
          <head><meta charset="utf-8"><title>Converted</title></head>
          <body>
            <div style="white-space: pre-wrap; font-family: Arial, sans-serif;">${safeText}</div>
          </body>
        </html>`;
        const blob = new Blob([fileContent], { type: "application/msword" });
        triggerDownload(blob, `${newFileName}.doc`);
      } 
      else if (format === "xls") {
        const safeText = textContent.replace(/</g, "&lt;").replace(/>/g, "&gt;");
        const fileContent = `<html xmlns:x="urn:schemas-microsoft-com:office:excel">
          <head><meta charset="utf-8"></head>
          <body>
            <table border="1">
              <tr><th>Extracted Content</th></tr>
              <tr><td><pre style="white-space: pre-wrap;">${safeText}</pre></td></tr>
            </table>
          </body>
        </html>`;
        const blob = new Blob([fileContent], { type: "application/vnd.ms-excel" });
        triggerDownload(blob, `${newFileName}.xls`);
      }
    } catch (err) {
      alert("Error converting file: " + err);
    } finally {
      setIsConverting(false);
    }
  };

  return (
    <div className="animate-fade-in">
      <h1 className="title">🔄 File Converter</h1>
      
      <div className="card" style={{ maxWidth: "600px", margin: "0 auto", textAlign: "center" }}>
        <h3 style={{ marginBottom: "1rem" }}>Universal Content Converter</h3>
        <p style={{ color: "var(--text-muted)", marginBottom: "2rem" }}>Upload a .docx or .txt file to convert its content.</p>
        
        <form onSubmit={handleConvert} style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}>
          
          <div style={{ border: "2px dashed var(--primary)", padding: "2rem", borderRadius: "var(--radius)", backgroundColor: "rgba(255, 123, 84, 0.05)", transition: "all 0.3s ease" }}>
            <input 
              type="file" 
              accept=".txt,.csv,.docx"
              onChange={e => setFile(e.target.files[0])} 
              style={{ display: "block", margin: "0 auto" }}
            />
            {file && <p style={{ marginTop: "1rem", color: "var(--success)", fontWeight: "bold" }}>Selected: {file.name}</p>}
          </div>

          <div className="input-group" style={{ textAlign: "left" }}>
            <label>Convert To</label>
            <select className="input" value={format} onChange={e => setFormat(e.target.value)}>
              <option value="pdf">📄 PDF (.pdf)</option>
              <option value="doc">📝 Word (.doc)</option>
              <option value="xls">📊 Excel (.xls)</option>
            </select>
          </div>

          <button type="submit" className="btn" disabled={isConverting} style={{ padding: "1rem", fontSize: "1.1rem" }}>
            {isConverting ? "⏳ Processing Content..." : "🚀 Convert & Download"}
          </button>
        </form>
        <p style={{ marginTop: "1rem", fontSize: "0.85rem", color: "var(--text-muted)", textAlign: "left" }}>
          *Note: This feature extracts raw text from .txt and .docx files and rewrites them natively into the new format on your device (no data leaves your browser!). Images/complex formatting are omitted.
        </p>
      </div>
    </div>
  );
}
