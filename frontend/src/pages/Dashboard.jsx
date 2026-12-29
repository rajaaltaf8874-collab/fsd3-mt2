import { useEffect, useState } from "react";
import { getDashboardStats } from "../services/dashboard.service";

function Dashboard() {
  const [stats, setStats] = useState({
    totalItems: 0,
    lostItems: 0,
    foundItems: 0,
    openItems: 0,
    returnedItems: 0,
  });

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const result = await getDashboardStats();

        if (result.success) {
          setStats(result.data);
        }
      } catch (error) {
        console.log(error.message);
      }
    };

    fetchStats();
  }, []);

  return (
    <div className="page">
      <h1>Campus Lost and Found Dashboard</h1>

      <div className="dashboard-cards">
        <div className="card">
          <h3>Total Items</h3>
          <h2>{stats.totalItems}</h2>
        </div>

        <div className="card">
          <h3>Lost Items</h3>
          <h2>{stats.lostItems}</h2>
        </div>

        <div className="card">
          <h3>Found Items</h3>
          <h2>{stats.foundItems}</h2>
        </div>

        <div className="card">
          <h3>Open Items</h3>
          <h2>{stats.openItems}</h2>
        </div>

        <div className="card">
          <h3>Returned Items</h3>
          <h2>{stats.returnedItems}</h2>
        </div>
      </div>

      <footer>ALTAF RAJA | 2500320100155</footer>
    </div>
  );
}

export default Dashboard;
