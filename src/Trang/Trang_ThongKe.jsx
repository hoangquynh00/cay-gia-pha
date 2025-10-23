import tv from "../assets/mock/thanhvien.json";

export default function Trang_ThongKe(){
  const hoatDong = tv.filter(x=>x.TrangThai!=="BiXoa");
  const tong = hoatDong.length;
  const nam = hoatDong.filter(x=>x.GioiTinh==="Nam").length;
  const nu  = hoatDong.filter(x=>x.GioiTinh==="Nữ").length;

  const byGen = hoatDong.reduce((acc,x)=>{
    acc[x.TheHe] = (acc[x.TheHe]||0)+1; return acc;
  }, {});
  const gens = Object.entries(byGen).sort((a,b)=>Number(a[0])-Number(b[0]));

  return (
    <div>
      <h1>📊 Thống kê Gia phả Tổng quan</h1>

      <div style={{background:"#fff", border:"1px solid #e5e7eb", borderRadius:16, padding:16}}>
        <div style={{display:"grid", gridTemplateColumns:"repeat(auto-fit, minmax(220px, 1fr))", gap:12}}>
          <Card title="Tổng số Thành viên" value={tong} note="người còn ghi nhận" color="#4f46e5"/>
          <Card title="Nam giới" value={nam} note={`Chiếm ${(nam/tong*100||0).toFixed(1)}%`} color="#2563eb"/>
          <Card title="Nữ giới" value={nu}  note={`Chiếm ${(nu/tong*100||0).toFixed(1)}%`} color="#db2777"/>
        </div>

        <div style={{marginTop:16}}>
          <div style={{fontWeight:800, marginBottom:8}}>Phân bố Thành viên theo Thế hệ</div>
          <div style={{display:"grid", gridTemplateColumns:"repeat(auto-fit, minmax(140px, 1fr))", gap:10}}>
            {gens.map(([gen,count])=>(
              <div key={gen} style={{border:"1px solid #e5e7eb", borderRadius:12, padding:"10px 12px", background:"#f8fafc"}}>
                <div style={{fontWeight:700}}>Thế hệ {gen}</div>
                <div style={{fontSize:18}}>{count}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function Card({title,value,note,color}){
  return (
    <div style={{border:"1px solid #e5e7eb", borderRadius:12, padding:12}}>
      <div style={{fontWeight:700}}>{title}</div>
      <div style={{fontSize:28, fontWeight:900, color}}>{value}</div>
      <div style={{color:"#64748b", fontSize:13}}>{note}</div>
    </div>
  );
}
