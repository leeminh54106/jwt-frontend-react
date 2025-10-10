import axios from "axios";

export const registerNewUser = (email, phone, username, password) => {
    return axios.post("http://localhost:8080/api/v1/register", {
        email, phone, username, password
    })
}

export const loginUser = (valueLogin, password) => {
    return axios.post("http://localhost:8080/api/v1/Login", {
        valueLogin, password
    })
}

export const fetchAllUser = (page, limit) => {
    return axios.get(`http://localhost:8080/api/v1/user/read?page=${page}&limit=${limit}`);
}

export const deleteUser = (user) => {
    return axios.delete("http://localhost:8080/api/v1/user/delete", { data: { id: user.id } });
}

export const fetchGroup = () => {
    return axios.get("http://localhost:8080/api/v1/group/read");
}

export const createNewUser = (userData) => {
    return axios.post("http://localhost:8080/api/v1/user/create", { ...userData });
}