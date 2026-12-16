import { NavLink } from "react-router-dom";

function Sidebar() {
    const navigationItems = [
        { name: "Dashboard", path: "/" },
        { name: "Owners", path: "/owners" },
        { name: "Vehicles", path: "/vehicles" },
        { name: "Mechanics", path: "/mechanics" },
        { name: "Repair Jobs", path: "/repair-jobs" },
        { name: "Spare Parts", path: "/spare-parts" },
        { name: "Reports", path: "/repair-reports" }
    ];

    return (
        <aside className="sidebar">
            <h2>MotorCare</h2>

            <nav>
                {navigationItems.map((item) => (
                    <NavLink
                        key={item.path}
                        to={item.path}
                        end={item.path === "/"}
                        className={({ isActive }) =>
                            isActive ? "active" : ""
                        }
                    >
                        {item.name}
                    </NavLink>
                ))}
            </nav>
        </aside>
    );
}

export default Sidebar;