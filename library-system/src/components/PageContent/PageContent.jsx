import AppRoutes from "../AppRoutes/AppRoutes"
import { FloatButton, Tooltip } from "antd";
import "./PageContent.css";

function PageContent() {
    return (
        <div className={"PageContent"} >
            <Tooltip title="Quay về đầu trang">
                <FloatButton.BackTop
                    target={() => document.getElementsByClassName("sidebar-and-page-content")[0]}
                />
            </Tooltip>

            <AppRoutes />
        </div>
    );
}

export default PageContent