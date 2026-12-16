
import { useEffect, useState } from "react";
import vehicleService from "../services/vehicleService";
import ownerService from "../services/ownerService";
import "../styles/Vehicles.css";

function Vehicles() {
    const emptyForm = {
        registrationNumber: "",
        make: "",
        model: "",
        year: "",
        color: "",
        ownerId: ""
    };

    const [vehicles, setVehicles] = useState([]);
    const [owners, setOwners] = useState([]);
    const [selectedOwner, setSelectedOwner] = useState("");
    const [formData, setFormData] = useState(emptyForm);
    const [selectedVehicle, setSelectedVehicle] = useState(null);

    const [showForm, setShowForm] = useState(false);
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);

    const [error, setError] = useState("");
    const [message, setMessage] = useState("");

    useEffect(() => {
        loadData();
    }, []);

    // Load vehicles and owners from the backend
    const loadData = async () => {
        try {
            setLoading(true);
            setError("");

            const vehicleResponse = await vehicleService.getAllVehicles();
            const ownerResponse = await ownerService.getAllOwners();

            setVehicles(vehicleResponse.data);
            setOwners(ownerResponse.data);
        } catch (err) {
            console.error("Error loading data:", err);
            setError("Unable to load vehicles and owners.");
        } finally {
            setLoading(false);
        }
    };

    // Filter vehicles using the selected owner
    const handleOwnerFilter = async (ownerId) => {
        setSelectedOwner(ownerId);
        setError("");
        setMessage("");

        try {
            setLoading(true);

            if (ownerId === "") {
                const response = await vehicleService.getAllVehicles();
                setVehicles(response.data);
            } else {
                const response = await vehicleService.getVehiclesByOwner(ownerId);
                setVehicles(response.data);
            }
        } catch (err) {
            console.error("Error filtering vehicles:", err);
            setVehicles([]);
            setError("Unable to filter vehicles.");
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

    const openNewVehicleForm = () => {
        setSelectedVehicle(null);
        setFormData(emptyForm);
        setShowForm(true);
        setError("");
        setMessage("");
    };

    const handleEdit = (vehicle) => {
        setSelectedVehicle(vehicle);

        setFormData({
            registrationNumber: vehicle.registrationNumber || "",
            make: vehicle.make || "",
            model: vehicle.model || "",
            year: vehicle.year || "",
            color: vehicle.color || "",
            ownerId: vehicle.owner ? vehicle.owner.id : ""
        });

        setShowForm(true);
        setError("");
        setMessage("");
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!formData.ownerId) {
            setError("Please select a vehicle owner.");
            return;
        }

        const vehicleData = {
            registrationNumber: formData.registrationNumber.trim(),
            make: formData.make.trim(),
            model: formData.model.trim(),
            year: Number(formData.year),
            color: formData.color.trim(),
            owner: {
                id: formData.ownerId
            }
        };

        try {
            setSaving(true);
            setError("");
            setMessage("");

            let response;

            if (selectedVehicle) {
                response = await vehicleService.updateVehicle(
                    selectedVehicle.id,
                    vehicleData
                );
            } else {
                response = await vehicleService.createVehicle(vehicleData);
            }

            setMessage(
                typeof response.data === "string"
                    ? response.data
                    : "Vehicle saved successfully."
            );

            setShowForm(false);
            setSelectedVehicle(null);
            setFormData(emptyForm);
            setSelectedOwner("");

            await loadData();
        } catch (err) {
            console.error("Error saving vehicle:", err);

            setError(
                typeof err.response?.data === "string"
                    ? err.response.data
                    : "Unable to save vehicle. Please check the information."
            );
        } finally {
            setSaving(false);
        }
    };

    // Delete a vehicle after confirmation
    const handleDelete = async (vehicle) => {
        const confirmed = window.confirm(
            `Are you sure you want to delete ${vehicle.registrationNumber}?`
        );

        if (!confirmed) {
            return;
        }

        try {
            setError("");
            setMessage("");

            const response = await vehicleService.deleteVehicle(vehicle.id);

            setMessage(
                typeof response.data === "string"
                    ? response.data
                    : "Vehicle deleted successfully."
            );

            await loadData();
        } catch (err) {
            console.error("Error deleting vehicle:", err);

            setError(
                typeof err.response?.data === "string"
                    ? err.response.data
                    : "Unable to delete vehicle."
            );
        }
    };

    const closeForm = () => {
        setShowForm(false);
        setSelectedVehicle(null);
        setFormData(emptyForm);
        setError("");
    };

    return (
        <div className="vehicles-container">
            <div className="vehicles-header">
                <div>
                    <h1>Vehicles</h1>
                    <p>Manage registered vehicles and their owners.</p>
                </div>

                <button
                    className="vehicle-add-button"
                    onClick={openNewVehicleForm}
                >
                    + Register Vehicle
                </button>
            </div>

            {message && <p className="vehicles-success">{message}</p>}
            {error && <p className="vehicles-error">{error}</p>}

            {showForm && (
                <div className="vehicle-form-container">
                    <h2>
                        {selectedVehicle ? "Edit Vehicle" : "Register New Vehicle"}
                    </h2>

                    <form onSubmit={handleSubmit}>
                        <div className="vehicle-form-grid">
                            <div>
                                <label>Registration Number</label>
                                <input
                                    type="text"
                                    name="registrationNumber"
                                    value={formData.registrationNumber}
                                    onChange={handleInputChange}
                                    required
                                />
                            </div>

                            <div>
                                <label>Make</label>
                                <input
                                    type="text"
                                    name="make"
                                    value={formData.make}
                                    onChange={handleInputChange}
                                    required
                                />
                            </div>

                            <div>
                                <label>Model</label>
                                <input
                                    type="text"
                                    name="model"
                                    value={formData.model}
                                    onChange={handleInputChange}
                                    required
                                />
                            </div>

                            <div>
                                <label>Year</label>
                                <input
                                    type="number"
                                    name="year"
                                    value={formData.year}
                                    onChange={handleInputChange}
                                    min="1900"
                                    max="2100"
                                    required
                                />
                            </div>

                            <div>
                                <label>Color</label>
                                <input
                                    type="text"
                                    name="color"
                                    value={formData.color}
                                    onChange={handleInputChange}
                                    required
                                />
                            </div>

                            <div>
                                <label>Vehicle Owner</label>
                                <select
                                    name="ownerId"
                                    value={formData.ownerId}
                                    onChange={handleInputChange}
                                    required
                                >
                                    <option value="">Select Owner</option>

                                    {owners.map((owner) => (
                                        <option key={owner.id} value={owner.id}>
                                            {owner.firstName} {owner.lastName}
                                        </option>
                                    ))}
                                </select>
                            </div>
                        </div>

                        <div className="vehicle-form-actions">
                            <button type="submit" disabled={saving}>
                                {saving
                                    ? "Saving..."
                                    : selectedVehicle
                                        ? "Update Vehicle"
                                        : "Save Vehicle"}
                            </button>

                            <button
                                type="button"
                                className="vehicle-cancel-button"
                                onClick={closeForm}
                            >
                                Cancel
                            </button>
                        </div>
                    </form>
                </div>
            )}

            <div className="vehicles-filter">
                <label htmlFor="ownerFilter">Filter by Owner:</label>

                <select
                    id="ownerFilter"
                    value={selectedOwner}
                    onChange={(e) => handleOwnerFilter(e.target.value)}
                >
                    <option value="">All Owners</option>

                    {owners.map((owner) => (
                        <option key={owner.id} value={owner.id}>
                            {owner.firstName} {owner.lastName}
                        </option>
                    ))}
                </select>
            </div>

            {loading ? (
                <p>Loading vehicles...</p>
            ) : (
                <div className="vehicles-table-wrapper">
                    <table className="vehicles-table">
                        <thead>
                            <tr>
                                <th>Registration Number</th>
                                <th>Make</th>
                                <th>Model</th>
                                <th>Year</th>
                                <th>Color</th>
                                <th>Owner</th>
                                <th>Actions</th>
                            </tr>
                        </thead>

                        <tbody>
                            {vehicles.length > 0 ? (
                                vehicles.map((vehicle) => (
                                    <tr key={vehicle.id}>
                                        <td>{vehicle.registrationNumber}</td>
                                        <td>{vehicle.make}</td>
                                        <td>{vehicle.model}</td>
                                        <td>{vehicle.year}</td>
                                        <td>{vehicle.color}</td>
                                        <td>
                                            {vehicle.owner
                                                ? `${vehicle.owner.firstName} ${vehicle.owner.lastName}`
                                                : "N/A"}
                                        </td>
                                        <td>
    <button className="edit-btn" onClick={() => handleEdit(vehicle)}>Edit</button>

    <button className="delete-btn" onClick={() => handleDelete(vehicle)}> Delete </button></td></tr>))) : (
                                <tr>
                                    <td colSpan="7" className="vehicles-empty">
                                        No vehicles found.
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

export default Vehicles;
