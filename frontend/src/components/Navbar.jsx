function Navbar() {
  return (
    <div
      style={{
        width: "100%",
        padding: "20px 30px",
        background: "#0D223D",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        borderBottom: "1px solid rgba(255,255,255,0.08)"
      }}
    >
      <div>
        <h1 style={{ color: "#FF7A00" }}>🛰 ClimateTwin AI</h1>
        <p style={{ color: "#9FB4D0" }}>
          Digital Twin for Climate Intelligence
        </p>
      </div>

      <div style={{ textAlign: "right" }}>
        <h3 style={{ color: "#3DDC84" }}>🟢 SYSTEM ONLINE</h3>
        <p>{new Date().toLocaleString()}</p>
      </div>
    </div>
  );
}

export default Navbar;