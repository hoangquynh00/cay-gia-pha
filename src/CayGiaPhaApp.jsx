import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import ThanhPhan_Header from "./ThanhPhan/ThanhPhan_Header.jsx";
import ThanhPhan_Footer from "./ThanhPhan/ThanhPhan_Footer.jsx";
import Trang_Chu from "./Trang/Trang_Chu.jsx";
import Trang_DangNhap from "./Trang/Trang_DangNhap.jsx";
import Trang_DangKi from "./Trang/Trang_DangKi.jsx";
import Trang_TaiKhoan from "./Trang/Trang_TaiKhoan.jsx";

// mới:
import Trang_ThanhVien from "./Trang/Trang_ThanhVien.jsx";
import Trang_ThanhVien_ChiTiet from "./Trang/Trang_ThanhVien_ChiTiet.jsx";
import Trang_ThanhVien_Tao from "./Trang/Trang_ThanhVien_Tao.jsx";
import Trang_SuKien from "./Trang/Trang_SuKien.jsx";
import Trang_SuKien_Tao from "./Trang/Trang_SuKien_Tao.jsx";
import Trang_ThongKe from "./Trang/Trang_ThongKe.jsx";

import "./CayGiaPhaApp.css";

export default function CayGiaPhaApp() {
  return (
    <Router>
      <ThanhPhan_Header />
      <main className="noi-dung">
        <Routes>
          <Route path="/" element={<Trang_Chu />} />

          {/* Thành viên */}
          <Route path="/thanh-vien" element={<Trang_ThanhVien />} />
          <Route path="/thanh-vien/tao" element={<Trang_ThanhVien_Tao />} />
          <Route path="/thanh-vien/:id" element={<Trang_ThanhVien_ChiTiet />} />

          {/* Sự kiện */}
          <Route path="/su-kien" element={<Trang_SuKien />} />
          <Route path="/su-kien/tao" element={<Trang_SuKien_Tao />} />

          {/* Thống kê */}
          <Route path="/thong-ke" element={<Trang_ThongKe />} />

          {/* Tài khoản / Auth */}
          <Route path="/dang-nhap" element={<Trang_DangNhap />} />
          <Route path="/dang-ky" element={<Trang_DangKi />} />
          <Route path="/tai-khoan" element={<Trang_TaiKhoan />} />
        </Routes>
      </main>
      <ThanhPhan_Footer />
    </Router>
  );
}
