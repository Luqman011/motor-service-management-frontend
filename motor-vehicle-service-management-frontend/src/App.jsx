import { useState } from "react";
import Sidebar from "./components/Sidebar";
import Dashboard from "./pages/Dashboard";
import Owners from "./pages/Owners";
import Vehicles from "./pages/Vehicles";
import Mechanics from "./pages/Mechanics";
import RepairJobs from "./pages/RepairJobs";
import SpareParts from "./pages/SpareParts";
import Reports from "./pages/Reports";

import "./styles/App.css";

function App() {

    const [activePage, setActivePage] = useState("Dashboard");

    const renderPage = () => {
        switch (activePage) {
            case "Dashboard":
                return <Dashboard />;
            case "Owners":
                return <Owners />;
            case "Vehicles":
                return <Vehicles />;
            case "Mechanics":
                return <Mechanics />;
            case "Repair Jobs":
                return <RepairJobs />;
            case "Spare Parts":
                return <SpareParts />;
            case "Reports":
                return <Reports />;
            default:
                return <Dashboard />;
        }
    };

    return (
        <div className="app-container">
            <Sidebar
                activePage={activePage}
                setActivePage={setActivePage}
            />

            <main className="main-content">
                <header className="top-header">
                    <h2>{activePage}</h2>
                </header>

                <section className="page-content">
                    {renderPage()}
                </section>
            </main>
        </div>
    );
}

export default App;
