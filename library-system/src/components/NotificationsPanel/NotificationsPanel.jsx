import { useState, useMemo } from "react";
import { List, Typography, Badge, Button, Space, Modal } from "antd";
import "./NotificationsPanel.css";
const { Text } = Typography;

function NotificationsPanel({ notifications, markAsRead, unreadCount }) {
    const [isModalVisible, setIsModalVisible] = useState(false);
    const [selectedNotification, setSelectedNotification] = useState(null);
    const [filter, setFilter] = useState("all");

    const handleItemClick = (notification) => {
        markAsRead(notification.id);
        setSelectedNotification(notification);
        setIsModalVisible(true);
    };

    const handleCloseModal = () => {
        setIsModalVisible(false);
        setSelectedNotification(null);
    };

    const filteredNotifications = useMemo(() => {
        return notifications.filter(noti => {
            if (filter === 'read') {
                return noti.read === true;
            }

            if (filter === 'unread') {
                return noti.read === false;
            }

            return true;
        })
    }, [filter, notifications]);

    return (
        <div className="notifications-panel">
            <div className="notifications-header">
                <Text style={{ fontSize: 18 }} strong>Thông báo</Text>
                {unreadCount > 0 && (
                    <Badge count={unreadCount} overflowCount={99} />
                )}
            </div>

            <Button.Group style={{ marginBottom: 8, justifyContent: "center", display: "flex" }}>
                <Button
                    type={filter === 'all' ? 'primary' : 'default'}
                    onClick={() => setFilter('all')}
                >
                    Tất cả
                </Button>
                <Button
                    type={filter === 'unread' ? 'primary' : 'default'}
                    onClick={() => setFilter('unread')}
                >
                    Chưa đọc
                </Button>
                <Button
                    type={filter === 'read' ? 'primary' : 'default'}
                    onClick={() => setFilter('read')}
                >
                    Đã đọc
                </Button>
            </Button.Group>

            <List
                className="notifications-list"
                dataSource={filteredNotifications}
                locale={{ emptyText: "Không có thông báo nào" }}
                renderItem={(item) => (
                    <List.Item
                        className={`notification-item ${item.read ? "read" : "unread"
                            }`}
                        onClick={() => handleItemClick(item)}
                    >
                        <List.Item.Meta
                            title={
                                <Space>
                                    {!item.read && (
                                        <Badge
                                            status="processing"
                                            color="blue"
                                        />
                                    )}
                                    <Text strong>{item.title}</Text>
                                </Space>
                            }
                            description={
                                <>
                                    <div>{item.description}</div>
                                    <Text type="secondary" style={{ fontSize: 12 }}>
                                        {item.time}
                                    </Text>
                                </>
                            }
                        />
                    </List.Item>
                )}
            />

            <Modal
                open={isModalVisible}
                onCancel={handleCloseModal}
                onOk={handleCloseModal}
                title={selectedNotification?.title}
                okText="Đóng"
                cancelButtonProps={{ style: { display: 'none' } }}
            >
                <p>{selectedNotification?.description}</p>
                <Text type="secondary">{selectedNotification?.time}</Text>
            </Modal>
        </div>
    );
}

export default NotificationsPanel;