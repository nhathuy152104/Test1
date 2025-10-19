import React, { useState } from "react";
import {
    Table, Card, Button, Modal, Form, Input, Space,
    Popconfirm, message, Select, Empty, Tag, Tooltip
} from "antd";
import { PlusOutlined, EditOutlined, DeleteOutlined } from "@ant-design/icons";
import initialNotifications from "../../../mock/notification.js";
import dayjs from 'dayjs';
import { removeVietnameseTones } from "../../../utils/stringUtils.js";

const { Search } = Input;

function NotificationManagementPage() {
    const [messageApi, contextHolder] = message.useMessage();
    const [notifications, setNotifications] = useState(initialNotifications);
    const [isModalVisible, setIsModalVisible] = useState(false);
    const [editingNotification, setEditingNotification] = useState(null);
    const [searchKeyword, setSearchKeyword] = useState("");
    const [receiverFilter, setReceiverFilter] = useState(null);

    const [form] = Form.useForm();

    const openAddModal = () => {
        setEditingNotification(null);
        form.resetFields();
        setIsModalVisible(true);
    };

    const openEditModal = (noti) => {
        setEditingNotification(noti);
        form.setFieldsValue(noti);
        setIsModalVisible(true);
    };

    const handleDelete = (id) => {
        setNotifications(notifications.filter((noti) => noti.id !== id));
        messageApi.success("Xóa thông báo thành công");
    };

    const handleSubmit = (values) => {
        if (editingNotification) {
            setNotifications(notifications.map((b) => (b.id === editingNotification.id ? values : b)));
            messageApi.success("Cập nhật thông báo thành công");
        } else {
            setNotifications([...notifications, values]);
            messageApi.success("Thêm thông báo thành công");
        }
        setIsModalVisible(false);
    };

    // Lọc dữ liệu theo từ khoá
    const filteredNotifications = notifications.filter((noti) => {
        const keyword = removeVietnameseTones(searchKeyword);
        const title = removeVietnameseTones(noti.title);
        const sender = removeVietnameseTones(noti.sender);
        const receiver = removeVietnameseTones(noti.receiver);

        const matchesKeyword =
            title.includes(keyword) ||
            sender.includes(keyword) ||
            receiver.includes(keyword)

        const matchesReceiver = receiverFilter ? noti.receiver === receiverFilter : true;

        return matchesKeyword && matchesReceiver;
    });

    const columns = [
        {
            title: <span style={{ fontSize: 16, fontWeight: "bold" }}>Tiêu đề</span>,
            dataIndex: "title",
            key: "title",
            width: 200,
            align: "center",
            render: (text) => <span style={{ fontSize: 15 }}>{text}</span>
        },
        {
            title: <span style={{ fontSize: 16, fontWeight: "bold" }}>Nội dung</span>,
            dataIndex: "description",
            key: "description",
            width: 350,
            align: "center",
            render: (text) => <span style={{ fontSize: 15 }}>{text}</span>
        },
        {
            title: <span style={{ fontSize: 16, fontWeight: "bold" }}>Thời gian gửi</span>,
            dataIndex: "sendTime",
            key: "sendTime",
            width: 150,
            align: "center",
            render: (text) => (
                <span style={{ fontSize: 15 }}>
                    {dayjs(text).format("DD/MM/YYYY HH:mm")}
                </span>
            )
        },
        {
            title: <span style={{ fontSize: 16, fontWeight: "bold" }}>Người gửi</span>,
            dataIndex: "sender",
            key: "sender",
            width: 150,
            align: "center",
            render: (text) => <span style={{ fontSize: 15 }}>{text}</span>
        },
        {
            title: <span style={{ fontSize: 16, fontWeight: "bold" }}>Người nhận</span>,
            dataIndex: "receiver",
            key: "receiver",
            width: 110,
            align: "center",
            render: (receiver) => {
                const receiverMap = {
                    student: { label: "Học sinh", color: "blue" },
                    teacher: { label: "Giáo viên", color: "green" },
                    all: { label: "Tất cả", color: "orange" },
                };

                const { label, color } = receiverMap[receiver] || { label: "Không rõ", color: "default" };

                return <Tag color={color} style={{ fontSize: 15 }}>{label}</Tag>;
            }
        },
        {
            title: <span style={{ fontSize: 16, fontWeight: "bold" }}>Thao tác</span>,
            key: "actions",
            width: 100,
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
                        Quản lý thông báo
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
                    <Select
                        value={receiverFilter}
                        onChange={(value) => setReceiverFilter(value)}
                        style={{ width: 170, fontSize: 16 }}
                        allowClear
                        placeholder="Lọc theo người nhận"
                    >
                        <Option value="all">Tất cả</Option>
                        <Option value="student">Học sinh</Option>
                        <Option value="teacher">Giáo viên</Option>
                    </Select>

                    <Search
                        placeholder="Tìm kiếm thông báo..."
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
                        Thêm thông báo
                    </Button>
                </div>

                <Table
                    dataSource={filteredNotifications}
                    columns={columns}
                    rowKey="id"
                    pagination={false}
                    bordered
                    locale={{
                        emptyText: <Empty description="Chưa có dữ liệu thông báo" />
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
            </Card>

            <Modal
                title={
                    <span style={{ fontSize: 20 }}>
                        {editingNotification ? "Chỉnh sửa thông báo" : "Thêm thông báo"}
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
                        label={<span style={{ fontSize: 16 }}>Tiêu đề</span>}
                        name="title"
                        rules={[{ required: true, message: "Vui lòng nhập tiêu đề thông báo" }]}
                    >
                        <Input style={{ fontSize: 15 }} placeholder="Nhập tên tiêu đề thông báo" />
                    </Form.Item>

                    <Form.Item
                        label={<span style={{ fontSize: 16 }}>Nội dung thông báo</span>}
                        name="description"
                        rules={[{ required: true, message: "Vui lòng nhập nội dung thông báo" }]}
                    >
                        <Input style={{ fontSize: 15 }} placeholder="Nhập nội dung thông báo" />
                    </Form.Item>

                    <Form.Item
                        label={<span style={{ fontSize: 16 }}>Người nhận</span>}
                        name="receiver"
                        disabled={!!editingNotification}
                        rules={[{ required: true, message: "Vui lòng chọn người nhận" }]}
                    >
                        <Select placeholder="Chọn người nhận" style={{ fontSize: 15 }}>
                            <Option value="all">Tất cả</Option>
                            <Option value="student">Học sinh</Option>
                            <Option value="teacher">Giáo viên</Option>
                        </Select>
                    </Form.Item>
                </Form>
            </Modal>
        </div>
    );
};

export default NotificationManagementPage;