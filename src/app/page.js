import Link from "next/link";

export default function Home() {
  const features = [
    { name: "Assignments", desc: "Track all your assignments & deadlines", path: "/assignments", icon: "📝" },
    { name: "Todo List", desc: "Manage daily tasks simply", path: "/todo", icon: "✅" },
    { name: "Study Notes", desc: "Store and organize your study materials", path: "/notes", icon: "📚" },
    { name: "Resume Gen", desc: "Create an AI-free, standard format resume", path: "/resume", icon: "📄" },
    { name: "File Converter", desc: "Mock file converter (pdf, word, excel)", path: "/converter", icon: "🔄" },
  ];

  return (
    <div className="animate-fade-in">
      <h1 className="title">👋 Welcome to LPUHUB</h1>
      <p style={{ color: "var(--text-muted)", marginBottom: "2.5rem", fontSize: "1.1rem" }}>Your premium, all-in-one student workspace.</p>
      
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))", gap: "2rem" }}>
        {features.map((feat) => (
          <Link href={feat.path} key={feat.name} style={{ textDecoration: "none", color: "inherit" }}>
            <div className="card" style={{ height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", position: "relative", overflow: "hidden" }}>
              <div style={{ position: "absolute", top: "-20px", right: "-20px", fontSize: "6rem", opacity: 0.05, transform: "rotate(15deg)", pointerEvents: "none" }}>
                {feat.icon}
              </div>
              <div style={{ position: "relative", zIndex: 1 }}>
                <div style={{ fontSize: "2.5rem", marginBottom: "1.2rem", textShadow: "0 4px 10px rgba(0,0,0,0.1)" }}>{feat.icon}</div>
                <h3 style={{ marginBottom: "0.5rem", fontSize: "1.4rem", fontWeight: "700" }}>{feat.name}</h3>
                <p style={{ color: "var(--text-muted)", fontSize: "0.95rem", lineHeight: 1.5 }}>{feat.desc}</p>
              </div>
              <div style={{ marginTop: "1.5rem", position: "relative", zIndex: 1, display: "flex", alignItems: "center", gap: "5px" }}>
                <span style={{ color: "var(--primary)", fontWeight: "700", fontSize: "0.95rem", textTransform: "uppercase", letterSpacing: "1px" }}>Launch</span>
                <span style={{ color: "var(--primary)", fontSize: "1.2rem" }}>→</span>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
