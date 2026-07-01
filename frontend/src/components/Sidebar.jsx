import { Home, Public, Analytics, Psychology } from "@mui/icons-material";

function Sidebar() {
  const items = [
    { icon: <Home />, label: "Dashboard" },
    { icon: <Public />, label: "Climate Map" },
    { icon: <Analytics />, label: "Analytics" },
    { icon: <Psychology />, label: "AI Predictor" },
  ];

  return (
    <div
      style={{
        width: "230px",
        background: "#101827",
        minHeight: "100vh",
        color: "white",
        padding: "20px",
        boxSizing: "border-box",
      }}
    >
      <h2 style={{ marginBottom: "40px" }}>🌍 ClimateTwin AI</h2>

      {items.map((item) => (
        <div
          key={item.label}
          style={{
            display: "flex",
            alignItems: "center",
            gap: "12px",
            padding: "15px",
            borderRadius: "10px",
            marginBottom: "10px",
            cursor: "pointer",
            transition: "0.3s",
          }}
        >
          {item.icon}
          {item.label}
        </div>
      ))}
    </div>
  );
}

export default Sidebar;