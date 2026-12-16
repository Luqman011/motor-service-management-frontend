import api from "./api";

const getAllOwners = () => {
    return api.get("/owners");
};

const getOwnerById = (id) => {
    return api.get(`/owners/${id}`);
};

const createOwner = (owner) => {
    return api.post("/owners", owner);
};

const updateOwner = (id, owner) => {
    return api.put(`/owners/${id}`, owner);
};

const deleteOwner = (id) => {
    return api.delete(`/owners/${id}`);
};

const getPaginatedOwners = (page, size = 5) => {
    return api.get("/owners/paginated", {
        params: { page, size }
    });
};

export default {
    getAllOwners,
    getOwnerById,
    createOwner,
    updateOwner,
    deleteOwner,
    getPaginatedOwners
};
