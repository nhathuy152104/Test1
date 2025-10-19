import React, { useState } from "react";
import {
    Table, Card, Button, Modal, Form, Input, Space, Tooltip,
    Popconfirm, message, Select, DatePicker, Tag, Empty
} from "antd";
import { PlusOutlined, EditOutlined, DeleteOutlined, CheckOutlined } from "@ant-design/icons";
import dayjs from "dayjs";

const { Option } = Select;

const initialBorrowRecords = [
    {
        id: "BR001",
        title: "Lập trình React",
        borrower: "Nguyễn Văn A",
        borrowDate: "2025-09-20",
        dueDate: "2025-10-05",
        status: "borrowed"
    },
    {
        id: "BR002",
        title: "JavaScript nâng cao",
        borrower: "Trần Thị B",
        borrowDate: "2025-08-15",
        dueDate: "2025-08-30",
        status: "returned"
    },
];

function BorrowReturnManagement() {
    const [messageApi, contextHolder] = message.useMessage();
    const [records, setRecords] = useState(initialBorrowRecords);
    const [isModalVisible, setIsModalVisible] = useState(false);
    const [editingRecord, setEditingRecord] = useState(null);
    const [searchKeyword, setSearchKeyword] = useState("");
    const [statusFilter, setStatusFilter] = useState(null);

    const [form] = Form.useForm();

    const openAddModal = () => {
        setEditingRecord(null);
        form.resetFields();
        setIsModalVisible(true);
    };
    const openEditModal = (record) => {
        setEditingRecord(record);
        form.setFieldsValue({
            ...record,
            borrowDate: dayjs(record.borrowDate),
            dueDate: dayjs(record.dueDate)
        });
        setIsModalVisible(true);
    };

    const handleDelete = (id) => {
        setRecords(records.filter(r => r.id !== id));
        messageApi.success("Xóa phiếu mượn trả thành công");
    };

    const handleSubmit = (values) => {
        const newRecord = {
            ...values,
            borrowDate: values.borrowDate.format("YYYY-MM-DD"),
            dueDate: values.dueDate.format("YYYY-MM-DD")
        };

        if (editingRecord) {
            setRecords(records.map(r => r.id === editingRecord.id ? { ...newRecord, id: editingRecord.id } : r));
            messageApi.success("Cập nhật phiếu mượn trả thành công");
        } else {
            if (records.some(r => r.id === values.id)) {
                messageApi.error("Mã phiếu đã tồn tại");
                return;
            }
            setRecords([...records, newRecord]);
            messageApi.success("Thêm phiếu mượn trả thành công");
        }
        setIsModalVisible(false);
    };

    const handleReturnBook = (id) => {
        setRecords(records.map(r => {
            if (r.id === id) {
                return { ...r, status: "returned" };
            }
            return r;
        }));
        messageApi.success("Cập nhật trạng thái trả sách thành công");
    };

    const filteredRecords = records.filter(record => {
        const keyword = searchKeyword.trim().toLowerCase();
        const matchesKeyword =
            record.title.toLowerCase().includes(keyword) ||
            record.borrower.toLowerCase().includes(keyword) ||
            record.id.toLowerCase().includes(keyword);

        const matchesStatus = statusFilter ? record.status === statusFilter : true;

        return matchesKeyword && matchesStatus;
    });

    const statusColors = {
        borrowed: "blue",
        returned: "green",
        overdue: "red"
    };

    const columns = [
        {
            title: <span style={{ fontSize: 16, fontWeight: "bold" }}>Mã phiếu</span>,
            dataIndex: "id",
            key: "id",
            width: 100,
            align: "center",
            render: (text) => <span style={{ fontSize: 15 }}>{text}</span>
        },
        {
            title: <span style={{ fontSize: 16, fontWeight: "bold" }}>Tên sách</span>,
            dataIndex: "title",
            key: "title",
            width: 250,
            align: "center",
            render: (text) => <span style={{ fontSize: 15 }}>{text}</span>
        },
        {
            title: <span style={{ fontSize: 16, fontWeight: "bold" }}>Người mượn</span>,
            dataIndex: "borrower",
            key: "borrower",
            width: 200,
            align: "center",
            render: (text) => <span style={{ fontSize: 15 }}>{text}</span>
        },
        {
            title: <span style={{ fontSize: 16, fontWeight: "bold" }}>Ngày mượn</span>,
            dataIndex: "borrowDate",
            key: "borrowDate",
            width: 130,
            align: "center",
            render: (text) => <span style={{ fontSize: 14.5 }}>{dayjs(text).format("DD/MM/YYYY")}</span>
        },
        {
            title: <span style={{ fontSize: 16, fontWeight: "bold" }}>Ngày hẹn trả</span>,
            dataIndex: "dueDate",
            key: "dueDate",
            width: 130,
            align: "center",
            render: (text) => <span style={{ fontSize: 14.5 }}>{dayjs(text).format("DD/MM/YYYY")}</span>
        },
        {
            title: <span style={{ fontSize: 16, fontWeight: "bold" }}>Trạng thái</span>,
            dataIndex: "status",
            key: "status",
            width: 120,
            align: "center",
            render: (status) => (
                <Tag color={statusColors[status]} style={{ fontSize: 15 }}>
                    {status === "borrowed" ? "Đang mượn" : status === "returned" ? "Đã trả" : "Quá hạn"}
                </Tag>
            )
        },
        {
            title: <span style={{ fontSize: 16, fontWeight: "bold" }}>Thao tác</span>,
            key: "actions",
            width: 120,
            align: "center",
            render: (_, record) => (
                <Space>
                    <Tooltip title={record.status === "returned" ? "Đã trả sách" : "Trả sách"}>
                        <Button
                            type="primary"
                            icon={<CheckOutlined />}
                            onClick={() => handleReturnBook(record.id)}
                            size="middle"
                            disabled={record.status === "returned"}
                        />
                    </Tooltip>

                    <Tooltip title="Chỉnh sửa">
                        <Button
                            icon={<EditOutlined />}
                            onClick={() => openEditModal(record)}
                            size="middle"
                        />
                    </Tooltip>

                    <Tooltip title="Xóa">
                        <Popconfirm
                            title="Bạn có chắc muốn xóa?"
                            onConfirm={() => handleDelete(record.id)}
                            okText="Xóa"
                            cancelText="Hủy"
                        >
                            <Button icon={<DeleteOutlined />} danger size="middle" />
                        </Popconfirm>
                    </Tooltip>
                </Space>
            )
        }
    ];

    return (
        <div style={{ padding: 24 }}>
            {contextHolder}

            <Card
                title={<span style={{ fontSize: 30, fontStyle: "italic", padding: 20 }}>Quản lý mượn trả sách</span>}
                headStyle={{
                    backgroundColor: "rgba(63, 29, 255, 0.8)",
                    color: "#fff",
                    borderRadius: "10px 10px 0 0",
                    padding: 10
                }}
                style={{ background: "rgba(0, 0, 0, 0.01)" }}
            >
                <div style={{ display: "flex", justifyContent: "flex-end", gap: 12, marginBottom: 16 }}>
                    <Select
                        placeholder="Lọc trạng thái"
                        allowClear
                        onChange={setStatusFilter}
                        style={{ width: 160, fontSize: 16 }}
                    >
                        <Option value="borrowed">Đang mượn</Option>
                        <Option value="returned">Đã trả</Option>
                        <Option value="overdue">Quá hạn</Option>
                    </Select>

                    <Input.Search
                        placeholder="Tìm kiếm theo sách, người mượn, mã phiếu..."
                        allowClear
                        onChange={e => setSearchKeyword(e.target.value)}
                        style={{ width: 350, fontSize: 16 }}
                    />

                    <Button type="primary" icon={<PlusOutlined />} onClick={openAddModal} style={{ fontSize: 16 }}>
                        Thêm phiếu mượn
                    </Button>
                </div>

                <Table
                    dataSource={filteredRecords}
                    columns={columns}
                    rowKey="id"
                    pagination={{ pageSize: 6 }}
                    bordered
                    locale={{ emptyText: <Empty description="Chưa có dữ liệu mượn trả" /> }}
                    scroll={{ x: 900 }}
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
                title={editingRecord ? "Chỉnh sửa phiếu mượn" : "Thêm phiếu mượn"}
                open={isModalVisible}
                onCancel={() => setIsModalVisible(false)}
                onOk={() => form.submit()}
                okText="Lưu"
                cancelText="Hủy"
                okButtonProps={{ style: { fontSize: 16 } }}
                cancelButtonProps={{ style: { fontSize: 16 } }}
            >
                <Form form={form} layout="vertical" onFinish={handleSubmit}>
                    {!editingRecord && (
                        <Form.Item
                            label="Mã phiếu"
                            name="id"
                            rules={[{ required: true, message: "Vui lòng nhập mã phiếu" }]}
                        >
                            <Input placeholder="Nhập mã phiếu" style={{ fontSize: 15 }} />
                        </Form.Item>
                    )}

                    <Form.Item
                        label="Tên sách"
                        name="title"
                        rules={[{ required: true, message: "Vui lòng nhập tên sách" }]}
                    >
                        <Input placeholder="Nhập tên sách" style={{ fontSize: 15 }} />
                    </Form.Item>

                    <Form.Item
                        label="Người mượn"
                        name="borrower"
                        rules={[{ required: true, message: "Vui lòng nhập tên người mượn" }]}
                    >
                        <Input placeholder="Nhập tên người mượn" style={{ fontSize: 15 }} />
                    </Form.Item>

                    <Form.Item
                        label="Ngày mượn"
                        name="borrowDate"
                        rules={[{ required: true, message: "Vui lòng chọn ngày mượn" }]}
                    >
                        <DatePicker style={{ width: "100%" }} />
                    </Form.Item>

                    <Form.Item
                        label="Ngày hẹn trả"
                        name="dueDate"
                        rules={[{ required: true, message: "Vui lòng chọn ngày hẹn trả" }]}
                    >
                        <DatePicker style={{ width: "100%" }} />
                    </Form.Item>
                </Form>
            </Modal>
        </div>
    );
}

export default BorrowReturnManagement;
