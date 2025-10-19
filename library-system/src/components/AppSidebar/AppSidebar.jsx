import React, { useState } from "react";
import { Layout, Menu, Modal, message } from "antd";
import {
    HomeOutlined,
    BookOutlined,
    BarChartOutlined,
    UserOutlined,
    LogoutOutlined,
    BellOutlined,
    SwapOutlined,
    TagsOutlined,
    MailOutlined,
} from "@ant-design/icons";
import { useNavigate, useLocation } from "react-router-dom";
import "./AppSidebar.css";

const { Sider } = Layout;

function AppSidebar({ collapsed, onCollapse }) {
    const navigate = useNavigate();
    const location = useLocation();

    const [messageApi, contextHolder] = message.useMessage();
    const [isLogoutModalOpen, setIsLogoutModalOpen] = useState(false);

    const handleMenuClick = ({ key }) => {
        if (key === "logout") {
            setIsLogoutModalOpen(true);
        } else {
            navigate(key);
        }
    };

    const handleLogout = () => {
        localStorage.setItem("isLoggedIn", "false");
        localStorage.removeItem("user");
        setIsLogoutModalOpen(false);
        messageApi.success("Đăng xuất thành công");

        setTimeout(() => {
            navigate("/login");
        }, 1000);
    };

    return (
        <Sider
            width={240}
            className="app-sidebar"
            collapsed={collapsed}
            onCollapse={onCollapse}
            breakpoint="lg"
            collapsedWidth={80}
        >
            {contextHolder}

            <div className="sidebar-logo">
                <h2 style={{ color: "white", textAlign: "center", margin: 0, padding: "16px 0" }}>
                    Admin Panel
                </h2>
            </div>
            <Menu
                theme="dark"
                mode="inline"
                selectedKeys={[location.pathname]}
                onClick={handleMenuClick}
                className="custom-sidebar-menu"
                items={[
                    {
                        key: "/",
                        icon: <HomeOutlined />,
                        label: "Trang chủ",
                    },
                    {
                        key: "/quan-ly-nguoi-dung",
                        icon: <UserOutlined />,
                        label: "Người dùng",
                    },
                    {
                        key: "/kho-sach",
                        icon: <BookOutlined />,
                        label: "Kho sách",
                    },
                    {
                        key: "/quan-ly-danh-muc",
                        icon: <TagsOutlined />,
                        label: "Danh mục sách",
                    },
                    {
                        key: "/quan-ly-muon-tra",
                        icon: <SwapOutlined />,
                        label: "Quản lý mượn trả",
                    },
                    {
                        key: "/thong-ke",
                        icon: <BarChartOutlined />,
                        label: "Thống kê",
                    },
                    {
                        key: "/quan-ly-thong-bao",
                        icon: <BellOutlined />,
                        label: "Thông báo",
                    },
                    {
                        key: "/lien-he-nguoi-dung",
                        icon: <MailOutlined />,
                        label: "Liên hệ người dùng",
                    },
                    {
                        key: "logout",
                        icon: <LogoutOutlined />,
                        danger: true,
                        label: "Đăng xuất",
                    },
                ]}
            />

            <Modal
                title="Xác nhận đăng xuất"
                open={isLogoutModalOpen}
                onOk={handleLogout}
                onCancel={() => setIsLogoutModalOpen(false)}
                okText="Đăng xuất"
                cancelText="Hủy"
                okType="danger"
                className="custom-logout-modal"
            >
                <p>Bạn có chắc chắn muốn đăng xuất không?</p>
            </Modal>
        </Sider>
    );
}

export default AppSidebar;
