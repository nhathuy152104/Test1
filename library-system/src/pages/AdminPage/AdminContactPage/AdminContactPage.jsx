import React, { useState } from "react";
import {
    Table,
    Button,
    Modal,
    Typography,
    Tag,
    Space,
    message,
    Card,
    Tooltip,
    Input,
    Empty,
} from "antd";
import { SendOutlined, EyeOutlined } from "@ant-design/icons";

const { Paragraph } = Typography;
const { TextArea } = Input;

const dataSample = [
    {
        key: "1",
        fullName: "Nguyễn Văn A",
        email: "nguyenvana@example.com",
        subject: "Hỏi về sách lập trình",
        message: "Tôi muốn hỏi về các đầu sách lập trình mới nhất bạn có không?",
        date: "2025-09-27 10:15",
        viewed: false,
    },
    {
        key: "2",
        fullName: "Trần Thị B",
        email: "tranthib@example.com",
        subject: "Đề xuất thư viện mới",
        message: "Mình muốn đề xuất thêm một số đầu sách về AI và Machine Learning.",
        date: "2025-09-27 14:20",
        viewed: true,
    },
];

function AdminContactPage() {
    const [messageApi, contextHolder] = message.useMessage();
    const [contacts, setContacts] = useState(dataSample);
    const [modalVisible, setModalVisible] = useState(false);
    const [replyModalVisible, setReplyModalVisible] = useState(false);
    const [selectedContact, setSelectedContact] = useState(null);
    const [replyContent, setReplyContent] = useState("");

    const showDetailModal = (record) => {
        setSelectedContact(record);

        if (!record.viewed) {
            setContacts((prev) =>
                prev.map((item) =>
                    item.key === record.key ? { ...item, viewed: true } : item
                )
            );
        }

        setModalVisible(true);
    };

    const handleModalClose = () => {
        setModalVisible(false);
        setSelectedContact(null);
    };

    const openEditModal = (record) => {
        setSelectedContact(record);
        setReplyContent("");
        setReplyModalVisible(true);
    };

    const handleReplyCancel = () => {
        setReplyModalVisible(false);
        setSelectedContact(null);
        setReplyContent("");
    };

    const handleReplySubmit = () => {
        if (!replyContent.trim()) {
            messageApi.error("Vui lòng nhập nội dung phản hồi.");
            return;
        }

        messageApi.success(`Phản hồi đã gửi đến ${selectedContact.fullName}`);
        setReplyModalVisible(false);
        setSelectedContact(null);
        setReplyContent("");
    };

    const columns = [
        {
            title: <span style={{ fontSize: 16, fontWeight: "bold" }}>Người gửi</span>,
            dataIndex: "fullName",
            key: "fullName",
            align: "center",
            render: (text, record) => (
                <span style={{ fontSize: 15 }}>
                    {text}{" "}
                    {!record.viewed && <Tag color="blue" style={{ marginLeft: 4 }}>Mới</Tag>}
                </span>
            ),
        },
        {
            title: <span style={{ fontSize: 16, fontWeight: "bold" }}>Ngày gửi</span>,
            dataIndex: "date",
            key: "date",
            align: "center",
            width: 160,
            render: (text) => <span style={{ fontSize: 15 }}>{text}</span>
        },
        {
            title: <span style={{ fontSize: 16, fontWeight: "bold" }}>Nội dung</span>,
            dataIndex: "message",
            key: "message",
            align: "center",
            render: (text) => (
                <div
                    style={{
                        display: "-webkit-box",
                        WebkitLineClamp: 2,
                        WebkitBoxOrient: "vertical",
                        overflow: "hidden",
                        textOverflow: "ellipsis",
                        whiteSpace: "normal",
                        fontSize: 15,
                    }}
                    title={text}
                >
                    {text}
                </div>
            ),
        },
        {
            title: "Thao tác",
            key: "action",
            width: 180,
            align: "center",
            render: (_, record) => (
                <Space>
                    <Tooltip title="Xem chi tiết">
                        <Button
                            icon={<EyeOutlined />}
                            onClick={() => showDetailModal(record)}
                            size="middle"
                        />
                    </Tooltip>

                    <Tooltip title=" Phản hồi">
                        <Button
                            icon={<SendOutlined />}
                            onClick={() => openEditModal(record)}
                            size="middle"
                        />
                    </Tooltip>
                </Space>
            ),
        },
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
                        Liên hệ người dùng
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
                <Table
                    columns={columns}
                    dataSource={contacts}
                    pagination={{ pageSize: 5 }}
                    rowKey="key"
                    locale={{
                        emptyText: <Empty description="Chưa có dữ liệu phản hồi người dùng" />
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
                visible={modalVisible}
                title={<span style={{ fontSize: 20, fontWeight: "bold" }}>Chi tiết liên hệ</span>}
                onCancel={handleModalClose}
                footer={[
                    <Button key="close" onClick={handleModalClose}>
                        Đóng
                    </Button>,
                ]}
            >
                {selectedContact && (
                    <>
                        <Paragraph>
                            <b>Người gửi:</b> {selectedContact.fullName} ({selectedContact.email})
                        </Paragraph>
                        <Paragraph>
                            <b>Ngày gửi:</b> {selectedContact.date}
                        </Paragraph>
                        <Paragraph>
                            <b>Nội dung:</b>
                            <br />
                            {selectedContact.message}
                        </Paragraph>
                    </>
                )}
            </Modal>

            <Modal
                visible={replyModalVisible}
                title={selectedContact ? `Phản hồi ${selectedContact.fullName}` : ""}
                onCancel={handleReplyCancel}
                onOk={handleReplySubmit}
                okText="Gửi phản hồi"
                cancelText="Hủy"
                okButtonProps={{ disabled: !replyContent.trim() }}
            >
                <TextArea
                    rows={4}
                    placeholder="Nhập nội dung phản hồi..."
                    value={replyContent}
                    onChange={(e) => setReplyContent(e.target.value)}
                />
            </Modal>
        </div>
    );
}

export default AdminContactPage;
