import list from "../assets/mock/sukien.json";
import { Link } from "react-router-dom";

function fmt(dt){ return new Date(dt).toLocaleDateString("vi-VN"); }

export default function Trang_SuKien(){
  const upcoming = [...list].sort((a,b)=>new Date(a.NgayGio)-new Date(b.NgayGio));
  return (
    <div>
      <h1>Lịch Sự Kiện Tộc Họ</h1>
      <div style={{margin:"8px 0"}}><Link to="/su-kien/tao"><button>+ Thêm Sự Kiện Mới</button></Link></div>
      <div style={{display:"grid", gap:12}}>
        {upcoming.map(e=>(
          <div key={e.MaSuKien} style={{background:"#fff", border:"1px solid #e5e7eb", borderRadius:14, padding:12}}>
            <div style={{fontWeight:700}}>{e.TieuDe}</div>
            <div style={{fontSize:13, color:"#64748b"}}>
              {fmt(e.NgayGio)} • {e.DiaDiem} • {e.LoaiSuKien}
            </div>
            {e.MoTa && <div style={{fontSize:13, color:"#94a3b8", marginTop:6}}>{e.MoTa}</div>}
            <div style={{marginTop:8}}>
              <button>Chi tiết</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
