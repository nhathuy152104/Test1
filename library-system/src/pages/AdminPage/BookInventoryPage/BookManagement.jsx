import React, { useState } from "react";
import {
  Table,
  Button,
  Modal,
  Form,
  Input,
  Space,
  Spin,
  Popconfirm,
  Select,
  Empty,
  Tooltip,
  Tag,
} from "antd";
import { PlusOutlined, EditOutlined, DeleteOutlined } from "@ant-design/icons";
import "./BookManagement.css";
import { removeVietnameseTones } from "../../../utils/stringUtils";
import adminApi from "../../../api/adminApi";

const { Search } = Input;
const { Option } = Select;

function BookManagement({ books, setBooks, messageApi, genres, loading }) {
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [editingBook, setEditingBook] = useState(null);
  const [searchKeyword, setSearchKeyword] = useState("");
  const [genreFilter, setGenreFilter] = useState(null);
  const [previewImage, setPreviewImage] = useState(null);
  const [submitting, setSubmitting] = useState(false);

  const [form] = Form.useForm();

  const openAddModal = () => {
    setEditingBook(null);
    setPreviewImage(null);
    form.resetFields();
    setIsModalVisible(true);
  };

  const openEditModal = (book) => {
    setEditingBook(book);

    // ✅ Gán sẵn các giá trị cũ vào form, bao gồm link ảnh thật
    form.setFieldsValue({
      title: book.title,
      author: book.author,
      genre: book.genre,
      publishedYear: book.year,
      quantity: book.quantity,
      coverurl: book.coverurl || book.coverUrl || "", // ← link ảnh hiện tại
    });

    // ✅ Hiển thị ảnh xem trước ngay
    setPreviewImage(book.coverurl || book.coverUrl || "");

    setIsModalVisible(true);
  };


  const handleDelete = async (id) => {
    try {
      await adminApi.deleteBook(id);
      setBooks(books.filter((book) => book.id !== id));
      messageApi.success("Xóa sách thành công");
    } catch (error) {
      console.error(error);
      messageApi.error("Không thể xóa sách. Có thể sách đang được mượn.");
    }
  };

  const handleSubmit = async (values) => {
    setSubmitting(true);
    const bookData = {
        title: values.title,
        author: values.author,
        genre: values.genre,
        year: Number(values.publishedYear || values.year),
        quantity: Number(values.quantity),
        coverurl: previewImage || editingBook?.coverUrl || "",
    };

    try {
      if (editingBook) {
        // Optional: connect this to your PUT endpoint when ready
        await adminApi.updateBook(editingBook.id, bookData);
        setBooks(
          books.map((b) =>
            b.id === editingBook.id ? { ...b, ...bookData } : b
          )
        );
        messageApi.success("Cập nhật sách thành công");
      } else {
        const res = await adminApi.addBook(bookData);
        if (res.success) {
          // You can also get the newly added book from backend if it returns it
          const newBook = {
            id: res.book?.id || Date.now(), // fallback in case backend doesn’t return id
            ...bookData,
          };
          setBooks([...books, newBook]);
          messageApi.success("Thêm sách thành công");
        } else {
          messageApi.error(res.message || "Không thể thêm sách");
        }
      }
      setIsModalVisible(false);
    } catch (error) {
      console.error("Add/Update error:", error);
      messageApi.error("Đã xảy ra lỗi khi lưu sách.");
    } finally {
      setSubmitting(false);
    }
  };

  // Lọc dữ liệu theo từ khoá
  const filteredBooks = books.filter((book) => {
    const keyword = removeVietnameseTones(searchKeyword).toLowerCase();
    const title = removeVietnameseTones(book.title).toLowerCase();
    const id = removeVietnameseTones(String(book.id)).toLowerCase();
    const author = removeVietnameseTones(book.author).toLowerCase();

    const matchesKeyword =
      title.includes(keyword) || id.includes(keyword) || author.includes(keyword);

    const matchesGenre = genreFilter ? book.genre === genreFilter : true;

    return matchesKeyword && matchesGenre;
  });

  const columns = [
    {
      title: "Mã sách",
      dataIndex: "id",
      key: "id",
      width: 100,
      align: "center",
    },
    {
      title: "Hình ảnh",
      dataIndex: "coverUrl",
      key: "coverUrl",
      width: 120,
      align: "center",
      render: (coverUrl) => (
        <img
          src={coverUrl}
          alt="book"
          style={{
            width: 60,
            height: 60,
            objectFit: "cover",
            borderRadius: 8,
          }}
        />
      ),
    },
    {
      title: "Tên sách",
      dataIndex: "title",
      key: "title",
      width: 250,
      align: "center",
    },
    {
      title: "Tác giả",
      dataIndex: "author",
      key: "author",
      width: 200,
      align: "center",
    },
    {
      title: "Thể loại",
      dataIndex: "genre",
      key: "genre",
      width: 150,
      align: "center",
      render: (genre) => <Tag color="blue">{genre}</Tag>,
    },
    {
      title: "Năm sáng tác",
      dataIndex: "year",
      key: "year",
      width: 120,
      align: "center",
    },
    {
      title: "Mô tả",
      dataIndex: "description",
      key: "description",
      width: 300,
      align: "center",
      render: (text) => text || "—",
    },
    {
      title: "Thao tác",
      key: "actions",
      width: 120,
      fixed: "right",
      align: "center",
      render: (_, record) => (
        <Space>
          <Tooltip title="Chỉnh sửa">
            <Button
              icon={<EditOutlined />}
              onClick={() => openEditModal(record)}
            />
          </Tooltip>
          <Tooltip title="Xóa">
            <Popconfirm
              title="Bạn có chắc muốn xóa sách này?"
              onConfirm={() => handleDelete(record.id)}
              okText="Xóa"
              cancelText="Hủy"
            >
              <Button icon={<DeleteOutlined />} danger />
            </Popconfirm>
          </Tooltip>
        </Space>
      ),
    },
  ];

  return (
    <div>
      <div
        style={{
          display: "flex",
          justifyContent: "flex-end",
          alignItems: "center",
          gap: 12,
          marginBottom: 16,
        }}
      >
        <Select
          value={genreFilter}
          onChange={(value) => setGenreFilter(value)}
          placeholder="Lọc theo thể loại"
          style={{ width: 160 }}
          allowClear
        >
          {genres.map((g) => (
            <Option key={g.id} value={g.id}>
              {g.name}
            </Option>
          ))}
        </Select>

        <Search
          placeholder="Tìm kiếm sách..."
          allowClear
          onChange={(e) => setSearchKeyword(e.target.value)}
          style={{ width: 300 }}
        />

        <Button
          type="primary"
          icon={<PlusOutlined />}
          onClick={openAddModal}
          style={{ fontSize: 16 }}
        >
          Thêm sách
        </Button>
      </div>

      <Spin spinning={loading}>
        <Table
          dataSource={filteredBooks}
          columns={columns}
          rowKey="id"
          pagination={false}
          bordered
          scroll={{ x: 1200 }}
          locale={{ emptyText: <Empty description="Chưa có dữ liệu sách" /> }}
        />
      </Spin>

      <Modal
        title={
          <span style={{ fontSize: 20 }}>
            {editingBook ? "Chỉnh sửa sách" : "Thêm sách"}
          </span>
        }
        open={isModalVisible}
        onCancel={() => setIsModalVisible(false)}
        onOk={() => form.submit()}
        okText="Lưu"
        cancelText="Hủy"
        okButtonProps={{ style: { fontSize: 16 }, loading: submitting }}
        cancelButtonProps={{ style: { fontSize: 16 } }}
      >
        <Form form={form} layout="vertical" onFinish={handleSubmit}>
            <Form.Item
                label={<span style={{ fontSize: 16 }}>Link ảnh bìa (URL)</span>}
                name="coverurl"
                rules={[{ required: true, message: "Vui lòng nhập link ảnh bìa" }]}
            >
                <Input
                value={previewImage} // ✅ hiển thị sẵn link ảnh hiện tại
                onChange={(e) => setPreviewImage(e.target.value)}
                style={{ fontSize: 15 }}
                />
            </Form.Item>

            {previewImage && (
                <div style={{ marginTop: 12, textAlign: "center" }}>
                <img
                    src={previewImage}
                    alt="preview"
                    style={{
                    maxWidth: "100%",
                    height: 120,
                    objectFit: "cover",
                    borderRadius: 8,
                    boxShadow: "0 0 3px rgba(0,0,0,0.3)"
                    }}
                />
                <div style={{ fontSize: 14, marginTop: 4, color: "#555" }}>Ảnh xem trước</div>
                </div>
            )}


          <Form.Item
            label="Tên sách"
            name="title"
            rules={[{ required: true, message: "Vui lòng nhập tên sách" }]}
          >
            <Input />
          </Form.Item>

          <Form.Item
            label="Tác giả"
            name="author"
            rules={[{ required: true, message: "Vui lòng nhập tên tác giả" }]}
          >
            <Input />
          </Form.Item>

          <Form.Item
            label="Thể loại"
            name="genre"
            rules={[{ required: true, message: "Vui lòng chọn thể loại" }]}
          >
            <Select placeholder="Chọn thể loại">
              {genres.map((g) => (
                <Option key={g.id} value={g.id}>
                  {g.name}
                </Option>
              ))}
            </Select>
          </Form.Item>
              
          <Form.Item
            label="Năm sáng tác"
            name="publishedYear"
            rules={[{ required: true, message: "Vui lòng nhập năm" }]}
          >
            <Input />
          </Form.Item>
            <Form.Item
                label="Số lượng"
                name="quantity"
                rules={[{ required: true, message: "Vui lòng nhập số lượng" }]}
                >
                <Input type="number" min={1} defaultValue={1} />
            </Form.Item>
        </Form>
      </Modal>
    </div>
  );
}

export default BookManagement;
