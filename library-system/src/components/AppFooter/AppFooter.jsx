import { Space, Image, Row, Col, Divider, Typography } from "antd";
import "./AppFooter.css";

const { Text, Title } = Typography;

function AppFooter() {

    return (
        <div className="AppFooter">
            <div className="footer-content">
                <Space direction="horizontal" align="center">
                    <Title level={5} className="library-title" style={{ margin: "0" }}>
                        THƯ VIỆN SỐ TRƯỜNG TRUNG HỌC PHỔ THÔNG A
                    </Title>
                </Space>

                <Divider className="footer-divider" />

                <Row gutter={[32, 16]}>
                    <Col xs={24} sm={12} lg={8}>
                        <Text className="library-info" strong>Địa chỉ</Text>
                        <div>Km10, Đường Nguyễn Trãi, Q. Hà Đông, Hà Nội</div>
                    </Col>

                    <Col xs={24} sm={12} lg={6}>
                        <Text className="library-info" strong>Số điện thoại liên hệ</Text>
                        <div>024 6666 8888</div>
                    </Col>

                    <Col xs={24} sm={12} lg={5}>
                        <Text className="library-info" strong>Email</Text>
                        <div>thuvienso@ptit.edu.vn</div>
                    </Col>

                    <Col xs={24} sm={12} lg={5}>
                        <Text className="library-info" strong>Giờ mở cửa</Text>
                        <div>7:30 - 17:00 (T2 - T7)</div>
                    </Col>
                </Row>

                <Divider className="footer-divider" />

                <div className="footer-copyright" style={{ textAlign: "center" }}>
                    <Text>
                        © Bản quyền 2025 • Website này thuộc nhóm 3 lập trình với Python
                    </Text>
                </div>
            </div>
        </div>
    );
}

export default AppFooter;
