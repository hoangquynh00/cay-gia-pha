import { useMemo, useState } from "react";
import "../CayGiaPhaApp.css";

/** DỮ LIỆU DEMO — thay bằng API/CSDL thật sau này (ThanhVien, HonNhan, ChaCon) */
const TV = [
  { id:1, name:"Nguyễn Văn A", gender:"Nam", birth:"1950-01-01", place:"Quảng Nam", gen:1 },
  { id:2, name:"Trần Thị B",   gender:"Nữ",  birth:"1953-02-01", place:"Đà Nẵng",  gen:1 },
  { id:3, name:"Nguyễn Văn C", gender:"Nam", birth:"1978-04-10", place:"Quảng Nam", gen:2 },
  { id:4, name:"Nguyễn Thị D", gender:"Nữ",  birth:"1980-06-12", place:"Quảng Nam", gen:2 },
  { id:5, name:"Bé E",         gender:"Nam", birth:"2010-09-01", place:"Đà Nẵng",  gen:3 },
];
const HN = [
  { id:100, a:1, b:2, start:"1972-09-01", status:"DangHonNhan" },
  { id:101, a:3, b:4, start:"2005-01-01", status:"DangHonNhan" },
];
const CC = [
  { id:200, parent:1, child:3 },
  { id:201, parent:2, child:3 },
  { id:202, parent:3, child:5 },
  { id:203, parent:4, child:5 },
];

const NODE_W=170, NODE_H=68, GAP_X=50, GAP_Y=120;

/** Tính layout theo thế hệ (gen=1,2,3...) */
function useLayout(people){
  return useMemo(()=>{
    const gens=[...new Set(people.map(p=>p.gen||1))].sort((a,b)=>a-b);
    const rows=gens.map(g=>people.filter(p=>p.gen===g).sort((a,b)=>a.name.localeCompare(b.name)));
    const pos=new Map();
    rows.forEach((row,ri)=>{
      row.forEach((p,i)=>{
        pos.set(p.id,{ x: i*(NODE_W+GAP_X)+40, y: ri*(NODE_H+GAP_Y)+40, w:NODE_W, h:NODE_H });
      });
    });
    const width = Math.max(900, (Math.max(...rows.map(r=>r.length))||1)*(NODE_W+GAP_X)+120);
    const height= Math.max(520, rows.length*(NODE_H+GAP_Y)+160);
    return {pos,width,height};
  },[people]);
}

export default function ThanhPhan_CayGiaPha(){
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState(null);
  const {pos,width,height} = useLayout(TV);
  const q = (query||"").toLowerCase();

  return (
    <div className="wrapper">
      <h1>Cây Gia Phả</h1>
      <p>Hiển thị quan hệ <b>cha–mẹ–con</b> (ChaCon) và <b>vợ–chồng</b> (HonNhan). Tìm kiếm theo tên, click node để xem chi tiết.</p>

      <div className="thanh-tim">
        <input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Tìm kiếm thành viên… (vd: Nguyễn)" />
      </div>

      <div className="khung">
        <svg width="100%" height="600" viewBox={`0 0 ${width} ${height}`}>
          {/* Cha–con (đường cong) */}
          {CC.map(r=>{
            const a=pos.get(r.parent), b=pos.get(r.child);
            if(!a||!b) return null;
            const d=`M ${a.x+a.w/2},${a.y+a.h} C ${(a.x+b.x)/2},${a.y+90} ${(a.x+b.x)/2},${b.y-90} ${b.x+b.w/2},${b.y}`;
            return <path key={`cc-${r.id}`} d={d} stroke="#94a3b8" fill="none"/>;
          })}
          {/* Hôn nhân (đường đứt ngang) */}
          {HN.map(m=>{
            const a=pos.get(m.a), b=pos.get(m.b);
            if(!a||!b) return null;
            const y=Math.min(a.y,b.y)+NODE_H/2;
            const x1=a.x+a.w, x2=b.x;
            return <line key={`hn-${m.id}`} x1={x1} y1={y} x2={x2} y2={y} stroke="#ef4444" strokeDasharray="6 3" />;
          })}
          {/* Node thành viên */}
          {TV.map(p=>{
            const r=pos.get(p.id);
            const hit = q && p.name.toLowerCase().includes(q);
            const sel = selected?.id === p.id;
            return (
              <g key={p.id} transform={`translate(${r.x},${r.y})`} onClick={()=>setSelected(p)} style={{cursor:"pointer"}}>
                <rect width={r.w} height={r.h} rx="14" ry="14" className={`node ${sel?"sel":""} ${hit?"hit":""}`} />
                <text x="12" y="22" className="ten">{p.name}</text>
                <text x="12" y="40" className="phu">{p.gender} • {p.birth}</text>
                <text x="12" y="58" className="phu nhe">{p.place}</text>
              </g>
            );
          })}
        </svg>
      </div>

      <div className="panel">
        {selected ? (
          <>
            <h3>Thông tin thành viên</h3>
            <div><b>Họ tên:</b> {selected.name}</div>
            <div><b>Giới tính:</b> {selected.gender}</div>
            <div><b>Ngày sinh:</b> {selected.birth}</div>
            <div><b>Nơi sinh:</b> {selected.place}</div>
            <div><b>Thế hệ:</b> {selected.gen}</div>
          </>
        ) : <i>Chọn một người trên cây để xem chi tiết.</i>}
      </div>
    </div>
  );
}
