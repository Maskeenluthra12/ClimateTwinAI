function StatusCard({ title, value, color, icon }) {
  return (
    <div
      style={{
        flex: "1",
        minWidth: "220px",
        background: "linear-gradient(145deg, #0D223D, #102B49)",
        border: "1px solid rgba(255,255,255,0.08)",
        borderRadius: "18px",
        padding: "22px",
        color: "white",
        boxShadow: "0 8px 20px rgba(0,0,0,0.35)",
        transition: "0.3s",
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.transform = "translateY(-5px)";
        e.currentTarget.style.boxShadow =
          "0 15px 30px rgba(30,144,255,0.25)";
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.transform = "translateY(0px)";
        e.currentTarget.style.boxShadow =
          "0 8px 20px rgba(0,0,0,0.35)";
      }}
    >
      <div
        style={{
          fontSize: "34px",
          marginBottom: "10px",
        }}
      >
        {icon}
      </div>

      <p
        style={{
          color: "#9FB4D0",
          marginBottom: "10px",
          fontSize: "15px",
        }}
      >
        {title}
      </p>

      <h1
        style={{
          color,
          fontSize: "34px",
          margin: 0,
        }}
      >
        {value}
      </h1>
    </div>
  );
}

export default StatusCard;