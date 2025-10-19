import React, { useState, useEffect } from "react";
import {
    Table, Card, Button, Modal, Form, Input, Spin,
    Space, Popconfirm, message, Empty, Tooltip
} from "antd";
import { PlusOutlined, EditOutlined, DeleteOutlined } from "@ant-design/icons";
import useAllGenres from "../../../hooks/useAllGenres.js";

const { Search } = Input;

function GenreManagementPage() {
    const [messageApi, contextHolder] = message.useMessage();
    const [genres, setGenres] = useState([]);
    const [isModalVisible, setIsModalVisible] = useState(false);
    const [editingGenre, setEditingGenre] = useState(null);
    const [searchKeyword, setSearchKeyword] = useState("");

    const { allGenres, loading: loadingGenre } = useAllGenres(messageApi);
    useEffect(() => {
        if (loadingGenre)
            return;

        setGenres(allGenres);
    }, [allGenres, loadingGenre]);

    const [form] = Form.useForm();

    const openAddModal = () => {
        setEditingGenre(null);
        form.resetFields();
        setIsModalVisible(true);
    };

    const openEditModal = (genre) => {
        setEditingGenre(genre);
        form.setFieldsValue(genre);
        setIsModalVisible(true);
    };

    const handleDelete = (id) => {
        setGenres(genres.filter((genre) => genre.id !== id));
        messageApi.success("Xóa thể loại thành công");
    };

    const handleSubmit = (values) => {
        if (editingGenre) {
            setGenres(genres.map((g) => (g.id === editingGenre.id ? values : g)));
            messageApi.success("Cập nhật thể loại thành công");
        } else {
            if (genres.some((g) => g.id === values.id)) {
                messageApi.error("ID đã tồn tại");
                return;
            }
            setGenres([...genres, values]);
            messageApi.success("Thêm thể loại thành công");
        }
        setIsModalVisible(false);
    };

    // Lọc dữ liệu theo từ khoá
    const filteredGenres = genres.filter((genre) =>
        genre.name.toLowerCase().includes(searchKeyword.toLowerCase()) ||
        genre.id.toLowerCase().includes(searchKeyword.toLowerCase()) ||
        genre.slug.toLowerCase().includes(searchKeyword.toLowerCase())
    );

    const columns = [
        {
            title: <span style={{ fontSize: 16, fontWeight: "bold" }}>Mã thể loại</span>,
            dataIndex: "id",
            key: "id",
            width: 300,
            align: "center",
            render: (text) => <span style={{ fontSize: 15 }}>{text}</span>
        },
        {
            title: <span style={{ fontSize: 16, fontWeight: "bold" }}>Tên thể loại</span>,
            dataIndex: "name",
            key: "name",
            width: 300,
            align: "center",
            render: (text) => <span style={{ fontSize: 15 }}>{text}</span>
        },
        {
            title: <span style={{ fontSize: 16, fontWeight: "bold" }}>Slug</span>,
            dataIndex: "slug",
            key: "slug",
            width: 300,
            align: "center",
            render: (text) => <span style={{ fontSize: 15 }}>{text}</span>
        },
        {
            title: <span style={{ fontSize: 16, fontWeight: "bold" }}>Thao tác</span>,
            key: "actions",
            width: 300,
            align: "center",
            render: (_, record) => (
                <Space>
                    <Tooltip title="Chỉnh sửa">
                        <Button
                            icon={<EditOutlined />}
                            onClick={() => openEditModal(record)}
                        >
                        </Button>
                    </Tooltip>

                    <Tooltip title="Xóa">
                        <Popconfirm
                            title={<span style={{ fontSize: 14 }}>Bạn có chắc muốn xóa không?</span>}
                            onConfirm={() => handleDelete(record.id)}
                            okText="Xóa"
                            cancelText="Hủy"
                            okButtonProps={{ style: { fontSize: 14 } }}
                            cancelButtonProps={{ style: { fontSize: 14 } }}
                        >
                            <Button icon={<DeleteOutlined />} danger />
                        </Popconfirm>
                    </Tooltip>
                </Space >
            )
        }
    ];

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
                        Quản lý thể loại sách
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
                        placeholder="Tìm kiếm thể loại..."
                        allowClear
                        onChange={(e) => setSearchKeyword(e.target.value)}
                        style={{ width: 300, fontSize: 16 }}
                    />

                    <Button
                        type="primary"
                        icon={<PlusOutlined />}
                        onClick={openAddModal}
                        style={{ fontSize: 16 }}
                    >
                        Thêm thể loại
                    </Button>
                </div>

                <Spin spinning={loadingGenre}>
                    <Table
                        dataSource={filteredGenres}
                        columns={columns}
                        rowKey="id"
                        pagination={false}
                        bordered
                        locale={{
                            emptyText: <Empty description="Chưa có dữ liệu thể loại" />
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
                                            ...props.style
                                        }}
                                    />
                                )
                            },
                            body: {
                                row: (props) => (
                                    <tr
                                        {...props}
                                        style={{
                                            backgroundColor: "rgba(228, 230, 255, 0.8)",
                                            ...props.style
                                        }}
                                    />
                                )
                            }
                        }}
                    />
                </Spin>
            </Card>

            <Modal
                title={
                    <span style={{ fontSize: 20 }}>
                        {editingGenre ? "Chỉnh sửa thể loại" : "Thêm thể loại"}
                    </span>
                }
                open={isModalVisible}
                onCancel={() => setIsModalVisible(false)}
                onOk={() => form.submit()}
                okText="Lưu"
                cancelText="Hủy"
                okButtonProps={{ style: { fontSize: 16 } }}
                cancelButtonProps={{ style: { fontSize: 16 } }}
            >
                <Form form={form} layout="vertical" onFinish={handleSubmit}>
                    <Form.Item
                        label={<span style={{ fontSize: 16 }}>Mã thể loại</span>}
                        name="id"
                        rules={[{ required: true, message: "Vui lòng nhập ID" }]}
                    >
                        <Input
                            disabled={!!editingGenre}
                            style={{ fontSize: 15 }}
                            placeholder="Nhập mã thể loại"
                        />
                    </Form.Item>

                    <Form.Item
                        label={<span style={{ fontSize: 16 }}>Tên thể loại</span>}
                        name="name"
                        rules={[{ required: true, message: "Vui lòng nhập tên" }]}
                    >
                        <Input style={{ fontSize: 15 }} placeholder="Nhập tên thể loại" />
                    </Form.Item>

                    <Form.Item
                        label={<span style={{ fontSize: 16 }}>Slug</span>}
                        name="slug"
                        rules={[{ required: true, message: "Vui lòng nhập slug" }]}
                    >
                        <Input style={{ fontSize: 15 }} placeholder="Nhập link slug thể loại" />
                    </Form.Item>
                </Form>
            </Modal>
        </div>
    );
};

export default GenreManagementPage;