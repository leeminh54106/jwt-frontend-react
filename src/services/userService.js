// import axios from "axios";
import axios from "../setup/axios";

export const registerNewUser = (email, phone, username, password) => {
    return axios.post("/api/v1/register", {
        email, phone, username, password
    })
}

export const loginUser = (valueLogin, password) => {
    return axios.post("/api/v1/login", {
        valueLogin, password
    })
}

export const fetchAllUser = (page, limit) => {
    return axios.get(`/api/v1/user/read?page=${page}&limit=${limit}`);
}

export const deleteUser = (user) => {
    return axios.delete("/api/v1/user/delete", { data: { id: user.id } });
}

export const fetchGroup = () => {
    return axios.get("/api/v1/group/read");
}

export const createNewUser = (userData) => {
    return axios.post("/api/v1/user/create", { ...userData });
}
export const updateCurrentUser = (userData) => {
    return axios.put("/api/v1/user/update", { ...userData });
}

export const getUserAccount = () => {
    return axios.get(`/api/v1/account`);
}

export const logoutUser = () => {
    return axios.post(`/api/v1/logout`);
}