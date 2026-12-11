import { useEffect, useState } from "react";
import ownerService from "../services/ownerService";
import "../styles/Owners.css";

function Owners() {
    const [owners, setOwners] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const [currentPage, setCurrentPage] = useState(0);
    const [totalPages, setTotalPages] = useState(0);
    const pageSize = 5;

    const fetchOwners = async () => {
        try {
            setLoading(true);
            setError("");

            const response = await ownerService.getPaginatedOwners(
                currentPage,
                pageSize
            );

            setOwners(response.data.content);
            setTotalPages(response.data.totalPages);

        } catch (err) {
            console.error("Error fetching owners:", err);
            setError(
                err.response?.data ||
                "Unable to load vehicle owners. Please check your backend connection."
            );
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchOwners();
    }, [currentPage]);

    return (
        <div className="owners-page">

            <div className="owners-heading">
                <div>
                    <h1>Vehicle Owners</h1>
                    <p>Manage registered vehicle owners.</p>
                </div>

                <button className="add-owner-btn">
                    + Add New Owner
                </button>
            </div>

            <div className="owners-table-container">

                <div className="table-heading">
                    <h3>Registered Owners</h3>
                    <span>{owners.length} owners on this page</span>
                </div>

                {loading ? (
                    <p className="owners-message">Loading owners...</p>
                ) : error ? (
                    <p className="owners-error">{error}</p>
                ) : owners.length === 0 ? (
                    <p className="owners-message">
                        No vehicle owners have been registered yet.
                    </p>
                ) : (
                    <div className="table-responsive">
                        <table className="owners-table">
                            <thead>
                                <tr>
                                    <th>First Name</th>
                                    <th>Last Name</th>
                                    <th>Phone Number</th>
                                    <th>Email Address</th>
                                    <th>Actions</th>
                                </tr>
                            </thead>

                            <tbody>
                                {owners.map((owner) => (
                                    <tr key={owner.id}>
                                        <td>{owner.firstName}</td>
                                        <td>{owner.lastName}</td>
                                        <td>{owner.phoneNumber}</td>
                                        <td>{owner.email}</td>
                                        <td>
                                            <button className="edit-btn" disabled>
                                                Edit
                                            </button>
                                            <button className="delete-btn" disabled>
                                                Delete
                                            </button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                )}

                <div className="owners-pagination">
                    <button
                        onClick={() => setCurrentPage((page) => page - 1)}
                        disabled={currentPage === 0 || loading}
                    >
                        Previous
                    </button>

                    <span>
                        Page {totalPages === 0 ? 0 : currentPage + 1} of {totalPages}
                    </span>

                    <button
                        onClick={() => setCurrentPage((page) => page + 1)}
                        disabled={currentPage + 1 >= totalPages || loading}
                    >
                        Next
                    </button>
                </div>

            </div>
        </div>
    );
}

export default Owners;
