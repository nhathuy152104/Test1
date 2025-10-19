import { useState, useRef, useEffect } from 'react';
import { useNavigate } from "react-router-dom";
import {
    Typography,
    Button,
    Card,
    Row,
    Col,
    Tag,
    Alert,
    Divider,
    Carousel,
    Space,
    message,
    Empty,
    Spin,
} from "antd";
import {
    BookOutlined,
    FireOutlined,
    TagsOutlined,
    InfoCircleOutlined,
    CalendarOutlined,
    ToolOutlined,
} from "@ant-design/icons";
import "./home.css";
import useAllBooks from '../../hooks/useAllBooks';
import useAllGenres from '../../hooks/useAllGenres';

const { Title, Text } = Typography;

const tagColors = [
    "magenta",
    "red",
    "volcano",
    "orange",
    "gold",
    "lime",
    "green",
    "cyan",
    "blue",
    "geekblue",
    "purple",
];

function Home() {
    const [messageApi, contextHolder] = message.useMessage();
    const [visibleLatestCount, setVisibleLatestCount] = useState(3);
    const [visiblePopularCount, setVisiblePopularCount] = useState(3);
    const scrollToRef = useRef(null);
    const navigate = useNavigate();

    const { allBooks, loading: loadingBook } = useAllBooks(messageApi);
    const { allGenres, loading: loadingGenre } = useAllGenres(messageApi);

    const handleLoadMore = () => {
        setVisibleLatestCount((prev) => prev + 3);
    };

    const latestBooks = [...allBooks]
        .sort((a, b) => b.publishedYear - a.publishedYear)
        .slice(0, visibleLatestCount);

    const popularBooks = allBooks.filter((b) => b.rating >= 4.8);
    const visiblePopularBooks = popularBooks.slice(0, visiblePopularCount);

    const handleLoadMorePopular = () => {
        setVisiblePopularCount((prev) => prev + 3);
    };

    const getRandomColor = () => {
        const index = Math.floor(Math.random() * tagColors.length);
        return tagColors[index];
    };

    return (
        <div className="home-page">
            {contextHolder}

            <div className="home-banner">
                <Title level={2}>Chào mừng đến với Thư viện Trực tuyến</Title>
                <Text>
                    Khám phá hàng trăm đầu sách, dễ dàng tìm kiếm và mượn sách ngay hôm
                    nay!
                </Text>
                <br />
                <Button
                    type="primary"
                    size="large"
                    style={{ marginTop: 16 }}
                    onClick={() => {
                        scrollToRef.current?.scrollIntoView({ behavior: "smooth" });
                    }}
                >
                    Khám phá ngay
                </Button>
            </div>

            <Carousel autoplay style={{ marginTop: 24, marginBottom: 24 }}>
                <div>
                    <img
                        src="https://noithatdeco.com.vn/wp-content/uploads/2019/08/thu-vien-1-min.jpg"
                        alt="Banner 1"
                        style={{ width: "100%", maxHeight: 400, objectFit: "cover" }}
                    />
                </div>
                <div>
                    <img
                        src="https://toplist.vn/images/800px/the-japan-foundation-219849.jpg"
                        alt="Banner 2"
                        style={{ width: "100%", maxHeight: 400, objectFit: "cover" }}
                    />
                </div>
            </Carousel>

            <Divider style={{ borderColor: "white" }} />

            <Card
                style={{ marginBottom: 24 }}
                title={
                    <span style={{ fontSize: 20 }}>
                        <InfoCircleOutlined /> Tin tức & Thông báo
                    </span>
                }
            >
                <Space direction="vertical" style={{ width: "100%" }}>
                    <Alert
                        message={
                            <>
                                <CalendarOutlined style={{ marginRight: 8 }} />
                                Tuần lễ đọc sách bắt đầu từ <strong>25/09</strong>. Đăng ký tham gia ngay!
                            </>
                        }
                        type="info"
                        showIcon
                    />
                    <Alert
                        message={
                            <>
                                <ToolOutlined style={{ marginRight: 8 }} />
                                Hệ thống sẽ bảo trì từ <strong>0h00</strong> đến <strong>6h00</strong> ngày <strong>24/09</strong>.
                            </>
                        }
                        type="warning"
                        showIcon
                    />
                    <Alert
                        message={
                            <>
                                <BookOutlined style={{ marginRight: 8 }} />
                                Sách mới thể loại <strong>Self-help</strong> đã được cập nhật!
                            </>
                        }
                        type="success"
                        showIcon
                    />
                </Space>
            </Card>

            <Divider style={{ borderColor: "white" }} />

            <div style={{ backgroundColor: "background: linear-gradient(to right, #87a6d5, #8dbcdb)" }}>
                <Row gutter={16}>
                    <Col xs={24} md={20} style={{ marginBottom: 12 }}>
                        <Card
                            ref={scrollToRef}
                            title={
                                <span style={{ fontSize: 22 }}>
                                    <BookOutlined /> Sách mới cập nhật
                                </span>
                            }
                        >
                            <Spin spinning={loadingBook}>
                                <Row gutter={[16, 16]}>
                                    {latestBooks.length ? (
                                        latestBooks.map((book) => (
                                            <Col xs={24} sm={12} md={8} key={book.id}>
                                                <Card
                                                    hoverable
                                                    cover={
                                                        <img
                                                            alt={book.title}
                                                            src={book.coverUrl}
                                                            style={{ height: 200, objectFit: "cover" }}
                                                        />
                                                    }
                                                >
                                                    <Title level={5}>{book.title}</Title>
                                                    <Text type="secondary">Tác giả: {book.author}</Text>
                                                    <br />
                                                    <Text>({book.year})</Text>
                                                    <br />
                                                    <Tag color={book.remaining > 0 ? "green" : "red"}>
                                                        {(book.total > 0)
                                                            ? (book.remaining > 0
                                                                ? `Còn ${book.remaining}/${book.total}`
                                                                : "Hết sách")
                                                            : "Chưa nhập kho"}
                                                    </Tag>
                                                </Card>
                                            </Col>
                                        ))
                                    ) : (
                                        <Col span={24} style={{ textAlign: "center", padding: "40px 0" }}>
                                            <Empty description="Chưa có sách mới được cập nhật nào." />
                                        </Col>
                                    )}
                                </Row>

                                {visibleLatestCount < allBooks.length && (
                                    <div style={{ textAlign: "center", marginTop: 16 }}>
                                        <Button onClick={handleLoadMore} style={{ width: 130, height: 40, fontSize: 16 }} type='primary'>Xem thêm</Button>
                                    </div>
                                )}
                            </Spin>
                        </Card>

                        <Divider style={{ borderColor: "white" }} />

                        <Card
                            title={
                                <span style={{ fontSize: 22 }}>
                                    <FireOutlined /> Được yêu thích
                                </span>
                            }
                        >
                            <Spin spinning={loadingBook}>
                                <Row gutter={[16, 16]}>
                                    {visiblePopularBooks.length ? (
                                        visiblePopularBooks.map((book) => (
                                            <Col xs={24} sm={12} md={8} key={book.id}>
                                                <Card
                                                    hoverable
                                                    cover={
                                                        <img
                                                            alt={book.title}
                                                            src={book.coverUrl}
                                                            style={{ height: 200, objectFit: "cover" }}
                                                        />
                                                    }
                                                >
                                                    <Title level={5}>{book.title}</Title>
                                                    <Text type="secondary">Tác giả: {book.author}</Text>
                                                    <br />
                                                    <Tag color="gold">Rating: {book.rating}</Tag>
                                                </Card>
                                            </Col>
                                        ))
                                    ) : (
                                        <Col span={24} style={{ textAlign: "center", padding: "40px 0" }}>
                                            <Empty description="Chưa có sách nổi bật nào." />
                                        </Col>
                                    )}
                                </Row>

                                {visiblePopularCount < popularBooks.length && (
                                    <div style={{ textAlign: "center", marginTop: 16 }}>
                                        <Button onClick={handleLoadMorePopular} style={{ width: 130, height: 40, fontSize: 16 }} type='primary'>
                                            Xem thêm
                                        </Button>
                                    </div>
                                )}
                            </Spin>
                        </Card>
                    </Col>

                    <Col xs={24} md={4}>
                        <Card
                            title={
                                <span style={{ fontSize: 18 }}>
                                    <TagsOutlined /> Thể loại phổ biến
                                </span>
                            }
                        >
                            <Spin spinning={loadingGenre}>
                                <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
                                    {allGenres.map((genre) => (
                                        <Tag
                                            key={genre.id}
                                            color={getRandomColor()}
                                            style={{ cursor: "pointer" }}
                                            onClick={() => navigate(`/the-loai/${genre.slug}`)}
                                        >
                                            {genre.name}
                                        </Tag>
                                    ))}
                                </div>
                            </Spin>
                        </Card>
                    </Col>
                </Row>
            </div>
        </div>
    );
}

export default Home;
