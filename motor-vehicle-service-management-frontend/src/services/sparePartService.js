import api from "./api";

const getAllSpareParts = () => {
    return api.get("/spare-parts");
};

const getSparePartById = (id) => {
    return api.get(`/spare-parts/${id}`);
};

const createSparePart = (sparePart) => {
    return api.post("/spare-parts", sparePart);
};

const updateSparePart = (id, sparePart) => {
    return api.put(`/spare-parts/${id}`, sparePart);
};

const deleteSparePart = (id) => {
    return api.delete(`/spare-parts/${id}`);
};

const getSparePartsByRepairJob = (repairJobId) => {
    return api.get(`/spare-parts/repair-job/${repairJobId}`);
};

export default {
    getAllSpareParts,
    getSparePartById,
    createSparePart,
    updateSparePart,
    deleteSparePart,
    getSparePartsByRepairJob
};
