import { useState } from "react";
import {
  Card, Row, Col, Typography, Tag, Pagination, message,
  Button, Tooltip, Input, Empty, Spin
} from "antd";
import { HeartFilled, HeartOutlined } from "@ant-design/icons";
import BorrowModal from "../features/BorrowModal.jsx";
import { removeVietnameseTones } from "../../utils/stringUtils.js";
import useAllBooks from "../../hooks/useAllBooks.js";
import borrowApi from "../../api/borrowApi.js";
import favouriteApi from "../../api/favouriteApi.js";

const { Title, Text } = Typography;
const { Search } = Input;

const PAGE_SIZE = 16;

function BookshelfPage() {
  const [messageApi, contextHolder] = message.useMessage();
  const [currentPage, setCurrentPage] = useState(1);
  const [favorites, setFavorites] = useState([]);
  const [selectedBook, setSelectedBook] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [searchKeyword, setSearchKeyword] = useState("");
  const [loadingBorrow, setLoadingBorrow] = useState(false);

  const { allBooks, loading: loadingBook } = useAllBooks(messageApi);

  const startIndex = (currentPage - 1) * PAGE_SIZE;
  const endIndex = startIndex + PAGE_SIZE;

  const filteredBooks = allBooks.filter(book => {
    const keyword = removeVietnameseTones(searchKeyword);
    const title = removeVietnameseTones(book.title);
    const author = removeVietnameseTones(book.author);
    return title.includes(keyword) || author.includes(keyword);
  });

  const currentBooks = filteredBooks.slice(startIndex, endIndex);

  const handlePageChange = (page) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const openBorrowModal = (book) => {
    setSelectedBook(book);
    setIsModalOpen(true);
  };

  const closeBorrowModal = () => {
    setIsModalOpen(false);
    setSelectedBook(null);
  };

  // ✅ Borrow book via API
  const handleBorrow = async (book) => {
    setLoadingBorrow(true);
    try {
      await borrowApi.add(book.id);
      messageApi.success(`Mượn sách "${book.title}" thành công`);
    } catch (error) {
      console.error(error);
      messageApi.error("Không thể mượn sách, vui lòng thử lại");
    } finally {
      setLoadingBorrow(false);
    }
  };

  // ✅ Favorite logic
  const isFavorite = (bookId) => favorites.includes(bookId);

  const handleFavorite = async (book) => {
    const alreadyFavorite = isFavorite(book.id);

    try {
      if (alreadyFavorite) {
        await favouriteApi.remove(book.id);
        messageApi.success(`Đã bỏ yêu thích "${book.title}"`);
        setFavorites(prev => prev.filter(id => id !== book.id));
      } else {
        await favouriteApi.add(book.id);
        messageApi.success(`Đã yêu thích "${book.title}"`);
        setFavorites(prev => [...prev, book.id]);
      }
    } catch (error) {
      console.error(error);
      messageApi.error("Không thể cập nhật yêu thích");
    }
  };

  return (
    <div style={{ padding: "24px" }}>
      {contextHolder}

      <Card
        title={
          <span style={{
            fontSize: 30,
            fontStyle: "italic",
            padding: "20px",
            borderRadius: "30px"
          }}>
            Tủ sách
          </span>
        }
        headStyle={{
          backgroundColor: "rgba(63, 29, 255, 0.8)",
          color: "#fff",
          borderRadius: "10px 10px 0 0",
          padding: "10px"
        }}
        style={{ background: "rgba(0, 0, 0, 0.01)" }}
      >
        <Spin spinning={loadingBook || loadingBorrow}>
          <div
            style={{
              display: "flex",
              justifyContent: "flex-end",
              alignItems: "center",
              gap: 12,
              marginBottom: 16,
            }}
          >
            <Search
              placeholder="Tìm kiếm sách..."
              allowClear
              onChange={(e) => setSearchKeyword(e.target.value)}
              style={{ width: 320, fontSize: 16 }}
            />
          </div>

          <Row gutter={[16, 16]}>
            {currentBooks.length > 0 ? (
              currentBooks.map((book) => (
                <Col key={book.id} xs={24} sm={12} md={12} lg={6} style={{ display: "flex" }}>
                  <Card
                    hoverable
                    style={{ flex: 1, display: "flex", flexDirection: "column" }}
                    bodyStyle={{ display: "flex", flexDirection: "column", flex: 1, padding: '16px' }}
                    cover={
                      <img
                        alt={book.title}
                        src={book.coverUrl}
                        style={{ height: 220, objectFit: "cover" }}
                      />
                    }
                  >
                    <Title level={5} style={{ marginTop: 0, fontSize: "20px" }}>{book.title}</Title>
                    <Text type="secondary">Tác giả: {book.author}</Text>
                    <Text>({book.year || "Chưa có thông tin"})</Text>
                    <Tag
                      color={book.remaining > 0 ? "green" : "red"}
                      style={{
                        fontSize: "12px",
                        padding: "2px 6px",
                        display: "inline-block",
                        margin: "12px auto"
                      }}
                    >
                      {(book.total > 0)
                        ? (book.remaining > 0
                          ? `Còn ${book.remaining}/${book.total}`
                          : "Hết sách")
                        : "Chưa nhập kho"}
                    </Tag>

                    <Row justify="space-between" align="middle" style={{ marginTop: "auto" }}>
                      <Col>
                        <Button
                          type="primary"
                          size="large"
                          disabled={book.remaining === 0}
                          onClick={() => openBorrowModal(book)}
                        >
                          Mượn sách
                        </Button>
                      </Col>
                      <Col>
                        <Tooltip title="Yêu thích">
                          <Button
                            type="text"
                            icon={
                              isFavorite(book.id)
                                ? <HeartFilled style={{ color: "hotpink", fontSize: 20 }} />
                                : <HeartOutlined style={{ color: "hotpink", fontSize: 20 }} />
                            }
                            onClick={() => handleFavorite(book)}
                            style={{
                              border: "none",
                              boxShadow: "none",
                              background: "transparent",
                              padding: 0,
                              outline: "none",
                            }}
                          />
                        </Tooltip>
                      </Col>
                    </Row>
                  </Card>
                </Col>
              ))
            ) : (
              <Col span={24} style={{ textAlign: "center", padding: 50 }}>
                <Empty
                  description={<span style={{ fontSize: 18, fontWeight: 500 }}>Không có dữ liệu sách</span>}
                />
              </Col>
            )}
          </Row>

          {filteredBooks.length > 0 && (
            <div style={{
              marginTop: 32,
              display: "flex",
              justifyContent: "center",
              alignItems: "center"
            }}>
              <Pagination
                current={currentPage}
                pageSize={PAGE_SIZE}
                total={filteredBooks.length}
                onChange={handlePageChange}
                showSizeChanger={false}
              />
            </div>
          )}
        </Spin>
      </Card>

      <BorrowModal
        open={isModalOpen}
        onClose={closeBorrowModal}
        book={selectedBook}
        onBorrow={(book) => handleBorrow(book)}
      />
    </div>
  );
}

export default BookshelfPage;
