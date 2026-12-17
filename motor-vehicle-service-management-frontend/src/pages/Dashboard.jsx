import { useEffect, useState } from "react";
import dashboardService from "../services/dashboardService";
import "../styles/Dashboard.css";

function Dashboard() {
    const [dashboard, setDashboard] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        loadDashboard();
    }, []);

    const loadDashboard = async () => {
        try {
            setLoading(true);
            setError("");

            const response = await dashboardService.getDashboard();
            setDashboard(response.data);
        } catch (err) {
            console.error("Error loading dashboard:", err);
            setError("Unable to load dashboard statistics.");
        } finally {
            setLoading(false);
        }
    };

    const statistics = dashboard
        ? [
              { title: "Total Owners", value: dashboard.totalOwners },
              { title: "Total Vehicles", value: dashboard.totalVehicles },
              { title: "Total Mechanics", value: dashboard.totalMechanics },
              { title: "Total Repair Jobs", value: dashboard.totalRepairJobs },
              { title: "Pending Jobs", value: dashboard.pendingJobs },
              { title: "In Progress", value: dashboard.inProgressJobs },
              { title: "Completed Jobs", value: dashboard.completedJobs }
          ]
        : [];

    return (
        <div className="dashboard-container">
            <div className="dashboard-header">
                <div>
                    <h1>Workshop Dashboard</h1>
                    <p>Overview of workshop operations and activities.</p>
                </div>

                <button
                    className="dashboard-refresh-btn"
                    onClick={loadDashboard}
                    disabled={loading}
                >
                    {loading ? "Loading..." : "Refresh"}
                </button>
            </div>

            {error && (
                <div className="dashboard-error">
                    <p>{error}</p>
                    <button onClick={loadDashboard}>Try Again</button>
                </div>
            )}

            {loading ? (
                <p>Loading dashboard statistics...</p>
            ) : (
                dashboard && (
                    <div className="dashboard-cards">
                        {statistics.map((item) => (
                            <div className="dashboard-card" key={item.title}>
                                <h3>{item.title}</h3>
                                <p>{item.value ?? 0}</p>
                            </div>
                        ))}
                    </div>
                )
            )}
        </div>
    );
}

export default Dashboard;
