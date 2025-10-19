import { useState, useEffect } from "react";
import {
    Space,
    Image,
    Badge,
    Tooltip,
    Avatar,
    Dropdown,
    message,
    Button,
    Typography,
    Row,
    Col,
    Drawer,
    Menu,
    Skeleton,
} from "antd";
import { useLocation, useNavigate } from "react-router-dom";
import {
    BellFilled, HomeOutlined, QuestionCircleOutlined, HeartOutlined,
    BookOutlined, AppstoreOutlined, MenuOutlined, HddOutlined
} from "@ant-design/icons";
import logo from "../../assets/logo.png";
import "./AppHeader.css";
import NotificationsPanel from "../NotificationsPanel/NotificationsPanel.jsx";
import Notifications from "../../mock/notification.js";
import useAllGenres from "../../hooks/useAllGenres.js";

const { Text } = Typography;

function AppHeader() {
    const [messageApi, contextHolder] = message.useMessage();
    const [openDrawer, setOpenDrawer] = useState(false);
    const [notifications, setNotifications] = useState(Notifications);
    const [openMenuDrawer, setOpenMenuDrawer] = useState(false);

    const { allGenres, loading: loadingGenre } = useAllGenres(messageApi);

    const [isMobile, setIsMobile] = useState(window.innerWidth < 801);
    useEffect(() => {
        const handleResize = () => setIsMobile(window.innerWidth < 801);
        window.addEventListener('resize', handleResize);
        return () => window.removeEventListener('resize', handleResize);
    }, []);

    const [isScrolled, setIsScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            if (window.scrollY > 50) {
                setIsScrolled(true);
            } else {
                setIsScrolled(false);
            }
        };

        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    const navigate = useNavigate();
    const location = useLocation();
    const currentPath = location.pathname;

    const handleLogout = () => {
        localStorage.setItem("isLoggedIn", "false");

        messageApi.success("Đăng xuất thành công!");

        setTimeout(() => {
            navigate("/login");
        }, 500);
    };

    const userStr = localStorage.getItem("user");
    const user = JSON.parse(userStr);

    const showDrawer = () => {
        setOpenDrawer(true);
    };
    const onClose = () => {
        setOpenDrawer(false);
    };

    const showMenuDrawer = () => setOpenMenuDrawer(true);
    const closeMenuDrawer = () => setOpenMenuDrawer(false);

    const markAsRead = (id) => {
        setNotifications((prev) =>
            prev.map((item) =>
                item.id === id ? { ...item, read: true } : item
            )
        );
    };

    const unreadCount = notifications.filter((n) => !n.read).length;

    const developedPages = new Set([
        "/",
        "/thong-tin-ca-nhan",
        "/lien-he",
        "/sach-yeu-thich",
        "/muon-sach",
        "/tu-sach",
    ]);

    const handleNavigate = (path) => {
        const basePath = path.split("?")[0];

        if (developedPages.has(basePath)) {
            navigate(path);
        } else {
            messageApi.info("Tính năng đang được phát triển");
        }
    };

    const items = allGenres.map((genre) => ({
        key: genre.slug,
        label: genre.name,
        onClick: () => {
            navigate(`/the-loai/${genre.slug}`);
            closeMenuDrawer?.();
        },
    }));

    const menuItems = [
        {
            key: "profile",
            label: "Thông tin cá nhân",
            onClick: () => navigate("/thong-tin-ca-nhan"),
        },
        {
            key: "logout",
            label: "Đăng xuất",
            danger: true,
            onClick: () => {
                handleLogout();
            },
        },
    ];

    const infoMenu = (
        <Menu
            onClick={({ key }) => navigate(key)}
            items={[
                { key: "/huong-dan", label: "Hướng dẫn" },
                { key: "/lien-he", label: "Liên hệ" },
            ]}
        />
    );

    if (loadingGenre) {
        return (
            <div className="AppHeader skeleton-header" style={{ padding: 16, display: "flex", alignItems: "center", gap: 16 }}>
                <Skeleton.Avatar active size={58} shape="square" />

                <Skeleton.Input active size="small" style={{ width: 200 }} />

                <div style={{ flexGrow: 1, display: "flex", gap: 12 }}>
                    <Skeleton.Button active size="small" style={{ width: 80, height: 32 }} />
                    <Skeleton.Button active size="small" style={{ width: 80, height: 32 }} />
                    <Skeleton.Button active size="small" style={{ width: 100, height: 32 }} />
                    <Skeleton.Button active size="small" style={{ width: 80, height: 32 }} />
                    <Skeleton.Button active size="small" style={{ width: 80, height: 32 }} />
                </div>

                <Skeleton.Avatar active size={40} />
                <Skeleton.Input active size="small" style={{ width: 100 }} />
            </div>
        );
    }

    return (
        <>
            {contextHolder}

            <div className={`AppHeader ${isScrolled ? "light" : ""}`}>
                <div style={{ cursor: "pointer" }} onClick={() => navigate("/")}>
                    <Row align="middle" gutter={16}>
                        <Col>
                            <Image
                                src={logo}
                                preview={false}
                                width={58}
                                height={58}
                                alt="Logo"
                                style={{ objectFit: "cover" }}
                            />
                        </Col>
                        <Col>
                            <div style={{ lineHeight: 1.2 }}>
                                <Text strong className="library-name" style={{ fontSize: 18, display: "block" }}>
                                    Trường Trung học Phổ thông A
                                </Text>
                                <Text className="system-name" type="secondary" style={{ fontSize: 14 }}>
                                    Hệ thống quản trị thư viện số
                                </Text>
                            </div>
                        </Col>
                    </Row>
                </div>

                <div className="header-center">
                    <Button
                        type="text"
                        icon={<HomeOutlined style={{ fontSize: 15 }} />}
                        onClick={() => navigate("/")}
                        className={`header-center-button ${currentPath === '/' ? 'active-button' : ''}`}
                    >
                        Trang chủ
                    </Button>

                    <Button
                        type="text"
                        icon={<HddOutlined style={{ fontSize: 15 }} />}
                        onClick={() => navigate("/tu-sach")}
                        className={`header-center-button ${currentPath === '/tu-sach' ? 'active-button' : ''}`}
                    >
                        Tủ sách
                    </Button>

                    <Dropdown
                        trigger={["hover"]}
                        menu={{ items }}
                    >
                        <span
                            className={`header-dropdown-button ${currentPath.includes('/the-loai') ? 'active-button' : ''}`}
                            style={{ cursor: "pointer", display: "inline-flex", alignItems: "center" }}
                        >
                            <AppstoreOutlined style={{ fontSize: 15, marginRight: 6 }} />
                            Thể loại
                        </span>
                    </Dropdown>

                    <Button
                        type="text"
                        icon={<HeartOutlined style={{ fontSize: 15 }} />}
                        onClick={() => navigate("/sach-yeu-thich")}
                        className={`header-center-button ${currentPath === '/sach-yeu-thich' ? 'active-button' : ''}`}
                    >
                        Yêu thích
                    </Button>

                    <Button
                        type="text"
                        icon={<BookOutlined style={{ fontSize: 15 }} />}
                        onClick={() => navigate("/sach-da-muon")}
                        className={`header-center-button ${currentPath === '/sach-da-muon' ? 'active-button' : ''}`}
                    >
                        Mượn sách
                    </Button>
                </div>

                <div className="header-right">
                    <MenuOutlined className="header-hamburger" onClick={showMenuDrawer} />

                    <Dropdown overlay={infoMenu} trigger={['click']}>
                        <QuestionCircleOutlined
                            style={{ fontSize: 18, color: "white", cursor: "pointer", marginRight: 6 }}
                            title="Thông tin"
                        />
                    </Dropdown>

                    <Tooltip title="Thông báo" style={{ margin: "0 12px" }}>
                        <Badge count={unreadCount} size="small" offset={[0, 0]}>
                            <div onClick={showDrawer}>
                                <BellFilled style={{ color: 'white', fontSize: 18, cursor: "pointer" }} />
                            </div>
                        </Badge>
                    </Tooltip>

                    <Dropdown
                        menu={{ items: menuItems }}
                        placement="bottomRight"
                        trigger={["click"]}
                        overlayClassName="custom-dropdown"
                    >
                        <Space className="user-avatar">
                            <Avatar size="medium" src={user.avatarUrl} />
                            <Text className="user-name" style={{ fontSize: 16 }}>{`${user.lastName} ${user.firstName}`}</Text>
                        </Space>
                    </Dropdown>
                </div>

                <Drawer title="Thông báo" onClose={onClose} open={openDrawer}>
                    <NotificationsPanel notifications={notifications} markAsRead={markAsRead} unreadCount={unreadCount} />
                </Drawer>
            </div>

            {isMobile && (
                <Drawer
                    title="Menu"
                    placement="left"
                    onClose={closeMenuDrawer}
                    open={openMenuDrawer}
                >
                    <Button
                        type="text"
                        icon={<HomeOutlined />}
                        className="drawer-menu-button"
                        block
                        onClick={() => {
                            navigate("/");
                            closeMenuDrawer();
                        }}
                    >
                        Trang chủ
                    </Button>

                    <Button
                        type="text"
                        icon={<HddOutlined />}
                        className="drawer-menu-button"
                        block
                        onClick={() => {
                            navigate("/tu-sach");
                            closeMenuDrawer();
                        }}
                    >
                        Tủ sách
                    </Button>

                    <Dropdown
                        trigger={["hover"]}
                        menu={{ items }}
                    >
                        <Button
                            type="text"
                            className="drawer-menu-button"
                            icon={<AppstoreOutlined />}
                            block
                        >
                            Thể loại
                        </Button>
                    </Dropdown>

                    <Button
                        type="text"
                        icon={<HeartOutlined />}
                        className="drawer-menu-button"
                        block
                        onClick={() => {
                            handleNavigate("/sach-yeu-thich");
                            closeMenuDrawer();
                        }}
                    >
                        Yêu thích
                    </Button>

                    <Button
                        type="text"
                        icon={<BookOutlined />}
                        className="drawer-menu-button"
                        block
                        onClick={() => {
                            handleNavigate("/sach-da-muon");
                            closeMenuDrawer();
                        }}
                    >
                        Mượn sách
                    </Button>
                </Drawer >
            )
            }
        </>
    );
}

export default AppHeader;
