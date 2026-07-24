import "./globals.css";
import Sidebar from "@/components/Sidebar";

export const metadata = {
  title: "LPUHUB | Premium Student Workspace",
  description: "Track assignments, generate resume, store notes, todo list, file converter.",
  manifest: "/manifest.json",
  themeColor: "#FF7B54",
  appleWebApp: {
    capable: true,
    statusBarStyle: "default",
    title: "LPUHUB",
  },
  viewport: {
    width: "device-width",
    initialScale: 1,
    maximumScale: 1,
  },
};

export default function RootLayout({ children }) {
  // Script to prevent theme flashing on load
  const themeScript = `
    (function() {
      try {
        var savedTheme = localStorage.getItem('theme');
        if (savedTheme) {
          document.documentElement.setAttribute('data-theme', savedTheme);
        } else if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
          document.documentElement.setAttribute('data-theme', 'dark');
        } else {
          document.documentElement.setAttribute('data-theme', 'light');
        }
      } catch (e) {}
    })();
  `;

  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="apple-touch-icon" href="/icon-192x192.png" />
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>
        <div className="app-container">
          <Sidebar />
          <main className="main-content">
            {children}
          </main>
        </div>
      </body>
    </html>
  );
}
