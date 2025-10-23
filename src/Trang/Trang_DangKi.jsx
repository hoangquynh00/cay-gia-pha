export default function Trang_DangKi() {
  return (
    <div style={{maxWidth:420}}>
      <h2>Đăng ký tài khoản</h2>
      <form style={{display:"grid", gap:10}}>
        <input placeholder="Tên đăng nhập" />
        <input placeholder="Email" />
        <input type="password" placeholder="Mật khẩu" />
        <button>Tạo tài khoản</button>
      </form>
    </div>
  );
}
