import axios from "../setup/axios";

export const createRoles = (roles) => {
    return axios.post('/api/v1/role/create', [...roles]);
}

export const fetchAllRole = () => {
    return axios.get('/api/v1/role/read');
}

export const deleteRole = (roles) => {
    return axios.post('/api/v1/role/delete', { data: { id: roles.id } });
}

export const fetchRolesByGroup = (groupId) => {
    return axios.get(`/api/v1/role/by-group/${groupId}`);
}

export const assignRolesToGroup = (data) => {
    return axios.post('/api/v1/role/assign-to-group', { data });
}