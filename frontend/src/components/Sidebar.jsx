import {
  FaHome,
  FaGlobeAsia,
  FaChartLine,
  FaBrain,
  FaSlidersH,
  FaFileAlt,
  FaCog
} from "react-icons/fa";

function Sidebar() {
  const menuItems = [
    { icon: <FaHome />, label: "Dashboard" },
    { icon: <FaGlobeAsia />, label: "Climate Map" },
    { icon: <FaChartLine />, label: "Analytics" },
    { icon: <FaBrain />, label: "AI Predictor" },
    { icon: <FaSlidersH />, label: "Simulator" },
    { icon: <FaFileAlt />, label: "Reports" },
    { icon: <FaCog />, label: "Settings" },
  ];

  return (
    <div
      style={{
        width: "270px",
        minHeight: "100vh",
        background: "rgba(8,27,51,0.95)",
        backdropFilter: "blur(18px)",
        color: "white",
        display: "flex",
        flexDirection: "column",
        padding: "30px 20px",
        borderRight: "1px solid rgba(255,255,255,0.08)",
        boxShadow: "5px 0px 30px rgba(0,0,0,0.25)"
      }}
    >
      <div style={{ marginBottom: "40px" }}>
        <h1
          style={{
            color: "#FF7A00",
            fontSize: "32px",
            fontWeight: "bold",
          }}
        >
          🛰 ClimateTwin
        </h1>

        <p
          style={{
            color: "#1E90FF",
            marginTop: "8px",
            fontSize: "14px",
          }}
        >
          AI Climate Intelligence
        </p>
      </div>

      {menuItems.map((item, index) => (
        <div
          key={index}
          style={{
            display: "flex",
            alignItems: "center",
            gap: "16px",
            padding: "16px",
            borderRadius: "14px",
            cursor: "pointer",
            marginBottom: "14px",
            transition: "0.3s",
            background:
              index === 0
                ? "linear-gradient(90deg,#FF7A00,#E65100)"
                : "transparent",
            border:
              index === 0
                ? "none"
                : "1px solid rgba(255,255,255,0.04)",
          }}
          onMouseEnter={(e) => {
            if (index !== 0) {
              e.currentTarget.style.background = "#102B49";
            }
          }}
          onMouseLeave={(e) => {
            if (index !== 0) {
              e.currentTarget.style.background = "transparent";
            }
          }}
        >
          <span style={{ fontSize: "20px" }}>{item.icon}</span>
          <span style={{ fontWeight: "500" }}>{item.label}</span>
        </div>
      ))}

      <div
        style={{
          marginTop: "auto",
          background: "#102B49",
          borderRadius: "16px",
          padding: "20px",
          border: "1px solid rgba(255,255,255,0.06)"
        }}
      >
        <h3 style={{ marginBottom: "12px", color: "#FF7A00" }}>
          Mission Status
        </h3>

        <p style={{ color: "#9FB4D0", marginBottom: "10px" }}>
          Data Source: IMD Dataset
        </p>

        <p style={{ color: "#3DDC84" }}>
          ● System Operational
        </p>

        <p style={{ color: "#1E90FF", marginTop: "8px" }}>
          AI Model Active
        </p>
      </div>
    </div>
  );
}

export default Sidebar;