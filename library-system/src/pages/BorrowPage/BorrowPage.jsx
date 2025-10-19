import React, { useEffect, useState } from "react";
import { Tabs, Card, Row, Col, Typography, Tag, Button, Empty, message, Table, Spin } from "antd";
import borrowApi from "../../api/borrowApi";

const { Title, Text } = Typography;

const BorrowPage = () => {
  const [messageApi, contextHolder] = message.useMessage();
  const [activeKey, setActiveKey] = useState("1");
  const [bookData, setBookData] = useState([]);
  const [loading, setLoading] = useState(true);

  // ✅ Fetch all borrowed books
  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        const res = await borrowApi.getAll();
        setBookData(res.data || []);
      } catch (err) {
        messageApi.error("Không thể tải dữ liệu mượn sách");
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  // ✅ Handle cancel borrow
  const handleCancelBorrow = async (bookId) => {
    try {
      await borrowApi.returnBook(bookId);
      setBookData((prev) => prev.filter((b) => b.id !== bookId));
      messageApi.success("Đã hủy yêu cầu mượn sách");
    } catch (err) {
      messageApi.error("Không thể hủy yêu cầu mượn sách");
    }
  };

  const renderBorrowed = () => {
    const currentBooks = bookData.filter(
      (b) => b.status === "pending" || b.status === "borrowed"
    );

    if (loading)
      return (
        <div style={{ textAlign: "center", padding: "80px 0" }}>
          <Spin size="large" />
        </div>
      );

    if (!currentBooks.length) {
      return (
        <div
          style={{
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            minHeight: "400px",
          }}
        >
          <Empty
            description={
              <span style={{ color: "white", fontSize: 18, fontWeight: 500 }}>
                Chưa có sách đang mượn.
              </span>
            }
            imageStyle={{ height: 100 }}
          />
        </div>
      );
    }

    return (
      <Row gutter={[16, 16]}>
        {currentBooks.map((book) => (
          <Col key={book.id} xs={24} sm={12} md={12} lg={6}>
            <Card
              cover={
                <img
                  alt={book.title}
                  src={book.coverUrl}
                  style={{ height: 240, objectFit: "cover" }}
                />
              }
            >
              <Title level={5} style={{ marginTop: 0 }}>
                {book.title}
              </Title>
              <Text>Tác giả: {book.author}</Text>
              <br />
              <Text>Ngày mượn: {book.borrowedDate}</Text>
              <br />
              {book.dueDate && <Text>Hạn trả: {book.dueDate}</Text>}
              <br />

              <Tag
                color={book.status === "pending" ? "orange" : "blue"}
                style={{ margin: 0 }}
              >
                {book.status === "pending" ? "Chờ xác nhận" : "Đang mượn"}
              </Tag>

              <div style={{ marginTop: 12 }}>
                <Button
                  danger
                  disabled={book.status !== "pending"}
                  onClick={() => handleCancelBorrow(book.id)}
                >
                  Bỏ mượn
                </Button>
              </div>
            </Card>
          </Col>
        ))}
      </Row>
    );
  };

  const historyBooks = bookData.filter((book) => book.status === "returned");

  const columns = [
    {
      title: (
        <div style={{ fontSize: "16px", fontWeight: "bold" }}>Ảnh bìa</div>
      ),
      dataIndex: "coverUrl",
      key: "coverUrl",
      align: "center",
      width: 120,
      render: (url, record) => (
        <img
          src={url}
          alt={record.title}
          style={{ width: 50, height: 70, objectFit: "cover", borderRadius: 4 }}
        />
      ),
    },
    {
      title: (
        <div style={{ fontSize: "16px", fontWeight: "bold" }}>Tên sách</div>
      ),
      dataIndex: "title",
      key: "title",
      align: "center",
      render: (text, record) => (
        <div>
          <strong style={{ fontSize: "16px" }}>{record.title}</strong>
          <br />
          <span style={{ color: "gray" }}>{record.author}</span>
        </div>
      ),
    },
    {
      title: (
        <div style={{ fontSize: "16px", fontWeight: "bold" }}>Ngày mượn</div>
      ),
      dataIndex: "borrowedDate",
      key: "borrowedDate",
      align: "center",
      render: (text) => <span style={{ fontSize: 15 }}>{text}</span>,
    },
    {
      title: (
        <div style={{ fontSize: "16px", fontWeight: "bold" }}>Ngày trả</div>
      ),
      dataIndex: "returnedDate",
      key: "returnedDate",
      align: "center",
      render: (text) => <span style={{ fontSize: 15 }}>{text}</span>,
    },
    {
      title: (
        <div style={{ fontSize: "16px", fontWeight: "bold" }}>Trạng thái</div>
      ),
      key: "status",
      align: "center",
      render: () => (
        <Tag color="green">
          <div style={{ fontSize: "16px" }}>Đã trả</div>
        </Tag>
      ),
    },
  ];

  const renderHistory = () => (
    <Table
      columns={columns}
      dataSource={historyBooks}
      rowKey="id"
      pagination={{ pageSize: 5 }}
      locale={{
        emptyText: <Empty description="Chưa có dữ liệu lịch sử mượn sách" />,
      }}
      components={{
        header: {
          cell: (props) => (
            <th
              {...props}
              style={{
                backgroundColor: "rgba(107, 142, 255, 0.8)",
                textAlign: "center",
                fontWeight: "bold",
                fontSize: 16,
                ...props.style,
              }}
            />
          ),
        },
        body: {
          row: (props) => (
            <tr
              {...props}
              style={{
                backgroundColor: "rgba(228, 230, 255, 0.8)",
                ...props.style,
              }}
            />
          ),
        },
      }}
    />
  );

  return (
    <div style={{ padding: 24 }}>
      {contextHolder}

      <Card
        title={
          <span
            style={{
              fontSize: 30,
              fontStyle: "italic",
              padding: "20px",
              borderRadius: "30px",
            }}
          >
            Sách của tôi
          </span>
        }
        headStyle={{
          backgroundColor: "rgba(63, 29, 255, 0.8)",
          color: "#fff",
          borderRadius: "10px 10px 0 0",
          padding: "10px",
        }}
        style={{ background: "rgba(0, 0, 0, 0.01)" }}
      >
        <Tabs
          activeKey={activeKey}
          onChange={(key) => setActiveKey(key)}
          tabBarStyle={{ borderColor: "#1100a7ff" }}
          items={[
            {
              key: "1",
              label: (
                <div
                  style={{
                    fontSize: "16px",
                    color: activeKey === "1" ? "#1100a7ff" : undefined,
                  }}
                >
                  Đang mượn
                </div>
              ),
              children: renderBorrowed(),
            },
            {
              key: "2",
              label: (
                <div
                  style={{
                    fontSize: "16px",
                    color: activeKey === "2" ? "#1100a7ff" : undefined,
                  }}
                >
                  Lịch sử mượn sách
                </div>
              ),
              children: renderHistory(),
            },
          ]}
        />
      </Card>
    </div>
  );
};

export default BorrowPage;
