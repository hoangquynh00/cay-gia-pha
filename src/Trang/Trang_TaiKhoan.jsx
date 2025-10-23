import { currentUser } from "../assets/NguoiDung/HienTai.js";




export default function Trang_TaiKhoan() {
  const { hoTen, email, vaiTro, ngayThamGia, lanDangNhapCuoi } = currentUser;
  const initials = hoTen.split(" ").map(w => w[0]).join("").slice(-2).toUpperCase();

  return (
    <div style={{padding:16}}>
      <h1>Thông tin Tài khoản</h1>

      <div style={{
        marginTop:12, background:"#fff", border:"1px solid #e5e7eb", borderRadius:16, padding:16,
        maxWidth:700, boxShadow:"0 6px 18px rgba(0,0,0,0.06)"
      }}>
        <div style={{display:"flex", gap:16, alignItems:"center"}}>
          <div style={{
            width:84, height:84, borderRadius:"50%", border:"4px solid #6366f1",
            display:"grid", placeItems:"center", fontWeight:700, color:"#6366f1", background:"#eef2ff"
          }}>
            {initials}
          </div>

          <div style={{flex:1}}>
            <div style={{fontSize:22, fontWeight:800, marginBottom:4}}>{hoTen}</div>
            <div style={{display:"flex", gap:8, flexWrap:"wrap"}}>
              <span style={{background:"#eef2ff", color:"#4f46e5", padding:"4px 10px", borderRadius:999}}>
                Quyền: {vaiTro}
              </span>
              <span style={{background:"#ecfeff", color:"#0891b2", padding:"4px 10px", borderRadius:999}}>
                {email}
              </span>
            </div>
          </div>
        </div>

        <div style={{display:"grid", gridTemplateColumns:"1fr 1fr", gap:12, marginTop:16}}>
          <div style={{background:"#f8fafc", border:"1px solid #e2e8f0", borderRadius:12, padding:12}}>
            <div style={{color:"#64748b", fontSize:13}}>Ngày tham gia</div>
            <div style={{fontWeight:700}}>{ngayThamGia}</div>
          </div>
          <div style={{background:"#f8fafc", border:"1px solid #e2e8f0", borderRadius:12, padding:12}}>
            <div style={{color:"#64748b", fontSize:13}}>Đăng nhập cuối</div>
            <div style={{fontWeight:700}}>{lanDangNhapCuoi}</div>
          </div>
        </div>

        <div style={{display:"flex", gap:10, marginTop:16, justifyContent:"flex-end"}}>
          <button style={{background:"#f1f5f9", color:"#0f172a"}}>Chỉnh sửa Hồ sơ</button>
          <button style={{background:"#ef4444"}}>Đổi mật khẩu</button>
        </div>
      </div>
    </div>
  );
}
