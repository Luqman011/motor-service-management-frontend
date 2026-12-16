import { useEffect, useState } from "react";
import sparePartService from "../services/sparePartService";
import "../styles/SpareParts.css";

function SpareParts() {
    const [spareParts, setSpareParts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        loadSpareParts();
    }, []);

    const loadSpareParts = async () => {
        try {
            setLoading(true);
            setError("");

            const response = await sparePartService.getAllSpareParts();
            setSpareParts(response.data);
        } catch (err) {
            console.error("Error loading spare parts:", err);
            setError("Unable to load spare parts. Please try again.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="spare-parts-container">
            <div className="spare-parts-header">
                <div>
                    <h1>Spare Parts</h1>
                    <p>Manage spare parts assigned to repair jobs.</p>
                </div>
            </div>

            {error && <p className="spare-parts-error">{error}</p>}

            {loading ? (
                <p>Loading spare parts...</p>
            ) : (
                <div className="spare-parts-table-wrapper">
                    <table className="spare-parts-table">
                        <thead>
                            <tr>
                                <th>Part Name</th>
                                <th>Description</th>
                                <th>Quantity</th>
                                <th>Repair Job</th>
                            </tr>
                        </thead>

                        <tbody>
                            {spareParts.length > 0 ? (
                                spareParts.map((part) => (
                                    <tr key={part.id}>
                                        <td>{part.partName}</td>
                                        <td>{part.description}</td>
                                        <td>{part.quantity}</td>
                                        <td>
                                            {part.repairJob?.id || "Not assigned"}
                                        </td>
                                    </tr>
                                ))
                            ) : (
                                <tr>
                                    <td colSpan="4" className="spare-parts-empty">
                                        No spare parts found.
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            )}
        </div>
    );
}

export default SpareParts;
