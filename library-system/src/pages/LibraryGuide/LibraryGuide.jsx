import React, { useEffect } from 'react';
import { Row, Col, Typography, Image, Card } from 'antd';
import AOS from 'aos';
import 'aos/dist/aos.css';

const { Title, Paragraph } = Typography;

const steps = [
    {
        title: 'Bước 1: Tìm kiếm tài liệu',
        description:
            'Sử dụng thanh tìm kiếm trên trang chủ để nhập tên sách, tác giả hoặc từ khóa liên quan. Có thể lọc theo loại tài liệu, năm xuất bản hoặc ngôn ngữ.',
        image:
            '/LibraryGuideImage/Buoc1.png',
        aos: 'fade-right',
    },
    {
        title: 'Bước 2: Gửi yêu cầu mượn sách',
        description:
            'Sau khi tìm thấy sách phù hợp, bạn nhấn vào nút "Mượn sách". Hệ thống sẽ gửi yêu cầu tới quản trị viên để xác nhận.',
        image:
            '/LibraryGuideImage/Buoc2.png',
        aos: 'fade-left',
    },
    {
        title: 'Bước 3: Chờ xác nhận từ quản trị viên',
        description:
            'Yêu cầu của bạn sẽ được quản trị viên xử lý. Thời gian xác nhận thường trong vòng 24h. Bạn sẽ nhận được thông báo khi được chấp thuận.',
        image:
            '/LibraryGuideImage/Buoc3.png',
        aos: 'fade-right',
    },
    {
        title: 'Bước 4: Xem trạng thái mượn sách',
        description:
            'Bạn có thể kiểm tra trạng thái mượn sách tại trang "Tài liệu đã mượn". Ở đây sẽ hiển thị sách đang chờ, đang mượn, hoặc đã trả.',
        image:
            '/LibraryGuideImage/Buoc4.png',
        aos: 'fade-left',
    },
    {
        title: 'Tính năng: Sách yêu thích',
        description:
            'Bạn có thể thêm sách vào danh sách yêu thích để dễ dàng tìm lại sau này. Nhấn vào biểu tượng "❤️" trên mỗi cuốn sách.',
        image:
            '/LibraryGuideImage/yeu_thich.png',
        aos: 'fade-right',
    },
    {
        title: 'Tính năng: Quản lý tài khoản',
        description:
            'Tại mục "Thông tin cá nhân", bạn có thể xem thông tin cá nhân, đổi thông tin cá nhân và đổi mật khẩu.',
        image:
            '/LibraryGuideImage/tai_khoan.png',
        aos: 'fade-left',
    },
];

const LibraryGuide = () => {
    useEffect(() => {
        AOS.init({
            duration: 1000,
            once: true,
        });
    }, []);

    const backgroundColors = [
        'rgba(12, 0, 147, 0.1)', 
        'rgba(9, 0, 104, 0.1)', 
        'rgba(3, 0, 41, 0.1)', 
        'rgba(19, 0, 231, 0.1)', 
        'rgba(16, 10, 81, 0.1)', 
        'rgba(12, 8, 53, 0.1)', 
    ];

    return (
        <div style={{ padding: "24px" }}>
            <Card
                title={
                    <span style={{
                        fontSize: 30,
                        fontStyle: "italic",
                        padding: "20px",
                        borderRadius: "30px"
                    }}
                    >
                        Hướng Dẫn Sử Dụng Website Thư Viện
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
                {steps.map((step, index) => (
                    <div
                        key={index}
                        style={{
                            backgroundColor: backgroundColors[index % backgroundColors.length],
                            padding: '40px 20px',
                            borderRadius: 12,
                            marginBottom: 12,
                        }}
                    >
                        <Row gutter={[32, 32]} align="middle">
                            {index % 2 === 0 ? (
                                <>
                                    <Col
                                        xs={24}
                                        md={8}
                                        data-aos="fade-right"
                                    >
                                        <Title level={4}>{step.title}</Title>
                                        <Paragraph>{step.description}</Paragraph>
                                    </Col>
                                    <Col
                                        xs={24}
                                        md={16}
                                        data-aos="fade-left"
                                    >
                                        <Image
                                            src={step.image}
                                            alt={step.title}
                                            width="100%"
                                            preview={false}
                                            style={{ borderRadius: 8 }}
                                        />
                                    </Col>
                                </>
                            ) : (
                                <>
                                    <Col
                                        xs={24}
                                        md={16}
                                        data-aos="fade-right"
                                    >
                                        <Image
                                            src={step.image}
                                            alt={step.title}
                                            width="100%"
                                            preview={false}
                                            style={{ borderRadius: 8 }}
                                        />
                                    </Col>
                                    <Col
                                        xs={24}
                                        md={8}
                                        data-aos="fade-left"
                                    >
                                        <Title level={4}>{step.title}</Title>
                                        <Paragraph>{step.description}</Paragraph>
                                    </Col>
                                </>
                            )}
                        </Row>
                    </div>
                ))}
            </Card>
        </div>
    );
};

export default LibraryGuide;
