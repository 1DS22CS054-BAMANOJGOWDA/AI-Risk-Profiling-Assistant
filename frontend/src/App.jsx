import { BrowserRouter, Routes, Route, NavLink, useNavigate } from "react-router-dom";

import LandingPage from "./pages/LandingPage";
import LoginPage from "./pages/LoginPage";
import Dashboard from "./pages/Dashboard";
import AnalyzeRisk from "./pages/AnalyzeRisk";
import RiskHistory from "./pages/RiskHistory";

function TopNav() {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/");
    window.location.reload();
  };

  const navLinkStyle = ({ isActive }) => ({
    display: "inline-flex",
    alignItems: "center",
    gap: 7,
    padding: "7px 16px",
    borderRadius: 8,
    fontSize: 13,
    fontWeight: 500,
    fontFamily: "'DM Sans', sans-serif",
    textDecoration: "none",
    transition: "all .15s",
    border: isActive ? "1px solid rgba(240,180,41,0.25)" : "1px solid transparent",
    background: isActive ? "rgba(240,180,41,0.12)" : "transparent",
    color: isActive ? "#f0b429" : "#a09d96",
  });

  return (
    <nav style={{
      position: "sticky",
      top: 0,
      zIndex: 100,
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
      padding: "0 44px",
      height: 60,
      background: "rgba(17,17,22,0.92)",
      backdropFilter: "blur(16px)",
      borderBottom: "1px solid rgba(255,255,255,0.06)",
    }}>

      {/* Logo */}
      <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
        <div style={{
          width: 30, height: 30,
          background: "linear-gradient(135deg, #f0b429, #d4922a)",
          borderRadius: 7,
          display: "flex", alignItems: "center", justifyContent: "center",
          fontFamily: "'Playfair Display', serif",
          fontWeight: 700, fontSize: 14, color: "#0a0a0c",
          flexShrink: 0,
        }}>R</div>
        <span style={{
          fontFamily: "'Playfair Display', serif",
          fontSize: 16, fontWeight: 600, color: "#f0ede8", letterSpacing: "-0.01em",
        }}>RiskIQ</span>
      </div>

      {/* Nav links — side by side */}
      <div style={{ display: "flex", alignItems: "center", gap: 4 }}>
        <NavLink to="/dashboard" style={navLinkStyle}>
          <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1.5">
            <rect x="1" y="1" width="5" height="5" rx="1"/>
            <rect x="8" y="1" width="5" height="5" rx="1"/>
            <rect x="1" y="8" width="5" height="5" rx="1"/>
            <rect x="8" y="8" width="5" height="5" rx="1"/>
          </svg>
          Dashboard
        </NavLink>

        <NavLink to="/analyze" style={navLinkStyle}>
          <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1.5">
            <circle cx="7" cy="7" r="5.5"/>
            <path d="M7 4v3l2 2"/>
          </svg>
          Analyze Risk
        </NavLink>

        <NavLink to="/history" style={navLinkStyle}>
          <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1.5">
            <path d="M1.5 3.5h11M1.5 7h7M1.5 10.5h9"/>
          </svg>
          Risk History
        </NavLink>
      </div>

      {/* Right: avatar + logout */}
      <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
        <div style={{
          width: 30, height: 30, borderRadius: "50%",
          background: "linear-gradient(135deg, #f0b429, #a06c1a)",
          display: "flex", alignItems: "center", justifyContent: "center",
          fontSize: 11, fontWeight: 600, color: "#0a0a0c",
          fontFamily: "'DM Sans', sans-serif",
        }}>A</div>
        <button
          onClick={handleLogout}
          style={{
            background: "transparent",
            border: "1px solid rgba(255,255,255,0.1)",
            borderRadius: 7, padding: "6px 14px",
            fontFamily: "'DM Sans', sans-serif",
            fontSize: 12, fontWeight: 500, color: "#5a5750",
            cursor: "pointer", transition: "all .15s",
          }}
          onMouseEnter={e => { e.currentTarget.style.borderColor = "rgba(255,77,109,0.3)"; e.currentTarget.style.color = "#ff4d6d"; }}
          onMouseLeave={e => { e.currentTarget.style.borderColor = "rgba(255,255,255,0.1)"; e.currentTarget.style.color = "#5a5750"; }}
        >
          Sign Out
        </button>
      </div>
    </nav>
  );
}

function App() {
  const token = localStorage.getItem("token");

  return (
    <BrowserRouter>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@500;600;700&family=DM+Sans:wght@300;400;500;600&family=JetBrains+Mono:wght@400;500&display=swap');
        *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
        html { -webkit-font-smoothing: antialiased; }
        body { background: #0a0a0c; color: #f0ede8; font-family: 'DM Sans', sans-serif; min-height: 100vh; }
        ::-webkit-scrollbar { width: 5px; height: 5px; }
        ::-webkit-scrollbar-track { background: #111116; }
        ::-webkit-scrollbar-thumb { background: #1f1f28; border-radius: 99px; }
        ::-webkit-scrollbar-thumb:hover { background: #a06c1a; }
        a { text-decoration: none; }
      `}</style>

      {!token ? (
        <Routes>
          <Route path="/"      element={<LandingPage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="*"      element={<LandingPage />} />
        </Routes>
      ) : (
        <div style={{ minHeight: "100vh", background: "#0a0a0c" }}>
          <TopNav />
          <div style={{ minHeight: "calc(100vh - 60px)" }}>
            <Routes>
              <Route path="/dashboard" element={<Dashboard />} />
              <Route path="/analyze"   element={<AnalyzeRisk />} />
              <Route path="/history"   element={<RiskHistory />} />
              <Route path="*"          element={<Dashboard />} />
            </Routes>
          </div>
        </div>
      )}
    </BrowserRouter>
  );
}

export default App;
