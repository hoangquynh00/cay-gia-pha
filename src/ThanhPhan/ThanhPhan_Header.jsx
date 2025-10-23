import { Link, useLocation } from "react-router-dom";
import { currentUser } from "../assets/NguoiDung/HienTai.js";


export default function ThanhPhan_Header() {
  const { pathname } = useLocation();
  const active = (p) => ({ fontWeight: pathname === p ? 700 : 500 });

  return (
    <header className="navbar">
      <Link to="/" style={active("/")}>Cây gia phả</Link>
      <Link to="/thanh-vien" style={active("/thanh-vien")}>Thành viên</Link>
      <Link to="/su-kien" style={active("/su-kien")}>Sự kiện</Link>
      <Link to="/thong-ke" style={active("/thong-ke")}>Thống kê</Link>

      <Link to="/dang-nhap" style={{marginLeft:"auto"}}>Đăng nhập</Link>
      <Link to="/dang-ky" style={{marginLeft:8}}>Đăng ký</Link>
      <Link to="/tai-khoan" style={{marginLeft:8, fontWeight:700}}>Xin chào, {currentUser.hoTen}</Link>
    </header>
  );
}
