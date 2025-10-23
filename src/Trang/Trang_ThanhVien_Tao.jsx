import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import data from "../assets/mock/thanhvien.json";

export default function Trang_ThanhVien_Tao(){
  const nav = useNavigate();
  const [form, setForm] = useState({HoTen:"", GioiTinh:"Nam", NgaySinh:"", NoiSinh:"", TheHe:1});
  const onChange = e => setForm({...form, [e.target.name]: e.target.value});

  const onSubmit = (e) => {
    e.preventDefault();
    // MOCK: push vào mảng (sau này gọi API POST)
    const newId = Math.max(...data.map(x=>x.MaThanhVien))+1;
    data.push({...form, MaThanhVien:newId, TrangThai:"HoatDong"});
    alert("Đã thêm (mock). Sau này thay bằng API create.");
    nav("/thanh-vien");
  };

  return (
    <div style={{maxWidth:520}}>
      <h1>Thêm thành viên</h1>
      <form onSubmit={onSubmit} style={{display:"grid", gap:10}}>
        <input name="HoTen" placeholder="Họ và tên *" value={form.HoTen} onChange={onChange} required />
        <select name="GioiTinh" value={form.GioiTinh} onChange={onChange}>
          <option>Nam</option><option>Nữ</option><option>Khác</option>
        </select>
        <input name="NgaySinh" type="date" value={form.NgaySinh} onChange={onChange}/>
        <input name="NoiSinh" placeholder="Nơi sinh" value={form.NoiSinh} onChange={onChange}/>
        <input name="TheHe" type="number" min={1} value={form.TheHe} onChange={onChange}/>
        <div style={{display:"flex", gap:8}}>
          <Link to="/thanh-vien"><button type="button">Hủy</button></Link>
          <button style={{background:"#16a34a"}}>Lưu Thành Viên</button>
        </div>
      </form>
    </div>
  );
}
