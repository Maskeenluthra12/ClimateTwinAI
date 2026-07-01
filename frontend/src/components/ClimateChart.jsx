import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

const data = [
  { day: "Mon", rain: 8 },
  { day: "Tue", rain: 12 },
  { day: "Wed", rain: 15 },
  { day: "Thu", rain: 10 },
  { day: "Fri", rain: 18 },
  { day: "Sat", rain: 20 },
  { day: "Sun", rain: 14 },
];

function ClimateChart() {
  return (
    <div
      style={{
        background: "rgba(13, 34, 61, 0.95)",
        borderRadius: "20px",
        padding: "25px",
        border: "1px solid #1E90FF",
        color: "white",
        height: "520px",
        boxShadow: "0 0 20px rgba(30,144,255,0.12)",
      }}
    >
      <div style={{ marginBottom: "20px" }}>
        <h2 style={{ margin: 0, color: "#FF7A00" }}>
          📈 Weekly Rainfall Trend
        </h2>

        <p
          style={{
            marginTop: "8px",
            color: "#8FA6C0",
            fontSize: "14px",
          }}
        >
          Rainfall variation across the last 7 days
        </p>
      </div>

      <div
        style={{
          marginBottom: "20px",
          background: "#081B33",
          display: "inline-block",
          padding: "10px 16px",
          borderRadius: "12px",
          border: "1px solid #12385D",
        }}
      >
        Avg Rainfall: <span style={{ color: "#3DDC84" }}>13.9 mm</span>
      </div>

      <ResponsiveContainer width="100%" height="75%">
        <LineChart data={data}>
          <CartesianGrid stroke="#1C4A73" strokeDasharray="3 3" />

          <XAxis
            dataKey="day"
            stroke="#B0C4DE"
            tick={{ fill: "#B0C4DE" }}
          />

          <YAxis
            stroke="#B0C4DE"
            tick={{ fill: "#B0C4DE" }}
          />

          <Tooltip
            contentStyle={{
              backgroundColor: "#081B33",
              border: "1px solid #1E90FF",
              borderRadius: "12px",
              color: "white",
            }}
          />

          <Line
            type="monotone"
            dataKey="rain"
            stroke="#1E90FF"
            strokeWidth={4}
            dot={{
              r: 7,
              fill: "#3DDC84",
              stroke: "#ffffff",
              strokeWidth: 2,
            }}
            activeDot={{
              r: 10,
              fill: "#3DDC84",
              stroke: "#ffffff",
              strokeWidth: 2,
            }}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}

export default ClimateChart;