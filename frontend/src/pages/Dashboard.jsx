import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";
import Footer from "../components/Footer";
import StatusCard from "../components/StatusCard";
import PredictionPanel from "../components/PredictionPanel";
import ClimateMap from "../components/ClimateMap";
import Analytics from "../components/Analytics";
import ClimateSimulator from "../components/ClimateSimulator";

function Dashboard() {
  return (
    <div
      style={{
        display: "flex",
        background: "#08121f",
        minHeight: "100vh",
      }}
    >
      <Sidebar />

      <div
        style={{
          flex: 1,
          padding: "30px",
          color: "white",
        }}
      >
        <Navbar />

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit,minmax(220px,1fr))",
            gap: "20px",
            marginTop: "30px",
          }}
        >
          <StatusCard title="Rainfall" value="12.4 mm" color="#4FC3F7" />
          <StatusCard title="Temperature" value="34°C" color="#FFA726" />
          <StatusCard title="Flood Risk" value="LOW" color="#66BB6A" />
          <StatusCard title="AI Confidence" value="94%" color="#AB47BC" />
        </div>

        <PredictionPanel />

        <ClimateMap />

        <Analytics />
        <ClimateSimulator />

        <Footer />
      </div>
    </div>
  );
}

export default Dashboard;