import { useEffect, useState } from "react";
import sparePartService from "../services/sparePartService";
import repairJobService from "../services/repairJobService";
import "../styles/SpareParts.css";

function SpareParts() {
    const emptyForm = {
        partName: "",
        description: "",
        quantity: "",
        repairJobId: ""
    };

    const [spareParts, setSpareParts] = useState([]);
    const [repairJobs, setRepairJobs] = useState([]);
    const [formData, setFormData] = useState(emptyForm);
    const [selectedPart, setSelectedPart] = useState(null);
    const [selectedRepairJob, setSelectedRepairJob] = useState("");

    const [showForm, setShowForm] = useState(false);
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);

    const [error, setError] = useState("");
    const [message, setMessage] = useState("");

    useEffect(() => {
        loadData();
    }, []);

    const loadData = async () => {
        try {
            setLoading(true);
            setError("");

            const [partsResponse, jobsResponse] = await Promise.all([
                sparePartService.getAllSpareParts(),
                repairJobService.getAllRepairJobs()
            ]);

            setSpareParts(partsResponse.data);
            setRepairJobs(jobsResponse.data);
        } catch (err) {
            console.error("Error loading spare parts:", err);
            setError("Unable to load spare parts or repair jobs.");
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

    const openNewForm = () => {
        setSelectedPart(null);
        setFormData(emptyForm);
        setShowForm(true);
        setError("");
        setMessage("");
    };

    const handleEdit = (part) => {
        setSelectedPart(part);

        setFormData({
            partName: part.partName || "",
            description: part.description || "",
            quantity: part.quantity ?? "",
            repairJobId: part.repairJob?.id || ""
        });

        setShowForm(true);
        setError("");
        setMessage("");
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        const sparePartData = {
            partName: formData.partName.trim(),
            description: formData.description.trim(),
            quantity: Number(formData.quantity),
            repairJob: {
                id: formData.repairJobId
            }
        };

        try {
            setSaving(true);
            setError("");
            setMessage("");

            let response;

            if (selectedPart) {
                response = await sparePartService.updateSparePart(
                    selectedPart.id,
                    sparePartData
                );
            } else {
                response = await sparePartService.createSparePart(sparePartData);
            }

            setMessage(
                typeof response.data === "string"
                    ? response.data
                    : "Spare part saved successfully."
            );

            setShowForm(false);
            setSelectedPart(null);
            setFormData(emptyForm);

            await loadData();

            if (selectedRepairJob) {
                const filteredResponse =
                    await sparePartService.getSparePartsByRepairJob(
                        selectedRepairJob
                    );

                setSpareParts(filteredResponse.data);
            }
        } catch (err) {
            console.error("Error saving spare part:", err);

            setError(
                typeof err.response?.data === "string"
                    ? err.response.data
                    : "Unable to save spare part. Please check the information."
            );
        } finally {
            setSaving(false);
        }
    };

    const handleFilterChange = async (e) => {
        const repairJobId = e.target.value;

        setSelectedRepairJob(repairJobId);
        setError("");
        setMessage("");

        try {
            if (repairJobId) {
                const response =
                    await sparePartService.getSparePartsByRepairJob(repairJobId);

                setSpareParts(response.data);
            } else {
                const response = await sparePartService.getAllSpareParts();
                setSpareParts(response.data);
            }
        } catch (err) {
            console.error("Error filtering spare parts:", err);

            setError(
                typeof err.response?.data === "string"
                    ? err.response.data
                    : "Unable to filter spare parts."
            );
        }
    };

    const handleDelete = async (part) => {
        const confirmed = window.confirm(
            `Are you sure you want to delete ${part.partName}?`
        );

        if (!confirmed) {
            return;
        }

        try {
            setError("");
            setMessage("");

            const response = await sparePartService.deleteSparePart(part.id);

            setMessage(
                typeof response.data === "string"
                    ? response.data
                    : "Spare part deleted successfully."
            );

            await loadData();

            if (selectedRepairJob) {
                const filteredResponse =
                    await sparePartService.getSparePartsByRepairJob(
                        selectedRepairJob
                    );

                setSpareParts(filteredResponse.data);
            }
        } catch (err) {
            console.error("Error deleting spare part:", err);

            setError(
                typeof err.response?.data === "string"
                    ? err.response.data
                    : "Unable to delete spare part."
            );
        }
    };

    const closeForm = () => {
        setShowForm(false);
        setSelectedPart(null);
        setFormData(emptyForm);
        setError("");
    };

    return (
        <div className="spare-parts-container">
            <div className="spare-parts-header">
                <div>
                    <h1>Spare Parts</h1>
                    <p>Manage spare parts assigned to repair jobs.</p>
                </div>

                <button
                    className="spare-part-add-button"
                    onClick={openNewForm}
                >
                    + Add Spare Part
                </button>
            </div>

            {message && <p className="spare-parts-success">{message}</p>}
            {error && <p className="spare-parts-error">{error}</p>}

            {showForm && (
                <div className="spare-part-form-container">
                    <h2>
                        {selectedPart ? "Edit Spare Part" : "Register Spare Part"}
                    </h2>

                    <form onSubmit={handleSubmit}>
                        <div className="spare-part-form-grid">
                            <div>
                                <label>Part Name</label>
                                <input
                                    type="text"
                                    name="partName"
                                    value={formData.partName}
                                    onChange={handleInputChange}
                                    required
                                />
                            </div>

                            <div>
                                <label>Quantity</label>
                                <input
                                    type="number"
                                    name="quantity"
                                    value={formData.quantity}
                                    onChange={handleInputChange}
                                    min="1"
                                    required
                                />
                            </div>

                            <div>
                                <label>Repair Job</label>
                                <select
                                    name="repairJobId"
                                    value={formData.repairJobId}
                                    onChange={handleInputChange}
                                    required
                                >
                                    <option value="">Select Repair Job</option>

                                    {repairJobs.map((job) => (
                                        <option key={job.id} value={job.id}>
                                            {job.description} - {job.vehicle?.registrationNumber || "Vehicle"} - {job.status}
                                        </option>
                                    ))}
                                </select>
                            </div>

                            <div>
                                <label>Description</label>
                                <textarea
                                    name="description"
                                    value={formData.description}
                                    onChange={handleInputChange}
                                    required
                                />
                            </div>
                        </div>

                        <div className="spare-part-form-actions">
                            <button type="submit" disabled={saving}>
                                {saving
                                    ? "Saving..."
                                    : selectedPart
                                        ? "Update Spare Part"
                                        : "Save Spare Part"}
                            </button>

                            <button
                                type="button"
                                className="spare-part-cancel-button"
                                onClick={closeForm}
                            >
                                Cancel
                            </button>
                        </div>
                    </form>
                </div>
            )}

            {loading ? (
                <p>Loading spare parts...</p>
            ) : (
                <>
                    <div className="spare-parts-filter">
                        <label htmlFor="repairJobFilter">
                            Filter by Repair Job
                        </label>

                        <select
                            id="repairJobFilter"
                            value={selectedRepairJob}
                            onChange={handleFilterChange}
                        >
                            <option value="">All Repair Jobs</option>

                            {repairJobs.map((job) => (
                                <option key={job.id} value={job.id}>
                                    {job.description} - {job.vehicle?.registrationNumber || "Vehicle"}
                                </option>
                            ))}
                        </select>
                    </div>

                    <div className="spare-parts-table-wrapper">
                        <table className="spare-parts-table">
                            <thead>
                                <tr>
                                    <th>Part Name</th>
                                    <th>Description</th>
                                    <th>Quantity</th>
                                    <th>Repair Job</th>
                                    <th>Actions</th>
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
                                                {part.repairJob?.description ||
                                                    part.repairJob?.id ||
                                                    "Not assigned"}
                                            </td>
                                            <td>
                                                <button
                                                    className="edit-btn"
                                                    onClick={() => handleEdit(part)}
                                                >
                                                    Edit
                                                </button>

                                                <button
                                                    className="delete-btn"
                                                    onClick={() => handleDelete(part)}
                                                >
                                                    Delete
                                                </button>
                                            </td>
                                        </tr>
                                    ))
                                ) : (
                                    <tr>
                                        <td colSpan="5" className="spare-parts-empty">
                                            No spare parts found.
                                        </td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>
                </>
            )}
        </div>
    );
}

export default SpareParts;
