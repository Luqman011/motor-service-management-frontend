import api from "./api";

const getAllVehicles = () => {
    return api.get("/vehicles");
};

const getVehicleById = (id) => {
    return api.get(`/vehicles/${id}`);
};

const createVehicle = (vehicle) => {
    return api.post("/vehicles", vehicle);
};

const updateVehicle = (id, vehicle) => {
    return api.put(`/vehicles/${id}`, vehicle);
};

const deleteVehicle = (id) => {
    return api.delete(`/vehicles/${id}`);
};

const getVehiclesByOwner = (ownerId) => {
    return api.get(`/vehicles/owner/${ownerId}`);
};

const getVehiclesByMake = (make) => {
    return api.get(`/vehicles/make/${make}`);
};

export default {
    getAllVehicles,
    getVehicleById,
    createVehicle,
    updateVehicle,
    deleteVehicle,
    getVehiclesByOwner,
    getVehiclesByMake
};
