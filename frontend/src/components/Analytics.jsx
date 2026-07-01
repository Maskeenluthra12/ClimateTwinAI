import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  ResponsiveContainer,
} from "recharts";

const data = [
  { day: "Mon", rain: 5 },
  { day: "Tue", rain: 8 },
  { day: "Wed", rain: 12 },
  { day: "Thu", rain: 20 },
  { day: "Fri", rain: 14 },
  { day: "Sat", rain: 18 },
  { day: "Sun", rain: 10 },
];

function Analytics() {
  return (
    <div
      style={{
        background: "#13233b",
        padding: 20,
        borderRadius: 15,
        marginTop: 30,
        width: "100%",
      }}
    >
      <h2>📈 Weekly Rainfall Trend</h2>

      <ResponsiveContainer width="100%" height={320}>
        <LineChart data={data}>
          <CartesianGrid strokeDasharray="3 3" />

          <XAxis dataKey="day" />

          <YAxis />

          <Tooltip />

          <Line
            type="monotone"
            dataKey="rain"
            stroke="#00c8ff"
            strokeWidth={4}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}

export default Analytics;