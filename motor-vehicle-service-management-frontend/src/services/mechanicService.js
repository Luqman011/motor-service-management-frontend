import api from "./api";

const getAllMechanics = () => {
    return api.get("/mechanics");
};

const getMechanicById = (id) => {
    return api.get(`/mechanics/${id}`);
};

const createMechanic = (mechanic) => {
    return api.post("/mechanics", mechanic);
};

const updateMechanic = (id, mechanic) => {
    return api.put(`/mechanics/${id}`, mechanic);
};

const deleteMechanic = (id) => {
    return api.delete(`/mechanics/${id}`);
};

export default {
    getAllMechanics,
    getMechanicById,
    createMechanic,
    updateMechanic,
    deleteMechanic
};
