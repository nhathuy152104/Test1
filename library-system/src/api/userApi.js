import axiosClient from "./axiosClient";

const userApi = {
  login: (data) => axiosClient.post("/user/login", data),
};

export default userApi;
