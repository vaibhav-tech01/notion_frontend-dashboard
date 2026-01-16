import React, { useEffect, useState } from "react";
import { getWorkload } from "./api";
import WorkloadChart from "./components/WorkloadChart";

const App = () => {
  const [data, setData] = useState([]);

  useEffect(() => {
    getWorkload().then(setData);
  }, []);

  return (
    <div className="p-6">
      <h1>Notion Team Dashboard</h1>
      <WorkloadChart data={data} />
    </div>
  );
};

export default App;
