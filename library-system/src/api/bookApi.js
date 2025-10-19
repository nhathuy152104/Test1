import axiosClient from "./axiosClient";

const bookApi = {
    getAllBook: () => {
        return axiosClient.get("/book/");
    },

};

export default bookApi;