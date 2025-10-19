import React, { useState } from "react";
import {
  Typography,
  Row,
  Col,
  Card,
  Tag,
  Button,
  Tooltip,
  message,
  Empty,
} from "antd";
import { HeartFilled } from "@ant-design/icons";
import BorrowModal from "../features/BorrowModal.jsx";
import useFavouriteBooks from "../../hooks/useFavouriteBooks";

const { Title, Text } = Typography;

function FavoriteBooks() {
  const [messageApi, contextHolder] = message.useMessage();
  const [selectedBook, setSelectedBook] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  // ✅ Use real data from backend
  const { favouriteBooks, loading, removeFavourite } = useFavouriteBooks(messageApi);

  const openBorrowModal = (book) => {
    setSelectedBook(book);
    setIsModalOpen(true);
  };

  const closeBorrowModal = () => {
    setIsModalOpen(false);
    setSelectedBook(null);
  };

  const handleBorrow = (book) => {
    messageApi.success(`Mượn sách "${book.title}" thành công`);
  };

  const handleFavorite = (book) => {
    messageApi.success(`Đã bỏ yêu thích "${book.title}"`);
    removeFavourite(book.id);
  };

  if (loading) {
    return (
      <div
        style={{
          minHeight: "100vh",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          backgroundColor: "white",
          color: "black",
        }}
      >
        <Text>Đang tải...</Text>
      </div>
    );
  }

  return (
    <div
      style={{
        padding: 24,
        backgroundColor: "white",
        minHeight: "100vh",
      }}
    >
      {contextHolder}

      <Card
        title={
          <span
            style={{
              fontSize: 30,
              fontStyle: "italic",
              padding: "20px",
              borderRadius: "30px",
              color: "#fff",
            }}
          >
            Sách yêu thích
          </span>
        }
        headStyle={{
          backgroundColor: "rgba(63, 29, 255, 0.8)",
          color: "#fff",
          borderRadius: "10px 10px 0 0",
          padding: "10px",
        }}
        style={{
          background: "white",
          borderRadius: "10px",
          boxShadow: "0 2px 6px rgba(0,0,0,0.15)",
        }}
      >
        {favouriteBooks.length > 0 ? (
          <Row gutter={[16, 16]}>
            {favouriteBooks.map((book) => (
              <Col xs={24} sm={12} md={12} lg={6} key={book.id}>
                <Card
                  hoverable
                  cover={
                    <img
                      src={book.coverUrl}
                      alt={book.title}
                      style={{
                        height: 300,
                        objectFit: "cover",
                        borderRadius: "8px",
                      }}
                    />
                  }
                >
                  <Title level={5} style={{ margin: 0 }}>
                    {book.title}
                  </Title>
                  <Text type="secondary">Tác giả: {book.author}</Text>
                  <br />
                  <Tag color={book.remaining > 0 ? "green" : "red"}>
                    {book.total > 0
                      ? book.remaining > 0
                        ? `Còn ${book.remaining}/${book.total}`
                        : "Hết sách"
                      : "Chưa nhập kho"}
                  </Tag>

                  <Row justify="space-between" style={{ marginTop: 16 }}>
                    <Button
                      type="primary"
                      disabled={book.remaining === 0}
                      onClick={() => openBorrowModal(book)}
                    >
                      Mượn sách
                    </Button>
                    <Tooltip title="Bỏ yêu thích">
                      <Button
                        type="text"
                        icon={
                          <HeartFilled
                            style={{ color: "hotpink", fontSize: 20 }}
                          />
                        }
                        onClick={() => handleFavorite(book)}
                        style={{
                          border: "none",
                          background: "transparent",
                          padding: 0,
                        }}
                      />
                    </Tooltip>
                  </Row>
                </Card>
              </Col>
            ))}
          </Row>
        ) : (
          <div
            style={{
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              minHeight: "400px",
              width: "100%",
            }}
          >
            <Empty
              description={
                <span
                  style={{
                    color: "black",
                    fontSize: 18,
                    fontWeight: 500,
                  }}
                >
                  Bạn chưa thêm sách nào vào danh sách yêu thích.
                </span>
              }
              imageStyle={{ height: 100 }}
            />
          </div>
        )}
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

export default FavoriteBooks;
