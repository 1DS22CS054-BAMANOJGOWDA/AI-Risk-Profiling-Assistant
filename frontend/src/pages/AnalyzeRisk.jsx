import { useState, useCallback } from "react";
import RiskChatAssistant from "../components/RiskChatAssistant";
import API from "../services/api";
import RiskMeter from "../components/RiskMeter";
import jsPDF from "jspdf";
import { Bar } from "react-chartjs-2";
import { Chart as ChartJS, CategoryScale, LinearScale, BarElement, Tooltip, Legend } from "chart.js";

/* ── Register Chart.js components ──────────────────────────── */
ChartJS.register(CategoryScale, LinearScale, BarElement, Tooltip, Legend);

/* ── Design tokens ─────────────────────────────────────────── */
const GOLD   = "#f0b429";
const GOLD_M = "#d4922a";
const GOLD_G = "rgba(240,180,41,0.12)";
const GOLD_B = "rgba(240,180,41,0.22)";
const BGS    = "#111116";
const BGE    = "#18181f";
const BGO    = "#1f1f28";
const TP     = "#f0ede8";
const TS     = "#a09d96";
const TM     = "#5a5750";
const BD     = "rgba(255,255,255,0.1)";
const BS     = "rgba(255,255,255,0.06)";

/* ── Risk helpers ──────────────────────────────────────────── */
const riskColor  = l => ({ low:"#36d399", medium:GOLD, high:"#ff4d6d", critical:"#ff4d6d" })[(l||"").toLowerCase()] || GOLD;
const riskBg     = l => ({ low:"rgba(54,211,153,0.12)", medium:GOLD_G, high:"rgba(255,77,109,0.12)", critical:"rgba(255,77,109,0.12)" })[(l||"").toLowerCase()] || GOLD_G;
const riskBorder = l => ({ low:"rgba(54,211,153,0.25)", medium:GOLD_B, high:"rgba(255,77,109,0.25)", critical:"rgba(255,77,109,0.25)" })[(l||"").toLowerCase()] || GOLD_B;

/* ── Shared input base style ───────────────────────────────── */
const baseInput = {
  width:"100%", background:BGE,
  border:`1px solid ${BD}`, borderRadius:9,
  padding:"11px 14px",
  fontFamily:"'DM Sans', sans-serif",
  fontSize:13, color:TP, outline:"none",
  transition:"border .15s, box-shadow .15s",
};

const handleFocus = e => { e.target.style.borderColor = GOLD_M; e.target.style.boxShadow = `0 0 0 3px ${GOLD_G}`; };
const handleBlur  = e => { e.target.style.borderColor = BD;     e.target.style.boxShadow = "none"; };

function FormInput({ label, ...props }) {
  return (
    <div style={{ display:"flex", flexDirection:"column", gap:5 }}>
      <label style={{ fontSize:11, fontWeight:500, color:TS, letterSpacing:".02em" }}>{label}</label>
      <input
        style={baseInput}
        onFocus={handleFocus}
        onBlur={handleBlur}
        {...props}
      />
    </div>
  );
}

function FormSelect({ label, children, ...props }) {
  return (
    <div style={{ display:"flex", flexDirection:"column", gap:5 }}>
      <label style={{ fontSize:11, fontWeight:500, color:TS, letterSpacing:".02em" }}>{label}</label>
      <select
        style={{
          ...baseInput,
          cursor:"pointer",
          appearance:"none",
          backgroundImage:`url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='10' height='10' viewBox='0 0 10 10'%3E%3Cpath fill='%23a09d96' d='M5 7L0 2h10z'/%3E%3C/svg%3E")`,
          backgroundRepeat:"no-repeat",
          backgroundPosition:"right 12px center",
          paddingRight:36,
        }}
        onFocus={handleFocus}
        onBlur={handleBlur}
        {...props}
      >
        {children}
      </select>
    </div>
  );
}

function SectionCard({ title, eyebrow, children }) {
  return (
    <div style={{
      background:BGS, border:`1px solid ${BS}`,
      borderRadius:14, padding:"22px 24px",
      position:"relative", overflow:"hidden", marginBottom:16,
    }}>
      <div style={{
        position:"absolute", inset:0,
        background:"linear-gradient(135deg, rgba(255,255,255,0.015), transparent 60%)",
        pointerEvents:"none",
      }} />
      <div style={{ fontSize:9, fontWeight:600, letterSpacing:".12em", textTransform:"uppercase", color:GOLD_M, marginBottom:4 }}>
        {eyebrow}
      </div>
      <h3 style={{
        fontFamily:"'Playfair Display', serif", fontSize:15,
        fontWeight:500, color:TP, marginBottom:18,
        paddingBottom:14, borderBottom:`1px solid ${BS}`,
      }}>
        {title}
      </h3>
      {children}
    </div>
  );
}

function RiskBreakdownChart({ riskBreakdown }) {
  if (!riskBreakdown) return null;
  
  const chartData = {
    labels: ["Age", "BMI", "Smoking", "BP", "Cholesterol", "Activity"],
    datasets: [
      {
        label: "Risk Contribution",
        data: [
          riskBreakdown.ageRisk,
          riskBreakdown.bmiRisk,
          riskBreakdown.smokingRisk,
          riskBreakdown.bloodPressureRisk,
          riskBreakdown.cholesterolRisk,
          riskBreakdown.activityRisk,
        ],
        backgroundColor: [
          "rgba(240, 180, 41, 0.7)",
          "rgba(240, 180, 41, 0.6)",
          "rgba(255, 77, 109, 0.6)",
          "rgba(240, 180, 41, 0.65)",
          "rgba(212, 146, 42, 0.7)",
          "rgba(54, 211, 153, 0.6)",
        ],
        borderColor: [
          "#f0b429",
          "#f0b429",
          "#ff4d6d",
          "#f0b429",
          "#d4922a",
          "#36d399",
        ],
        borderWidth: 1.5,
        borderRadius: 6,
      },
    ],
  };

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: true,
    plugins: {
      legend: {
        display: false,
      },
      tooltip: {
        backgroundColor: "rgba(20, 20, 30, 0.95)",
        titleColor: "#f0ede8",
        bodyColor: "#a09d96",
        borderColor: "rgba(240, 180, 41, 0.4)",
        borderWidth: 1,
        padding: 10,
        titleFont: { size: 12, weight: 500 },
        bodyFont: { size: 11 },
        displayColors: false,
        callbacks: {
          label: (context) => `Risk Score: ${context.parsed.y}`,
        },
      },
    },
    scales: {
      y: {
        beginAtZero: true,
        max: 10,
        ticks: {
          color: "#5a5750",
          font: { size: 11 },
        },
        grid: {
          color: "rgba(255, 255, 255, 0.06)",
          drawBorder: false,
        },
      },
      x: {
        ticks: {
          color: "#a09d96",
          font: { size: 11, weight: 500 },
        },
        grid: {
          display: false,
          drawBorder: false,
        },
      },
    },
  };

  return (
    <div style={{ marginTop: "16px" }}>
      <div style={{ fontSize: 11, fontWeight: 600, letterSpacing: ".08em", textTransform: "uppercase", color: GOLD_M, marginBottom: 12 }}>
        Risk Contribution Visualization
      </div>
      <Bar data={chartData} options={chartOptions} height={200} />
    </div>
  );
}

/* ================================================================
   Main AnalyzeRisk component
   ================================================================ */
function AnalyzeRisk() {
  const [result,  setResult]  = useState(null);
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({
    client_name:"", age:"", gender:"", bmi:"",
    bloodPressure:"", cholesterol:"", physicalActivity:"",
    smokingStatus:"", alcoholConsumption:"", healthCondition:"", income:"",
  });

  const handleChange = useCallback((key) => (e) => {
    setForm(prev => ({ ...prev, [key]: e.target.value }));
  }, []);

  const handleSubmit = async () => {
    try {
      setLoading(true);
      const res = await API.post("/risk/analyze", form);
      setResult(res.data);
    } catch (error) {
      console.error(error);
      alert("Risk analysis failed");
    } finally {
      setLoading(false);
    }
  };

  const formatAIRecommendation = (text) => {
    if (!text) return null;
    return text.split("\n").filter(l => l.trim() !== "").map((line, i) => {
      if (["Risk Explanation","Key Risk Factors","Underwriting Recommendation","Suggested Actions"].some(h => line.includes(h))) {
        return (
          <div key={i} style={{ fontSize:12, fontWeight:600, letterSpacing:".08em", textTransform:"uppercase", color:GOLD_M, marginTop:16, marginBottom:6 }}>
            {line}
          </div>
        );
      }
      if (line.includes("•")) {
        return (
          <div key={i} style={{ display:"flex", gap:10, alignItems:"flex-start", marginBottom:5 }}>
            <span style={{ color:GOLD, marginTop:2, flexShrink:0, fontSize:14 }}>◆</span>
            <span style={{ fontSize:13, color:TS, lineHeight:1.65 }}>{line.replace("•","").trim()}</span>
          </div>
        );
      }
      return <p key={i} style={{ fontSize:13, color:TS, lineHeight:1.65, marginBottom:4 }}>{line}</p>;
    });
  };

  const exportPDF = () => {
    const doc = new jsPDF();
    doc.setFontSize(18); doc.text("Insurance Risk Analysis Report", 20, 20);
    doc.setFontSize(12);
    doc.text("Client Details", 20, 40);
    doc.text(`Client Name: ${form.client_name}`, 20, 50);
    doc.text(`Age: ${form.age}`, 20, 60);
    doc.text(`Gender: ${form.gender}`, 20, 70);
    doc.text(`Income per Year: $${form.income}`, 20, 80);
    doc.text("Health Metrics", 20, 100);
    doc.text(`BMI: ${form.bmi}`, 20, 110);
    doc.text(`Blood Pressure: ${form.bloodPressure}`, 20, 120);
    doc.text(`Cholesterol: ${form.cholesterol}`, 20, 130);
    doc.text("Lifestyle Factors", 20, 150);
    doc.text(`Smoking Status: ${form.smokingStatus}`, 20, 160);
    doc.text(`Alcohol Consumption: ${form.alcoholConsumption}`, 20, 170);
    doc.text(`Physical Activity: ${form.physicalActivity}`, 20, 180);
    doc.text("Risk Analysis", 20, 200);
    doc.text(`Risk Score: ${result.riskScore}`, 20, 210);
    doc.text(`Risk Level: ${result.riskLevel}`, 20, 220);
    doc.text("Premium Recommendation", 20, 240);
    doc.text(`Base Premium: $${result.premium.basePremium}`, 20, 250);
    doc.text(`Risk Adjustment: ${result.premium.riskAdjustment}`, 20, 260);
    doc.text(`Income Adjustment: ${result.premium.incomeAdjustment}`, 20, 270);
    doc.text(`Final Premium: $${result.premium.finalPremium}`, 20, 280);
    doc.save(`${form.client_name}_risk_report.pdf`);
  };

  const resetForm = () => {
    setResult(null);
    setForm({ client_name:"", age:"", gender:"", bmi:"", bloodPressure:"", cholesterol:"", physicalActivity:"", smokingStatus:"", alcoholConsumption:"", healthCondition:"", income:"" });
  };

  const getTopRiskFactor = (riskBreakdown) => {
    if (!riskBreakdown) return null;
    const entries = Object.entries(riskBreakdown);
    const sorted = entries.sort((a, b) => b[1] - a[1]);
    const [key, value] = sorted[0];
    const factorLabels = {
      ageRisk: "Age Factor",
      bmiRisk: "BMI Factor",
      smokingRisk: "Smoking Status",
      bloodPressureRisk: "Blood Pressure",
      cholesterolRisk: "Cholesterol Level",
      activityRisk: "Physical Activity"
    };
    return { label: factorLabels[key] || key, value };
  };

  const getRiskExplanation = (result) => {
    if (!result || !result.riskLevel || !result.riskBreakdown) return null;

    const level = result.riskLevel.toLowerCase();
    const breakdown = result.riskBreakdown;

    if (level === "low") {
      const isNonSmoker = breakdown.smokingRisk < 2;
      const goodActivity = breakdown.activityRisk < 2;
      const normalBMI = breakdown.bmiRisk < 2;
      
      let explanation = "This client demonstrates healthy lifestyle indicators with minimal risk factors. ";
      if (normalBMI && goodActivity) explanation += "Stable BMI and regular physical activity ";
      else if (normalBMI) explanation += "Normal BMI ";
      else if (goodActivity) explanation += "Consistent physical activity ";
      else explanation += "Good cardiovascular metrics ";
      
      explanation += isNonSmoker ? "combined with non-smoking behavior contribute to a low-risk classification." : "contribute to a low-risk classification.";
      
      return explanation;
    }

    if (level === "medium") {
      const elevatedBMI = breakdown.bmiRisk > 4;
      const elevatedBP = breakdown.bloodPressureRisk > 4;
      const smoking = breakdown.smokingRisk > 3;
      
      let explanation = "This client presents moderate risk factors requiring attention. ";
      const concerns = [];
      if (elevatedBMI) concerns.push("slightly elevated BMI");
      if (elevatedBP) concerns.push("moderate blood pressure levels");
      if (smoking) concerns.push("current smoking status");
      
      explanation += concerns.length > 0 
        ? `Key areas for improvement include ${concerns.join(", ")}. Regular health monitoring and lifestyle modifications are recommended.`
        : "Close monitoring and preventive measures are advised to maintain favorable risk status.";
      
      return explanation;
    }

    if (level === "high" || level === "critical") {
      const highBMI = breakdown.bmiRisk > 6;
      const highBP = breakdown.bloodPressureRisk > 6;
      const smoking = breakdown.smokingRisk > 5;
      const lowActivity = breakdown.activityRisk > 6;
      
      let explanation = "This client presents significant health risks requiring immediate intervention. ";
      const factors = [];
      if (smoking) factors.push("active smoking");
      if (highBMI) factors.push("elevated BMI");
      if (highBP) factors.push("high blood pressure");
      if (lowActivity) factors.push("sedentary behavior");
      
      explanation += factors.length > 0 
        ? `Critical concerns include ${factors.join(", ")}. Immediate lifestyle changes and medical consultation are strongly recommended.`
        : "Comprehensive health evaluation and aggressive intervention are essential.";
      
      return explanation;
    }

    return null;
  };

  const simulateRiskChange = (result) => {
    if (!result || !result.riskBreakdown) return null;

    const simulatedBreakdown = { ...result.riskBreakdown };

    const entries = Object.entries(simulatedBreakdown);
    const sorted = entries.sort((a, b) => b[1] - a[1]);
    const [highestRiskKey] = sorted[0];

    simulatedBreakdown[highestRiskKey] *= 0.5;

    const newScore = Math.round(
      Object.values(simulatedBreakdown).reduce((sum, val) => sum + val, 0)
    );

    let newLevel;
    if (newScore <= 25) newLevel = "Low";
    else if (newScore <= 60) newLevel = "Medium";
    else newLevel = "High";

    return { newScore, newLevel };
  };

  return (
    <div style={{ padding:"40px 44px", maxWidth:1280, margin:"0 auto", fontFamily:"'DM Sans', sans-serif", color:TP }}>

      {/* Page header */}
      <div style={{ marginBottom:32 }}>
        <div style={{ fontSize:10, fontWeight:600, letterSpacing:".14em", textTransform:"uppercase", color:GOLD_M, marginBottom:6 }}>
          Assessment
        </div>
        <h1 style={{ fontFamily:"'Playfair Display', serif", fontSize:32, fontWeight:600, letterSpacing:"-.02em", color:TP, marginBottom:6 }}>
          Analyze Client Risk
        </h1>
        <p style={{ fontSize:14, color:TM }}>
          Enter client health and lifestyle information for AI-powered risk assessment.
        </p>
      </div>

      {/* ── Wrapper: vertical flex — form on top, result below ── */}
      <div style={{ display:"flex", flexDirection:"column", gap:24 }}>

        {/* ── Form ── */}
        <form onSubmit={e => { e.preventDefault(); handleSubmit(); }}>

          <SectionCard title="Client Information" eyebrow="Step 1">
            <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:14 }}>
              <FormInput
                label="Client Name"
                value={form.client_name}
                onChange={handleChange("client_name")}
                placeholder="Full name"
              />
              <FormInput
                label="Age"
                type="number"
                value={form.age}
                onChange={handleChange("age")}
                placeholder="e.g. 42"
              />
              <FormSelect
                label="Gender"
                value={form.gender}
                onChange={handleChange("gender")}
              >
                <option value="">Select gender</option>
                <option value="male">Male</option>
                <option value="female">Female</option>
              </FormSelect>
              <FormInput
                label="Annual Income (USD)"
                value={form.income}
                onChange={handleChange("income")}
                placeholder="e.g. 80,000"
              />
            </div>
          </SectionCard>

          <SectionCard title="Health Metrics" eyebrow="Step 2">
            <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr 1fr", gap:14 }}>
              <FormInput
                label="BMI"
                value={form.bmi}
                onChange={handleChange("bmi")}
                placeholder="e.g. 24.5"
              />
              <FormInput
                label="Blood Pressure"
                value={form.bloodPressure}
                onChange={handleChange("bloodPressure")}
                placeholder="e.g. 120/80"
              />
              <FormInput
                label="Cholesterol"
                value={form.cholesterol}
                onChange={handleChange("cholesterol")}
                placeholder="e.g. 200 mg/dL"
              />
            </div>
          </SectionCard>

          <SectionCard title="Lifestyle Factors" eyebrow="Step 3">
            <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr 1fr", gap:14 }}>
              <FormSelect
                label="Physical Activity"
                value={form.physicalActivity}
                onChange={handleChange("physicalActivity")}
              >
                <option value="">Select level</option>
                <option value="low">Low</option>
                <option value="moderate">Moderate</option>
                <option value="high">High</option>
              </FormSelect>
              <FormSelect
                label="Smoking Status"
                value={form.smokingStatus}
                onChange={handleChange("smokingStatus")}
              >
                <option value="">Select status</option>
                <option value="non-smoker">Non Smoker</option>
                <option value="former-smoker">Former Smoker</option>
                <option value="current-smoker">Current Smoker</option>
              </FormSelect>
              <FormSelect
                label="Alcohol Consumption"
                value={form.alcoholConsumption}
                onChange={handleChange("alcoholConsumption")}
              >
                <option value="">Select level</option>
                <option value="none">None</option>
                <option value="moderate">Moderate</option>
                <option value="high">High</option>
              </FormSelect>
            </div>
          </SectionCard>

          <SectionCard title="Health Conditions" eyebrow="Step 4">
            <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:14 }}>
              <FormSelect
                label="Pre-existing Conditions"
                value={form.healthCondition}
                onChange={handleChange("healthCondition")}
              >
                <option value="">Select condition</option>
                <option value="none">None</option>
                <option value="diabetes">Diabetes</option>
                <option value="heart-disease">Heart Disease</option>
                <option value="high-bp">High Blood Pressure</option>
                <option value="high-cholesterol">High Cholesterol</option>
              </FormSelect>
            </div>
          </SectionCard>

          <button
            type="submit"
            disabled={loading}
            style={{
              background: loading ? BGO : `linear-gradient(135deg, ${GOLD}, ${GOLD_M})`,
              border:"none", borderRadius:10, padding:"14px 32px",
              fontFamily:"'DM Sans', sans-serif", fontSize:15, fontWeight:600,
              color: loading ? TM : "#0a0a0c",
              cursor: loading ? "not-allowed" : "pointer",
              boxShadow: loading ? "none" : "0 4px 20px rgba(240,180,41,0.35)",
              transition:"all .15s",
              display:"flex", alignItems:"center", justifyContent:"center", gap:10,
            }}
            onMouseEnter={e => { if (!loading) { e.currentTarget.style.transform="translateY(-1px)"; e.currentTarget.style.boxShadow="0 6px 28px rgba(240,180,41,.45)"; }}}
            onMouseLeave={e => { e.currentTarget.style.transform=""; e.currentTarget.style.boxShadow = loading ? "none" : "0 4px 20px rgba(240,180,41,.35)"; }}
          >
            {loading ? (
              <>
                <span style={{
                  width:16, height:16,
                  border:"2px solid rgba(0,0,0,0.2)", borderTopColor:"#0a0a0c",
                  borderRadius:"50%", display:"inline-block",
                  animation:"spin .7s linear infinite",
                }} />
                Analyzing…
              </>
            ) : "Run Risk Analysis →"}
          </button>
        </form>

        {/* ── Result Panel — renders below the form ── */}
        {result && (
          <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr 1fr", gap:16, alignItems:"start" }}>

            {/* Score card */}
            <div style={{
              background:BGS, border:`1px solid ${riskBorder(result.riskLevel)}`,
              borderRadius:16, padding:"28px 24px", textAlign:"center",
              position:"relative", overflow:"hidden",
            }}>
              <div style={{ position:"absolute", top:0, left:0, right:0, height:2, background:`linear-gradient(90deg, transparent, ${riskColor(result.riskLevel)}, transparent)` }} />
              <div style={{ fontSize:9, letterSpacing:".12em", textTransform:"uppercase", color:TM, marginBottom:12 }}>
                Overall Risk Score — {result.clientName}
              </div>
              <div style={{ fontFamily:"'Playfair Display', serif", fontSize:72, fontWeight:700, lineHeight:1, color:riskColor(result.riskLevel), marginBottom:12 }}>
                {result.riskScore}
              </div>
              <span style={{
                display:"inline-flex", alignItems:"center", gap:5, padding:"4px 12px",
                borderRadius:99, fontSize:11, fontWeight:600, textTransform:"uppercase",
                color:riskColor(result.riskLevel), background:riskBg(result.riskLevel),
                border:`1px solid ${riskBorder(result.riskLevel)}`,
              }}>
                <span style={{ width:6, height:6, borderRadius:"50%", background:riskColor(result.riskLevel), display:"inline-block" }} />
                {result.riskLevel} Risk
              </span>
              <div style={{ marginTop:16 }}>
                <RiskMeter score={result.riskScore} />
              </div>
            </div>

            {/* Premium */}
            <div style={{ background:BGS, border:`1px solid ${BS}`, borderRadius:14, padding:"20px 22px", position:"relative", overflow:"hidden" }}>
              <div style={{ position:"absolute", top:0, left:0, right:0, height:2, background:`linear-gradient(90deg, transparent, ${GOLD}, transparent)` }} />
              <div style={{ fontSize:9, fontWeight:600, letterSpacing:".12em", textTransform:"uppercase", color:GOLD_M, marginBottom:14 }}>
                Premium Recommendation
              </div>
              {[
                ["Base Premium",     `$${result.premium.basePremium}`],
                ["Risk Adjustment",  result.premium.riskAdjustment],
                ["Income Adjustment",result.premium.incomeAdjustment],
              ].map(([k,v]) => (
                <div key={k} style={{ display:"flex", justifyContent:"space-between", alignItems:"center", padding:"9px 0", borderBottom:`1px solid ${BS}` }}>
                  <span style={{ fontSize:12, color:TS }}>{k}</span>
                  <span style={{ fontFamily:"'JetBrains Mono', monospace", fontSize:12, color:TP }}>{v}</span>
                </div>
              ))}
              <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", padding:"12px 0 0" }}>
                <span style={{ fontSize:13, fontWeight:600, color:TP }}>Final Premium</span>
                <span style={{ fontFamily:"'Playfair Display', serif", fontSize:22, fontWeight:600, color:GOLD }}>
                  ${result.premium.finalPremium}
                </span>
              </div>
            </div>

            {/* Risk Analysis Breakdown */}
            <div style={{ background:BGS, border:`1px solid ${BS}`, borderRadius:14, padding:"20px 22px", position:"relative", overflow:"hidden" }}>
              <div style={{ position:"absolute", top:0, left:0, right:0, height:2, background:`linear-gradient(90deg, transparent, ${GOLD}, transparent)` }} />
              <div style={{ fontSize:9, fontWeight:600, letterSpacing:".12em", textTransform:"uppercase", color:GOLD_M, marginBottom:14 }}>
                Risk Analysis Breakdown
              </div>
              {getTopRiskFactor(result.riskBreakdown) && (
                <div style={{ marginBottom:14, paddingBottom:12, borderBottom:`1px solid ${BS}` }}>
                  <div style={{ fontSize:11, color:TS, marginBottom:6 }}>Highest Risk Contributor</div>
                  <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center" }}>
                    <span style={{ fontSize:12, color:TP }}>{getTopRiskFactor(result.riskBreakdown).label}</span>
                    <span style={{ fontFamily:"'JetBrains Mono', monospace", fontSize:12, color:GOLD, fontWeight:600 }}>{getTopRiskFactor(result.riskBreakdown).value}</span>
                  </div>
                </div>
              )}
              {getRiskExplanation(result) && (
                <div style={{ marginBottom:14, paddingBottom:12, borderBottom:`1px solid ${BS}` }}>
                  <p style={{ fontSize:13, color:TS, lineHeight:1.65, margin:0 }}>
                    {getRiskExplanation(result)}
                  </p>
                </div>
              )}
              {result.riskBreakdown && [
                ["Age Factor", result.riskBreakdown.ageRisk],
                ["BMI Factor", result.riskBreakdown.bmiRisk],
                ["Smoking Status", result.riskBreakdown.smokingRisk],
                ["Blood Pressure", result.riskBreakdown.bloodPressureRisk],
                ["Cholesterol Level", result.riskBreakdown.cholesterolRisk],
                ["Physical Activity", result.riskBreakdown.activityRisk],
              ].map(([k,v]) => (
                <div key={k} style={{ display:"flex", justifyContent:"space-between", alignItems:"center", padding:"9px 0", borderBottom:`1px solid ${BS}` }}>
                  <span style={{ fontSize:12, color:TS }}>{k}</span>
                  <span style={{ fontFamily:"'JetBrains Mono', monospace", fontSize:12, color:TP }}>{v}</span>
                </div>
              ))}
              <RiskBreakdownChart riskBreakdown={result.riskBreakdown} />
              {simulateRiskChange(result) && (
                <div style={{ marginTop:16, paddingTop:14, borderTop:`1px solid ${BS}` }}>
                  <div style={{ fontSize:9, fontWeight:600, letterSpacing:".12em", textTransform:"uppercase", color:GOLD_M, marginBottom:12 }}>
                    What-if Analysis
                  </div>
                  <p style={{ fontSize:12, color:TS, lineHeight:1.6, marginBottom:14 }}>
                    If the highest risk factor improves, the client risk could change to:
                  </p>
                  <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", padding:"12px 0" }}>
                    <div>
                      <div style={{ fontSize:11, color:TM, marginBottom:4 }}>Simulated Risk Score</div>
                      <div style={{ fontSize:20, fontWeight:600, color:riskColor(simulateRiskChange(result).newLevel) }}>
                        {simulateRiskChange(result).newScore}
                      </div>
                    </div>
                    <div style={{ textAlign:"right" }}>
                      <div style={{ fontSize:11, color:TM, marginBottom:4 }}>New Risk Level</div>
                      <span style={{
                        display:"inline-flex", alignItems:"center", gap:5, padding:"4px 10px",
                        borderRadius:99, fontSize:10, fontWeight:600, textTransform:"uppercase",
                        color:riskColor(simulateRiskChange(result).newLevel), background:riskBg(simulateRiskChange(result).newLevel),
                        border:`1px solid ${riskBorder(simulateRiskChange(result).newLevel)}`,
                      }}>
                        <span style={{ width:5, height:5, borderRadius:"50%", background:riskColor(simulateRiskChange(result).newLevel), display:"inline-block" }} />
                        {simulateRiskChange(result).newLevel}
                      </span>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* AI Recommendations — full width */}
            <div style={{ gridColumn:"1 / -1", background:BGS, border:`1px solid ${BS}`, borderRadius:14, padding:"20px 22px" }}>
              <div style={{ fontSize:9, fontWeight:600, letterSpacing:".12em", textTransform:"uppercase", color:GOLD_M, marginBottom:14 }}>
                AI Recommendations
              </div>
              <div>{formatAIRecommendation(result.recommendations)}</div>
            </div>

            {/* Action buttons — full width */}
            <div style={{ gridColumn:"1 / -1", display:"flex", gap:10, flexWrap:"wrap" }}>
              <button
                onClick={exportPDF}
                style={{ flex:1, background:"rgba(54,211,153,0.12)", border:"1px solid rgba(54,211,153,0.25)", borderRadius:10, padding:"11px 18px", fontFamily:"'DM Sans', sans-serif", fontSize:13, fontWeight:600, color:"#36d399", cursor:"pointer", transition:"all .15s" }}
                onMouseEnter={e => { e.currentTarget.style.background="rgba(54,211,153,0.2)"; e.currentTarget.style.transform="translateY(-1px)"; }}
                onMouseLeave={e => { e.currentTarget.style.background="rgba(54,211,153,0.12)"; e.currentTarget.style.transform=""; }}
              >
                ◎ Export PDF
              </button>
              <button
                onClick={resetForm}
                style={{ flex:1, background:GOLD_G, border:`1px solid ${GOLD_B}`, borderRadius:10, padding:"11px 18px", fontFamily:"'DM Sans', sans-serif", fontSize:13, fontWeight:600, color:GOLD, cursor:"pointer", transition:"all .15s" }}
                onMouseEnter={e => { e.currentTarget.style.background="rgba(240,180,41,0.2)"; e.currentTarget.style.transform="translateY(-1px)"; }}
                onMouseLeave={e => { e.currentTarget.style.background=GOLD_G; e.currentTarget.style.transform=""; }}
              >
                ◆ Next Client
              </button>
            </div>
          </div>
        )}
      </div>

      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@500;600&family=DM+Sans:wght@400;500;600&family=JetBrains+Mono:wght@400&display=swap');
        * { box-sizing: border-box; margin: 0; padding: 0; }
        select option { background: #18181f; color: #f0ede8; }
        @keyframes spin { to { transform: rotate(360deg); } }
        @media (max-width: 900px) {
          div[style*="gridTemplateColumns"] { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </div>
  );
}

export default AnalyzeRisk;
