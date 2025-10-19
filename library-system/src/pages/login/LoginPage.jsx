import { useEffect, useState } from "react";
import { message, Form, Input, Button } from "antd";
import { useNavigate } from "react-router-dom";
import "./LoginPage.css";
import { useAuth } from "../../context/AuthContext";
import userApi from "../../api/userApi"; // ✅ import here

function LoginPage() {
  const [messageApi, contextHolder] = message.useMessage();
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();

  const navigate = useNavigate();

  useEffect(() => {
    const isLoggedIn = localStorage.getItem("isLoggedIn");
    if (isLoggedIn === "true") {
      navigate("/");
    }
  }, [navigate]);

  const handleSubmit = async (values) => {
    const { username, password } = values;

    if (!username || !password) {
      messageApi.error("Thiếu thông tin đăng nhập");
      return;
    }

    setLoading(true);
    try {
      // ✅ Use userApi instead of fetch
      const response = await userApi.login({ username, password });
      const data = response.data;

      const user = { id: data.user_id, role: data.role, username };

      localStorage.setItem("isLoggedIn", "true");
      localStorage.setItem("user", JSON.stringify(user));

      messageApi.success("Đăng nhập thành công");
      login(user);

      setTimeout(() => {
        if (user.role === "admin") navigate("/admin");
        else navigate("/");
      }, 500);
    } catch (error) {
      console.error(error);
      messageApi.error("Tên đăng nhập hoặc mật khẩu không đúng");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      {contextHolder}
      <div className="login-wrapper">
        <div className="login-page">
          <div className="login-card">
            <h1 className="login-title">📚 Thư Viện Số</h1>
            <p className="login-subtitle">Đăng nhập hệ thống quản lý</p>

            <Form name="login" onFinish={handleSubmit} layout="vertical">
              <Form.Item
                label="Tên đăng nhập"
                name="username"
                rules={[{ required: true, message: "Vui lòng nhập tên đăng nhập!" }]}
              >
                <Input placeholder="Nhập tên đăng nhập" />
              </Form.Item>

              <Form.Item
                label="Mật khẩu"
                name="password"
                rules={[{ required: true, message: "Vui lòng nhập mật khẩu!" }]}
              >
                <Input.Password placeholder="Nhập mật khẩu tài khoản" />
              </Form.Item>

              <Form.Item>
                <Button
                  type="primary"
                  htmlType="submit"
                  className="login-btn"
                  block
                  loading={loading}
                >
                  Đăng Nhập
                </Button>
              </Form.Item>
            </Form>
          </div>
        </div>
      </div>
    </>
  );
}

export default LoginPage;
