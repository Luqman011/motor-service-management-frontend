import { useEffect, useState } from "react";
import repairJobService from "../services/repairJobService";
import vehicleService from "../services/vehicleService";
import mechanicService from "../services/mechanicService";
import "../styles/RepairJobs.css";

function RepairJobs() {
    const [repairJobs, setRepairJobs] = useState([]);
    const [vehicles, setVehicles] = useState([]);
    const [mechanics, setMechanics] = useState([]);
    const [selectedStatus, setSelectedStatus] = useState("");
    const [showForm, setShowForm] = useState(false);
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [error, setError] = useState("");
    const [message, setMessage] = useState("");

    const [formData, setFormData] = useState({
        vehicleId: "",
        mechanicId: "",
        description: "",
        startDate: "",
        expectedCompletionDate: ""
    });

    useEffect(() => {
        loadRepairJobs();
    }, []);

    const loadRepairJobs = async () => {
        try {
            setLoading(true);
            setError("");

            const response = await repairJobService.getAllRepairJobs();
            setRepairJobs(response.data);
        } catch (err) {
            console.error("Error loading repair jobs:", err);
            setError("Unable to load repair jobs. Please try again.");
        } finally {
            setLoading(false);
        }
    };

    const refreshRepairJobs = async () => {
        try {
            const response = selectedStatus
                ? await repairJobService.getRepairJobsByStatus(selectedStatus)
                : await repairJobService.getAllRepairJobs();

            setRepairJobs(response.data);
        } catch (err) {
            console.error("Error refreshing repair jobs:", err);
            setError("Unable to refresh repair jobs.");
        }
    };

    const handleStatusFilter = async (e) => {
        const status = e.target.value;

        setSelectedStatus(status);
        setError("");

        try {
            const response = status
                ? await repairJobService.getRepairJobsByStatus(status)
                : await repairJobService.getAllRepairJobs();

            setRepairJobs(response.data);
        } catch (err) {
            console.error("Error filtering repair jobs:", err);
            setError("Unable to filter repair jobs.");
        }
    };

    const handleOpenForm = async () => {
        setError("");
        setMessage("");

        try {
            const [vehicleResponse, mechanicResponse] = await Promise.all([
                vehicleService.getAllVehicles(),
                mechanicService.getAllMechanics()
            ]);

            setVehicles(vehicleResponse.data);
            setMechanics(mechanicResponse.data);
            setShowForm(true);
        } catch (err) {
            console.error("Error loading form options:", err);
            setError("Unable to load vehicles and mechanics.");
        }
    };

    const handleInputChange = (e) => {
        const { name, value } = e.target;

        setFormData({
            ...formData,
            [name]: value
        });
    };

    const handleCreateJob = async (e) => {
        e.preventDefault();

        if (formData.expectedCompletionDate < formData.startDate) {
            setError("Expected completion date cannot be before the start date.");
            return;
        }

        try {
            setSaving(true);
            setError("");
            setMessage("");

            const newRepairJob = {
                vehicle: { id: formData.vehicleId },
                mechanic: { id: formData.mechanicId },
                description: formData.description,
                status: "PENDING",
                startDate: formData.startDate,
                expectedCompletionDate: formData.expectedCompletionDate
            };

            const response =
                await repairJobService.createRepairJob(newRepairJob);

            setMessage(
                typeof response.data === "string"
                    ? response.data
                    : "Repair job created successfully."
            );

            setFormData({
                vehicleId: "",
                mechanicId: "",
                description: "",
                startDate: "",
                expectedCompletionDate: ""
            });

            setShowForm(false);
            setSelectedStatus("");
            await loadRepairJobs();
        } catch (err) {
            console.error("Error creating repair job:", err);

            setError(
                typeof err.response?.data === "string"
                    ? err.response.data
                    : "Unable to create repair job. Please check the information."
            );
        } finally {
            setSaving(false);
        }
    };

    const handleStatusChange = async (jobId, status) => {
        try {
            setError("");
            setMessage("");

            const response =
                await repairJobService.updateRepairJobStatus(jobId, status);

            setMessage(
                typeof response.data === "string"
                    ? response.data
                    : "Repair job status updated successfully."
            );

            await refreshRepairJobs();
        } catch (err) {
            console.error("Error updating repair job status:", err);

            setError(
                typeof err.response?.data === "string"
                    ? err.response.data
                    : "Unable to update repair job status."
            );
        }
    };

    const handleDeleteJob = async (jobId) => {
        const confirmed = window.confirm(
            "Are you sure you want to delete this repair job?"
        );

        if (!confirmed) {
            return;
        }

        try {
            setError("");
            setMessage("");

            const response = await repairJobService.deleteRepairJob(jobId);

            setMessage(
                typeof response.data === "string"
                    ? response.data
                    : "Repair job deleted successfully."
            );

            await refreshRepairJobs();
        } catch (err) {
            console.error("Error deleting repair job:", err);

            setError(
                typeof err.response?.data === "string"
                    ? err.response.data
                    : "Unable to delete repair job."
            );
        }
    };

    return (
        <div className="repair-jobs-container">
            <div className="repair-jobs-header">
                <div>
                    <h1>Repair Jobs</h1>
                    <p>Manage workshop repair jobs and their progress.</p>
                </div>

                <button
                    className="add-btn"
                    onClick={handleOpenForm}
                    type="button"
                >
                    Create Repair Job
                </button>
            </div>

            {message && (
                <p className="repair-jobs-message">{message}</p>
            )}

            {error && (
                <p className="repair-jobs-error">{error}</p>
            )}

            {showForm && (
                <div className="repair-job-form-container">
                    <h2>Create Repair Job</h2>

                    <form onSubmit={handleCreateJob}>
                        <div className="repair-job-form-grid">
                            <div className="form-group">
                                <label htmlFor="vehicleId">Vehicle</label>
                                <select
                                    id="vehicleId"
                                    name="vehicleId"
                                    value={formData.vehicleId}
                                    onChange={handleInputChange}
                                    required
                                >
                                    <option value="">Select Vehicle</option>

                                    {vehicles.map((vehicle) => (
                                        <option
                                            key={vehicle.id}
                                            value={vehicle.id}
                                        >
                                            {vehicle.registrationNumber} -{" "}
                                            {vehicle.make} {vehicle.model}
                                        </option>
                                    ))}
                                </select>
                            </div>

                            <div className="form-group">
                                <label htmlFor="mechanicId">Mechanic</label>
                                <select
                                    id="mechanicId"
                                    name="mechanicId"
                                    value={formData.mechanicId}
                                    onChange={handleInputChange}
                                    required
                                >
                                    <option value="">Select Mechanic</option>

                                    {mechanics.map((mechanic) => (
                                        <option
                                            key={mechanic.id}
                                            value={mechanic.id}
                                        >
                                            {mechanic.firstName}{" "}
                                            {mechanic.lastName}
                                        </option>
                                    ))}
                                </select>
                            </div>

                            <div className="form-group">
                                <label htmlFor="startDate">Start Date</label>
                                <input
                                    type="date"
                                    id="startDate"
                                    name="startDate"
                                    value={formData.startDate}
                                    onChange={handleInputChange}
                                    required
                                />
                            </div>

                            <div className="form-group">
                                <label htmlFor="expectedCompletionDate">
                                    Expected Completion Date
                                </label>
                                <input
                                    type="date"
                                    id="expectedCompletionDate"
                                    name="expectedCompletionDate"
                                    value={formData.expectedCompletionDate}
                                    onChange={handleInputChange}
                                    min={formData.startDate || undefined}
                                    required
                                />
                            </div>

                            <div className="form-group full-width">
                                <label htmlFor="description">Description</label>
                                <textarea
                                    id="description"
                                    name="description"
                                    value={formData.description}
                                    onChange={handleInputChange}
                                    rows="3"
                                    required
                                />
                            </div>
                        </div>

                        <div className="repair-job-form-actions">
                            <button type="submit" disabled={saving}>
                                {saving ? "Saving..." : "Save Repair Job"}
                            </button>

                            <button
                                type="button"
                                className="cancel-btn"
                                onClick={() => setShowForm(false)}
                            >
                                Cancel
                            </button>
                        </div>
                    </form>
                </div>
            )}

            <div className="repair-jobs-filter">
                <label htmlFor="statusFilter">Filter by Status</label>

                <select
                    id="statusFilter"
                    value={selectedStatus}
                    onChange={handleStatusFilter}
                >
                    <option value="">All Statuses</option>
                    <option value="PENDING">Pending</option>
                    <option value="IN_PROGRESS">In Progress</option>
                    <option value="COMPLETED">Completed</option>
                    <option value="CANCELLED">Cancelled</option>
                </select>
            </div>

            {loading ? (
                <p>Loading repair jobs...</p>
            ) : (
                <div className="repair-jobs-table-wrapper">
                    <table className="repair-jobs-table">
                        <thead>
                            <tr>
                                <th>Vehicle</th>
                                <th>Mechanic</th>
                                <th>Description</th>
                                <th>Status</th>
                                <th>Start Date</th>
                                <th>Expected Completion</th>
                                <th>Actions</th>
                            </tr>
                        </thead>

                        <tbody>
                            {repairJobs.length > 0 ? (
                                repairJobs.map((job) => (
                                    <tr key={job.id}>
                                        <td>
                                            {job.vehicle?.registrationNumber || "N/A"}
                                        </td>

                                        <td>
                                            {job.mechanic
                                                ? `${job.mechanic.firstName} ${job.mechanic.lastName}`
                                                : "N/A"}
                                        </td>

                                        <td>{job.description}</td>

                                        <td>
                                            <select
                                                value={job.status}
                                                onChange={(e) =>
                                                    handleStatusChange(
                                                        job.id,
                                                        e.target.value
                                                    )
                                                }
                                                className="repair-job-status-select"
                                            >
                                                <option value="PENDING">
                                                    Pending
                                                </option>
                                                <option value="IN_PROGRESS">
                                                    In Progress
                                                </option>
                                                <option value="COMPLETED">
                                                    Completed
                                                </option>
                                                <option value="CANCELLED">
                                                    Cancelled
                                                </option>
                                            </select>
                                        </td>

                                        <td>{job.startDate}</td>
                                        <td>{job.expectedCompletionDate}</td>

                                        <td>
                                            <div className="repair-job-actions">
                                                <button
                                                    className="delete-btn"
                                                    onClick={() =>
                                                        handleDeleteJob(job.id)
                                                    }
                                                >
                                                    Delete
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                ))
                            ) : (
                                <tr>
                                    <td
                                        colSpan="7"
                                        className="repair-jobs-empty"
                                    >
                                        No repair jobs found.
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

export default RepairJobs;
