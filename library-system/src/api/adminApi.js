import axiosClient from "./axiosClient";

const adminApi = {
    // ✅ Get all books (admin view)
    getAllBooks: () => axiosClient.get(`/book/`),

    // ✅ Add a new book
    addBook: async (bookData) => {
        const res = await axiosClient.post(`/admin/addbook`, bookData);
        return res.data; // ✅ Trả về phần data thật từ response
    },

    // ✅ Delete a book by id
    deleteBook: async (bookId) => {
        const res = await axiosClient.delete(`/admin/deletebook/${bookId}`);
        return res.data;
    },
    updateBook: async (id, data) => {
        const res = await axiosClient.put(`/admin/updatebook/${id}`, data);
        return res.data;
    },
    getAllUsers: () => axiosClient.get(`/admin/users`),

    addUser: async (userData) => {
        const res = await axiosClient.post(`/admin/createuser`, userData);
        return res.data;
    },

    deleteUser: async (userId) => {
        const res = await axiosClient.delete(`/admin/deleteuser/${userId}`);
        return res.data;
    },

    updateUser: (userId, userData) => axiosClient.put(`/admin/changeuserprofile/${userId}`, userData),

    getDashboard: async () => {
        const res = await axiosClient.get(`/admin/stasticdashboard`);
        return res.data;
    },

};

export default adminApi;
