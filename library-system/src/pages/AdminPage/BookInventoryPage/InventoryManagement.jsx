import React, { useState } from "react";
import {
    Table, Button, Modal, Form, Input, Space, Tooltip, Tabs, InputNumber, Tag, Empty
} from "antd";
import { DownloadOutlined, UploadOutlined } from "@ant-design/icons";

const { TabPane } = Tabs;

function InventoryManagement({ books, setBooks, history, setHistory, messageApi }) {
    const [modalVisible, setModalVisible] = useState(false);
    const [form] = Form.useForm();
    const [actionType, setActionType] = useState("import");
    const [selectedBook, setSelectedBook] = useState(null);

    const openModal = (book, type) => {
        setSelectedBook(book);
        setActionType(type);
        form.setFieldsValue({ quantity: 1 });
        setModalVisible(true);
    };

    const handleSubmit = ({ quantity, reason }) => {
        const updatedBooks = [...books];
        const idx = updatedBooks.findIndex((b) => b.id === selectedBook.id);

        if (idx === -1) {
            messageApi.error("Không tìm thấy sách");
            return;
        }

        if (actionType === "import") {
            updatedBooks[idx].total += quantity;
            updatedBooks[idx].remaining += quantity;
        } else {
            if (updatedBooks[idx].remaining < quantity) {
                messageApi.error("Không đủ số lượng để xuất kho");
                return;
            }
            updatedBooks[idx].remaining -= quantity;
        }

        setBooks(updatedBooks);

        const record = {
            id: `H${Date.now()}`,
            date: new Date().toLocaleString(),
            type: actionType,
            bookTitle: selectedBook.title,
            quantity,
            reason
        };

        setHistory([record, ...history]);

        setModalVisible(false);
        messageApi.success(`${actionType === "import" ? "Nhập" : "Xuất"} kho thành công`);
    };

    const inventoryColumns = [
        {
            title: <span style={{ fontSize: 16, fontWeight: "bold" }}>Tên sách</span>,
            dataIndex: "title",
            key: "title",
            align: "center",
            render: (text) => <span style={{ fontSize: 15 }}>{text}</span>
        },
        {
            title: <span style={{ fontSize: 16, fontWeight: "bold" }}>Tổng số</span>,
            dataIndex: "total",
            key: "total",
            align: "center",
            render: (text) => <span style={{ fontSize: 15 }}>{text}</span>
        },
        {
            title: <span style={{ fontSize: 16, fontWeight: "bold" }}>Còn lại</span>,
            dataIndex: "remaining",
            key: "remaining",
            align: "center",
            render: (text) =>
                text === 0 ? (
                    <Tag color="red" style={{ fontSize: 15 }}>Hết hàng</Tag>
                ) : (
                    <Tag color="green" style={{ fontSize: 15 }}>{text}</Tag>
                )
        },
        {
            title: <span style={{ fontSize: 16, fontWeight: "bold" }}>Thao tác</span>,
            key: "actions",
            align: "center",
            render: (_, record) => (
                <Space>
                    <Tooltip title="Nhập kho">
                        <Button
                            icon={<DownloadOutlined />}
                            type="primary"
                            onClick={() => openModal(record, "import")}
                        />
                    </Tooltip>

                    <Tooltip title="Xuất kho">
                        <Button
                            icon={<UploadOutlined />}
                            danger
                            onClick={() => openModal(record, "export")}
                        />
                    </Tooltip>
                </Space>
            )
        }
    ];

    const historyColumns = [
        {
            title: <span style={{ fontSize: 16, fontWeight: "bold" }}>Thời gian</span>,
            dataIndex: "date",
            key: "date",
            align: "center",
            render: (text) => <span style={{ fontSize: 15 }}>{text}</span>
        },
        {
            title: <span style={{ fontSize: 16, fontWeight: "bold" }}>Loại</span>,
            dataIndex: "type",
            key: "type",
            align: "center",
            render: (type) =>
                type === "import" ? (
                    <Tag color="green" style={{ fontSize: 15 }}>Nhập kho</Tag>
                ) : (
                    <Tag color="red" style={{ fontSize: 15 }}>Xuất kho</Tag>
                )
        },
        {
            title: <span style={{ fontSize: 16, fontWeight: "bold" }}>Tên sách</span>,
            dataIndex: "bookTitle",
            key: "bookTitle",
            align: "center",
            render: (text) => <span style={{ fontSize: 15 }}>{text}</span>
        },
        {
            title: <span style={{ fontSize: 16, fontWeight: "bold" }}>Số lượng</span>,
            dataIndex: "quantity",
            key: "quantity",
            align: "center",
            render: (text) => <span style={{ fontSize: 15 }}>{text}</span>
        },
        {
            title: <span style={{ fontSize: 16, fontWeight: "bold" }}>Lý do</span>,
            dataIndex: "reason",
            key: "reason",
            align: "center",
            render: (text) => <span style={{ fontSize: 15 }}>{text}</span>
        }
    ];

    return (
        <div>
            <Tabs defaultActiveKey="management">
                <TabPane
                    key="management"
                    tab={<span style={{ fontSize: 16, color: "#001936ff" }}>Quản lý nhập / xuất</span>}
                >
                    <Table
                        columns={inventoryColumns}
                        dataSource={books}
                        rowKey="id"
                        pagination={false}
                        locale={{
                            emptyText: <Empty description="Chưa có dữ liệu sách" />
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
                </TabPane>

                <TabPane
                    key="history"
                    tab={<span style={{ fontSize: 16, color: "#001936ff" }}>Lịch sử nhập / xuất</span>}
                >
                    <Table
                        columns={historyColumns}
                        dataSource={history}
                        rowKey="id"
                        pagination={{ pageSize: 5 }}
                        locale={{
                            emptyText: <Empty description="Chưa có dữ liệu lịch sử nhập, xuất" />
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
                </TabPane>
            </Tabs>

            <Modal
                title={actionType === "import" ? "Nhập kho sách" : "Xuất kho sách"}
                open={modalVisible}
                onCancel={() => setModalVisible(false)}
                onOk={() => form.submit()}
                okText="Xác nhận"
                cancelText="Hủy"
                okButtonProps={{ style: { fontSize: 16 } }}
                cancelButtonProps={{ style: { fontSize: 16 } }}
            >
                <Form form={form} layout="vertical" onFinish={handleSubmit}>
                    <Form.Item
                        label={<span style={{ fontSize: 16 }}>Tên sách</span>}
                    >
                        <Input
                            value={selectedBook?.title}
                            disabled
                            style={{ width: "100%", fontSize: 15 }}
                            placeholder="Tên sách"
                        />
                    </Form.Item>

                    <Form.Item
                        label={<span style={{ fontSize: 16 }}>Số lượng</span>}
                        name="quantity"
                        rules={[{ required: true, message: "Vui lòng nhập số lượng" }]}
                    >
                        <InputNumber min={1} style={{ width: "100%", fontSize: 15 }} />
                    </Form.Item>

                    <Form.Item
                        label={<span style={{ fontSize: 16 }}>Lý do</span>}
                        name="reason"
                        rules={[{ required: true, message: "Vui lòng nhập lý do" }]}
                    >
                        <Input.TextArea
                            rows={3}
                            style={{ fontSize: 15 }}
                            placeholder="Nhập lý do nhập / xuất kho"
                        />
                    </Form.Item>
                </Form>
            </Modal>
        </div>
    );
};

export default InventoryManagement;