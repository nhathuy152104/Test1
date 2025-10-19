import React, { useState } from "react";
import { useParams } from "react-router-dom";
import { Typography, Row, Col, Card, Tag, Button, Tooltip, message, Empty, Input } from "antd";
import { books, genres } from "../../mock/book.js";
import { HeartOutlined, HeartFilled } from "@ant-design/icons";
import BorrowModal from "../features/BorrowModal.jsx";
import { removeVietnameseTones } from "../../utils/stringUtils.js";

const { Title, Text } = Typography;
const { Search } = Input;

function GenrePage() {
    const { slug } = useParams();
    const [messageApi, contextHolder] = message.useMessage();
    const [favorites, setFavorites] = useState([]);
    const [selectedBook, setSelectedBook] = useState(null);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [searchKeyword, setSearchKeyword] = useState("");

    const genreObj = genres.find(g => g.slug === slug);
    const genreBooks = books.filter(book => book.genreSlug === slug);

    const filteredBooks = genreBooks.filter(book => {
        const keyword = removeVietnameseTones(searchKeyword);
        const title = removeVietnameseTones(book.title);
        const author = removeVietnameseTones(book.author);

        return title.includes(keyword) || author.includes(keyword);
    });
    const openBorrowModal = (book) => {
        setSelectedBook(book);
        setIsModalOpen(true);
    };

    const closeBorrowModal = () => {
        setIsModalOpen(false);
        setSelectedBook(null);
    };

    const handleBorrow = (book) => {
        messageApi.success(`Mượn sách ${book.title} thành công`);
    };

    const isFavorite = (bookId) => favorites.includes(bookId);

    const handleFavorite = (book) => {
        const isAlreadyFavorite = favorites.includes(book.id);

        if (isAlreadyFavorite) {
            messageApi.success(`Đã bỏ yêu thích ${book.title}`);
            setFavorites(prev => prev.filter(id => id !== book.id));
        } else {
            messageApi.success(`Đã yêu thích ${book.title}`);
            setFavorites(prev => [...prev, book.id]);
        }
    };

    return (
        <div style={{ padding: 24 }}>
            {contextHolder}

            <Card
                title={
                    <span style={{
                        fontSize: 30,
                        fontStyle: "italic",
                        padding: "20px",
                        borderRadius: "30px"
                    }}
                    >
                        {genreObj?.name || "Không xác định"}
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
                    {filteredBooks.length ? (
                        filteredBooks.map((book) => (
                            <Col xs={24} sm={12} md={12} lg={6} key={book.id}>
                                <Card
                                    hoverable
                                    cover={
                                        <img
                                            alt={book.title}
                                            src={book.coverUrl}
                                            style={{ height: 300, objectFit: "cover" }}
                                        />
                                    }
                                >
                                    <Title level={5} style={{ marginTop: 0, fontSize: "20px" }}>{book.title}</Title>
                                    <Text type="secondary">Tác giả: {book.author}</Text>
                                    <br />
                                    <Tag color={book.remaining > 0 ? "green" : "red"}>
                                        {(book.total > 0)
                                            ? (book.remaining > 0
                                                ? `Còn ${book.remaining}/${book.total}`
                                                : "Hết sách")
                                            : "Chưa nhập kho"}
                                    </Tag>

                                    <Row justify="space-between" align="middle" style={{ marginTop: 16 }}>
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
                                    <span style={{ color: "white", fontSize: 18, fontWeight: 500 }}>
                                        Không có sách trong thể loại này.
                                    </span>
                                }
                                imageStyle={{ height: 100 }}
                            />
                        </div>
                    )}
                </Row>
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

export default GenrePage;
