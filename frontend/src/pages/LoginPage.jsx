import { useState } from "react";
import API from "../services/api";
import { useNavigate } from "react-router-dom";

function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [focusedField, setFocusedField] = useState(null);
  const navigate = useNavigate();

  const handleLogin = async () => {
    if (!email || !password) {
      setError("Please enter both email and password.");
      return;
    }
    try {
      setLoading(true);
      setError("");
      const res = await API.post("/auth/login", { email, password });
      localStorage.setItem("token", res.data.token);
      navigate("/dashboard");
      window.location.reload();
    } catch (err) {
      setError("Invalid email or password. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === "Enter") handleLogin();
  };

  const inputStyle = (field) => ({
    width: "100%",
    background: "#18181f",
    border: `1px solid ${focusedField === field ? "#d4922a" : "rgba(255,255,255,0.1)"}`,
    borderRadius: 10,
    padding: "12px 16px 12px 42px",
    fontFamily: "'DM Sans', sans-serif",
    fontSize: 14,
    color: "#f0ede8",
    outline: "none",
    transition: "border .15s, box-shadow .15s",
    boxShadow: focusedField === field ? "0 0 0 3px rgba(240,180,41,0.13)" : "none",
  });

  return (
    <div style={{
      minHeight: "100vh", display: "flex",
      background: "#0a0a0c", fontFamily: "'DM Sans', sans-serif",
    }}>

      {/* ── Left panel ── */}
      <div style={{
        width: 480, flexShrink: 0,
        background: "#111116", borderRight: "1px solid rgba(255,255,255,0.06)",
        display: "flex", flexDirection: "column", justifyContent: "center",
        padding: "60px 52px", position: "relative", zIndex: 1,
      }}>

        {/* Logo */}
        <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 48 }}>
          <div style={{
            width: 34, height: 34,
            background: "linear-gradient(135deg, #f0b429, #d4922a)",
            borderRadius: 8, display: "flex", alignItems: "center", justifyContent: "center",
            fontFamily: "'Playfair Display', serif", fontWeight: 700, fontSize: 15, color: "#0a0a0c",
          }}>R</div>
          <div>
            <div style={{ fontFamily: "'Playfair Display', serif", fontSize: 17, fontWeight: 600, color: "#f0ede8" }}>RiskIQ</div>
            <div style={{ fontSize: 10, letterSpacing: ".08em", textTransform: "uppercase", color: "#5a5750" }}>Enterprise Platform</div>
          </div>
        </div>

        <h1 style={{
          fontFamily: "'Playfair Display', serif", fontSize: 28, fontWeight: 600,
          color: "#f0ede8", letterSpacing: "-.02em", marginBottom: 8,
        }}>Welcome back</h1>
        <p style={{ fontSize: 14, color: "#a09d96", marginBottom: 36, lineHeight: 1.6 }}>
          Sign in to your risk management dashboard
        </p>

        {/* Error */}
        {error && (
          <div style={{
            display: "flex", alignItems: "center", gap: 10,
            background: "rgba(255,77,109,0.1)", border: "1px solid rgba(255,77,109,0.25)",
            borderRadius: 10, padding: "12px 16px", marginBottom: 20,
            fontSize: 13, color: "#ff4d6d",
          }}>
            <span style={{ fontSize: 14 }}>⚠</span> {error}
          </div>
        )}

        {/* Email */}
        <div style={{ marginBottom: 16 }}>
          <label style={{ fontSize: 12, fontWeight: 500, color: "#a09d96", display: "block", marginBottom: 6 }}>
            Email Address
          </label>
          <div style={{ position: "relative" }}>
            <span style={{
              position: "absolute", left: 14, top: "50%", transform: "translateY(-50%)",
              fontSize: 14, color: focusedField === "email" ? "#d4922a" : "#5a5750",
              transition: "color .15s", userSelect: "none",
            }}>✉</span>
            <input
              type="email"
              placeholder="you@company.com"
              value={email}
              onChange={e => setEmail(e.target.value)}
              onKeyPress={handleKeyPress}
              onFocus={() => setFocusedField("email")}
              onBlur={() => setFocusedField(null)}
              disabled={loading}
              required
              style={inputStyle("email")}
            />
          </div>
        </div>

        {/* Password */}
        <div style={{ marginBottom: 12 }}>
          <label style={{ fontSize: 12, fontWeight: 500, color: "#a09d96", display: "block", marginBottom: 6 }}>
            Password
          </label>
          <div style={{ position: "relative" }}>
            <span style={{
              position: "absolute", left: 14, top: "50%", transform: "translateY(-50%)",
              fontSize: 14, color: focusedField === "password" ? "#d4922a" : "#5a5750",
              transition: "color .15s", userSelect: "none",
            }}>⬡</span>
            <input
              type="password"
              placeholder="••••••••••"
              value={password}
              onChange={e => setPassword(e.target.value)}
              onKeyPress={handleKeyPress}
              onFocus={() => setFocusedField("password")}
              onBlur={() => setFocusedField(null)}
              disabled={loading}
              required
              style={inputStyle("password")}
            />
          </div>
        </div>

        <div style={{ textAlign: "right", marginBottom: 24 }}>
          <a href="#" style={{ fontSize: 12, color: "#f0b429", textDecoration: "none" }}>Forgot password?</a>
        </div>

        {/* Submit */}
        <button
          onClick={handleLogin}
          disabled={loading}
          style={{
            width: "100%", background: loading ? "#2a2a2a" : "linear-gradient(135deg, #f0b429, #d4922a)",
            border: "none", borderRadius: 10, padding: "13px 20px",
            fontFamily: "'DM Sans', sans-serif", fontSize: 15, fontWeight: 600,
            color: loading ? "#5a5750" : "#0a0a0c", cursor: loading ? "not-allowed" : "pointer",
            boxShadow: loading ? "none" : "0 4px 20px rgba(240,180,41,0.3)",
            transition: "all .15s", display: "flex", alignItems: "center", justifyContent: "center", gap: 10,
          }}
          onMouseEnter={e => { if (!loading) { e.currentTarget.style.transform = "translateY(-1px)"; e.currentTarget.style.boxShadow = "0 6px 28px rgba(240,180,41,.45)"; }}}
          onMouseLeave={e => { e.currentTarget.style.transform = ""; e.currentTarget.style.boxShadow = loading ? "none" : "0 4px 20px rgba(240,180,41,0.3)"; }}
        >
          {loading ? (
            <>
              <span style={{
                width: 16, height: 16, border: "2px solid rgba(255,255,255,0.2)",
                borderTopColor: "#fff", borderRadius: "50%",
                display: "inline-block", animation: "spin .7s linear infinite",
              }} />
              Signing in…
            </>
          ) : "Sign In to Dashboard →"}
        </button>

        <p style={{ textAlign: "center", fontSize: 12, color: "#5a5750", marginTop: 24 }}>
          Secure login with encrypted connection
        </p>
      </div>

      {/* ── Right panel ── */}
      <div style={{
        flex: 1, position: "relative", overflow: "hidden",
        display: "flex", alignItems: "center", justifyContent: "center", flexDirection: "column", gap: 14,
        padding: 32,
      }}>
        <div style={{
          position: "absolute", top: "15%", left: "20%",
          width: 360, height: 360,
          background: "radial-gradient(circle, rgba(240,180,41,0.07) 0%, transparent 70%)",
          borderRadius: "50%", pointerEvents: "none",
        }} />
        <div style={{
          position: "absolute", bottom: "15%", right: "15%",
          width: 260, height: 260,
          background: "radial-gradient(circle, rgba(54,211,153,0.05) 0%, transparent 70%)",
          borderRadius: "50%", pointerEvents: "none",
        }} />

        {[
          { label: "Risks Analyzed Today", value: "1,284", delta: "↑ 12.4% from yesterday", deltaColor: "#36d399" },
          { label: "Average Risk Score", value: "42.7", valueColor: "#f0b429", delta: "→ Stable this week", deltaColor: "#5a5750" },
          { label: "Critical Alerts", value: "23", valueColor: "#ff4d6d", delta: "↑ 3 new today", deltaColor: "#ff4d6d" },
        ].map((s, i) => (
          <div key={s.label} style={{
            background: "#111116", border: "1px solid rgba(255,255,255,0.07)",
            borderRadius: 14, padding: "20px 24px", width: 220,
            position: "relative", zIndex: 1,
            animation: `fadeUp .5s ${0.1 + i * 0.1}s cubic-bezier(.16,1,.3,1) both`,
          }}>
            <div style={{ fontSize: 10, letterSpacing: ".1em", textTransform: "uppercase", color: "#5a5750", marginBottom: 8 }}>{s.label}</div>
            <div style={{
              fontFamily: "'Playfair Display', serif", fontSize: 30, fontWeight: 600,
              color: s.valueColor || "#f0ede8", lineHeight: 1,
            }}>{s.value}</div>
            <div style={{ fontSize: 11, color: s.deltaColor, marginTop: 6 }}>{s.delta}</div>
          </div>
        ))}
      </div>

      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@600;700&family=DM+Sans:wght@400;500;600&display=swap');
        * { box-sizing: border-box; margin: 0; padding: 0; }
        input::placeholder { color: #5a5750; }
        @keyframes spin { to { transform: rotate(360deg); } }
        @keyframes fadeUp { from { opacity:0; transform:translateY(20px); } to { opacity:1; transform:translateY(0); } }
        @media (max-width: 768px) {
          div[style*="width: 480px"] { width: 100% !important; }
          div[style*="flex: 1"] { display: none !important; }
        }
      `}</style>
    </div>
  );
}

export default LoginPage;
