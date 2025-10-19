import { Form, Input, Button, Typography, message, Col, Row, Card } from "antd";
import "./ContactPage.css";

const { Title, Paragraph } = Typography;
const { TextArea } = Input;

function ContactPage() {
    const { form } = Form.useForm();
    const [messageApi, contextHolder] = message.useMessage();

    const onFinish = () => {
        // Giả lập gửi form (ví dụ gọi API)
        setTimeout(() => {
            messageApi.success("Gửi liên hệ thành công! Chúng tôi sẽ phản hồi sớm nhất.");
            form.resetFields();
        }, 1000);
    };

    const onFinishFailed = () => {
        messageApi.error("Vui lòng điền đầy đủ thông tin hợp lệ.");
    };

    return (
        <>
            {contextHolder}

            <Row justify="center" style={{ padding: 24 }}>
                <Col xs={24} sm={20} md={16} lg={12}>
                    <Card style={{ backgroundColor: "rgb(30, 140, 195)", color: "#e0e7ff" }}>
                        <Title level={2} style={{ textAlign: "center", color: "#e0e7ff" }}>
                            Liên hệ với thư viện
                        </Title>

                        <Paragraph style={{ color: "#e0e7ff" }}>
                            Nếu bạn có câu hỏi hoặc cần hỗ trợ, vui lòng điền thông tin bên dưới và gửi cho chúng tôi.
                        </Paragraph>

                        <Form
                            form={form}
                            layout="vertical"
                            onFinish={onFinish}
                            onFinishFailed={onFinishFailed}
                        >
                            <Form.Item
                                label="Họ và tên"
                                name="fullName"
                                rules={[{ required: true, message: "Vui lòng nhập họ và tên" }]}
                                className="custom-label"
                            >
                                <Input placeholder="Nhập họ và tên" />
                            </Form.Item>

                            <Form.Item
                                label="Email"
                                name="email"
                                rules={[
                                    { required: true, message: "Vui lòng nhập email" },
                                    { type: "email", message: "Email không hợp lệ" },
                                ]}
                                className="custom-label"
                            >
                                <Input placeholder="Nhập email" />
                            </Form.Item>

                            <Form.Item
                                label="Tiêu đề"
                                name="subject"
                                rules={[{ required: true, message: "Vui lòng nhập tiêu đề" }]}
                                className="custom-label"
                            >
                                <Input placeholder="Tiêu đề liên hệ" />
                            </Form.Item>

                            <Form.Item
                                label="Nội dung"
                                name="message"
                                rules={[{ required: true, message: "Vui lòng nhập nội dung" }]}
                                className="custom-label"
                            >
                                <TextArea rows={4} placeholder="Nội dung câu hỏi hoặc góp ý" />
                            </Form.Item>

                            <Form.Item>
                                <Button type="primary" htmlType="submit" style={{ width: 120, height: 40 }} block>
                                    <div style={{ fontSize: 17 }}>Gửi liên hệ</div>
                                </Button>
                            </Form.Item>
                        </Form>

                        <div style={{ marginTop: 24 }}>
                            <Title level={4} style={{ color: "#e0e7ff" }}>Thông tin liên hệ</Title>
                            <p style={{ margin: 0 }}>Điện thoại: 0123 456 789</p>
                            <p style={{ margin: 0 }}>Email: support@thuvien.edu.vn</p>
                        </div>
                    </Card>
                </Col>
            </Row>
        </>
    )
}

export default ContactPage;