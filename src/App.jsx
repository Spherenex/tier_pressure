import React from "react";
import "./App.css";
import { useTireData } from "./useTireData";
import PressureAlert from "./components/PressureAlert";
import PressureChart from "./components/PressureChart";

const FRONT_MIN = 20;
const FRONT_MAX = 25;
const REAR_MIN = 30;
const REAR_MAX = 35;

function App() {
  const { current, frontData, rearData } = useTireData();

  return (
    <div className="dashboard">
      <h1>Tire Pressure Dashboard</h1>

      {/* Current Pressure Section */}
      <div className="curr-pressures">
        <div>
          <h2>Front: {current.front ?? "--"} PSI</h2>
          <PressureAlert
            value={current.front}
            min={FRONT_MIN}
            max={FRONT_MAX}
            label="Front"
          />
        </div>
        <div>
          <h2>Rear: {current.rear ?? "--"} PSI</h2>
          <PressureAlert
            value={current.rear}
            min={REAR_MIN}
            max={REAR_MAX}
            label="Rear"
          />
        </div>
      </div>

      {/* Charts */}
      <div className="charts">
        <div>
          <h3>Front Pressure History</h3>
          <PressureChart data={frontData} label="Front Pressure" />
        </div>
        <div>
          <h3>Rear Pressure History</h3>
          <PressureChart data={rearData} label="Rear Pressure" />
        </div>
      </div>
    </div>
  );
}

export default App;
