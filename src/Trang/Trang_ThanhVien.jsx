import list from "../assets/mock/thanhvien.json";
import { Link } from "react-router-dom";

export default function Trang_ThanhVien() {
  const data = list.filter(x => x.TrangThai !== "BiXoa");
  return (
    <div>
      <h1>Danh sách thành viên Gia Phả</h1>
      <div style={{display:"flex", gap:12, margin:"8px 0"}}>
        <Link to="/thanh-vien/tao"><button>+ Thêm Thành Viên Mới</button></Link>
      </div>

      <div style={{display:"grid", gridTemplateColumns:"repeat(auto-fill, minmax(220px,1fr))", gap:12}}>
        {data.map(p => (
          <div key={p.MaThanhVien} style={{background:"#fff", border:"1px solid #e5e7eb", borderRadius:14, padding:12}}>
            <div style={{fontWeight:700}}>{p.HoTen}</div>
            <div style={{fontSize:13, color:"#64748b"}}>{p.GioiTinh} • Sinh: {p.NgaySinh}</div>
            <div style={{fontSize:13, color:"#94a3b8"}}>Thế hệ: {p.TheHe}</div>
            <div style={{display:"flex", gap:8, marginTop:8}}>
              <Link to={`/thanh-vien/${p.MaThanhVien}`}><button>Xem</button></Link>
              <button style={{background:"#16a34a"}}>Sửa</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
