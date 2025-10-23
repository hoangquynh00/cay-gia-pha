import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import data from "../assets/mock/sukien.json";

export default function Trang_SuKien_Tao(){
  const nav = useNavigate();
  const [f, setF] = useState({TieuDe:"", LoaiSuKien:"Lễ giỗ", NgayGio:"", DiaDiem:"", MoTa:""});
  const onChange = e => setF({...f, [e.target.name]: e.target.value});

  const onSubmit = (e) => {
    e.preventDefault();
    const newId = Math.max(...data.map(x=>x.MaSuKien))+1;
    data.push({...f, MaSuKien:newId, MaNguoiToChuc:1});
    alert("Đã thêm sự kiện (mock). Sau này thay bằng API create.");
    nav("/su-kien");
  };

  return (
    <div style={{maxWidth:640}}>
      <h1>Thêm Sự kiện</h1>
      <div style={{background:"#fff", border:"1px solid #e5e7eb", borderRadius:12, padding:16}}>
        <div style={{fontWeight:800, color:"#6d28d9"}}>Thông tin Sự kiện</div>
        <form onSubmit={onSubmit} style={{display:"grid", gap:10, marginTop:10}}>
          <input name="TieuDe" placeholder="Tên sự kiện *" value={f.TieuDe} onChange={onChange} required />
          <div style={{display:"grid", gridTemplateColumns:"1fr 1fr", gap:10}}>
            <input type="datetime-local" name="NgayGio" value={f.NgayGio} onChange={onChange}/>
            <select name="LoaiSuKien" value={f.LoaiSuKien} onChange={onChange}>
              <option>Lễ giỗ</option><option>Sinh nhật</option><option>Kỷ niệm</option>
            </select>
          </div>
          <input name="DiaDiem" placeholder="Địa điểm tổ chức" value={f.DiaDiem} onChange={onChange}/>
          <textarea name="MoTa" rows={4} placeholder="Mô tả chi tiết" value={f.MoTa} onChange={onChange}/>
          <div style={{display:"flex", gap:8, justifyContent:"flex-end"}}>
            <Link to="/su-kien"><button type="button">Hủy</button></Link>
            <button style={{background:"#6d28d9"}}>+ Lưu Sự kiện</button>
          </div>
        </form>
      </div>
    </div>
  );
}
