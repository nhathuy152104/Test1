import { Route, Routes, Navigate } from "react-router-dom";
import LoginPage from "../../pages/login/LoginPage.jsx";
import Home from "../../pages/home/home.jsx";
import NotFound from "../../pages/notfound/NotFound.jsx";
import ContactPage from "../../pages/contact/ContactPage.jsx";
import ProfilePage from "../../pages/profile/ProfilePage.jsx";
import GenrePage from "../../pages/GenrePage/GenrePage.jsx";
import FavoriteBooks from "../../pages/FavoriteBooks/FavoriteBooks.jsx";
import BorrowPage from "../../pages/BorrowPage/BorrowPage.jsx";
import LibraryGuide from "../../pages/LibraryGuide/LibraryGuide.jsx";
import GenreManagementPage from "../../pages/AdminPage/GenreManagementPage/GenreManagementPage.jsx";
import BookInventoryPage from "../../pages/AdminPage/BookInventoryPage/BookInventoryPage.jsx";
import UserManagementPage from "../../pages/AdminPage/UserManagement/UserManagementPage.jsx";
import NotificationManagementPage from "../../pages/AdminPage/NotificationManagement/NotificationManagementPage.jsx";
import BorrowReturnManagement from "../../pages/AdminPage/BorrowReturnManagement/BorrowReturnManagement.jsx";
import LibraryDashboard from "../../pages/AdminPage/LibraryDashboard/LibraryDashboard.jsx";
import AdminContactPage from "../../pages/AdminPage/AdminContactPage/AdminContactPage.jsx";
import BookshelfPage from "../../pages/BookshelfPage/BookshelfPage.jsx";

function AppRoutes() {
    return (
        <Routes>
            <Route path="/login" element={<LoginPage />} />
            <Route path="/" element={<Home />} />
            <Route path="/thong-tin-ca-nhan" element={<ProfilePage />} />
            <Route path="/lien-he" element={<ContactPage />} />
            <Route path="/the-loai/:slug" element={<GenrePage />} />
            <Route path="/sach-yeu-thich" element={<FavoriteBooks />} />
            <Route path="/sach-da-muon" element={<BorrowPage />} />
            <Route path="/huong-dan" element={<LibraryGuide />} />
            <Route path="/quan-ly-nguoi-dung" element={<UserManagementPage />} />
            <Route path="/quan-ly-danh-muc" element={<GenreManagementPage />} />
            <Route path="/kho-sach" element={<BookInventoryPage />} />
            <Route path="/quan-ly-thong-bao" element={<NotificationManagementPage />} />
            <Route path="/quan-ly-muon-tra" element={<BorrowReturnManagement />} />
            <Route path="/thong-ke" element={<LibraryDashboard />} />
            <Route path="/lien-he-nguoi-dung" element={<AdminContactPage />} />
            <Route path="/tu-sach" element={<BookshelfPage />} />
            <Route path="/not-found" element={<NotFound />} />
            <Route path="*" element={<Navigate to="/not-found" replace />} />
        </Routes>
    );
}

export default AppRoutes;
