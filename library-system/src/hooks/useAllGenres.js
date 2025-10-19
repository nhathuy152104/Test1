import { useQuery } from "@tanstack/react-query";
import genreApi from "../api/genreApi";

const fetchAllGenres = async () => {
    const res = await genreApi.getAllGenre();

    return res.data.genres;
}

const useAllGenres = (messageApi, options = {}) => {
    const { enabled = true, ...rest } = options;

    const query = useQuery({
        queryKey: ["allGenres"],
        queryFn: () => fetchAllGenres(),
        enabled,
        onError: (error) => {
            console.error("Error in useAllGenres:", error);
            messageApi.error(
                error.response?.data?.message ||
                "Lỗi khi lấy danh sách thể loại"
            );
        },
        ...rest,
    });

    return {
        allGenres: query.data ?? [],
        loading: query.isLoading,
        isError: query.isError,
        refetch: query.refetch,
        query,
    };
};

export default useAllGenres;