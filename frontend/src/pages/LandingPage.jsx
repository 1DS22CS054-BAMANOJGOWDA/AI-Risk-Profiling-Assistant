import { useNavigate } from "react-router-dom";

function LandingPage() {
  const navigate = useNavigate();

  const features = [
    {
      icon: "⬡",
      label: "AI Risk Analysis",
      desc: "Analyze age, BMI, smoking habits, blood pressure, and cholesterol to calculate a precise risk score.",
      accent: "#f0b429",
    },
    {
      icon: "◈",
      label: "Vector Similarity Search",
      desc: "Uses vector embeddings to compare client profiles with historical data to identify similar risk cases.",
      accent: "#36d399",
    },
    {
      icon: "◎",
      label: "AI Underwriting Insights",
      desc: "Large Language Model generates intelligent explanations for client risk levels and recommendations.",
      accent: "#f0b429",
    },
    {
      icon: "◆",
      label: "Premium Recommendation",
      desc: "Automatically suggests an insurance premium based on risk level and financial factors.",
      accent: "#36d399",
    },
    {
      icon: "▣",
      label: "Risk History Dashboard",
      desc: "Stores and displays all analyzed client profiles with risk scores and deep analytics.",
      accent: "#f0b429",
    },
    {
      icon: "◉",
      label: "PDF Risk Reports",
      desc: "Export professional risk analysis reports including client details, AI insights, and premium data.",
      accent: "#36d399",
    },
    {
      icon: "⬟",
      label: "AI Chat Assistant",
      desc: "Ask AI questions about a client profile and receive intelligent explanations and recommendations.",
      accent: "#f0b429",
    },
  ];

  return (
    <div style={{ background: "#0a0a0c", minHeight: "100vh", fontFamily: "'DM Sans', sans-serif", color: "#f0ede8" }}>

      {/* ── Navbar ── */}
      <nav style={{
        position: "fixed", top: 0, left: 0, right: 0, zIndex: 50,
        display: "flex", alignItems: "center", justifyContent: "space-between",
        padding: "0 48px", height: "64px",
        background: "rgba(10,10,12,0.8)", backdropFilter: "blur(16px)",
        borderBottom: "1px solid rgba(255,255,255,0.06)",
      }}>
        <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
          <div style={{
            width: 34, height: 34,
            background: "linear-gradient(135deg, #f0b429, #d4922a)",
            borderRadius: 8, display: "flex", alignItems: "center", justifyContent: "center",
            fontFamily: "'Playfair Display', serif", fontWeight: 700, fontSize: 15, color: "#0a0a0c",
          }}>R</div>
          <span style={{ fontFamily: "'Playfair Display', serif", fontSize: 18, fontWeight: 600 }}>
            RiskIQ
          </span>
        </div>
        <button
          onClick={() => navigate("/login")}
          style={{
            background: "linear-gradient(135deg, #f0b429, #d4922a)",
            border: "none", borderRadius: 8, padding: "9px 22px",
            fontFamily: "'DM Sans', sans-serif", fontSize: 14, fontWeight: 600,
            color: "#0a0a0c", cursor: "pointer",
            boxShadow: "0 4px 16px rgba(240,180,41,0.3)",
            transition: "all .15s",
          }}
          onMouseEnter={e => { e.target.style.transform = "translateY(-1px)"; e.target.style.boxShadow = "0 6px 24px rgba(240,180,41,0.45)"; }}
          onMouseLeave={e => { e.target.style.transform = ""; e.target.style.boxShadow = "0 4px 16px rgba(240,180,41,0.3)"; }}
        >
          Sign In
        </button>
      </nav>

      {/* ── Hero ── */}
      <section style={{
        paddingTop: 120, paddingBottom: 100,
        maxWidth: 1200, margin: "0 auto", padding: "120px 48px 100px",
        display: "grid", gridTemplateColumns: "1fr 1fr", gap: 72, alignItems: "center",
      }}>
        <div style={{ animation: "fadeUp .6s cubic-bezier(.16,1,.3,1) both" }}>
          <div style={{
            display: "inline-flex", alignItems: "center", gap: 8,
            fontSize: 11, fontWeight: 600, letterSpacing: ".12em", textTransform: "uppercase",
            color: "#f0b429", padding: "5px 14px",
            background: "rgba(240,180,41,0.12)", border: "1px solid rgba(240,180,41,0.25)",
            borderRadius: 99, marginBottom: 22,
          }}>
            ⬡ AI-Powered Platform
          </div>

          <h1 style={{
            fontFamily: "'Playfair Display', serif",
            fontSize: "clamp(2.6rem, 5vw, 4.2rem)",
            fontWeight: 700, lineHeight: 1.08, letterSpacing: "-.03em",
            marginBottom: 20,
          }}>
            AI-Powered<br />
            <span style={{
              background: "linear-gradient(135deg, #f0b429, #d4922a)",
              WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent",
            }}>
              Insurance Risk
            </span><br />
            Profiling
          </h1>

          <p style={{ fontSize: 16, color: "#a09d96", lineHeight: 1.75, maxWidth: 480, marginBottom: 36 }}>
            An intelligent underwriting assistant that analyzes client health and lifestyle
            data to evaluate risk levels, generate AI insights, recommend insurance premiums,
            and produce professional reports.
          </p>

          <div style={{ display: "flex", gap: 12 }}>
            <button
              onClick={() => navigate("/login")}
              style={{
                background: "linear-gradient(135deg, #f0b429, #d4922a)",
                border: "none", borderRadius: 10, padding: "13px 30px",
                fontFamily: "'DM Sans', sans-serif", fontSize: 15, fontWeight: 600,
                color: "#0a0a0c", cursor: "pointer",
                boxShadow: "0 4px 20px rgba(240,180,41,0.35)", transition: "all .15s",
              }}
              onMouseEnter={e => { e.currentTarget.style.transform = "translateY(-2px)"; e.currentTarget.style.boxShadow = "0 8px 28px rgba(240,180,41,.45)"; }}
              onMouseLeave={e => { e.currentTarget.style.transform = ""; e.currentTarget.style.boxShadow = "0 4px 20px rgba(240,180,41,.35)"; }}
            >
              Get Started →
            </button>
            <button
              onClick={() => navigate("/login")}
              style={{
                background: "transparent", border: "1px solid rgba(255,255,255,0.1)",
                borderRadius: 10, padding: "13px 24px",
                fontFamily: "'DM Sans', sans-serif", fontSize: 15, fontWeight: 500,
                color: "#a09d96", cursor: "pointer", transition: "all .15s",
              }}
              onMouseEnter={e => { e.currentTarget.style.borderColor = "rgba(240,180,41,0.3)"; e.currentTarget.style.color = "#f0ede8"; }}
              onMouseLeave={e => { e.currentTarget.style.borderColor = "rgba(255,255,255,0.1)"; e.currentTarget.style.color = "#a09d96"; }}
            >
              View Demo
            </button>
          </div>

          {/* Stats row */}
          <div style={{
            display: "flex", gap: 36, marginTop: 52, paddingTop: 36,
            borderTop: "1px solid rgba(255,255,255,0.06)",
          }}>
            {[["98.4%", "Accuracy Rate"], ["2.3ms", "Analysis Speed"], ["500K+", "Assessments"]].map(([v, l]) => (
              <div key={l}>
                <div style={{ fontFamily: "'Playfair Display', serif", fontSize: 26, fontWeight: 600, color: "#f0ede8" }}>{v}</div>
                <div style={{ fontSize: 11, color: "#5a5750", marginTop: 3, letterSpacing: ".04em" }}>{l}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Hero visual card */}
        <div style={{
          background: "#111116", border: "1px solid rgba(255,255,255,0.07)",
          borderRadius: 20, padding: 28, position: "relative", overflow: "hidden",
        }}>
          <div style={{
            position: "absolute", top: 0, left: 0, right: 0, height: 2,
            background: "linear-gradient(90deg, transparent, #f0b429, transparent)",
          }} />
          <div style={{
            position: "absolute", top: "10%", right: "-10%",
            width: 200, height: 200,
            background: "radial-gradient(circle, rgba(240,180,41,0.07) 0%, transparent 70%)",
            borderRadius: "50%", pointerEvents: "none",
          }} />

          <div style={{ fontSize: 10, fontWeight: 600, letterSpacing: ".12em", textTransform: "uppercase", color: "#5a5750", marginBottom: 16 }}>
            Live Risk Assessment
          </div>

          <div style={{
            fontFamily: "'Playfair Display', serif", fontSize: 56, fontWeight: 700, lineHeight: 1,
            background: "linear-gradient(135deg, #ff7849, #ff4d6d)",
            WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", marginBottom: 10,
          }}>78</div>

          <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 16 }}>
            <span style={{
              display: "inline-flex", alignItems: "center", gap: 5, padding: "3px 10px",
              borderRadius: 99, fontSize: 10, fontWeight: 600, letterSpacing: ".05em", textTransform: "uppercase",
              color: "#ff4d6d", background: "rgba(255,77,109,.12)", border: "1px solid rgba(255,77,109,.25)",
            }}>
              <span style={{ width: 5, height: 5, borderRadius: "50%", background: "#ff4d6d", display: "inline-block" }} />
              Critical Risk
            </span>
            <span style={{ fontSize: 10, color: "#5a5750" }}>Updated 2s ago</span>
          </div>

          <div style={{ height: 5, borderRadius: 99, background: "#1f1f28", overflow: "hidden", marginBottom: 16 }}>
            <div style={{ width: "78%", height: "100%", background: "linear-gradient(90deg, #ff7849, #ff4d6d)", borderRadius: 99 }} />
          </div>

          {[["Financial Exposure", "High", "#ff7849", "rgba(255,120,73,.12)", "rgba(255,120,73,.25)"],
            ["Compliance Status", "Medium", "#f0b429", "rgba(240,180,41,.12)", "rgba(240,180,41,.25)"],
            ["Operational Risk", "Low", "#36d399", "rgba(54,211,153,.12)", "rgba(54,211,153,.25)"]].map(([label, val, c, bg, border]) => (
            <div key={label} style={{
              display: "flex", alignItems: "center", justifyContent: "space-between",
              padding: "9px 0", borderTop: "1px solid rgba(255,255,255,0.05)",
            }}>
              <span style={{ fontSize: 12, color: "#a09d96" }}>{label}</span>
              <span style={{
                display: "inline-flex", alignItems: "center", gap: 5, padding: "3px 9px",
                borderRadius: 99, fontSize: 10, fontWeight: 600, textTransform: "uppercase",
                color: c, background: bg, border: `1px solid ${border}`,
              }}>
                <span style={{ width: 5, height: 5, borderRadius: "50%", background: c, display: "inline-block" }} />
                {val}
              </span>
            </div>
          ))}

          <div style={{
            display: "flex", alignItems: "center", justifyContent: "space-between",
            padding: "9px 0", borderTop: "1px solid rgba(255,255,255,0.05)",
          }}>
            <span style={{ fontSize: 12, color: "#a09d96" }}>AI Confidence</span>
            <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 12, color: "#f0ede8" }}>94.2%</span>
          </div>
        </div>
      </section>

      {/* ── Features ── */}
      <section style={{ padding: "80px 48px", maxWidth: 1200, margin: "0 auto" }}>
        <div style={{ textAlign: "center", marginBottom: 56 }}>
          <div style={{
            display: "inline-block", fontSize: 10, fontWeight: 600,
            letterSpacing: ".14em", textTransform: "uppercase",
            color: "#d4922a", marginBottom: 14,
          }}>Platform Capabilities</div>
          <h2 style={{
            fontFamily: "'Playfair Display', serif",
            fontSize: "clamp(1.8rem, 3vw, 2.8rem)", fontWeight: 600,
            letterSpacing: "-.02em", color: "#f0ede8",
          }}>Key Features</h2>
        </div>

        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
          gap: 16,
        }}>
          {features.map((f) => (
            <div
              key={f.label}
              style={{
                background: "#111116", border: "1px solid rgba(255,255,255,0.06)",
                borderRadius: 14, padding: "24px 24px 24px",
                transition: "all .2s cubic-bezier(.16,1,.3,1)", cursor: "default",
                position: "relative", overflow: "hidden",
              }}
              onMouseEnter={e => {
                e.currentTarget.style.borderColor = "rgba(240,180,41,0.22)";
                e.currentTarget.style.transform = "translateY(-2px)";
                e.currentTarget.style.boxShadow = "0 0 32px rgba(240,180,41,0.1)";
              }}
              onMouseLeave={e => {
                e.currentTarget.style.borderColor = "rgba(255,255,255,0.06)";
                e.currentTarget.style.transform = "";
                e.currentTarget.style.boxShadow = "";
              }}
            >
              <div style={{
                position: "absolute", inset: 0,
                background: "linear-gradient(135deg, rgba(255,255,255,0.015), transparent 60%)",
                pointerEvents: "none",
              }} />
              <div style={{
                width: 40, height: 40, borderRadius: 10, marginBottom: 16,
                background: f.accent === "#f0b429" ? "rgba(240,180,41,0.12)" : "rgba(54,211,153,0.1)",
                border: `1px solid ${f.accent === "#f0b429" ? "rgba(240,180,41,0.22)" : "rgba(54,211,153,0.2)"}`,
                display: "flex", alignItems: "center", justifyContent: "center",
                fontSize: 18, color: f.accent,
              }}>
                {f.icon}
              </div>
              <h3 style={{
                fontFamily: "'Playfair Display', serif", fontSize: 16,
                fontWeight: 500, color: "#f0ede8", marginBottom: 8,
              }}>{f.label}</h3>
              <p style={{ fontSize: 13, color: "#5a5750", lineHeight: 1.65 }}>{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── CTA ── */}
      <section style={{ padding: "80px 48px" }}>
        <div style={{
          maxWidth: 720, margin: "0 auto", textAlign: "center",
          background: "#111116", border: "1px solid rgba(240,180,41,0.2)",
          borderRadius: 20, padding: "60px 48px", position: "relative", overflow: "hidden",
        }}>
          <div style={{
            position: "absolute", top: 0, left: 0, right: 0, height: 2,
            background: "linear-gradient(90deg, transparent, #f0b429, transparent)",
          }} />
          <div style={{
            position: "absolute", top: "50%", left: "50%", transform: "translate(-50%, -50%)",
            width: 400, height: 400,
            background: "radial-gradient(circle, rgba(240,180,41,0.06) 0%, transparent 70%)",
            pointerEvents: "none",
          }} />
          <h2 style={{
            fontFamily: "'Playfair Display', serif",
            fontSize: "clamp(1.6rem, 3vw, 2.4rem)", fontWeight: 600,
            letterSpacing: "-.02em", marginBottom: 16, color: "#f0ede8",
          }}>
            Ready to Transform Your<br />Underwriting Process?
          </h2>
          <p style={{ fontSize: 15, color: "#a09d96", lineHeight: 1.7, marginBottom: 36, maxWidth: 480, margin: "0 auto 36px" }}>
            Start using the AI Risk Profiling Assistant today and make faster, smarter
            underwriting decisions with data-driven insights.
          </p>
          <button
            onClick={() => navigate("/login")}
            style={{
              background: "linear-gradient(135deg, #f0b429, #d4922a)",
              border: "none", borderRadius: 10, padding: "14px 36px",
              fontFamily: "'DM Sans', sans-serif", fontSize: 15, fontWeight: 600,
              color: "#0a0a0c", cursor: "pointer",
              boxShadow: "0 4px 24px rgba(240,180,41,0.35)", transition: "all .15s",
            }}
            onMouseEnter={e => { e.currentTarget.style.transform = "translateY(-2px)"; e.currentTarget.style.boxShadow = "0 8px 32px rgba(240,180,41,.5)"; }}
            onMouseLeave={e => { e.currentTarget.style.transform = ""; e.currentTarget.style.boxShadow = "0 4px 24px rgba(240,180,41,.35)"; }}
          >
            Get Started Now →
          </button>
        </div>
      </section>

      {/* ── Footer ── */}
      <footer style={{
        borderTop: "1px solid rgba(255,255,255,0.06)",
        padding: "36px 48px",
        display: "flex", alignItems: "center", justifyContent: "space-between",
        flexWrap: "wrap", gap: 12,
      }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <div style={{
            width: 28, height: 28, background: "linear-gradient(135deg, #f0b429, #d4922a)",
            borderRadius: 7, display: "flex", alignItems: "center", justifyContent: "center",
            fontFamily: "'Playfair Display', serif", fontWeight: 700, fontSize: 13, color: "#0a0a0c",
          }}>R</div>
          <span style={{ fontFamily: "'Playfair Display', serif", fontSize: 15, fontWeight: 600, color: "#f0ede8" }}>RiskIQ</span>
        </div>
        <p style={{ fontSize: 12, color: "#5a5750" }}>
          © 2026 AI Risk Profiling Assistant. All rights reserved.
        </p>
      </footer>

      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@600;700&family=DM+Sans:wght@400;500;600&family=JetBrains+Mono:wght@400&display=swap');
        @keyframes fadeUp { from { opacity:0; transform:translateY(28px); } to { opacity:1; transform:translateY(0); } }
        * { box-sizing: border-box; margin: 0; padding: 0; }
        @media (max-width: 900px) {
          section:first-of-type { grid-template-columns: 1fr !important; padding: 100px 24px 60px !important; }
        }
      `}</style>
    </div>
  );
}

export default LandingPage;
