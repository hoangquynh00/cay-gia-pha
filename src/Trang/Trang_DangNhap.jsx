export default function Trang_DangNhap() {
  return (
    <div style={{maxWidth:420}}>
      <h2>Đăng nhập</h2>
      <form style={{display:"grid", gap:10}}>
        <input placeholder="Tên đăng nhập" />
        <input type="password" placeholder="Mật khẩu" />
        <button>Vào hệ thống</button>
      </form>
    </div>
  );
}
