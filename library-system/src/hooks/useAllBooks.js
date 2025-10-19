import { useQuery } from "@tanstack/react-query";
import bookApi from "../api/bookApi";

const fetchAllBooks = async () => {
    const res = await bookApi.getAllBook();

    return res.data.books;
}

const useAllBooks = (messageApi, options = {}) => {
    const { enabled = true, ...rest } = options;

    const query = useQuery({
        queryKey: ["allBooks"],
        queryFn: () => fetchAllBooks(),
        enabled,
        onError: (error) => {
            messageApi.error(
                error.response?.data?.message ||
                "Lỗi khi lấy danh sách sách"
            );
        },
        ...rest,
    });

    return {
        allBooks: query.data ?? [],
        loading: query.isLoading,
        isError: query.isError,
        refetch: query.refetch,
        query,
    };
};

export default useAllBooks;