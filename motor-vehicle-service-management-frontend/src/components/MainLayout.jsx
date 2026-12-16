import { Outlet, useLocation } from "react-router-dom";
import Sidebar from "./Sidebar";

import "../styles/App.css";

function MainLayout() {
    const location = useLocation();

    const pageTitles = {
        "/": "Dashboard",
        "/owners": "Owners",
        "/vehicles": "Vehicles",
        "/mechanics": "Mechanics",
        "/spare-parts": "Spare Parts",
        "/repair-jobs": "Repair Jobs",
        "/repair-reports": "Reports"
    };

    const activePage = pageTitles[location.pathname] || "MotorCare";

    return (
        <div className="app-container">
            <Sidebar />

            <main className="main-content">
                <header className="top-header">
                    <h2>{activePage}</h2>
                </header>

                <section className="page-content">
                    <Outlet />
                </section>
            </main>
        </div>
    );
}

export default MainLayout;