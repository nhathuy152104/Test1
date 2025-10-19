import { useEffect, useState } from "react";
import {
    Card, Descriptions, Avatar, Typography, Button, message,
    Input,
    Form,
    Tabs,
    Upload,
} from "antd";
import { EditOutlined, SaveOutlined, UserOutlined, UploadOutlined } from "@ant-design/icons";
import "./ProfilePage.css";

const { Title } = Typography;

function ProfilePage() {
    const [messageApi, contextHolder] = message.useMessage();
    const [user, setUser] = useState(null);
    const [isEditing, setIsEditing] = useState(false);
    const [form] = Form.useForm();
    const [passwordForm] = Form.useForm();
    const [activeKey, setActiveKey] = useState("1");

    const onTabChange = (key) => {
        setActiveKey(key);
        setIsEditing(false);
    };

    useEffect(() => {
        const userStr = localStorage.getItem("user");
        if (userStr) {
            const parsedUser = JSON.parse(userStr);
            setUser(parsedUser);
            form.setFieldsValue(parsedUser);
        }
    }, [form]);

    const handleSave = async () => {
        try {
            const values = await form.validateFields();

            const updatedUser = {
                ...user,
                ...values,
            };
            setUser(updatedUser);

            localStorage.setItem("user", JSON.stringify(updatedUser));

            setIsEditing(false);
            messageApi.success("Cập nhật thông tin cá nhân thành công");
        } catch (error) {
            messageApi.error("Vui lòng điền đầy đủ thông tin hợp lệ");
        }
    };

    const handlePasswordChange = async () => {
        try {
            const { currentPassword, newPassword, confirmPassword } = await passwordForm.validateFields();

            if (newPassword !== confirmPassword) {
                return messageApi.error("Mật khẩu xác nhận không khớp!");
            }

            messageApi.success("Đổi mật khẩu thành công");
            passwordForm.resetFields();
        } catch {
            messageApi.error("Vui lòng nhập đầy đủ thông tin");
        }
    };

    const handleAvatarChange = (info) => {
        if (info.file.status === "done" || info.file.status === "uploading") {
            const avatarUrl = URL.createObjectURL(info.file.originFileObj);

            const updatedUser = { ...user, avatarUrl };
            setUser(updatedUser);

            localStorage.setItem("user", JSON.stringify(updatedUser));
            messageApi.success("Cập nhật ảnh đại diện thành công!");
        }
    };

    const renderGender = (gender) => {
        if (gender === "male") return "Nam";
        if (gender === "female") return "Nữ";
        return "Chưa cập nhật";
    };

    const initialValues = {
        fullName: user?.fullName || "",
        studentId: user?.studentId || "",
        className: user?.className || "",
        email: user?.email || "",
        phone: user?.phone || "",
        address: user?.address || "",
    };

    const tabs = user ? [
        {
            key: "1",
            label: "Thông tin cá nhân",
            children: (
                <div style={{ display: "flex", gap: 32 }}>
                    <div style={{
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        width: 150,
                        minHeight: 200
                    }}>
                        <Avatar
                            size={100}
                            src={user?.avatarUrl}
                            icon={<UserOutlined />}
                            alt="avatar"
                        />
                    </div>

                    <div style={{ flex: 1 }}>
                        <Form
                            form={form}
                            layout="vertical"
                            initialValues={initialValues}
                            style={{ marginTop: 0 }}
                        >
                            {isEditing ? (
                                <div>
                                    <Form.Item label="Họ và tên" style={{ marginBottom: 12 }}>
                                        <Input disabled value={user?.fullName || "Chưa cập nhật"} />
                                    </Form.Item>

                                    <Form.Item label="Mã học sinh" style={{ marginBottom: 12 }}>
                                        <Input disabled value={user?.studentId || "Chưa cập nhật"} />
                                    </Form.Item>

                                    <Form.Item label="Lớp" style={{ marginBottom: 12 }}>
                                        <Input disabled value={user?.className || "Chưa cập nhật"} />
                                    </Form.Item>

                                    <Form.Item label="Giới tính" style={{ marginBottom: 12 }}>
                                        <Input disabled value={user?.gender ? renderGender(user.gender) : "Chưa cập nhật"} />
                                    </Form.Item>

                                    <Form.Item
                                        label="Email"
                                        name="email"
                                        style={{ marginBottom: 12 }}
                                        rules={[{ type: "email", message: "Email không hợp lệ" }]}
                                    >
                                        <Input placeholder="Nhập email của bạn" />
                                    </Form.Item>

                                    <Form.Item label="Số điện thoại" name="phone" style={{ marginBottom: 12 }}>
                                        <Input placeholder="Nhập số điện thoại" />
                                    </Form.Item>

                                    <Form.Item label="Địa chỉ thường trú" name="address" style={{ marginBottom: 12 }}>
                                        <Input placeholder="Nhập địa chỉ thường trú" />
                                    </Form.Item>
                                </div>
                            ) : (
                                <Descriptions
                                    column={1}
                                    bordered
                                    size="middle"
                                    style={{ marginTop: 16 }}
                                    labelStyle={{ fontWeight: 500, width: 140 }}
                                    contentStyle={{ textAlign: "left" }}
                                >
                                    <Descriptions.Item label="Họ và tên">
                                        {user.fullName || "Chưa cập nhật"}
                                    </Descriptions.Item>

                                    <Descriptions.Item label="Mã học sinh">
                                        {user.studentId || "Chưa cập nhật"}
                                    </Descriptions.Item>

                                    <Descriptions.Item label="Lớp">
                                        {user.className || "Chưa cập nhật"}
                                    </Descriptions.Item>

                                    <Descriptions.Item label="Giới tính">
                                        {renderGender(user.gender)}
                                    </Descriptions.Item>

                                    <Descriptions.Item label="Email">
                                        {user.email || "Chưa cập nhật"}
                                    </Descriptions.Item>

                                    <Descriptions.Item label="Số điện thoại">
                                        {user.phone || "Chưa cập nhật"}
                                    </Descriptions.Item>

                                    <Descriptions.Item label="Địa chỉ">
                                        {user.address || "Chưa cập nhật"}
                                    </Descriptions.Item>
                                </Descriptions>
                            )}

                            {isEditing ? (
                                <div style={{ display: "flex", gap: 8, justifyContent: "center" }}>
                                    <Button
                                        onClick={() => {
                                            form.resetFields();
                                            setIsEditing(false);
                                        }}
                                    >
                                        Hủy
                                    </Button>
                                    <Button type="primary" icon={<SaveOutlined />} onClick={handleSave}>
                                        Lưu
                                    </Button>
                                </div>
                            ) : (
                                <Button
                                    icon={<EditOutlined />} onClick={() => setIsEditing(true)}
                                    type="primary"
                                    style={{ marginTop: 12 }}
                                >
                                    Chỉnh sửa
                                </Button>
                            )}
                        </Form>
                    </div>
                </div>
            ),
        },
        {
            key: "2",
            label: "Đổi ảnh đại diện",
            children: (
                <>
                    <Avatar
                        size={100}
                        src={user?.avatarUrl}
                        icon={<UserOutlined />}
                        alt="avatar"
                        style={{ marginBottom: 16, marginRight: 16 }}
                    />
                    {/* <Upload
                        showUploadList={false}
                        accept="image/*"
                        beforeUpload={() => false}
                        onChange={handleAvatarChange}
                    >
                        <Button icon={<UploadOutlined />} type="primary">Chọn ảnh mới</Button>
                    </Upload> */}

                    <Button
                        icon={<UploadOutlined />}
                        type="primary"
                        onClick={() => messageApi.info("Tính năng đang được phát triển")}
                    >
                        Chọn ảnh mới
                    </Button>
                </>
            ),
        },
        {
            key: "3",
            label: "Đổi mật khẩu",
            children: (
                <Form layout="vertical" form={passwordForm}>
                    <Form.Item
                        label="Mật khẩu hiện tại"
                        name="currentPassword"
                        rules={[{ required: true, message: "Vui lòng nhập mật khẩu hiện tại" }]}
                        style={{ marginBottom: 12 }}
                    >
                        <Input.Password placeholder="Nhập mật khẩu hiện tại của bạn" />
                    </Form.Item>

                    <Form.Item
                        label="Mật khẩu mới"
                        name="newPassword"
                        rules={[{ required: true, message: "Vui lòng nhập mật khẩu mới" }]}
                        style={{ marginBottom: 12 }}
                    >
                        <Input.Password placeholder="Nhập mật khẩu hiện mới của bạn" />
                    </Form.Item>

                    <Form.Item
                        label="Xác nhận mật khẩu mới"
                        name="confirmPassword"
                        dependencies={['newPassword']}
                        rules={[
                            { required: true, message: "Vui lòng xác nhận mật khẩu" },
                            ({ getFieldValue }) => ({
                                validator(_, value) {
                                    if (!value || getFieldValue('newPassword') === value) {
                                        return Promise.resolve();
                                    }
                                    return Promise.reject(new Error('Mật khẩu xác nhận không khớp!'));
                                },
                            }),
                        ]}
                    >
                        <Input.Password placeholder="Xác nhận lại mật khẩu mới của bạn" />
                    </Form.Item>

                    <Button type="primary" onClick={handlePasswordChange}>
                        Đổi mật khẩu
                    </Button>
                </Form>
            ),
        },
    ] : [];

    return (
        <>
            {contextHolder}

            {!user ? (
                <div style={{ textAlign: "center", marginTop: 48 }}>
                    <Title level={4}>Đang tải thông tin người dùng...</Title>
                </div>
            ) : (
                <div className="profile-page custom-text-color">
                    <Card title={<Title level={3}>Hồ sơ cá nhân</Title>} className="profile-card">
                        <Tabs items={tabs} activeKey={activeKey} onChange={onTabChange} />
                    </Card>
                </div>
            )}
        </>
    )
}

export default ProfilePage;