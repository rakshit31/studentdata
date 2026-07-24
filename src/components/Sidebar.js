"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useEffect } from "react";

export default function Sidebar() {
  const pathname = usePathname();
  const [theme, setTheme] = useState("light");

  useEffect(() => {
    // Check local storage or system preference on mount
    const savedTheme = localStorage.getItem("theme");
    if (savedTheme) {
      setTheme(savedTheme);
      document.documentElement.setAttribute("data-theme", savedTheme);
    } else if (window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches) {
      setTheme("dark");
      document.documentElement.setAttribute("data-theme", "dark");
    }
  }, []);

  const toggleTheme = () => {
    const newTheme = theme === "light" ? "dark" : "light";
    setTheme(newTheme);
    document.documentElement.setAttribute("data-theme", newTheme);
    localStorage.setItem("theme", newTheme);
  };

  const navItems = [
    { name: "Dashboard", path: "/", icon: "🏠" },
    { name: "Assignments", path: "/assignments", icon: "📝" },
    { name: "Todo List", path: "/todo", icon: "✅" },
    { name: "Study Notes", path: "/notes", icon: "📚" },
    { name: "AI Free Resume", path: "/resume", icon: "📄" },
    { name: "File Converter", path: "/converter", icon: "🔄" },
  ];

  return (
    <aside className="sidebar">
      <div className="sidebar-logo">
        🎓 <span>LPUHUB</span>
      </div>
      <nav style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
        {navItems.map((item) => (
          <Link
            key={item.path}
            href={item.path}
            className={`nav-link ${pathname === item.path ? "active" : ""}`}
            title={item.name}
          >
            <span className="icon" style={{ fontSize: "1.3rem", display: "inline-block", zIndex: 1 }}>{item.icon}</span>
            <span style={{ zIndex: 1 }}>{item.name}</span>
          </Link>
        ))}
      </nav>

      <button className="theme-toggle" onClick={toggleTheme} title="Toggle Theme">
        {theme === "light" ? "🌙" : "☀️"}
        <span>{theme === "light" ? "Dark Mode" : "Light Mode"}</span>
      </button>
    </aside>
  );
}
