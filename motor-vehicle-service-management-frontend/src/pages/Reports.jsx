import { useEffect, useState } from "react";
import repairReportService from "../services/repairReportService";
import repairJobService from "../services/repairJobService";
import ownerService from "../services/ownerService";
import "../styles/Reports.css";

function Reports() {
    const [reports, setReports] = useState([]);
    const [repairJobs, setRepairJobs] = useState([]);
    const [owners, setOwners] = useState([]);
    const [selectedOwner, setSelectedOwner] = useState("");
    const [selectedReport, setSelectedReport] = useState(null);
    const [showForm, setShowForm] = useState(false);
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [error, setError] = useState("");
    const [message, setMessage] = useState("");

    const [formData, setFormData] = useState({
        title: "",
        description: "",
        repairJobId: ""
    });

    useEffect(() => {
        loadReports();
        loadFormData();
    }, []);

    const loadReports = async () => {
        try {
            setLoading(true);
            setError("");

            const response = await repairReportService.getAllRepairReports();
            setReports(response.data);
        } catch (err) {
            console.error("Error loading reports:", err);
            setError("Unable to load repair reports.");
        } finally {
            setLoading(false);
        }
    };

    const loadFormData = async () => {
        try {
            const [jobResponse, ownerResponse] = await Promise.all([
                repairJobService.getAllRepairJobs(),
                ownerService.getAllOwners()
            ]);

            setRepairJobs(
                jobResponse.data.filter(
                    (job) => job.status === "COMPLETED"
                )
            );

            setOwners(ownerResponse.data);
        } catch (err) {
            console.error("Error loading report form data:", err);
            setError("Unable to load repair jobs and owners.");
        }
    };

    const handleInputChange = (e) => {
        const { name, value } = e.target;

        setFormData({
            ...formData,
            [name]: value
        });
    };

    const handleCreateReport = async (e) => {
        e.preventDefault();

        try {
            setSaving(true);
            setError("");
            setMessage("");

            const newReport = {
                title: formData.title,
                description: formData.description,
                repairJob: {
                    id: formData.repairJobId
                }
            };

            const response =
                await repairReportService.createRepairReport(newReport);

            setMessage(
                typeof response.data === "string"
                    ? response.data
                    : "Repair report created successfully."
            );

            setFormData({
                title: "",
                description: "",
                repairJobId: ""
            });

            setShowForm(false);
            setSelectedOwner("");
            await loadReports();
        } catch (err) {
            console.error("Error creating report:", err);

            setError(
                typeof err.response?.data === "string"
                    ? err.response.data
                    : "Unable to create repair report."
            );
        } finally {
            setSaving(false);
        }
    };

    const handleOwnerFilter = async (e) => {
        const ownerId = e.target.value;

        setSelectedOwner(ownerId);
        setSelectedReport(null);
        setError("");

        try {
            const response = ownerId
                ? await repairReportService.getRepairReportsByOwner(ownerId)
                : await repairReportService.getAllRepairReports();

            setReports(response.data);
        } catch (err) {
            console.error("Error filtering reports:", err);
            setError("Unable to filter reports by owner.");
        }
    };

    const handleViewReport = async (reportId) => {
        try {
            setError("");

            const response =
                await repairReportService.getRepairReportById(reportId);

            setSelectedReport(response.data);
        } catch (err) {
            console.error("Error loading report details:", err);

            setError(
                typeof err.response?.data === "string"
                    ? err.response.data
                    : "Unable to load report details."
            );
        }
    };

    return (
        <div className="reports-container">
            <div className="reports-header">
                <div>
                    <h1>Repair Reports</h1>
                    <p>View and manage completed repair reports.</p>
                </div>

                <button
                    className="add-btn"
                    type="button"
                    onClick={() => {
                        setError("");
                        setMessage("");
                        setShowForm(true);
                        setSelectedReport(null);
                    }}
                >
                    Create Report
                </button>
            </div>

            {message && (
                <p className="reports-message">{message}</p>
            )}

            {error && (
                <p className="reports-error">{error}</p>
            )}

            {showForm && (
                <div className="report-form-container">
                    <h2>Create Repair Report</h2>

                    <form onSubmit={handleCreateReport}>
                        <div className="report-form-group">
                            <label htmlFor="title">Report Title</label>
                            <input
                                type="text"
                                id="title"
                                name="title"
                                value={formData.title}
                                onChange={handleInputChange}
                                required
                            />
                        </div>

                        <div className="report-form-group">
                            <label htmlFor="repairJobId">Completed Repair Job</label>
                            <select
                                id="repairJobId"
                                name="repairJobId"
                                value={formData.repairJobId}
                                onChange={handleInputChange}
                                required
                            >
                                <option value="">
                                    Select Completed Repair Job
                                </option>

                                {repairJobs.map((job) => (
                                    <option key={job.id} value={job.id}>
                                        {job.vehicle?.registrationNumber || "Vehicle"} -{" "}
                                        {job.description}
                                    </option>
                                ))}
                            </select>

                            {repairJobs.length === 0 && (
                                <p>No completed repair jobs are available.</p>
                            )}
                        </div>

                        <div className="report-form-group">
                            <label htmlFor="description">Description</label>
                            <textarea
                                id="description"
                                name="description"
                                value={formData.description}
                                onChange={handleInputChange}
                                rows="4"
                                required
                            />
                        </div>

                        <div className="report-form-actions">
                            <button
                                type="submit"
                                disabled={saving || repairJobs.length === 0}
                            >
                                {saving ? "Saving..." : "Save Report"}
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

            <div className="reports-filter">
                <label htmlFor="ownerFilter">Filter by Owner</label>

                <select
                    id="ownerFilter"
                    value={selectedOwner}
                    onChange={handleOwnerFilter}
                >
                    <option value="">All Owners</option>

                    {owners.map((owner) => (
                        <option key={owner.id} value={owner.id}>
                            {owner.firstName} {owner.lastName}
                        </option>
                    ))}
                </select>
            </div>

            {selectedReport && (
                <div className="report-details">
                    <div className="report-details-header">
                        <h2>Report Details</h2>

                        <button
                            type="button"
                            className="cancel-btn"
                            onClick={() => setSelectedReport(null)}
                        >
                            Close
                        </button>
                    </div>

                    <p><strong>Title:</strong> {selectedReport.title}</p>
                    <p><strong>Description:</strong> {selectedReport.description}</p>
                    <p><strong>Report Date:</strong> {selectedReport.reportDate}</p>
                    <p>
                        <strong>Vehicle:</strong>{" "}
                        {selectedReport.repairJob?.vehicle?.registrationNumber || "N/A"}
                    </p>
                    <p>
                        <strong>Repair Job:</strong>{" "}
                        {selectedReport.repairJob?.description || "N/A"}
                    </p>
                </div>
            )}

            {loading ? (
                <p>Loading repair reports...</p>
            ) : (
                <div className="reports-table-wrapper">
                    <table className="reports-table">
                        <thead>
                            <tr>
                                <th>Title</th>
                                <th>Vehicle</th>
                                <th>Report Date</th>
                                <th>Repair Job</th>
                                <th>Actions</th>
                            </tr>
                        </thead>

                        <tbody>
                            {reports.length > 0 ? (
                                reports.map((report) => (
                                    <tr key={report.id}>
                                        <td>{report.title}</td>
                                        <td>
                                            {report.repairJob?.vehicle?.registrationNumber || "N/A"}
                                        </td>
                                        <td>{report.reportDate}</td>
                                        <td>
                                            {report.repairJob?.description || "N/A"}
                                        </td>
                                        <td>
                                            <button
                                                className="edit-btn"
                                                type="button"
                                                onClick={() =>
                                                    handleViewReport(report.id)
                                                }
                                            >
                                                View
                                            </button>
                                        </td>
                                    </tr>
                                ))
                            ) : (
                                <tr>
                                    <td colSpan="5" className="reports-empty">
                                        No repair reports found.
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

export default Reports;
