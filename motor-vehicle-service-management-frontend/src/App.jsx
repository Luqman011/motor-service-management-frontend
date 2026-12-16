import { Routes, Route } from "react-router-dom";
import MainLayout from "./components/MainLayout";
import Dashboard from "./pages/Dashboard";
import Owners from "./pages/Owners";
import Vehicles from "./pages/Vehicles";
import Mechanics from "./pages/Mechanics";
import RepairJobs from "./pages/RepairJobs";
import SpareParts from "./pages/SpareParts";
import Reports from "./pages/Reports";

function NotFound() {
    return (
        <div>
            <h1>404 - Page Not Found</h1>
            <p>The page you are looking for does not exist.</p>
        </div>
    );
}

function App() {
    return (
        <Routes>
            <Route element={<MainLayout />}>
                <Route path="/" element={<Dashboard />} />
                <Route path="/owners" element={<Owners />} />
                <Route path="/vehicles" element={<Vehicles />} />
                <Route path="/mechanics" element={<Mechanics />} />
                <Route path="/repair-jobs" element={<RepairJobs />} />
                <Route path="/spare-parts" element={<SpareParts />} />
                <Route path="/repair-reports" element={<Reports />} />
            </Route>

            <Route path="*" element={<NotFound />} />
        </Routes>
    );
}

export default App;