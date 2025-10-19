import React, { useState, useEffect } from "react";
import {
  Table, Card, Button, Modal, Form, Input, Space,
  Popconfirm, message, Select, Tag, Empty, Tooltip
} from "antd";
import { PlusOutlined, EditOutlined, DeleteOutlined, ReloadOutlined } from "@ant-design/icons";
import adminApi from "../../../api/adminApi.js";
import { removeVietnameseTones } from "../../../utils/stringUtils.js";

const { Search } = Input;
const { Option } = Select;

function UserManagementPage() {
  const [messageApi, contextHolder] = message.useMessage();
  const [users, setUsers] = useState([]);
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [editingUser, setEditingUser] = useState(null);
  const [searchKeyword, setSearchKeyword] = useState("");
  const [roleFilter, setRoleFilter] = useState("all");
  const [loading, setLoading] = useState(false);
  const [form] = Form.useForm();

  const fetchUsers = async () => {
    try {
      setLoading(true);
      const res = await adminApi.getAllUsers();
      setUsers(res.data || []);
    } catch (err) {
      console.error(err);
      messageApi.error("Không thể tải danh sách người dùng");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  const openAddModal = () => {
    setEditingUser(null);
    form.resetFields();
    setIsModalVisible(true);
  };

  const openEditModal = (user) => {
    setEditingUser(user);
    form.setFieldsValue(user);
    setIsModalVisible(true);
  };

  const handleDelete = async (userId) => {
    try {
      await adminApi.deleteUser(userId);
      setUsers(users.filter((user) => user.id !== userId));
      messageApi.success("Xóa tài khoản thành công");
    } catch (err) {
      console.error(err);
      messageApi.error("Không thể xóa tài khoản");
    }
  };

  const handleSubmit = async (values) => {
    try {
      if (editingUser) {
        await adminApi.updateUser(editingUser.id, values);
        messageApi.success("Cập nhật tài khoản thành công");
      } else {
        await adminApi.addUser(values);
        messageApi.success("Thêm tài khoản thành công");
      }
      fetchUsers();
      setIsModalVisible(false);
    } catch (err) {
      console.error(err);
      messageApi.error(err.response?.data?.detail || "Không thể lưu tài khoản");
    }
  };

  const filteredUsers = users.filter((user) => {
    const keyword = removeVietnameseTones(searchKeyword).toLowerCase();
    const username = removeVietnameseTones(user.username || "").toLowerCase();
    const fullname = removeVietnameseTones(user.fullname || "").toLowerCase();

    const matchesKeyword =
      username.includes(keyword) || fullname.includes(keyword);
    const matchesRole = roleFilter === "all" || user.role === roleFilter;

    return matchesKeyword && matchesRole;
  });

  const columns = [
    { title: "ID", dataIndex: "id", key: "id", align: "center", width: 60 },
    { title: "Tên đăng nhập", dataIndex: "username", key: "username", align: "center" },
    { title: "Họ tên", dataIndex: "fullname", key: "fullname", align: "center" },
    { title: "Email", dataIndex: "email", key: "email", align: "center" },
    {
      title: "Vai trò",
      dataIndex: "role",
      key: "role",
      align: "center",
      render: (role) => {
        const roleMap = {
          admin: { label: "Quản trị", color: "red" },
          user: { label: "Người dùng", color: "blue" },
        };
        const { label, color } = roleMap[role] || { label: "Không rõ", color: "default" };
        return <Tag color={color}>{label}</Tag>;
      }
    },
    {
      title: "Thao tác",
      key: "actions",
      align: "center",
      width: 120,
      render: (_, record) => (
        <Space>
          <Tooltip title="Chỉnh sửa">
            <Button icon={<EditOutlined />} onClick={() => openEditModal(record)} />
          </Tooltip>
          <Tooltip title="Xóa">
            <Popconfirm
              title="Bạn có chắc muốn xóa tài khoản này?"
              onConfirm={() => handleDelete(record.id)}
              okText="Xóa"
              cancelText="Hủy"
            >
              <Button danger icon={<DeleteOutlined />} />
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
        title="Quản lý người dùng"
        extra={
          <Space>
            <Button icon={<ReloadOutlined />} onClick={fetchUsers}>Tải lại</Button>
            <Button type="primary" icon={<PlusOutlined />} onClick={openAddModal}>
              Thêm tài khoản
            </Button>
          </Space>
        }
      >
        <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 16 }}>
          <Select
            value={roleFilter}
            onChange={(value) => setRoleFilter(value)}
            style={{ width: 180 }}
          >
            <Option value="all">Tất cả vai trò</Option>
            <Option value="admin">Quản trị</Option>
            <Option value="user">Người dùng</Option>
          </Select>

          <Search
            placeholder="Tìm kiếm người dùng..."
            allowClear
            onChange={(e) => setSearchKeyword(e.target.value)}
            style={{ width: 300 }}
          />
        </div>

        <Table
          dataSource={filteredUsers}
          columns={columns}
          rowKey="id"
          bordered
          loading={loading}
          pagination={{ pageSize: 8 }}
          locale={{ emptyText: <Empty description="Không có người dùng" /> }}
        />
      </Card>

      <Modal
        title={editingUser ? "Chỉnh sửa tài khoản" : "Thêm tài khoản"}
        open={isModalVisible}
        onCancel={() => setIsModalVisible(false)}
        onOk={() => form.submit()}
        okText="Lưu"
        cancelText="Hủy"
      >
        <Form form={form} layout="vertical" onFinish={handleSubmit}>
          <Form.Item label="Tên đăng nhập" name="username" rules={[{ required: true }]}>
            <Input />
          </Form.Item>

          <Form.Item label="Tên đầy đủ" name="fullname" rules={[{ required: true }]}>
            <Input />
          </Form.Item>

          <Form.Item label="Email" name="email" rules={[{ required: true, type: "email" }]}>
            <Input />
          </Form.Item>

          <Form.Item
            label="Mật khẩu"
            name="password"
            rules={[{ required: true, min: 8, message: "Ít nhất 8 ký tự" }]}
          >
            <Input.Password />
          </Form.Item>

          <Form.Item label="Vai trò" name="role" rules={[{ required: true }]}>
            <Select>
              <Option value="admin">Quản trị</Option>
              <Option value="user">Người dùng</Option>
            </Select>
          </Form.Item>
        </Form>
      </Modal>
    </div>
  );
}

export default UserManagementPage;
