import { Result, Button } from "antd";
import { Link } from "react-router-dom";
import NotFoundImage from "../../assets/404-not-found.svg";

function NotFound() {
    return (
        <Result
            style={{ paddingTop: "20px" }}
            icon={
                <div style={{ marginTop: "-40px" }}>
                    <img
                        src={NotFoundImage}
                        alt="404"
                        style={{ width: 650, maxWidth: "100%" }}
                    />
                </div>
            }
            title={
                <div style={{ fontWeight: "bold", fontSize: "30px", marginTop: "-80px" }}>
                    404 - Page Not Found
                </div>
            }
            subTitle={
                <div style={{ fontSize: "16px" }}>
                    Trang bạn đang tìm kiếm không tồn tại.
                </div>
            }
            extra={
                <Link to="/">
                    <Button type="primary" style={{width:"240px", height: "50px", fontSize: "18px"}}>
                        Quay về trang chủ
                    </Button>
                </Link>
            }
        />
    );
}

export default NotFound;
