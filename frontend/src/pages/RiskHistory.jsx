import { useEffect, useState } from "react";
import API from "../services/api";
import jsPDF from "jspdf";

const GOLD = "#f0b429";
const GOLD_M = "#d4922a";
const GOLD_G = "rgba(240,180,41,0.12)";
const GOLD_B = "rgba(240,180,41,0.22)";
const BGS = "#111116";
const BGE = "#18181f";
const BGO = "#1f1f28";
const TP = "#f0ede8";
const TS = "#a09d96";
const TM = "#5a5750";
const BS = "rgba(255,255,255,0.06)";
const BD = "rgba(255,255,255,0.10)";

const riskMeta = (level) => {
  const l = (level || "").toLowerCase();
  if (l === "low")    return { color: "#36d399", bg: "rgba(54,211,153,0.12)", border: "rgba(54,211,153,0.25)" };
  if (l === "high")   return { color: "#ff4d6d", bg: "rgba(255,77,109,0.12)", border: "rgba(255,77,109,0.25)" };
  return { color: GOLD, bg: GOLD_G, border: GOLD_B };
};

function RiskHistory() {
  const [data, setData] = useState([]);
  const [filter, setFilter] = useState("All");
  const [search, setSearch] = useState("");
  const [searchFocus, setSearchFocus] = useState(false);

  useEffect(() => {
    fetchHistory();
  }, []);

  const fetchHistory = async () => {
    try {
      const res = await API.get("/risk/history");
      setData(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  const downloadPDF = (client) => {
    const doc = new jsPDF();
    doc.setFontSize(18);
    doc.text("Insurance Risk Analysis Report", 20, 20);
    doc.setFontSize(12);
    doc.text(`Client Name: ${client.client_name}`, 20, 40);
    doc.text(`Age: ${client.age}`, 20, 50);
    doc.text(`Gender: ${client.gender}`, 20, 60);
    doc.text(`Income per Year: $${client.income_per_year}`, 20, 70);
    doc.text("Health Metrics", 20, 90);
    doc.text(`BMI: ${client.bmi}`, 20, 100);
    doc.text(`Blood Pressure: ${client.blood_pressure}`, 20, 110);
    doc.text(`Cholesterol: ${client.cholesterol}`, 20, 120);
    doc.text("Risk Analysis", 20, 140);
    doc.text(`Risk Score: ${client.risk_score}`, 20, 150);
    doc.text(`Risk Level: ${client.risk_level}`, 20, 160);
    doc.save(`${client.client_name}_risk_report.pdf`);
  };

  const filters = ["All", "Low", "Medium", "High"];

  const filtered = data.filter((item) => {
    const matchFilter = filter === "All" || (item.risk_level || "").toLowerCase() === filter.toLowerCase();
    const matchSearch = !search || (item.client_name || "").toLowerCase().includes(search.toLowerCase());
    return matchFilter && matchSearch;
  });

  const scoreColor = (score) => {
    if (score >= 70) return "#ff4d6d";
    if (score >= 40) return GOLD;
    return "#36d399";
  };

  return (
    <div style={{
      padding: "40px 44px", maxWidth: 1280, margin: "0 auto",
      fontFamily: "'DM Sans', sans-serif", color: TP,
    }}>
      {/* Header */}
      <div style={{
        display: "flex", alignItems: "flex-end", justifyContent: "space-between",
        marginBottom: 28, paddingBottom: 20, borderBottom: `1px solid ${BS}`,
        flexWrap: "wrap", gap: 16,
      }}>
        <div>
          <div style={{ fontSize: 10, fontWeight: 600, letterSpacing: ".14em", textTransform: "uppercase", color: GOLD_M, marginBottom: 6 }}>
            Records
          </div>
          <h1 style={{ fontFamily: "'Playfair Display', serif", fontSize: 32, fontWeight: 600, letterSpacing: "-.02em", color: TP, marginBottom: 6 }}>
            Client Risk History
          </h1>
          <p style={{ fontSize: 14, color: TM }}>
            Review and manage insurance risk assessments
          </p>
        </div>

        {/* Stats row */}
        <div style={{ display: "flex", gap: 16, flexWrap: "wrap" }}>
          {[
            { label: "Total", value: data.length, color: TP },
            { label: "High Risk", value: data.filter(d => (d.risk_level || "").toLowerCase() === "high").length, color: "#ff4d6d" },
            { label: "Low Risk", value: data.filter(d => (d.risk_level || "").toLowerCase() === "low").length, color: "#36d399" },
          ].map(s => (
            <div key={s.label} style={{
              background: BGS, border: `1px solid ${BS}`,
              borderRadius: 10, padding: "10px 16px", textAlign: "center",
            }}>
              <div style={{ fontFamily: "'Playfair Display', serif", fontSize: 22, fontWeight: 600, color: s.color }}>{s.value}</div>
              <div style={{ fontSize: 10, color: TM, letterSpacing: ".06em", textTransform: "uppercase" }}>{s.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Filter bar */}
      <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 20, flexWrap: "wrap" }}>
        <div style={{ display: "flex", gap: 4, background: BGE, padding: 4, borderRadius: 8, border: `1px solid ${BS}` }}>
          {filters.map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              style={{
                padding: "6px 14px", borderRadius: 6,
                fontSize: 12, fontWeight: 500, cursor: "pointer",
                border: filter === f ? `1px solid ${GOLD_B}` : "1px solid transparent",
                background: filter === f ? GOLD_G : "transparent",
                color: filter === f ? GOLD : TS,
                fontFamily: "'DM Sans', sans-serif", transition: "all .12s",
              }}
            >{f}</button>
          ))}
        </div>

        <div style={{ marginLeft: "auto", position: "relative" }}>
          <span style={{
            position: "absolute", left: 12, top: "50%", transform: "translateY(-50%)",
            fontSize: 13, color: TM, pointerEvents: "none",
          }}>⬡</span>
          <input
            placeholder="Search clients…"
            value={search}
            onChange={e => setSearch(e.target.value)}
            onFocus={() => setSearchFocus(true)}
            onBlur={() => setSearchFocus(false)}
            style={{
              background: BGE,
              border: `1px solid ${searchFocus ? GOLD_M : BD}`,
              borderRadius: 8, padding: "8px 14px 8px 34px",
              fontFamily: "'DM Sans', sans-serif", fontSize: 13, color: TP,
              outline: "none", width: 220, transition: "border .15s, box-shadow .15s",
              boxShadow: searchFocus ? `0 0 0 3px ${GOLD_G}` : "none",
            }}
          />
        </div>
      </div>

      {/* Table */}
      <div style={{ borderRadius: 14, border: `1px solid ${BS}`, overflow: "hidden" }}>
        <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 13 }}>
          <thead>
            <tr style={{ background: BGE, borderBottom: `1px solid ${BS}` }}>
              {["Client Name", "Age", "BMI", "Smoker", "Risk Score", "Risk Level", "Date", "Report"].map(h => (
                <th key={h} style={{
                  padding: "11px 18px", textAlign: "left",
                  fontSize: 10, fontWeight: 600, letterSpacing: ".1em",
                  textTransform: "uppercase", color: TM, whiteSpace: "nowrap",
                }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {filtered.length === 0 ? (
              <tr>
                <td colSpan={8} style={{ padding: "48px 20px", textAlign: "center", color: TM, fontSize: 13 }}>
                  No records found.
                </td>
              </tr>
            ) : filtered.map((item, index) => {
              const rm = riskMeta(item.risk_level);
              return (
                <tr
                  key={index}
                  style={{ borderBottom: `1px solid ${BS}`, transition: "background .12s" }}
                  onMouseEnter={e => e.currentTarget.style.background = BGE}
                  onMouseLeave={e => e.currentTarget.style.background = ""}
                >
                  <td style={{ padding: "13px 18px" }}>
                    <div style={{ fontWeight: 500, color: TP, fontSize: 13 }}>{item.client_name}</div>
                  </td>
                  <td style={{ padding: "13px 18px", color: TS }}>{item.age}</td>
                  <td style={{ padding: "13px 18px", fontFamily: "'JetBrains Mono', monospace", fontSize: 12, color: TS }}>{item.bmi}</td>
                  <td style={{ padding: "13px 18px" }}>
                    <span style={{
                      display: "inline-flex", alignItems: "center", gap: 4, padding: "3px 10px",
                      borderRadius: 99, fontSize: 10, fontWeight: 600,
                      color: item.smoker ? "#ff4d6d" : "#36d399",
                      background: item.smoker ? "rgba(255,77,109,0.1)" : "rgba(54,211,153,0.1)",
                      border: `1px solid ${item.smoker ? "rgba(255,77,109,0.25)" : "rgba(54,211,153,0.2)"}`,
                    }}>
                      <span style={{ width: 5, height: 5, borderRadius: "50%", background: "currentColor", display: "inline-block" }} />
                      {item.smoker ? "Yes" : "No"}
                    </span>
                  </td>
                  <td style={{ padding: "13px 18px" }}>
                    <span style={{
                      fontFamily: "'Playfair Display', serif", fontSize: 18,
                      fontWeight: 600, color: scoreColor(item.risk_score),
                    }}>
                      {item.risk_score}
                    </span>
                  </td>
                  <td style={{ padding: "13px 18px" }}>
                    <span style={{
                      display: "inline-flex", alignItems: "center", gap: 5, padding: "3px 10px",
                      borderRadius: 99, fontSize: 10, fontWeight: 600, letterSpacing: ".05em",
                      textTransform: "uppercase", color: rm.color, background: rm.bg, border: `1px solid ${rm.border}`,
                    }}>
                      <span style={{ width: 5, height: 5, borderRadius: "50%", background: rm.color, display: "inline-block" }} />
                      {item.risk_level}
                    </span>
                  </td>
                  <td style={{ padding: "13px 18px", color: TM, fontSize: 11, whiteSpace: "nowrap" }}>
                    {new Date(item.created_at).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })}
                  </td>
                  <td style={{ padding: "13px 18px" }}>
                    <button
                      onClick={() => downloadPDF(item)}
                      title="Download risk report as PDF"
                      style={{
                        background: GOLD_G, border: `1px solid ${GOLD_B}`,
                        borderRadius: 7, padding: "5px 12px",
                        fontSize: 11, fontWeight: 600, color: GOLD,
                        cursor: "pointer", fontFamily: "'DM Sans', sans-serif",
                        transition: "all .12s", display: "flex", alignItems: "center", gap: 5,
                      }}
                      onMouseEnter={e => { e.currentTarget.style.background = "rgba(240,180,41,0.22)"; e.currentTarget.style.transform = "translateY(-1px)"; }}
                      onMouseLeave={e => { e.currentTarget.style.background = GOLD_G; e.currentTarget.style.transform = ""; }}
                    >
                      ◎ PDF
                    </button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {filtered.length > 0 && (
        <div style={{ marginTop: 16, fontSize: 12, color: TM }}>
          Showing {filtered.length} of {data.length} records
          {filter !== "All" && ` · Filtered by ${filter}`}
          {search && ` · Search: "${search}"`}
        </div>
      )}

      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@500;600&family=DM+Sans:wght@400;500;600&family=JetBrains+Mono:wght@400&display=swap');
        * { box-sizing: border-box; margin: 0; padding: 0; }
        input::placeholder { color: #5a5750; }
      `}</style>
    </div>
  );
}

export default RiskHistory;
