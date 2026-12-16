import { useEffect, useState } from "react";
import ownerService from "../services/ownerService";
import "../styles/Owners.css";

const emptyForm = {
    firstName: "",
    lastName: "",
    phoneNumber: "",
    email: ""
};

function Owners() {
    const [owners, setOwners] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [message, setMessage] = useState("");

    const [viewMode, setViewMode] = useState("paginated");
    const [currentPage, setCurrentPage] = useState(0);
    const [totalPages, setTotalPages] = useState(0);
    const [reloadKey, setReloadKey] = useState(0);
    const pageSize = 5;

    const [formVisible, setFormVisible] = useState(false);
    const [editingOwnerId, setEditingOwnerId] = useState(null);
    const [formData, setFormData] = useState(emptyForm);
    const [saving, setSaving] = useState(false);

    const [selectedOwner, setSelectedOwner] = useState(null);

    const fetchOwners = async () => {
        try {
            setLoading(true);
            setError("");

            if (viewMode === "all") {
                const response = await ownerService.getAllOwners();
                setOwners(response.data);
                setTotalPages(0);
            } else {
                const response = await ownerService.getPaginatedOwners(
                    currentPage,
                    pageSize
                );

                setOwners(response.data.content);
                setTotalPages(response.data.totalPages);
            }
        } catch (err) {
            console.error("Error fetching owners:", err);
            setError(
                err.response?.data?.message ||
                err.response?.data ||
                "Unable to load vehicle owners. Please check your backend connection."
            );
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchOwners();
    }, [currentPage, viewMode, reloadKey]);

    const handleInputChange = (event) => {
        const { name, value } = event.target;

        setFormData((previousData) => ({
            ...previousData,
            [name]: value
        }));
    };

    const openAddForm = () => {
        setEditingOwnerId(null);
        setFormData(emptyForm);
        setFormVisible(true);
        setSelectedOwner(null);
        setMessage("");
        setError("");
    };

    const openEditForm = (owner) => {
        setEditingOwnerId(owner.id);
        setFormData({
            firstName: owner.firstName || "",
            lastName: owner.lastName || "",
            phoneNumber: owner.phoneNumber || "",
            email: owner.email || ""
        });

        setFormVisible(true);
        setSelectedOwner(null);
        setMessage("");
        setError("");
    };

    const handleSubmit = async (event) => {
        event.preventDefault();

        try {
            setSaving(true);
            setError("");
            setMessage("");

            if (editingOwnerId) {
                const response = await ownerService.updateOwner(
                    editingOwnerId,
                    formData
                );

                setMessage(response.data);
            } else {
                const response = await ownerService.createOwner(formData);
                setMessage(response.data);
            }

            setFormVisible(false);
            setFormData(emptyForm);
            setEditingOwnerId(null);

            setCurrentPage(0);
            setReloadKey((previous) => previous + 1);
        } catch (err) {
            console.error("Error saving owner:", err);
            setError(
                err.response?.data?.message ||
                err.response?.data ||
                "Unable to save owner. Please check the information and try again."
            );
        } finally {
            setSaving(false);
        }
    };

    const handleViewOwner = async (id) => {
        try {
            setError("");
            setMessage("");

            const response = await ownerService.getOwnerById(id);
            setSelectedOwner(response.data);
            setFormVisible(false);
        } catch (err) {
            console.error("Error retrieving owner:", err);
            setError(
                err.response?.data?.message ||
                err.response?.data ||
                "Unable to retrieve owner details."
            );
        }
    };

    const handleDeleteOwner = async (owner) => {
        const confirmed = window.confirm(
            `Are you sure you want to delete ${owner.firstName} ${owner.lastName}?`
        );

        if (!confirmed) return;

        try {
            setError("");
            setMessage("");

            const response = await ownerService.deleteOwner(owner.id);
            setMessage(response.data);

            setSelectedOwner(null);
            setReloadKey((previous) => previous + 1);
        } catch (err) {
            console.error("Error deleting owner:", err);
            setError(
                err.response?.data?.message ||
                err.response?.data ||
                "Unable to delete owner. The owner may have associated vehicles."
            );
        }
    };

    const changeViewMode = (mode) => {
        setViewMode(mode);
        setCurrentPage(0);
        setSelectedOwner(null);
        setFormVisible(false);
        setError("");
        setMessage("");
    };

    return (
        <div className="owners-page">
            <div className="owners-heading">
                <div>
                    <h1>Vehicle Owners</h1>
                    <p>Manage registered vehicle owners.</p>
                </div>

                <button className="add-owner-btn" onClick={openAddForm}>
                    + Add New Owner
                </button>
            </div>

            {message && (
                <p className="owners-success">{message}</p>
            )}

            {error && (
                <p className="owners-error">{String(error)}</p>
            )}

            {formVisible && (
                <div className="owner-form-container">
                    <h3>{editingOwnerId ? "Edit Owner" : "Register New Owner"}</h3>

                    <form onSubmit={handleSubmit}>
                        <div className="owner-form-grid">
                            <div className="owner-form-field">
                                <label htmlFor="firstName">First Name</label>
                                <input
                                    id="firstName"
                                    name="firstName"
                                    value={formData.firstName}
                                    onChange={handleInputChange}
                                    required
                                />
                            </div>

                            <div className="owner-form-field">
                                <label htmlFor="lastName">Last Name</label>
                                <input
                                    id="lastName"
                                    name="lastName"
                                    value={formData.lastName}
                                    onChange={handleInputChange}
                                    required
                                />
                            </div>

                            <div className="owner-form-field">
                                <label htmlFor="phoneNumber">Phone Number</label>
                                <input
                                    id="phoneNumber"
                                    name="phoneNumber"
                                    type="tel"
                                    value={formData.phoneNumber}
                                    onChange={handleInputChange}
                                    required
                                />
                            </div>

                            <div className="owner-form-field">
                                <label htmlFor="email">Email Address</label>
                                <input
                                    id="email"
                                    name="email"
                                    type="email"
                                    value={formData.email}
                                    onChange={handleInputChange}
                                    required
                                />
                            </div>
                        </div>

                        <div className="owner-form-actions">
                            <button type="submit" disabled={saving}>
                                {saving
                                    ? "Saving..."
                                    : editingOwnerId
                                        ? "Update Owner"
                                        : "Save Owner"}
                            </button>

                            <button
                                type="button"
                                className="cancel-btn"
                                onClick={() => setFormVisible(false)}
                                disabled={saving}
                            >
                                Cancel
                            </button>
                        </div>
                    </form>
                </div>
            )}

            {selectedOwner && (
                <div className="owner-details-container">
                    <div className="table-heading">
                        <h3>Owner Details</h3>
                        <button
                            className="cancel-btn"
                            onClick={() => setSelectedOwner(null)}
                        >
                            Close
                        </button>
                    </div>

                    <p><strong>First Name:</strong> {selectedOwner.firstName}</p>
                    <p><strong>Last Name:</strong> {selectedOwner.lastName}</p>
                    <p><strong>Phone Number:</strong> {selectedOwner.phoneNumber}</p>
                    <p><strong>Email Address:</strong> {selectedOwner.email}</p>
                    <p><strong>Owner ID:</strong> {selectedOwner.id}</p>
                </div>
            )}

            <div className="owners-table-container">
                <div className="table-heading">
                    <h3>Registered Owners</h3>

                    <div className="owners-view-controls">
                        <button
                            className={viewMode === "all" ? "selected-view" : ""}
                            onClick={() => changeViewMode("all")}
                        >
                            All Owners
                        </button>

                        <button
                            className={viewMode === "paginated" ? "selected-view" : ""}
                            onClick={() => changeViewMode("paginated")}
                        >
                            Paginated View
                        </button>
                    </div>
                </div>

                <p className="owners-count">
                    {owners.length} owners {viewMode === "paginated" ? "on this page" : "retrieved"}
                </p>

                {loading ? (
                    <p className="owners-message">Loading owners...</p>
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
                                            <button
                                                className="view-btn"
                                                onClick={() => handleViewOwner(owner.id)}
                                            >
                                                View
                                            </button>

                                            <button
                                                className="edit-btn"
                                                onClick={() => openEditForm(owner)}
                                            >
                                                Edit
                                            </button>

                                            <button
                                                className="delete-btn"
                                                onClick={() => handleDeleteOwner(owner)}
                                            >
                                                Delete
                                            </button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                )}

                {viewMode === "paginated" && (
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
                )}
            </div>
        </div>
    );
}

export default Owners;
