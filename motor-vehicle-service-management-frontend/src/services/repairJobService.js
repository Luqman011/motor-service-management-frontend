import api from "./api";

const getAllRepairJobs = () => {
    return api.get("/repair-jobs");
};

const getRepairJobById = (id) => {
    return api.get(`/repair-jobs/${id}`);
};

const createRepairJob = (repairJob) => {
    return api.post("/repair-jobs", repairJob);
};

const updateRepairJob = (id, repairJob) => {
    return api.put(`/repair-jobs/${id}`, repairJob);
};

const deleteRepairJob = (id) => {
    return api.delete(`/repair-jobs/${id}`);
};

const getRepairJobsByStatus = (status) => {
    return api.get(`/repair-jobs/status/${status}`);
};

const updateRepairJobStatus = (id, status) => {
    return api.patch(`/repair-jobs/${id}/status?status=${status}`);
};

const getRepairJobsByDateRange = (startDate, endDate) => {
    return api.get(`/repair-jobs/date-range?startDate=${startDate}&endDate=${endDate}`);
};

export default {
    getAllRepairJobs,
    getRepairJobById,
    createRepairJob,
    updateRepairJob,
    deleteRepairJob,
    getRepairJobsByStatus,
    updateRepairJobStatus,
    getRepairJobsByDateRange
};
