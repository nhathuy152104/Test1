import React, { useState } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import './App.css'
import LoginPage from './pages/login/LoginPage.jsx';
import PageContent from "./components/PageContent/PageContent.jsx";
import RequireAuth from "../RequireAuth.jsx";
import AppFooter from "./components/AppFooter/AppFooter.jsx";
import AppHeader from "./components/AppHeader/AppHeader.jsx";
import AppSidebar from "./components/AppSidebar/AppSidebar.jsx";
import { useAuth } from './context/AuthContext';
import { ConfigProvider } from "antd";

function App() {
  const [collapsed, setCollapsed] = useState(false);

  const { user } = useAuth();
  const role = user?.role;

  const theme = {
    token: {
      fontFamily: "SF Pro Display",
      borderRadius: 12,
    },
  };

  return (
    <ConfigProvider theme={theme}>
      <BrowserRouter>
        <div className="app-container">
          <Routes>
            <Route path="/login" element={<LoginPage />} />

            <Route
              path="/*"
              element={
                <RequireAuth>
                  {role === "admin" ? (
                    <div className="admin-layout">
                      <AppSidebar
                        collapsed={collapsed}
                        onCollapse={setCollapsed}
                      />
                      <div
                        className="main-content"
                        style={{ marginLeft: collapsed ? 80 : 240, transition: "margin-left 0.3s" }}
                      >
                        <div className="page-content">
                          <PageContent />
                        </div>
                        <AppFooter />
                      </div>
                    </div>
                  ) : (
                    <div className="user-layout">
                      <AppHeader />
                      <div className="main-content">
                        <div className="page-content">
                          <PageContent />
                        </div>
                        <AppFooter />
                      </div>
                    </div>
                  )}
                </RequireAuth>
              }
            />
          </Routes>
        </div>
      </BrowserRouter>
    </ConfigProvider>
  )
}

export default App
