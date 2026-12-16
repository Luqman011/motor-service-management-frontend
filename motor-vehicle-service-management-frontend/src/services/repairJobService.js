import api from "./api";

const getAllRepairJobs = () => {
    return api.get("/repair-jobs");
};

const getRepairJobById = (id) => {
    return api.get(`/repair-jobs/${id}`);
};

const getRepairJobsByStatus = (status) => {
    return api.get(`/repair-jobs/status/${status}`);
};

export default {
    getAllRepairJobs,
    getRepairJobById,
    getRepairJobsByStatus
};
