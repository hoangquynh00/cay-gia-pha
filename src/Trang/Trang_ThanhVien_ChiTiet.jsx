import { useParams, Link } from "react-router-dom";
import tv from "../assets/mock/thanhvien.json";
import cc from "../assets/mock/chacon.json";

export default function Trang_ThanhVien_ChiTiet() {
  const { id } = useParams();
  const p = tv.find(x => x.MaThanhVien === Number(id));
  if(!p) return <div>Không tìm thấy thành viên.</div>;

  const cha = cc.filter(r => r.MaCon === p.MaThanhVien && r.LoaiQuanHe!=="MeCon")
                .map(r => tv.find(x=>x.MaThanhVien===r.MaChaMe)).filter(Boolean);
  const me  = cc.filter(r => r.MaCon === p.MaThanhVien && r.LoaiQuanHe==="MeCon")
                .map(r => tv.find(x=>x.MaThanhVien===r.MaChaMe)).filter(Boolean);
  const anhEm = cc.filter(r => r.MaChaMe && (cha.concat(me).some(cm=>cm?.MaThanhVien===r.MaChaMe)))
                  .map(r => tv.find(x=>x.MaThanhVien===r.MaCon))
                  .filter(Boolean)
                  .filter(x => x.MaThanhVien !== p.MaThanhVien);

  return (
    <div>
      <h1>{p.HoTen}</h1>
      <div style={{display:"grid",gridTemplateColumns:"1fr 1fr", gap:12}}>
        <div style={{background:"#fff",border:"1px solid #e5e7eb",borderRadius:12,padding:12}}>
          <div><b>Giới tính:</b> {p.GioiTinh}</div>
          <div><b>Sinh ngày:</b> {p.NgaySinh}</div>
          <div><b>Nơi sinh:</b> {p.NoiSinh}</div>
          <div><b>Thế hệ:</b> {p.TheHe}</div>
        </div>
        <div style={{background:"#fff",border:"1px solid #e5e7eb",borderRadius:12,padding:12}}>
          <div style={{marginBottom:8}}><b>Quan hệ gia đình</b></div>
          <div><b>Cha:</b> {cha.map(x=>x.HoTen).join(", ") || "—"}</div>
          <div><b>Mẹ:</b> {me.map(x=>x.HoTen).join(", ") || "—"}</div>
          <div><b>Anh/Em:</b> {anhEm.map(x=>x.HoTen).join(", ") || "—"}</div>
        </div>
      </div>

      <div style={{marginTop:12}}>
        <Link to="/thanh-vien"><button>Quay lại</button></Link>
        <button style={{marginLeft:8, background:"#16a34a"}}>Chỉnh sửa</button>
      </div>
    </div>
  );
}
