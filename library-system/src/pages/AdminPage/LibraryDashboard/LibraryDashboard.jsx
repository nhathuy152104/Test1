import React, { useState, useEffect } from 'react';
import { Card, Col, Row, Statistic, Table, Avatar, Spin, message } from 'antd';
import { BookOutlined, UserOutlined, FileTextOutlined, SyncOutlined } from '@ant-design/icons';
import adminApi from "../../../api/adminApi.js";

function LibraryDashboard() {
    const [data, setData] = useState(null);
    const [loading, setLoading] = useState(true);
    const [messageApi, contextHolder] = message.useMessage();

    useEffect(() => {
        const fetchData = async () => {
            try {
                const res = await adminApi.getDashboard();

                // Transform backend response to match frontend expected keys
                const transformedData = {
                    totalBorrows: res.total_borrows,
                    totalReturns: res.total_returns,
                    totalUsers: res.num_user_borrow,
                    totalResources: res.total_books,
                    topBooks: res.top_borrowed_books.map((item, index) => ({
                        key: index,
                        title: item[0],
                        author: item[1],
                        borrows: item[2],
                    })),
                    topUsers: res.top_borrowed_users.map((item, index) => ({
                        key: index,
                        name: item[0],
                        borrowed: item[1],
                    })),
                };

                setData(transformedData);
            } catch (err) {
                messageApi.error('Không thể tải thống kê');
            } finally {
                setLoading(false);
            }
        };
        fetchData();
    }, []);

    if (loading) return <Spin size="large" style={{ display: "block", margin: "100px auto" }} />;
    if (!data) return null;

    const { totalBorrows, totalReturns, totalUsers, totalResources, topBooks, topUsers } = data;

    const bookColumns = [
        { title: "Tên sách", dataIndex: "title", key: "title" },
        { title: "Tác giả", dataIndex: "author", key: "author" },
        { title: "Lượt mượn", dataIndex: "borrows", key: "borrows" },
    ];

    const userColumns = [
        {
            title: "Người dùng",
            dataIndex: "name",
            key: "name",
            render: (text) => (
                <span>
                    <Avatar icon={<UserOutlined />} style={{ marginRight: 8 }} />
                    {text}
                </span>
            ),
        },
        { title: "Lượt mượn", dataIndex: "borrowed", key: "borrowed" },
    ];

    return (
        <div style={{ padding: 24 }}>
            {contextHolder}
            <Card
                title={<span style={{ fontSize: 30, fontStyle: "italic", padding: "20px" }}>Thống kê</span>}
                headStyle={{
                    backgroundColor: "rgba(63, 29, 255, 0.8)",
                    color: "#fff",
                    borderRadius: "10px 10px 0 0",
                    padding: "10px"
                }}
                style={{ background: "rgba(0, 0, 0, 0.01)" }}
            >
                <Row gutter={16}>
                    <Col span={6}>
                        <Card>
                            <Statistic title="Tổng lượt mượn" value={totalBorrows} prefix={<BookOutlined />} />
                        </Card>
                    </Col>
                    <Col span={6}>
                        <Card>
                            <Statistic title="Tổng lượt trả" value={totalReturns} prefix={<SyncOutlined />} />
                        </Card>
                    </Col>
                    <Col span={6}>
                        <Card>
                            <Statistic title="Người dùng đã mượn" value={totalUsers} prefix={<UserOutlined />} />
                        </Card>
                    </Col>
                    <Col span={6}>
                        <Card>
                            <Statistic title="Tài nguyên hiện có" value={totalResources} prefix={<FileTextOutlined />} />
                        </Card>
                    </Col>
                </Row>

                <Row gutter={16} style={{ marginTop: 24 }}>
                    <Col span={12}>
                        <Card title="Top sách được mượn nhiều nhất">
                            <Table columns={bookColumns} dataSource={topBooks} pagination={false} />
                        </Card>
                    </Col>
                    <Col span={12}>
                        <Card title="Top người dùng mượn nhiều nhất">
                            <Table columns={userColumns} dataSource={topUsers} pagination={false} />
                        </Card>
                    </Col>
                </Row>
            </Card>
        </div>
    );
}

export default LibraryDashboard;
