import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  ArcElement,
  Title,
  Tooltip,
  Legend,
} from "chart.js";
import { Pie, Line, Bar } from "react-chartjs-2";

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  ArcElement,
  Title,
  Tooltip,
  Legend
);

function DashboardCharts({ data }) {
  // Colors matching design system
  const colors = {
    low: "#36d399",
    medium: "#f0b429",
    high: "#ff4d6d",
  };

  // Chart styling options
  const chartOptions = {
    responsive: true,
    maintainAspectRatio: true,
    plugins: {
      legend: {
        position: "bottom",
        labels: {
          color: "#a09d96",
          font: { size: 12, family: "'DM Sans', sans-serif" },
          padding: 16,
          usePointStyle: true,
        },
      },
      tooltip: {
        backgroundColor: "rgba(17, 17, 22, 0.95)",
        titleColor: "#f0ede8",
        bodyColor: "#a09d96",
        borderColor: "rgba(255, 255, 255, 0.1)",
        borderWidth: 1,
        padding: 12,
        titleFont: { size: 13, weight: "600" },
        bodyFont: { size: 12 },
      },
    },
  };

  // 1. PIE CHART - Risk Distribution
  const pieData = {
    labels: ["Low Risk", "Medium Risk", "High Risk"],
    datasets: [
      {
        data: [
          data?.lowRiskCount || 0,
          data?.mediumRiskCount || 0,
          data?.highRiskCount || 0,
        ],
        backgroundColor: [colors.low, colors.medium, colors.high],
        borderColor: "#111116",
        borderWidth: 2,
        hoverBorderColor: "#f0ede8",
        hoverBorderWidth: 3,
      },
    ],
  };

  // 2. LINE CHART - Risk Score Trend
  const lineData = {
    labels: ["Week 1", "Week 2", "Week 3", "Week 4", "Week 5", "Week 6"],
    datasets: [
      {
        label: "Average Risk Score",
        data: [42, 45, 40, 48, 50, 47],
        borderColor: colors.medium,
        backgroundColor: "rgba(240, 180, 41, 0.1)",
        fill: true,
        tension: 0.4,
        pointBackgroundColor: colors.medium,
        pointBorderColor: "#111116",
        pointBorderWidth: 2,
        pointRadius: 5,
        pointHoverRadius: 7,
      },
    ],
  };

  // 3. BAR CHART - Health Metrics Overview
  const barData = {
    labels: ["BMI", "Blood Pressure", "Cholesterol"],
    datasets: [
      {
        label: "Average Metrics",
        data: [26.5, 125, 195],
        backgroundColor: [colors.low, colors.medium, colors.high],
        borderColor: [colors.low, colors.medium, colors.high],
        borderWidth: 1,
        borderRadius: 6,
        hoverBackgroundColor: [colors.low, colors.medium, colors.high],
      },
    ],
  };

  // Line chart specific options
  const lineOptions = {
    ...chartOptions,
    scales: {
      y: {
        beginAtZero: true,
        max: 100,
        grid: { color: "rgba(255, 255, 255, 0.05)" },
        ticks: { color: "#a09d96", font: { size: 11 } },
      },
      x: {
        grid: { display: false },
        ticks: { color: "#a09d96", font: { size: 11 } },
      },
    },
  };

  // Bar chart specific options
  const barOptions = {
    ...chartOptions,
    scales: {
      y: {
        beginAtZero: true,
        grid: { color: "rgba(255, 255, 255, 0.05)" },
        ticks: { color: "#a09d96", font: { size: 11 } },
      },
      x: {
        grid: { display: false },
        ticks: { color: "#a09d96", font: { size: 11 } },
      },
    },
  };

  // Check if data is available
  const hasData =
    data && (data.lowRiskCount > 0 || data.mediumRiskCount > 0 || data.highRiskCount > 0);

  if (!hasData) {
    return null;
  }

  return (
    <div style={{ marginTop: 32, display: "flex", flexDirection: "column", gap: 32 }}>
      {/* PIE CHART */}
      <div
        style={{
          background: "#111116",
          border: "1px solid rgba(255,255,255,0.06)",
          borderRadius: 16,
          padding: 28,
          position: "relative",
          overflow: "hidden",
        }}
      >
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            right: 0,
            height: 2,
            background: "linear-gradient(90deg, transparent, #36d399, transparent)",
          }}
        />
        <div
          style={{
            position: "absolute",
            inset: 0,
            background: "linear-gradient(135deg, rgba(255,255,255,0.015), transparent 50%)",
            pointerEvents: "none",
          }}
        />

        <div style={{ marginBottom: 24, paddingBottom: 20, borderBottom: "1px solid rgba(255,255,255,0.06)" }}>
          <div style={{
            fontSize: 10,
            fontWeight: 600,
            letterSpacing: ".12em",
            textTransform: "uppercase",
            color: "#36d399",
            marginBottom: 5,
          }}>
            Distribution
          </div>
          <h2 style={{
            fontFamily: "'Playfair Display', serif",
            fontSize: 20,
            fontWeight: 500,
            color: "#f0ede8",
          }}>
            Risk Distribution by Category
          </h2>
          <p style={{ fontSize: 13, color: "#5a5750", marginTop: 3 }}>
            Breakdown of clients by risk level
          </p>
        </div>

        <div style={{ position: "relative", zIndex: 1, maxWidth: 400, margin: "0 auto" }}>
          <Pie data={pieData} options={chartOptions} />
        </div>
      </div>

      {/* LINE CHART */}
      <div
        style={{
          background: "#111116",
          border: "1px solid rgba(255,255,255,0.06)",
          borderRadius: 16,
          padding: 28,
          position: "relative",
          overflow: "hidden",
        }}
      >
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            right: 0,
            height: 2,
            background: "linear-gradient(90deg, transparent, #f0b429, transparent)",
          }}
        />
        <div
          style={{
            position: "absolute",
            inset: 0,
            background: "linear-gradient(135deg, rgba(255,255,255,0.015), transparent 50%)",
            pointerEvents: "none",
          }}
        />

        <div style={{ marginBottom: 24, paddingBottom: 20, borderBottom: "1px solid rgba(255,255,255,0.06)" }}>
          <div style={{
            fontSize: 10,
            fontWeight: 600,
            letterSpacing: ".12em",
            textTransform: "uppercase",
            color: "#f0b429",
            marginBottom: 5,
          }}>
            Trends
          </div>
          <h2 style={{
            fontFamily: "'Playfair Display', serif",
            fontSize: 20,
            fontWeight: 500,
            color: "#f0ede8",
          }}>
            Risk Score Trend
          </h2>
          <p style={{ fontSize: 13, color: "#5a5750", marginTop: 3 }}>
            Average risk score over last 6 weeks
          </p>
        </div>

        <div style={{ position: "relative", zIndex: 1, height: 320 }}>
          <Line data={lineData} options={lineOptions} />
        </div>
      </div>

      {/* BAR CHART */}
      <div
        style={{
          background: "#111116",
          border: "1px solid rgba(255,255,255,0.06)",
          borderRadius: 16,
          padding: 28,
          position: "relative",
          overflow: "hidden",
        }}
      >
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            right: 0,
            height: 2,
            background: "linear-gradient(90deg, transparent, #ff4d6d, transparent)",
          }}
        />
        <div
          style={{
            position: "absolute",
            inset: 0,
            background: "linear-gradient(135deg, rgba(255,255,255,0.015), transparent 50%)",
            pointerEvents: "none",
          }}
        />

        <div style={{ marginBottom: 24, paddingBottom: 20, borderBottom: "1px solid rgba(255,255,255,0.06)" }}>
          <div style={{
            fontSize: 10,
            fontWeight: 600,
            letterSpacing: ".12em",
            textTransform: "uppercase",
            color: "#ff4d6d",
            marginBottom: 5,
          }}>
            Health Metrics
          </div>
          <h2 style={{
            fontFamily: "'Playfair Display', serif",
            fontSize: 20,
            fontWeight: 500,
            color: "#f0ede8",
          }}>
            Health Metrics Overview
          </h2>
          <p style={{ fontSize: 13, color: "#5a5750", marginTop: 3 }}>
            Average health metrics across client base
          </p>
        </div>

        <div style={{ position: "relative", zIndex: 1, height: 320 }}>
          <Bar data={barData} options={barOptions} />
        </div>
      </div>
    </div>
  );
}

export default DashboardCharts;