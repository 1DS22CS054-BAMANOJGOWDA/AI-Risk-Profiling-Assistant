import DashboardCharts from "../components/DashboardCharts";
import { useEffect, useState } from "react";
import API from "../services/api";
import RiskChart from "../components/RiskChart";

function Dashboard() {
  const [analytics, setAnalytics] = useState({
    totalProfiles: 0,
    lowRiskCount: 0,
    mediumRiskCount: 0,
    highRiskCount: 0,
  });
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    API.get("/analytics/dashboard").then((res) => {
      setAnalytics(res.data);
      setLoaded(true);
    });
  }, []);

  const cards = [
    {
      id: 1,
      icon: "◈",
      label: "Total Profiles",
      value: analytics.totalProfiles || 0,
      color: "#f0b429",
      iconBg: "rgba(240,180,41,0.12)",
      iconBorder: "rgba(240,180,41,0.22)",
      delta: null,
    },
    {
      id: 2,
      icon: "◎",
      label: "Low Risk",
      value: analytics.lowRiskCount || 0,
      color: "#36d399",
      iconBg: "rgba(54,211,153,0.1)",
      iconBorder: "rgba(54,211,153,0.2)",
      delta: { text: "Safe clients", up: true },
    },
    {
      id: 3,
      icon: "◆",
      label: "Medium Risk",
      value: analytics.mediumRiskCount || 0,
      color: "#f0b429",
      iconBg: "rgba(240,180,41,0.12)",
      iconBorder: "rgba(240,180,41,0.22)",
      delta: { text: "Needs review", up: null },
    },
    {
      id: 4,
      icon: "⬡",
      label: "High Risk",
      value: analytics.highRiskCount || 0,
      color: "#ff4d6d",
      iconBg: "rgba(255,77,109,0.12)",
      iconBorder: "rgba(255,77,109,0.25)",
      delta: { text: "Critical cases", up: false },
    },
  ];

  const StatCard = ({ card, delay }) => (
    <div
      style={{
        background: "#111116",
        border: "1px solid rgba(255,255,255,0.06)",
        borderRadius: 14,
        padding: "22px 22px 20px",
        position: "relative",
        overflow: "hidden",
        transition: "all .2s cubic-bezier(.16,1,.3,1)",
        animation: loaded ? `fadeUp .5s ${delay}s cubic-bezier(.16,1,.3,1) both` : "none",
        cursor: "default",
      }}
      onMouseEnter={e => {
        e.currentTarget.style.borderColor = "rgba(240,180,41,0.2)";
        e.currentTarget.style.transform = "translateY(-2px)";
        e.currentTarget.style.boxShadow = "0 0 28px rgba(240,180,41,0.1)";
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
      {/* Icon */}
      <div style={{
        position: "absolute", top: 18, right: 18,
        width: 36, height: 36, borderRadius: 9,
        background: card.iconBg, border: `1px solid ${card.iconBorder}`,
        display: "flex", alignItems: "center", justifyContent: "center",
        fontSize: 16, color: card.color,
      }}>
        {card.icon}
      </div>
      <div style={{
        fontSize: 9, fontWeight: 600, letterSpacing: ".12em", textTransform: "uppercase",
        color: "#5a5750", marginBottom: 10,
      }}>
        {card.label}
      </div>
      <div style={{
        fontFamily: "'Playfair Display', serif", fontSize: 34, fontWeight: 600,
        color: card.color, lineHeight: 1, marginBottom: 7,
      }}>
        {card.value}
      </div>
      {card.delta && (
        <div style={{
          fontSize: 11, fontWeight: 500,
          color: card.delta.up === true ? "#36d399" : card.delta.up === false ? "#ff4d6d" : "#5a5750",
          display: "flex", alignItems: "center", gap: 4,
        }}>
          {card.delta.up === true ? "↑" : card.delta.up === false ? "↑" : "→"} {card.delta.text}
        </div>
      )}
    </div>
  );

  return (
    <div style={{
      padding: "40px 44px", maxWidth: 1280, margin: "0 auto",
      fontFamily: "'DM Sans', sans-serif", color: "#f0ede8",
    }}>

      {/* Header */}
      <div style={{ marginBottom: 32 }}>
        <div style={{
          fontSize: 10, fontWeight: 600, letterSpacing: ".14em",
          textTransform: "uppercase", color: "#d4922a", marginBottom: 6,
        }}>Overview</div>
        <h1 style={{
          fontFamily: "'Playfair Display', serif", fontSize: 32, fontWeight: 600,
          letterSpacing: "-.02em", color: "#f0ede8", marginBottom: 6,
        }}>Dashboard</h1>
        <p style={{ fontSize: 14, color: "#5a5750" }}>Insurance Risk Analytics Overview</p>
      </div>

      {/* Stat Cards */}
      <div style={{
        display: "grid", gridTemplateColumns: "repeat(4, 1fr)",
        gap: 16, marginBottom: 32,
      }}>
        {cards.map((card, i) => (
          <StatCard key={card.id} card={card} delay={i * 0.07} />
        ))}
      </div>

      {/* Chart Section */}
      <div style={{
        background: "#111116", border: "1px solid rgba(255,255,255,0.06)",
        borderRadius: 16, padding: 28, position: "relative", overflow: "hidden",
      }}>
        <div style={{
          position: "absolute", top: 0, left: 0, right: 0, height: 2,
          background: "linear-gradient(90deg, transparent, #f0b429, transparent)",
        }} />
        <div style={{
          position: "absolute", inset: 0,
          background: "linear-gradient(135deg, rgba(255,255,255,0.015), transparent 50%)",
          pointerEvents: "none",
        }} />

        <div style={{
          display: "flex", alignItems: "flex-end", justifyContent: "space-between",
          marginBottom: 24, paddingBottom: 20, borderBottom: "1px solid rgba(255,255,255,0.06)",
        }}>
          <div>
            <div style={{
              fontSize: 10, fontWeight: 600, letterSpacing: ".12em",
              textTransform: "uppercase", color: "#d4922a", marginBottom: 5,
            }}>Analytics</div>
            <h2 style={{
              fontFamily: "'Playfair Display', serif", fontSize: 20,
              fontWeight: 500, color: "#f0ede8",
            }}>Risk Distribution</h2>
            <p style={{ fontSize: 13, color: "#5a5750", marginTop: 3 }}>
              Overview of risk levels across all profiles
            </p>
          </div>

          {/* Legend */}
          <div style={{ display: "flex", gap: 16, flexWrap: "wrap" }}>
            {[
              { label: "Low Risk", color: "#36d399" },
              { label: "Medium Risk", color: "#f0b429" },
              { label: "High Risk", color: "#ff4d6d" },
            ].map(({ label, color }) => (
              <div key={label} style={{ display: "flex", alignItems: "center", gap: 6 }}>
                <div style={{ width: 8, height: 8, borderRadius: "50%", background: color }} />
                <span style={{ fontSize: 11, color: "#a09d96" }}>{label}</span>
              </div>
            ))}
          </div>
        </div>

        <div style={{ position: "relative", zIndex: 1 }}>
          <RiskChart analytics={analytics} />
        </div>
      </div>

      {/* Charts Section */}
      <DashboardCharts data={analytics} />

      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@500;600&family=DM+Sans:wght@400;500;600&display=swap');
        * { box-sizing: border-box; margin: 0; padding: 0; }
        @keyframes fadeUp { from { opacity:0; transform:translateY(14px); } to { opacity:1; transform:translateY(0); } }
        @media (max-width: 1100px) {
          div[style*="repeat(4, 1fr)"] { grid-template-columns: repeat(2, 1fr) !important; }
        }
        @media (max-width: 600px) {
          div[style*="repeat(4, 1fr)"] { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </div>
  );
}


export default Dashboard;
