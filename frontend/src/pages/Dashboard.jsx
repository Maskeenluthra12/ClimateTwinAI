import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";
import StatusCard from "../components/StatusCard";
import ClimateMap from "../components/ClimateMap";
import ClimateChart from "../components/ClimateChart";
import PredictionPanel from "../components/PredictionPanel";

function Dashboard() {
  return (
    <div
      style={{
        display: "flex",
        background: "#071426",
        minHeight: "100vh",
      }}
    >
      <Sidebar />

      <div
        style={{
          flex: 1,
          padding: "30px",
        }}
      >
        <Navbar />

        {/* Status Cards */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(4,1fr)",
            gap: "20px",
            marginTop: "30px",
          }}
        >
          <StatusCard
            title="Average Rainfall"
            value="18.4 mm"
            color="#3DDC84"
            icon="🌧"
          />

          <StatusCard
            title="Temperature"
            value="31.7°C"
            color="#FFB347"
            icon="🌡"
          />

          <StatusCard
            title="Flood Risk"
            value="LOW"
            color="#00E676"
            icon="🚨"
          />

          <StatusCard
            title="AI Confidence"
            value="96.4%"
            color="#1E90FF"
            icon="🤖"
          />
        </div>

        {/* Map */}
        <div
          style={{
            marginTop: "30px",
          }}
        >
          <ClimateMap />
        </div>

        {/* Chart BELOW Map */}
        <div
          style={{
            marginTop: "20px",
          }}
        >
          <ClimateChart />
        </div>

        {/* Bottom Section */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: "20px",
            marginTop: "30px",
          }}
        >
          <PredictionPanel />

          <div
            style={{
              background: "#0D223D",
              borderRadius: "18px",
              padding: "25px",
              color: "white",
              border: "1px solid #12385D",
            }}
          >
            <h2>Recent Insights</h2>

            <p>🌧 Heavy rainfall expected over Northeast India.</p>
            <p>🌡 Temperature likely to rise in Northwest India.</p>
            <p>⚠ Moderate flood risk detected in Assam.</p>
            <p>🤖 AI model confidence remains high.</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;