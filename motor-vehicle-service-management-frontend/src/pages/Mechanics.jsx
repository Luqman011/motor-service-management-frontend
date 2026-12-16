import { useEffect, useState } from "react";
import mechanicService from "../services/mechanicService";
import "../styles/Mechanics.css";

function Mechanics() {
    const emptyForm = {
        firstName: "",
        lastName: "",
        phoneNumber: "",
        email: "",
        specialization: "",
        experienceYears: ""
    };

    const [mechanics, setMechanics] = useState([]);
    const [formData, setFormData] = useState(emptyForm);
    const [selectedMechanic, setSelectedMechanic] = useState(null);

    const [showForm, setShowForm] = useState(false);
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);

    const [error, setError] = useState("");
    const [message, setMessage] = useState("");

    useEffect(() => {
        loadMechanics();
    }, []);

    const loadMechanics = async () => {
        try {
            setLoading(true);
            setError("");

            const response = await mechanicService.getAllMechanics();
            setMechanics(response.data);
        } catch (err) {
            console.error("Error loading mechanics:", err);
            setError("Unable to load mechanics. Please try again.");
        } finally {
            setLoading(false);
        }
    };

    const handleInputChange = (e) => {
        const { name, value } = e.target;

        setFormData({
            ...formData,
            [name]: value
        });
    };

    const openNewMechanicForm = () => {
        setSelectedMechanic(null);
        setFormData(emptyForm);
        setShowForm(true);
        setError("");
        setMessage("");
    };

    const handleEdit = (mechanic) => {
        setSelectedMechanic(mechanic);

        setFormData({
            firstName: mechanic.firstName || "",
            lastName: mechanic.lastName || "",
            phoneNumber: mechanic.phoneNumber || "",
            email: mechanic.email || "",
            specialization: mechanic.specialization || "",
            experienceYears: mechanic.experienceYears ?? ""
        });

        setShowForm(true);
        setError("");
        setMessage("");
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        const mechanicData = {
            firstName: formData.firstName.trim(),
            lastName: formData.lastName.trim(),
            phoneNumber: formData.phoneNumber.trim(),
            email: formData.email.trim(),
            specialization: formData.specialization.trim(),
            experienceYears: Number(formData.experienceYears)
        };

        try {
            setSaving(true);
            setError("");
            setMessage("");

            let response;

            if (selectedMechanic) {
                response = await mechanicService.updateMechanic(
                    selectedMechanic.id,
                    mechanicData
                );
            } else {
                response = await mechanicService.createMechanic(mechanicData);
            }

            setMessage(
                typeof response.data === "string"
                    ? response.data
                    : "Mechanic saved successfully."
            );

            setShowForm(false);
            setSelectedMechanic(null);
            setFormData(emptyForm);

            await loadMechanics();
        } catch (err) {
            console.error("Error saving mechanic:", err);

            setError(
                typeof err.response?.data === "string"
                    ? err.response.data
                    : "Unable to save mechanic. Please check the information."
            );
        } finally {
            setSaving(false);
        }
    };

    const handleDelete = async (mechanic) => {
        const confirmed = window.confirm(
            `Are you sure you want to delete ${mechanic.firstName} ${mechanic.lastName}?`
        );

        if (!confirmed) {
            return;
        }

        try {
            setError("");
            setMessage("");

            const response = await mechanicService.deleteMechanic(mechanic.id);

            setMessage(
                typeof response.data === "string"
                    ? response.data
                    : "Mechanic deleted successfully."
            );

            await loadMechanics();
        } catch (err) {
            console.error("Error deleting mechanic:", err);

            setError(
                typeof err.response?.data === "string"
                    ? err.response.data
                    : "Unable to delete mechanic."
            );
        }
    };

    const closeForm = () => {
        setShowForm(false);
        setSelectedMechanic(null);
        setFormData(emptyForm);
        setError("");
    };

    return (
        <div className="mechanics-container">
            <div className="mechanics-header">
                <div>
                    <h1>Mechanics</h1>
                    <p>Manage workshop mechanics and their specializations.</p>
                </div>

                <button
                    className="mechanic-add-button"
                    onClick={openNewMechanicForm}
                >
                    + Add Mechanic
                </button>
            </div>

            {message && <p className="mechanics-success">{message}</p>}
            {error && <p className="mechanics-error">{error}</p>}

            {showForm && (
                <div className="mechanic-form-container">
                    <h2>
                        {selectedMechanic ? "Edit Mechanic" : "Register New Mechanic"}
                    </h2>

                    <form onSubmit={handleSubmit}>
                        <div className="mechanic-form-grid">
                            <div>
                                <label>First Name</label>
                                <input
                                    type="text"
                                    name="firstName"
                                    value={formData.firstName}
                                    onChange={handleInputChange}
                                    required
                                />
                            </div>

                            <div>
                                <label>Last Name</label>
                                <input
                                    type="text"
                                    name="lastName"
                                    value={formData.lastName}
                                    onChange={handleInputChange}
                                    required
                                />
                            </div>

                            <div>
                                <label>Phone Number</label>
                                <input
                                    type="tel"
                                    name="phoneNumber"
                                    value={formData.phoneNumber}
                                    onChange={handleInputChange}
                                    required
                                />
                            </div>

                            <div>
                                <label>Email</label>
                                <input
                                    type="email"
                                    name="email"
                                    value={formData.email}
                                    onChange={handleInputChange}
                                    required
                                />
                            </div>

                            <div>
                                <label>Specialization</label>
                                <input
                                    type="text"
                                    name="specialization"
                                    value={formData.specialization}
                                    onChange={handleInputChange}
                                    required
                                />
                            </div>

                            <div>
                                <label>Experience (Years)</label>
                                <input
                                    type="number"
                                    name="experienceYears"
                                    value={formData.experienceYears}
                                    onChange={handleInputChange}
                                    min="0"
                                    required
                                />
                            </div>
                        </div>

                        <div className="mechanic-form-actions">
                            <button type="submit" disabled={saving}>
                                {saving
                                    ? "Saving..."
                                    : selectedMechanic
                                        ? "Update Mechanic"
                                        : "Save Mechanic"}
                            </button>

                            <button
                                type="button"
                                className="mechanic-cancel-button"
                                onClick={closeForm}
                            >
                                Cancel
                            </button>
                        </div>
                    </form>
                </div>
            )}

            {loading ? (
                <p>Loading mechanics...</p>
            ) : (
                <div className="mechanics-table-wrapper">
                    <table className="mechanics-table">
                        <thead>
                            <tr>
                                <th>First Name</th>
                                <th>Last Name</th>
                                <th>Phone Number</th>
                                <th>Email</th>
                                <th>Specialization</th>
                                <th>Experience (Years)</th>
                                <th>Actions</th>
                            </tr>
                        </thead>

                        <tbody>
                            {mechanics.length > 0 ? (
                                mechanics.map((mechanic) => (
                                    <tr key={mechanic.id}>
                                        <td>{mechanic.firstName}</td>
                                        <td>{mechanic.lastName}</td>
                                        <td>{mechanic.phoneNumber}</td>
                                        <td>{mechanic.email}</td>
                                        <td>{mechanic.specialization}</td>
                                        <td>{mechanic.experienceYears}</td>
                                        <td>
                                            <button
                                                className="edit-btn"
                                                onClick={() => handleEdit(mechanic)}
                                            >
                                                Edit
                                            </button>

                                            <button
                                                className="delete-btn"
                                                onClick={() => handleDelete(mechanic)}
                                            >
                                                Delete
                                            </button>
                                        </td>
                                    </tr>
                                ))
                            ) : (
                                <tr>
                                    <td colSpan="7" className="mechanics-empty">
                                        No mechanics found.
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

export default Mechanics;
