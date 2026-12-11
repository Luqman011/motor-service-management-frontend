function Sidebar({ activePage, setActivePage }) {

    const menuItems = [
        "Dashboard",
        "Owners",
        "Vehicles",
        "Mechanics",
        "Repair Jobs",
        "Spare Parts",
        "Reports"
    ];

    return (
        <aside className="sidebar">
            <h2>MotorCare</h2>

            <nav>
                {menuItems.map((item) => (
                    <button
                        key={item}
                        className={activePage === item ? "active" : ""}
                        onClick={() => setActivePage(item)}
                    >
                        {item}
                    </button>
                ))}
            </nav>
        </aside>
    );
}

export default Sidebar;
