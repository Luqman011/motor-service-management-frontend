import api from "./api";

const getAllRepairReports = () => {
    return api.get("/repair-reports");
};

const getRepairReportById = (id) => {
    return api.get(`/repair-reports/${id}`);
};

const createRepairReport = (report) => {
    return api.post("/repair-reports", report);
};

const getRepairReportsByOwner = (ownerId) => {
    return api.get(`/repair-reports/owner/${ownerId}`);
};

export default {
    getAllRepairReports,
    getRepairReportById,
    createRepairReport,
    getRepairReportsByOwner
};
