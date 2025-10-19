import axiosClient from "./axiosClient";

const genreApi = {
    getAllGenre: () => {
        return axiosClient.get("/genre/");
    },

};

export default genreApi;