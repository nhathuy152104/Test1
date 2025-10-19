import React from "react";
import { Modal, Row, Col, Typography, Tag, Button } from "antd";

const { Title, Text, Paragraph } = Typography;

function BorrowModal({ open, onClose, book, onBorrow }) {
    if (!book) return null;

    const statusTag = () => {
        if (book.total === 0) return <Tag color="default">Chưa nhập kho</Tag>;
        if (book.remaining === 0) return <Tag color="red">Hết sách</Tag>;
        return <Tag color="green">Còn {book.remaining}/{book.total}</Tag>;
    };

    return (
        <Modal
            className="custom-modal"
            open={open}
            title={<div style={{ fontSize: "20px" }}>Chi tiết mượn sách</div>}
            onCancel={onClose}
            footer={null}
            centered
        >
            <div style={{ backgroundColor: "rgba(0, 80, 156, 0.2)", padding: 12, borderRadius: 4 }}>
                <Row gutter={16}>
                    <Col span={10}>
                        <img
                            src={book.coverUrl}
                            alt={book.title}
                            style={{ width: "100%", height: "auto", maxHeight: "400px", borderRadius: 8 }}
                        />
                    </Col>
                    <Col span={14}>
                        <Title level={4} style={{ marginBottom: 8 }}>{book.title}</Title>
                        <Text strong>Tác giả:</Text> <Text>{book.author}</Text><br />
                        <Text strong>Năm xuất bản:</Text> <Text>{book.publishedYear}</Text><br />
                        <Text strong>Trạng thái:</Text> {statusTag()}
                        <Paragraph style={{ marginTop: 12 }}>{book.description}</Paragraph>
                        <Button
                            type="primary"
                            disabled={book.remaining === 0}
                            onClick={() => {
                                onBorrow(book);
                                onClose();
                            }}
                            style={{ width: "120px", height: "40px" }}
                        >
                            <Text strong style={{ color: "white" }}>Mượn sách</Text>
                        </Button>
                    </Col>
                </Row>
            </div>
        </Modal>
    );
}

export default BorrowModal;