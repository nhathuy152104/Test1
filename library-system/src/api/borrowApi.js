import axiosClient from "./axiosClient";

const borrowApi = {
  // ✅ Get all borrowed books of the current user
  getAll: () => axiosClient.get("/borrow/"),

  // ✅ Borrow a book by ID
  add: (bookId) => axiosClient.post(`/borrow/add/${bookId}`),

  // ✅ Return a borrowed book
  returnBook: (bookId) => axiosClient.delete(`/borrow/return/${bookId}`),
};

export default borrowApi;
