const Notifications = [
    {
        id: 1,
        title: "Sách quá hạn",
        description: "Bạn cần trả sách 'Toán nâng cao' trước ngày 15/9.",
        time: "5 phút trước",
        sendTime: "2025-09-27T14:55:00Z",
        sender: "Thư viện Trung tâm",
        receiver: "student",
        read: false,
    },
    {
        id: 2,
        title: "Tài khoản được cập nhật",
        description: "Thông tin cá nhân của bạn đã được cập nhật.",
        time: "1 giờ trước",
        sendTime: "2025-09-27T14:00:00Z",
        sender: "Hệ thống",
        receiver: "student",
        read: true,
    },
    {
        id: 3,
        title: "Sách mới",
        description: "Thư viện vừa cập nhật sách 'Vật lý hiện đại'.",
        time: "Hôm qua",
        sendTime: "2025-09-26T09:30:00Z",
        sender: "Thư viện Trung tâm",
        receiver: "all",
        read: false,
    },
];

export default Notifications;
