import { useEffect, useState } from "react";
import favouriteApi from "../api/favouriteApi";

export default function useFavouriteBooks(messageApi) {
  const [favouriteBooks, setFavouriteBooks] = useState([]);
  const [loading, setLoading] = useState(true);

  // 🔹 Fetch all favourite books
  const fetchFavourites = async () => {
    try {
      const res = await favouriteApi.getAll();
      setFavouriteBooks(res.data.favourites || []);
    } catch (err) {
      console.error(err);
      messageApi?.error("Không thể tải danh sách yêu thích");
    } finally {
      setLoading(false);
    }
  };

  // 🔹 Add a book to favourites
  const addFavourite = async (bookId) => {
    try {
      await favouriteApi.add(bookId);
      messageApi?.success("Đã thêm vào danh sách yêu thích!");
      await fetchFavourites(); // refresh list
    } catch (err) {
      console.error(err);
      messageApi?.error("Không thể thêm sách vào danh sách yêu thích");
    }
  };

  // 🔹 Remove a book from favourites
  const removeFavourite = async (bookId) => {
    try {
      await favouriteApi.remove(bookId);
      messageApi?.success("Đã xóa khỏi danh sách yêu thích!");
      await fetchFavourites(); // refresh list
    } catch (err) {
      console.error(err);
      messageApi?.error("Không thể xóa sách khỏi danh sách yêu thích");
    }
  };

  useEffect(() => {
    fetchFavourites();
  }, []);

  return {
    favouriteBooks,
    loading,
    addFavourite,
    removeFavourite,
    refetch: fetchFavourites,
  };
}
