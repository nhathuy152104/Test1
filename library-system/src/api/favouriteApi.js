import axiosClient from "./axiosClient";

const favouriteApi = {
  // ✅ Get all favourite books of the current logged-in user
  getAll: () => axiosClient.get(`/favourite/`),

  // ✅ Add a book to favourite
  add: (bookId) => axiosClient.post(`/favourite/add/${bookId}`),

  // ✅ Remove a book from favourite
  remove: (bookId) => axiosClient.delete(`/favourite/remove/${bookId}`),
};

export default favouriteApi;
