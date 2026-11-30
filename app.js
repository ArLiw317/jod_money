import * as fb from './db.js';

const $=s=>document.querySelector(s);
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const MO=['ม.ค.','ก.พ.','มี.ค.','เม.ย.','พ.ค.','มิ.ย.','ก.ค.','ส.ค.','ก.ย.','ต.ค.','พ.ย.','ธ.ค.'];
const MOF=['มกราคม','กุมภาพันธ์','มีนาคม','เมษายน','พฤษภาคม','มิถุนายน','กรกฎาคม','สิงหาคม','กันยายน','ตุลาคม','พฤศจิกายน','ธันวาคม'];
const DOW=['อา.','จ.','อ.','พ.','พฤ.','ศ.','ส.'];
const now=()=>new Date();
const pad=n=>String(n).padStart(2,'0');
const iso=d=>`${d.getFullYear()}-${pad(d.getMonth()+1)}-${pad(d.getDate())}T${pad(d.getHours())}:${pad(d.getMinutes())}`;
const newId=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,8);
const r2=n=>Math.round(n*100)/100;
const money=(n,sign)=>{n=r2(n);const a=Math.abs(n);return (n<0||sign==='-'?'-':sign==='+'?'+':'')+'฿'+a.toLocaleString('en-US',{minimumFractionDigits:a%1?2:0,maximumFractionDigits:2})};
const store={get(k){try{return JSON.parse(localStorage.getItem(k))}catch(e){return null}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}};

const P={home:'<path d="M3 11l9-7 9 7v9a1 1 0 0 1-1 1h-5v-6h-6v6H4a1 1 0 0 1-1-1z"/>',list:'<path d="M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01"/>',inst:'<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M16 3v4M8 3v4M3 10h18M8 15h3"/>',gear:'<circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M4.2 4.2l2.1 2.1M17.7 17.7l2.1 2.1M2 12h3M19 12h3M4.2 19.8l2.1-2.1M17.7 6.3l2.1-2.1"/>',plus:'<path d="M12 5v14M5 12h14"/>',sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',moon:'<path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/>',lock:'<rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/>',search:'<circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/>',food:'<path d="M3 11h18a9 9 0 0 1-18 0zM7 7c0-1 1-2 1-3M12 7c0-1 1-2 1-3M17 7c0-1 1-2 1-3"/>',coffee:'<path d="M4 8h13v6a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5zM17 10h2a2 2 0 0 1 0 4h-2M8 2v3M12 2v3"/>',car:'<path d="M3 13l2-6h14l2 6v4H3zM5 17v2M19 17v2"/><circle cx="7.5" cy="13.5" r="1"/><circle cx="16.5" cy="13.5" r="1"/>',users:'<circle cx="9" cy="8" r="4"/><path d="M2 21a7 7 0 0 1 14 0M17 4a4 4 0 0 1 0 8M22 21a6 6 0 0 0-4-5.6"/>',bag:'<path d="M5 8h14l-1 13H6zM9 8V6a3 3 0 0 1 6 0v2"/>',laptop:'<rect x="4" y="5" width="16" height="11" rx="1.5"/><path d="M2 20h20"/>',heart:'<path d="M12 20s-8-5-8-11a4.5 4.5 0 0 1 8-2.8A4.5 4.5 0 0 1 20 9c0 6-8 11-8 11z"/>',film:'<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M7 4v16M17 4v16M3 9h4M3 15h4M17 9h4M17 15h4"/>',phone:'<rect x="7" y="2" width="10" height="20" rx="2"/><path d="M11 18h2"/>',shield:'<path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z"/>',receipt:'<path d="M6 2h12v20l-3-2-3 2-3-2-3 2zM9 7h6M9 11h6M9 15h4"/>',dots:'<circle cx="5" cy="12" r="1.3"/><circle cx="12" cy="12" r="1.3"/><circle cx="19" cy="12" r="1.3"/>',brief:'<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M9 7V5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2M3 13h18"/>',clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',tag:'<path d="M3 12V4a1 1 0 0 1 1-1h8l9 9-9 9z"/><circle cx="8" cy="8" r="1.5"/>',trend:'<path d="M3 17l6-6 4 4 8-8M15 7h6v6"/>',gift:'<rect x="3" y="8" width="18" height="5" rx="1"/><path d="M5 13v8h14v-8M12 8v13M12 8C10 4 6 4 7 7M12 8c2-4 6-4 5-1"/>',swap:'<path d="M7 4L3 8l4 4M3 8h14M17 20l4-4-4-4M21 16H7"/>',wallet:'<path d="M3 7a2 2 0 0 1 2-2h13v4M3 7v11a2 2 0 0 0 2 2h15V9H5a2 2 0 0 1-2-2z"/><circle cx="16" cy="14.5" r="1.2"/>',bank:'<path d="M3 10l9-6 9 6M5 10v8M9.5 10v8M14.5 10v8M19 10v8M3 21h18"/>',card:'<rect x="2" y="5" width="20" height="14" rx="2"/><path d="M2 10h20M6 15h4"/>',cash:'<rect x="2" y="6" width="20" height="12" rx="2"/><circle cx="12" cy="12" r="2.5"/>',x:'<path d="M6 6l12 12M18 6L6 18"/>',back:'<path d="M15 6l-6 6 6 6"/>',fwd:'<path d="M9 6l6 6-6 6"/>',up:'<path d="M12 19V5M6 11l6-6 6 6"/>',down:'<path d="M12 5v14M6 13l6 6 6-6"/>',cloud:'<path d="M7 18a5 5 0 0 1-.5-10A6 6 0 0 1 18 9a4.5 4.5 0 0 1-.5 9z"/>',dl:'<path d="M12 3v12M7 10l5 5 5-5M4 20h16"/>',bs:'<path d="M9 5h11a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1H9l-6-7z"/><path d="M12 9l5 6M17 9l-5 6"/>',edit:'<path d="M4 20h4L19 9l-4-4L4 16z"/>',out:'<path d="M15 4h4a1 1 0 0 1 1 1v14a1 1 0 0 1-1 1h-4M10 16l-4-4 4-4M6 12h10"/>',school:'<path d="M2 9l10-5 10 5-10 5zM6 11v5c3 2 9 2 12 0v-5"/>',pet:'<circle cx="6" cy="10" r="2"/><circle cx="10" cy="6" r="2"/><circle cx="14" cy="6" r="2"/><circle cx="18" cy="10" r="2"/><path d="M8 17c0-3 2-5 4-5s4 2 4 5-2 3-4 3-4 0-4-3z"/>',plane:'<path d="M2 16l20-8-6 12-3-5zM13 15l9-7"/>'};
const ic=(n,s)=>`<svg class="i" viewBox="0 0 24 24"${s?` style="width:${s}px;height:${s}px"`:''} aria-hidden="true">${P[n]||P.dots}</svg>`;
const CICONS=['food','coffee','home','car','users','bag','laptop','heart','film','phone','shield','receipt','school','pet','plane','brief','clock','tag','trend','gift','cash','dots'];
const COLORS=['#f97316','#a16207','#2563eb','#0891b2','#db2777','#7c3aed','#475569','#dc2626','#9333ea','#0d9488','#4f46e5','#14894a','#d97706','#78716c'];
const KIND={cash:['เงินสด','cash'],bank:['บัญชีธนาคาร','bank'],card:['บัตรเครดิต','card']};

const DEFAULTS={
  cats:[['food','อาหาร','exp','food','#f97316'],['snack','ขนม/เครื่องดื่ม','exp','coffee','#a16207'],['home','ที่พัก/น้ำไฟ','exp','home','#2563eb'],['car','เดินทาง/น้ำมัน','exp','car','#0891b2'],['fam','ครอบครัว','exp','users','#db2777'],['shop','ของใช้/ช้อปปิ้ง','exp','bag','#7c3aed'],['it','ไอที/อุปกรณ์','exp','laptop','#475569'],['health','สุขภาพ/กีฬา','exp','heart','#dc2626'],['fun','บันเทิง','exp','film','#9333ea'],['tel','โทรศัพท์/เน็ต','exp','phone','#0d9488'],['ins','ประกัน','exp','shield','#4f46e5'],['fee','ค่าธรรมเนียม','exp','receipt','#78716c'],['oth','อื่นๆ','exp','dots','#78716c'],
    ['sal','เงินเดือน','inc','brief','#14894a'],['ot','OT/รายได้เสริม','inc','clock','#0891b2'],['sell','ขายของ','inc','tag','#d97706'],['int','ดอกเบี้ย/ปันผล','inc','trend','#4f46e5'],['gift','ได้รับเงิน/ของขวัญ','inc','gift','#db2777'],['ioth','อื่นๆ','inc','dots','#78716c']]
    .map(([id,name,type,icon,color],i)=>({id,name,type,icon,color,order:i})),
  wals:[{id:'cash',name:'เงินสด',kind:'cash',start:0,color:'#14894a',order:0},{id:'bank',name:'บัญชีธนาคาร',kind:'bank',start:0,color:'#2563eb',order:1}]
};

const N=now();
const S={user:undefined,locked:true,pinMode:'enter',pin:'',pin1:'',pinErr:'',loginErr:'',busy:false,
  view:'dash',y:N.getFullYear(),m:N.getMonth(),metric:'exp',ty:N.getFullYear(),tm:N.getMonth(),txf:'all',q:'',
  sheet:null,f:{},online:navigator.onLine,pend:{},loaded:{},
  cats:[],wals:[],inst:[],tx:[]};

/* ---------- derived data ---------- */
const byOrder=(a,b)=>(a.order??0)-(b.order??0)||String(a.name).localeCompare(String(b.name),'th');
const cats=t=>S.cats.filter(c=>c.type===t).sort(byOrder);
const wals=()=>[...S.wals].sort(byOrder);
const cat=id=>S.cats.find(c=>c.id===id)||{name:'ไม่ระบุหมวด',icon:'dots',color:'#78716c'};
const wal=id=>S.wals.find(w=>w.id===id)||{name:'ไม่ระบุ',kind:'cash',color:'#78716c'};
const instTx=()=>{const t=now();return S.inst.flatMap(p=>{const[y,m]=String(p.start).split('-').map(Number),per=r2(p.total/p.months),o=[];if(!y||!m)return o;for(let k=0;k<p.months;k++){const d=new Date(y,m-1+k,Math.min(p.day||1,28),9,0);if(d>t)break;o.push({id:'i:'+p.id+':'+k,type:'exp',amt:per,cat:p.cat,wallet:p.wallet,date:iso(d),note:`${p.name} งวด ${k+1}/${p.months}`,inst:p.id})}return o})};
let _all=null;const all=()=>_all??=[...S.tx,...instTx()].sort((a,b)=>a.date<b.date?1:a.date>b.date?-1:0);
const inMonth=(t,y,m)=>+t.date.slice(0,4)===y&&+t.date.slice(5,7)===m+1;
const ms=(y,m)=>{if(m<0){y--;m+=12}const r={inc:0,exp:0};all().forEach(t=>{if(t.type!=='xfer'&&inMonth(t,y,m))r[t.type]+=t.amt});return r};
const bal=w=>all().reduce((s,t)=>s+(t.type==='inc'&&t.wallet===w.id?t.amt:0)-(t.type!=='inc'&&t.wallet===w.id?t.amt:0)+(t.type==='xfer'&&t.to===w.id?t.amt:0),+w.start||0);
const pending=()=>Object.values(S.pend).reduce((a,b)=>a+b,0);

/* ---------- pieces ---------- */
const titleOf=t=>t.note||(t.type==='xfer'?'โอนเงิน':cat(t.cat).name);
const bub=(icon,color,s=38)=>`<span class="bub" style="width:${s}px;height:${s}px;background:color-mix(in srgb,${esc(color)} 15%,transparent);color:${esc(color)}">${ic(icon)}</span>`;
const txIcon=t=>t.type==='xfer'?bub('swap','#78716c'):bub(cat(t.cat).icon,cat(t.cat).color);
const txSub=(t,withDate)=>{const d=new Date(t.date),tm=`${withDate?`${d.getDate()} ${MO[d.getMonth()]} · `:''}${pad(d.getHours())}:${pad(d.getMinutes())}`;return t.type==='xfer'?`${esc(wal(t.wallet).name)} → ${esc(wal(t.to).name)} · ${tm}`:`${esc(cat(t.cat).name)} · ${esc(wal(t.wallet).name)}${t.inst?' · ผ่อน':''} · ${tm}`};
const txAmt=t=>`<span class="am ${t.type==='inc'?'in':t.type==='xfer'?'tr':''}">${money(t.amt,t.type==='inc'?'+':t.type==='exp'?'-':'')}</span>`;
const txRow=(t,wd)=>`<button class="row" data-a="edit" data-v="${esc(t.id)}">${txIcon(t)}<span><div class="t">${esc(titleOf(t))}</div><div class="s">${txSub(t,wd)}</div></span>${txAmt(t)}</button>`;
const instInfo=p=>{const paid=instTx().filter(t=>t.inst===p.id).length,per=p.total/p.months,[y,m]=String(p.start).split('-').map(Number),nx=new Date(y,m-1+paid,Math.min(p.day||1,28));return{paid,per,left:p.total-per*paid,done:paid>=p.months,next:paid<p.months?`${nx.getDate()} ${MO[nx.getMonth()]} ${nx.getFullYear()}`:'ครบแล้ว'}};
const instCard=(p,cls='')=>{const n=instInfo(p),c=cat(p.cat);return`<button class="ip ${cls}" data-a="einst" data-v="${esc(p.id)}"><div class="h">${bub(c.icon,c.color,34)}<b>${esc(p.name)}</b><span class="am">${money(n.per)}<span class="mu">/ด.</span></span></div><div class="prog"><i style="width:${n.paid/p.months*100}%"></i></div><div class="mu" style="display:flex;justify-content:space-between;gap:8px;flex-wrap:wrap"><span>งวด ${n.paid}/${p.months} · ${esc(wal(p.wallet).name)}</span><span>เหลือ ${money(n.left)} · ${n.done?'ครบแล้ว':'งวดถัดไป '+n.next}</span></div></button>`};
const darkNow=()=>{const t=document.documentElement.dataset.theme;return t?t==='dark':matchMedia('(prefers-color-scheme: dark)').matches};
const greet=()=>{const h=now().getHours();return h<12?'สวัสดีตอนเช้า':h<17?'สวัสดีตอนบ่าย':'สวัสดีตอนเย็น'};
const syncLabel=()=>!S.online?`ออฟไลน์ · รอส่ง ${pending()}`:pending()?`กำลังซิงก์ ${pending()}`:'ซิงก์แล้ว';
function top(h,p){const d=now();return`<div class="top"><div><h1>${h}</h1><p>${p}</p></div><div class="acts"><span class="pl hide-m">${ic('inst',18)} ${DOW[d.getDay()]} ${d.getDate()} ${MOF[d.getMonth()]} ${d.getFullYear()}</span><span class="pl ${S.online?'':'off'}"><span class="dot"></span>${syncLabel()}</span><button class="ib" data-a="theme" aria-label="สลับธีม">${ic(darkNow()?'sun':'moon')}</button><button class="btn dk hide-m" data-a="new" data-v="exp">${ic('plus')} บันทึก</button></div></div>`}

/* ---------- views ---------- */
function vDash(){
  const {y,m}=S,st=ms(y,m),pv=ms(y,m-1),W=wals(),liquid=W.filter(w=>w.kind!=='card').reduce((s,w)=>s+bal(w),0),debt=-W.filter(w=>w.kind==='card').reduce((s,w)=>s+bal(w),0);
  const ch=pv.exp?(st.exp-pv.exp)/pv.exp*100:0,net=st.inc-st.exp,t=now(),lastM=y<t.getFullYear()?11:y>t.getFullYear()?-1:t.getMonth();
  const vals=MO.map((_,i)=>i<=lastM?ms(y,i)[S.metric]:0),mx=Math.max(1000,Math.ceil(Math.max(...vals,1)/(Math.max(...vals)>20000?10000:1000))*(Math.max(...vals)>20000?10000:1000));
  const bars=vals.map((v,i)=>`<button class="bc ${i===m?'on':''}" data-a="month" data-v="${i}" ${i>lastM?'disabled':''} aria-label="${MOF[i]}"><div class="bar" style="height:${v/mx*100}%"></div>${i===m?`<div class="tip ${i>8?'r':i<2?'l':''}" style="bottom:calc(${Math.min(v/mx*100,80)}% + 8px)">${S.metric==='exp'?'รายจ่าย':'รายรับ'}<b>${money(v)}</b></div>`:''}<span class="ml">${MO[i]}</span></button>`).join('');
  const grid=[0,.25,.5,.75,1].map(f=>`<div class="gl" style="bottom:calc(26px + ${f} * (100% - 26px))"><span>${r2(f*mx/1000)}k</span></div>`).join('');
  const bc={};all().filter(t=>t.type==='exp'&&inMonth(t,y,m)).forEach(t=>bc[t.cat]=(bc[t.cat]||0)+t.amt);
  const top6=Object.entries(bc).sort((a,b)=>b[1]-a[1]).slice(0,6),cmax=top6[0]?.[1]||1,recent=all().slice(0,8),act=S.inst.filter(p=>!instInfo(p).done);
  return top(greet(),`${MOF[m]} ${y} ใช้ไป ${money(st.exp)} จากรายรับ ${money(st.inc)}`)+`<div class="dash">
  <section class="card" style="grid-area:bal"><div class="ch"><span class="ib">${ic('wallet')}</span><h3>เงินคงเหลือทั้งหมด</h3></div><div class="big">${money(liquid)}</div><div style="margin:8px 0 16px">${debt>0?`<span class="pill bad">หนี้บัตรค้าง ${money(debt)}</span>`:'<span class="pill">ไม่มีหนี้บัตรค้าง</span>'}</div>
  <div class="two"><button class="btn pri" data-a="new" data-v="exp">${ic('down',18)} รายจ่าย</button><button class="btn" data-a="new" data-v="inc">${ic('up',18)} รายรับ</button></div>
  <div class="ch" style="margin:20px 0 10px"><h3>กระเป๋าเงิน</h3><button class="btn sm" data-a="ewal" data-v="">${ic('plus',16)} เพิ่ม</button></div>
  <div class="wg">${W.map(w=>`<button class="wi" data-a="ewal" data-v="${esc(w.id)}"><span class="nm"><span class="sw" style="background:${esc(w.color)}"></span>${esc(w.name)}</span><b>${money(bal(w))}</b><span class="mu">${KIND[w.kind]?.[0]||''}</span></button>`).join('')||'<p class="mu">ยังไม่มีกระเป๋าเงิน</p>'}</div></section>
  <div class="stats" style="grid-area:stats"><section class="card"><div class="ch"><span class="ib">${ic('down')}</span><h3>รายจ่าย ${MO[m]}</h3></div><div class="big">${money(st.exp)}</div><div style="margin-top:8px">${pv.exp?`<span class="pill ${ch>0?'bad':''}">${ch>0?'+':''}${ch.toFixed(1)}%</span> <span class="mu">จากเดือนก่อน</span>`:'<span class="mu">ยังไม่มีข้อมูลเดือนก่อน</span>'}</div></section>
  <section class="card"><div class="ch"><span class="ib">${ic('trend')}</span><h3>เหลือเก็บ ${MO[m]}</h3></div><div class="big" style="color:${net<0?'var(--red)':'inherit'}">${money(net)}</div><div style="margin-top:8px">${st.inc?`<span class="pill ${net<0?'bad':''}">${(net/st.inc*100).toFixed(1)}%</span> <span class="mu">ของรายรับ</span>`:'<span class="mu">ยังไม่มีรายรับเดือนนี้</span>'}</div></section></div>
  <section class="card" style="grid-area:chart"><div class="ch" style="flex-wrap:wrap"><span class="ib">${ic('list')}</span><h3 style="display:flex;align-items:center;gap:6px">ภาพรวมปี <button class="ib" style="width:30px;height:30px" data-a="year" data-v="-1" aria-label="ปีก่อน">${ic('back',16)}</button>${y}<button class="ib" style="width:30px;height:30px" data-a="year" data-v="1" ${y>=t.getFullYear()?'disabled':''} aria-label="ปีถัดไป">${ic('fwd',16)}</button></h3><div class="seg"><button class="${S.metric==='exp'?'on':''}" data-a="metric" data-v="exp">รายจ่าย</button><button class="${S.metric==='inc'?'on':''}" data-a="metric" data-v="inc">รายรับ</button></div></div><div class="chart">${grid}<div class="bars">${bars}</div></div><p class="mu" style="margin:14px 0 0">แตะแท่งเดือนเพื่อดูตัวเลขของเดือนนั้น</p></section>
  <section class="card" style="grid-area:recent"><div class="ch"><span class="ib">${ic('swap')}</span><h3>รายการล่าสุด</h3><button class="btn sm" data-a="go" data-v="tx">ดูทั้งหมด</button></div>${recent.length?recent.map(t=>txRow(t,true)).join(''):`<div class="empty">ยังไม่มีรายการ<br>กดปุ่ม + เพื่อบันทึกรายการแรก</div>`}</section>
  <section class="card" style="grid-area:inst"><div class="ch"><span class="ib">${ic('inst')}</span><h3>ผ่อนชำระ</h3><button class="btn sm" data-a="go" data-v="inst">ทั้งหมด</button></div>${act.length?act.slice(0,3).map(p=>instCard(p)).join(''):'<p class="mu">ไม่มีรายการที่กำลังผ่อน</p>'}</section>
  <section class="card" style="grid-area:cat"><div class="ch"><span class="ib">${ic('tag')}</span><h3>จ่ายมากสุด ${MO[m]}</h3></div>${top6.map(([id,v])=>{const c=cat(id);return`<div class="cr">${bub(c.icon,c.color,32)}<div><div style="display:flex;justify-content:space-between;gap:8px"><span>${esc(c.name)}</span><span class="mu">${(v/st.exp*100).toFixed(0)}%</span></div><div class="prog"><i style="width:${v/cmax*100}%;background:${esc(c.color)}"></i></div></div><span class="am">${money(v)}</span></div>`}).join('')||'<p class="mu">ยังไม่มีรายจ่ายเดือนนี้</p>'}</section></div>`}

function listHtml(){
  const q=S.q.trim().toLowerCase(),rows=all().filter(t=>inMonth(t,S.ty,S.tm)&&(S.txf==='all'||t.type===S.txf)&&(!q||(titleOf(t)+' '+cat(t.cat).name+' '+wal(t.wallet).name).toLowerCase().includes(q)));
  if(!rows.length)return'<div class="empty">ไม่พบรายการ</div>';
  const g={};rows.forEach(t=>(g[t.date.slice(0,10)]??=[]).push(t));
  return Object.entries(g).map(([k,ts])=>{const d=new Date(k+'T00:00'),sum=ts.reduce((s,t)=>s+(t.type==='exp'?-t.amt:t.type==='inc'?t.amt:0),0);return`<div class="dh"><span>${DOW[d.getDay()]} ${d.getDate()} ${MO[d.getMonth()]}</span><span>${money(sum)}</span></div>${ts.map(t=>txRow(t)).join('')}`}).join('')}
function vTx(){const st=ms(S.ty,S.tm),t=now(),atEnd=S.ty*12+S.tm>=t.getFullYear()*12+t.getMonth();return top('รายการ',`ทั้งหมดของเดือน${MOF[S.tm]} ${S.ty}`)+`
  <div class="bar2"><button class="ib" data-a="txm" data-v="-1" aria-label="เดือนก่อน">${ic('back')}</button><b style="min-width:130px;text-align:center">${MOF[S.tm]} ${S.ty}</b><button class="ib" data-a="txm" data-v="1" ${atEnd?'disabled':''} aria-label="เดือนถัดไป">${ic('fwd')}</button></div>
  <div class="trio"><div class="card"><span class="mu">รายรับ</span><b style="color:var(--g)">${money(st.inc)}</b></div><div class="card"><span class="mu">รายจ่าย</span><b>${money(st.exp)}</b></div><div class="card"><span class="mu">คงเหลือ</span><b style="color:${st.inc-st.exp<0?'var(--red)':'inherit'}">${money(st.inc-st.exp)}</b></div></div>
  <section class="card"><div class="bar2"><div class="seg">${[['all','ทั้งหมด'],['exp','รายจ่าย'],['inc','รายรับ'],['xfer','โอน']].map(([k,l])=>`<button class="${S.txf===k?'on':''}" data-a="txf" data-v="${k}">${l}</button>`).join('')}</div><label class="srch">${ic('search')}<input class="in" id="q" placeholder="ค้นหารายการ" value="${esc(S.q)}" autocomplete="off"></label></div><div id="txlist">${listHtml()}</div></section>`}

function vInst(){const act=S.inst.filter(p=>!instInfo(p).done),per=act.reduce((s,p)=>s+p.total/p.months,0),left=S.inst.reduce((s,p)=>s+instInfo(p).left,0),list=[...S.inst].sort((a,b)=>instInfo(a).done-instInfo(b).done||String(b.start).localeCompare(a.start));
  return top('ผ่อนชำระ','ตั้งครั้งเดียว แอปลงรายการให้ทุกเดือนเอง')+`<div class="trio"><div class="card"><span class="mu">ผ่อนต่อเดือน</span><b>${money(per)}</b></div><div class="card"><span class="mu">ยอดคงเหลือ</span><b>${money(left)}</b></div><div class="card"><span class="mu">กำลังผ่อน</span><b>${act.length} รายการ</b></div></div>
  <div class="bar2"><button class="btn pri" data-a="einst" data-v="">${ic('plus')} เพิ่มรายการผ่อน</button></div><div class="igrid">${list.map(p=>instCard(p,'big2')).join('')||'<div class="empty">ยังไม่มีรายการผ่อน</div>'}</div>`}

function vSet(){const catList=t=>cats(t).map(c=>`<button class="sr" data-a="ecat" data-v="${esc(c.id)}">${bub(c.icon,c.color,34)}<span>${esc(c.name)}</span>${ic('edit',18)}</button>`).join('')||'<p class="mu">ยังไม่มีหมวด</p>';
  return top('ตั้งค่า','หมวดหมู่ กระเป๋าเงิน และความปลอดภัย')+`<div class="sgrid">
  <section class="card"><div class="ch"><h3>หมวดรายจ่าย</h3><button class="btn sm" data-a="ecat" data-v="" data-t="exp">${ic('plus',16)} เพิ่ม</button></div>${catList('exp')}</section>
  <div style="display:grid;gap:16px"><section class="card"><div class="ch"><h3>หมวดรายรับ</h3><button class="btn sm" data-a="ecat" data-v="" data-t="inc">${ic('plus',16)} เพิ่ม</button></div>${catList('inc')}</section>
  <section class="card"><div class="ch"><h3>กระเป๋าเงิน</h3><button class="btn sm" data-a="ewal" data-v="">${ic('plus',16)} เพิ่ม</button></div>${wals().map(w=>`<button class="sr" data-a="ewal" data-v="${esc(w.id)}">${bub(KIND[w.kind]?.[1]||'wallet',w.color,34)}<span>${esc(w.name)}<br><small class="mu">${KIND[w.kind]?.[0]||''}</small></span>${ic('edit',18)}</button>`).join('')||'<p class="mu">ยังไม่มีกระเป๋าเงิน</p>'}</section></div>
  <section class="card"><div class="ch"><h3>ความปลอดภัยและข้อมูล</h3></div>
  <button class="sr" data-a="lock">${bub('lock','#14894a',34)}<span>ล็อกแอปตอนนี้</span></button>
  <button class="sr" data-a="chpin">${bub('edit','#4f46e5',34)}<span>เปลี่ยน PIN<br><small class="mu">PIN ใช้เฉพาะเครื่องนี้</small></span></button>
  <button class="sr" data-a="csv">${bub('dl','#0891b2',34)}<span>ส่งออกข้อมูล (CSV)<br><small class="mu">ไฟล์สำรอง เปิดใน Excel ได้</small></span></button>
  <button class="sr" data-a="theme">${bub(darkNow()?'sun':'moon','#a16207',34)}<span>ธีม${darkNow()?'มืด':'สว่าง'}<br><small class="mu">แตะเพื่อสลับ</small></span></button>
  <button class="sr" data-a="cfout">${bub('out','#d33a3a',34)}<span>ออกจากระบบ<br><small class="mu">${esc(S.user?.email||'')}</small></span></button>
  ${S.f.out?`<div class="two" style="margin-top:10px"><button class="btn" data-a="cfout">ยกเลิก</button><button class="btn bad" data-a="logout">ยืนยันออก</button></div>`:''}
  <p class="mu" style="margin:12px 0 0">${S.online?(pending()?`กำลังส่ง ${pending()} รายการขึ้นคลาวด์`:'ข้อมูลทั้งหมดซิงก์กับคลาวด์แล้ว'):`ออฟไลน์ · ${pending()} รายการเก็บในเครื่อง จะส่งเองเมื่อมีเน็ต`}</p></section></div>`}

const V={dash:vDash,tx:vTx,inst:vInst,set:vSet};
const NAV=[['dash','ภาพรวม','home'],['tx','รายการ','list'],['inst','ผ่อนชำระ','inst'],['set','ตั้งค่า','gear']];
function render(){
  _all=null;
  renderGate();
  if(!S.user)return;
  $('#side').innerHTML=`<div class="logo"><span class="lg">${ic('wallet',22)}</span>จดเงิน</div><div class="nh">เมนู</div>${NAV.map(([k,l,i])=>`<button class="nv ${S.view===k?'on':''}" data-a="go" data-v="${k}">${ic(i)}${l}${k==='inst'?`<span class="n">${S.inst.filter(p=>!instInfo(p).done).length}</span>`:''}</button>`).join('')}<div class="sync ${S.online?'':'off'}">${ic('cloud',26)}<div><b>${S.online?(pending()?'กำลังซิงก์':'ข้อมูลซิงก์แล้ว'):'ออฟไลน์อยู่'}</b></div><p>${S.online?'บันทึกขึ้นคลาวด์อัตโนมัติ':`มี ${pending()} รายการรอส่ง จะส่งเองเมื่อมีเน็ต`}</p><button data-a="lock">${ic('lock',18)} ล็อกแอป</button></div>`;
  $('#tabs').innerHTML=[NAV[0],NAV[1],['+'],NAV[2],NAV[3]].map(([k,l,i])=>k==='+'?`<button data-a="new" data-v="exp" aria-label="บันทึก"><span class="fab">${ic('plus',26)}</span></button>`:`<button class="${S.view===k?'on':''}" data-a="go" data-v="${k}">${ic(i,22)}${l}</button>`).join('');
  const sy=window.scrollY,q=document.activeElement?.id==='q';
  $('#view').innerHTML=V[S.view]();
  if(q){const el=$('#q');el.focus();el.setSelectionRange(el.value.length,el.value.length)}
  window.scrollTo(0,sy);
  renderSheet()}

/* ---------- sheets ---------- */
function chips(list,key){return list.map(c=>`<button class="chip ${S.f[key]===c.id?'on':''}" data-a="pick" data-k="${key}" data-v="${esc(c.id)}">${bub(c.icon,c.color,32)}${esc(c.name)}</button>`).join('')}
function wchips(key,excl){return`<div class="wc">${wals().filter(w=>w.id!==excl).map(w=>`<button class="wch ${S.f[key]===w.id?'on':''}" data-a="pick" data-k="${key}" data-v="${esc(w.id)}">${ic(KIND[w.kind]?.[1]||'wallet',16)}${esc(w.name)}</button>`).join('')||'<span class="mu">เพิ่มกระเป๋าเงินในหน้าตั้งค่าก่อน</span>'}</div>`}
const fmtAmt=s=>{if(!s)return'0';const[a,b]=s.split('.');return(+a||0).toLocaleString('en-US')+(b!==undefined?'.'+b:'')};
const head=t=>`<div class="sh"><h3>${t}</h3><button class="ib" data-a="close" aria-label="ปิด">${ic('x')}</button></div>`;
const delBtn=msg=>S.f.id?(S.f.cf?`<div class="lab" style="color:var(--red)">${msg}</div><div class="two"><button class="btn" data-a="cf" data-v="0">ยกเลิก</button><button class="btn bad" data-a="del">ยืนยันลบ</button></div>`:`<button class="btn" style="width:100%;margin-top:10px;color:var(--red)" data-a="cf" data-v="1">ลบ</button>`):'';
const swatches=()=>`<div class="sws">${COLORS.map(c=>`<button class="swb ${S.f.color===c?'on':''}" style="background:${c}" data-a="pick" data-k="color" data-v="${c}" aria-label="สี ${c}"></button>`).join('')}</div>`;
const SH={
  tx(){const f=S.f,t=f.type;return head(f.id?'แก้ไขรายการ':'บันทึกรายการ')+`<div style="text-align:center"><div class="seg">${[['exp','รายจ่าย'],['inc','รายรับ'],['xfer','โอน']].map(([k,l])=>`<button class="${t===k?'on':''}" data-a="ttype" data-v="${k}">${l}</button>`).join('')}</div></div>
  <div class="amt ${t}">฿${fmtAmt(f.amt)}</div>
  ${t==='xfer'?`<div class="lab">จาก</div>${wchips('wallet')}<div class="lab">ไปที่</div>${wchips('to',f.wallet)}`:`<div class="lab">หมวด</div><div class="cg">${chips(cats(t),'cat')}</div><div class="lab">${t==='inc'?'เข้ากระเป๋า':'จ่ายจาก'}</div>${wchips('wallet')}`}
  <div class="two" style="margin-top:12px"><input class="in" type="datetime-local" data-f="date" value="${esc(f.date)}" aria-label="วันเวลา"><input class="in" data-f="note" placeholder="บันทึกช่วยจำ" value="${esc(f.note)}" enterkeyhint="done"></div>
  ${t==='exp'&&!f.id?`<label class="tog"><input type="checkbox" data-a="instt" ${f.inst?'checked':''}> ผ่อนชำระ (แยกเป็นงวดรายเดือน)</label>${f.inst?`<div class="wc" style="margin-top:8px">${[3,4,6,10,12,24].map(n=>`<button class="wch ${f.months===n?'on':''}" data-a="months" data-v="${n}">${n} งวด</button>`).join('')}</div><div class="lab">งวดละ <b style="color:var(--ink)">${money((parseFloat(f.amt)||0)/f.months)}</b> · งวดแรกตามวันที่ที่เลือก แล้วลงให้ทุกเดือน</div>`:''}`:''}
  <div class="kp">${['1','2','3','4','5','6','7','8','9','.','0','bs'].map(k=>`<button data-a="key" data-v="${k}" aria-label="${k==='bs'?'ลบ':k}">${k==='bs'?ic('bs',24):k}</button>`).join('')}</div>
  <button class="btn pri full" data-a="savetx">บันทึก</button>${delBtn('ลบรายการนี้?')}`},
  inst(){const f=S.f;return head(f.id?'แก้ไขรายการผ่อน':'เพิ่มรายการผ่อน')+`<div class="lab">ชื่อรายการ</div><input class="in" data-f="name" value="${esc(f.name)}" placeholder="เช่น iPhone, แอร์">
  <div class="two"><div><div class="lab">ราคารวม (บาท)</div><input class="in" inputmode="decimal" data-f="total" value="${esc(f.total)}"></div><div><div class="lab">จำนวนงวด</div><input class="in" inputmode="numeric" data-f="months" value="${esc(f.months)}"></div></div>
  <div class="two"><div><div class="lab">เริ่มเดือน</div><input class="in" type="month" data-f="start" value="${esc(f.start)}"></div><div><div class="lab">ตัดทุกวันที่ (1–28)</div><input class="in" inputmode="numeric" data-f="day" value="${esc(f.day)}"></div></div>
  <div class="lab" id="per">งวดละ <b style="color:var(--ink)">${money((+f.total||0)/(+f.months||1))}</b></div>
  <div class="lab">จ่ายจาก</div>${wchips('wallet')}<div class="lab">หมวด</div><div class="cg">${chips(cats('exp'),'cat')}</div>
  <button class="btn pri full" data-a="saveinst">บันทึก</button>${delBtn('ลบรายการผ่อนนี้ และงวดที่ลงไว้ทั้งหมด?')}`},
  cat(){const f=S.f;return head(f.id?'แก้ไขหมวด':'เพิ่มหมวด'+(f.type==='inc'?'รายรับ':'รายจ่าย'))+`<div style="display:flex;gap:12px;align-items:center">${bub(f.icon,f.color,48)}<input class="in" data-f="name" value="${esc(f.name)}" placeholder="ชื่อหมวด"></div>
  <div class="lab">ไอคอน</div><div class="wc wrap">${CICONS.map(i=>`<button class="wch ${f.icon===i?'on':''}" style="padding:0 10px" data-a="pick" data-k="icon" data-v="${i}" aria-label="${i}">${ic(i)}</button>`).join('')}</div>
  <div class="lab">สี</div>${swatches()}
  <button class="btn pri full" data-a="savecat">บันทึก</button>${delBtn(`ลบหมวดนี้? รายการเดิม ${S.tx.filter(t=>t.cat===f.id).length} รายการจะแสดงเป็น "ไม่ระบุหมวด"`)}`},
  wal(){const f=S.f,used=S.tx.filter(t=>t.wallet===f.id||t.to===f.id).length,ui=S.inst.filter(p=>p.wallet===f.id).length;return head(f.id?'แก้ไขกระเป๋าเงิน':'เพิ่มกระเป๋าเงิน')+`<div class="lab">ชื่อ</div><input class="in" data-f="name" value="${esc(f.name)}" placeholder="เช่น บัญชีไทยพาณิชย์, บัตร KTC">
  <div class="lab">ประเภท</div><div class="seg">${Object.entries(KIND).map(([k,[l]])=>`<button class="${f.kind===k?'on':''}" data-a="pick" data-k="kind" data-v="${k}">${l}</button>`).join('')}</div>
  <div class="lab">${f.kind==='card'?'ยอดค้างตอนเริ่มใช้แอป (ใส่เป็นลบ เช่น -2500)':'ยอดเงินตอนเริ่มใช้แอป'}</div><input class="in" inputmode="decimal" data-f="start" value="${esc(f.start)}">
  <div class="lab">สี</div>${swatches()}
  <button class="btn pri full" data-a="savewal">บันทึก</button>${delBtn(`ลบกระเป๋านี้? รายการที่ใช้กระเป๋านี้ ${used} รายการ${ui?` และรายการผ่อน ${ui} รายการ`:''} จะถูกลบด้วย`)}`}};
function renderSheet(){const el=$('#sheet');if(!S.sheet){el.innerHTML='';return}const sc=el.querySelector('.sheet')?.scrollTop||0;el.innerHTML=`<div class="ov" data-a="ovl"><div class="sheet" role="dialog" aria-modal="true">${SH[S.sheet]()}</div></div>`;el.querySelector('.sheet').scrollTop=sc}

/* ---------- login + PIN gate ---------- */
const pinKey=()=>'jpin_'+S.user.uid;
async function hash(pin,salt){const b=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(salt+':'+pin));return[...new Uint8Array(b)].map(x=>x.toString(16).padStart(2,'0')).join('')}
const kp=act=>`<div class="kp">${['1','2','3','4','5','6','7','8','9','','0','bs'].map(k=>k?`<button data-a="${act}" data-v="${k}" aria-label="${k==='bs'?'ลบ':k}">${k==='bs'?ic('bs',24):k}</button>`:'<span></span>').join('')}</div>`;
function renderGate(){
  const g=$('#gate'),logo=`<span class="lg">${ic(S.user?'lock':'wallet',28)}</span>`;
  if(S.user===undefined){g.innerHTML=`<div class="gate"><div class="gb">${logo}<h2>จดเงิน</h2><p class="mu">กำลังโหลด…</p></div></div>`;return}
  if(S.user===null){g.innerHTML=`<div class="gate"><div class="gb">${logo}<h2>จดเงิน</h2><p class="mu" style="margin:4px 0 0">เข้าสู่ระบบครั้งแรกในเครื่องนี้</p><form id="login"><input class="in" type="email" id="em" placeholder="อีเมล" autocomplete="username" autocapitalize="off" autocorrect="off" spellcheck="false" required><input class="in" type="password" id="pw" placeholder="รหัสผ่าน" autocomplete="current-password" required><button class="btn pri full" style="margin-top:4px" ${S.busy?'disabled':''}>${S.busy?'กำลังเข้าสู่ระบบ…':'เข้าสู่ระบบ'}</button><p style="color:var(--red);margin:0;min-height:22px;font-size:14px;text-align:center">${esc(S.loginErr)}</p></form></div></div>`;return}
  if(!S.locked){g.innerHTML='';return}
  const set=S.pinMode!=='enter',title=S.pinMode==='enter'?'ใส่รหัส PIN':S.pinMode==='new'?'ตั้งรหัส PIN 4 หลัก':'ใส่ PIN อีกครั้งเพื่อยืนยัน';
  g.innerHTML=`<div class="gate"><div class="gb">${logo}<h2>จดเงิน</h2><p class="mu" style="margin:4px 0 0">${title}</p><div class="dots ${S.pinErr?'shake':''}">${[0,1,2,3].map(i=>`<i class="${i<S.pin.length?'f':''}"></i>`).join('')}</div><p class="mu" style="min-height:22px;margin:0;color:${S.pinErr?'var(--red)':'var(--mute)'}">${esc(S.pinErr||(set?'ใช้ปลดล็อกแอปในเครื่องนี้':''))}</p>${kp('pinkey')}${S.pinMode==='enter'?'<button class="link" data-a="forgot">ลืม PIN? เข้าสู่ระบบใหม่</button>':S.pinMode==='new'&&store.get(pinKey())?'<button class="link" data-a="pincancel">ยกเลิก</button>':''}</div></div>`}
async function pinkey(v){
  S.pinErr='';S.pin=v==='bs'?S.pin.slice(0,-1):(S.pin+v).slice(0,4);renderGate();
  if(S.pin.length<4)return;
  const p=S.pin;S.pin='';
  if(S.pinMode==='new'){S.pin1=p;S.pinMode='confirm'}
  else if(S.pinMode==='confirm'){if(p!==S.pin1){S.pinErr='PIN ไม่ตรงกัน ตั้งใหม่อีกครั้ง';S.pinMode='new'}else{const salt=newId();store.set(pinKey(),{salt,h:await hash(p,salt)});S.locked=false;toast('ตั้ง PIN แล้ว')}}
  else{const s=store.get(pinKey());if(s&&await hash(p,s.salt)===s.h){S.locked=false;S.fails=0}else{S.fails=(S.fails||0)+1;S.pinErr=S.fails>=5?'ผิดหลายครั้ง กรุณาเข้าสู่ระบบใหม่':'รหัสไม่ถูกต้อง';if(S.fails>=5){S.fails=0;store.set(pinKey(),null);await fb.logout();return}}}
  render()}

/* ---------- actions ---------- */
let tt;function toast(m){$('#toast').innerHTML=`<div class="toast">${esc(m)}</div>`;clearTimeout(tt);tt=setTimeout(()=>$('#toast').innerHTML='',2400)}
const close=()=>{S.sheet=null;S.f={};render()};
const nextOrder=list=>list.reduce((m,x)=>Math.max(m,x.order??0),0)+1;
const A={
  go:v=>{S.view=v;S.f={};render();window.scrollTo(0,0)},
  theme:()=>{const t=darkNow()?'light':'dark';document.documentElement.dataset.theme=t;try{localStorage.setItem('jt',t)}catch(e){}render()},
  month:v=>{S.m=+v;render()},metric:v=>{S.metric=v;render()},
  year:v=>{S.y+= +v;const t=now();S.m=S.y===t.getFullYear()?t.getMonth():11;render()},
  txm:v=>{let k=S.ty*12+S.tm+ +v;S.ty=Math.floor(k/12);S.tm=k%12;render()},txf:v=>{S.txf=v;render()},
  new:v=>{const last=store.get('jlast')||{},l=last[v]||{},W=wals(),cs=cats(v);
    S.sheet='tx';S.f={type:v,amt:'',cat:cs.find(c=>c.id===l.cat)?.id||cs[0]?.id,wallet:W.find(w=>w.id===l.wallet)?.id||W[0]?.id,to:'',date:iso(now()),note:'',inst:false,months:10};
    if(v==='xfer')S.f.to=W.find(w=>w.id!==S.f.wallet)?.id;renderSheet()},
  edit:v=>{const t=all().find(x=>x.id===v);if(!t)return;if(t.inst)return A.einst(t.inst);S.sheet='tx';S.f={...t,amt:String(t.amt)};renderSheet()},
  ttype:v=>{S.f.type=v;if(v!=='xfer'){S.f.cat=cats(v).find(c=>c.id===(store.get('jlast')||{})[v]?.cat)?.id||cats(v)[0]?.id}else{S.f.to=wals().find(w=>w.id!==S.f.wallet)?.id;S.f.inst=false}renderSheet()},
  pick:(v,b)=>{S.f[b.dataset.k]=v;if(b.dataset.k==='wallet'&&S.f.to===v)S.f.to=wals().find(w=>w.id!==v)?.id;renderSheet()},
  key:v=>{let a=S.f.amt||'';if(v==='bs')a=a.slice(0,-1);else if(v==='.'){if(!a.includes('.'))a=(a||'0')+'.'}else if(!(a.includes('.')&&a.split('.')[1].length>=2)&&a.replace('.','').length<9)a=a==='0'?v:a+v;S.f.amt=a;renderSheet()},
  months:v=>{S.f.months=+v;renderSheet()},
  cf:v=>{S.f.cf=v==='1';renderSheet()},
  savetx:()=>{const f=S.f,amt=r2(parseFloat(f.amt));
    if(!(amt>0))return toast('ใส่จำนวนเงินก่อน');
    if(!f.wallet)return toast('เลือกกระเป๋าเงิน');
    if(f.type!=='xfer'&&!f.cat)return toast('เลือกหมวด');
    if(f.type==='xfer'&&(!f.to||f.to===f.wallet))return toast('เลือกกระเป๋าปลายทาง');
    if(!f.date)f.date=iso(now());
    if(f.type!=='xfer'){const l=store.get('jlast')||{};l[f.type]={cat:f.cat,wallet:f.wallet};store.set('jlast',l)}
    if(f.inst&&f.type==='exp'){fb.put('inst',{id:newId(),name:f.note||cat(f.cat).name,total:amt,months:f.months,start:f.date.slice(0,7),day:Math.min(28,+f.date.slice(8,10)),wallet:f.wallet,cat:f.cat,created:new Date().toISOString()});close();return toast(`สร้างรายการผ่อน ${f.months} งวดแล้ว`)}
    const o={id:f.id||newId(),type:f.type,amt,wallet:f.wallet,date:f.date,note:(f.note||'').trim()};
    if(f.type==='xfer')o.to=f.to;else o.cat=f.cat;
    o.updated=new Date().toISOString();
    fb.put('tx',o);close();toast(f.id?'แก้ไขแล้ว':'บันทึกแล้ว')},
  einst:v=>{const p=S.inst.find(p=>p.id===v);S.sheet='inst';S.f=p?{...p}:{name:'',total:'',months:10,start:iso(now()).slice(0,7),day:now().getDate()>28?28:now().getDate(),wallet:wals().find(w=>w.kind==='card')?.id||wals()[0]?.id,cat:cats('exp')[0]?.id};renderSheet()},
  saveinst:()=>{const f=S.f,o={id:f.id||newId(),name:(f.name||'').trim(),total:r2(+f.total),months:Math.round(+f.months),start:f.start,day:Math.min(28,Math.max(1,Math.round(+f.day)||1)),wallet:f.wallet,cat:f.cat};
    if(!o.name||!(o.total>0)||!(o.months>0)||!/^\d{4}-\d{2}$/.test(o.start||''))return toast('กรอกชื่อ ราคา จำนวนงวด และเดือนเริ่มให้ครบ');
    if(!o.wallet||!o.cat)return toast('เลือกกระเป๋าเงินและหมวด');
    fb.put('inst',o);close();toast('บันทึกแล้ว')},
  ecat:(v,b)=>{const c=S.cats.find(c=>c.id===v);S.sheet='cat';S.f=c?{...c}:{name:'',type:b.dataset.t,icon:'dots',color:COLORS[0]};renderSheet()},
  savecat:()=>{const f=S.f;if(!(f.name||'').trim())return toast('ใส่ชื่อหมวด');fb.put('cats',{id:f.id||newId(),name:f.name.trim(),type:f.type,icon:f.icon,color:f.color,order:f.order??nextOrder(S.cats)});close();toast('บันทึกแล้ว')},
  ewal:v=>{const w=S.wals.find(w=>w.id===v);S.sheet='wal';S.f=w?{...w}:{name:'',kind:'bank',start:0,color:COLORS[2]};renderSheet()},
  savewal:()=>{const f=S.f;if(!(f.name||'').trim())return toast('ใส่ชื่อกระเป๋า');fb.put('wals',{id:f.id||newId(),name:f.name.trim(),kind:f.kind,start:r2(parseFloat(f.start)||0),color:f.color,order:f.order??nextOrder(S.wals)});close();toast('บันทึกแล้ว')},
  del:()=>{const id=S.f.id,k=S.sheet;
    if(k==='tx')fb.del('tx',id);
    if(k==='inst')fb.del('inst',id);
    if(k==='cat')fb.del('cats',id);
    if(k==='wal')fb.bulk([{op:'del',col:'wals',id},...S.tx.filter(t=>t.wallet===id||t.to===id).map(t=>({op:'del',col:'tx',id:t.id})),...S.inst.filter(p=>p.wallet===id).map(p=>({op:'del',col:'inst',id:p.id}))]);
    close();toast('ลบแล้ว')},
  close,ovl:(v,b,e)=>{if(e.target===b)close()},
  lock:()=>{S.locked=true;S.pinMode='enter';S.pin='';renderGate()},
  chpin:()=>{S.locked=true;S.pinMode='new';S.pin='';renderGate()},
  pincancel:()=>{S.pinMode='enter';S.locked=false;render()},
  pinkey,
  forgot:async()=>{store.set(pinKey(),null);await fb.logout()},
  cfout:()=>{S.f.out=!S.f.out;render()},
  logout:async()=>{store.set(pinKey(),null);S.f={};await fb.logout()},
  csv:()=>{const q=s=>`"${String(s??'').replace(/"/g,'""')}"`,T={exp:'รายจ่าย',inc:'รายรับ',xfer:'โอน'};
    const rows=[['วันที่','เวลา','ประเภท','หมวด','จาก','ไปที่','จำนวนเงิน','บันทึก','ผ่อน'],...all().map(t=>[t.date.slice(0,10),t.date.slice(11,16),T[t.type],t.type==='xfer'?'':cat(t.cat).name,wal(t.wallet).name,t.type==='xfer'?wal(t.to).name:'',t.amt,t.note,t.inst?'ใช่':''])];
    const blob=new Blob(['﻿'+rows.map(r=>r.map(q).join(',')).join('\r\n')],{type:'text/csv;charset=utf-8'});
    const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=`jod-money-${iso(now()).slice(0,10)}.csv`;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),5000)}};

document.addEventListener('click',e=>{const b=e.target.closest('[data-a]');if(!b||b.disabled)return;if(b.tagName==='INPUT')return;const f=A[b.dataset.a];if(f)f(b.dataset.v,b,e)});
document.addEventListener('change',e=>{const b=e.target;if(b.dataset?.a==='instt'){S.f.inst=b.checked;renderSheet()}});
document.addEventListener('input',e=>{const t=e.target;if(t.id==='q'){S.q=t.value;$('#txlist').innerHTML=listHtml();return}const k=t.dataset?.f;if(!k)return;S.f[k]=t.value;if(S.sheet==='inst'&&(k==='total'||k==='months')){const p=$('#per');if(p)p.innerHTML=`งวดละ <b style="color:var(--ink)">${money((+S.f.total||0)/(+S.f.months||1))}</b>`}});
document.addEventListener('keydown',e=>{
  if(S.user&&S.locked&&!e.target.closest?.('input')){if(/^[0-9]$/.test(e.key))pinkey(e.key);else if(e.key==='Backspace')pinkey('bs');return}
  if(e.key==='Escape'&&S.sheet)close();
  if(S.sheet==='tx'&&!e.target.closest?.('input')){if(/^[0-9.]$/.test(e.key))A.key(e.key);else if(e.key==='Backspace')A.key('bs');else if(e.key==='Enter')A.savetx()}});
document.addEventListener('submit',async e=>{if(e.target.id!=='login')return;e.preventDefault();
  // read the fields BEFORE re-rendering the gate (re-render replaces the inputs)
  // iOS can slip in invisible or full-width characters; normalise before sending
  const email=$('#em').value.normalize('NFKC').replace(/[\s​-‍⁠﻿]/g,'').toLowerCase(),pw=$('#pw').value;
  S.busy=true;S.loginErr='';renderGate();
  try{await fb.login(email,pw)}catch(err){S.busy=false;const c=err.code||'';
    const M={'auth/invalid-credential':'อีเมลหรือรหัสผ่านไม่ถูกต้อง','auth/wrong-password':'รหัสผ่านไม่ถูกต้อง','auth/user-not-found':'ไม่พบผู้ใช้อีเมลนี้','auth/invalid-email':'รูปแบบอีเมลไม่ถูกต้อง','auth/user-disabled':'บัญชีนี้ถูกปิดใช้งาน','auth/too-many-requests':'ลองผิดหลายครั้ง รอสักครู่แล้วลองใหม่','auth/network-request-failed':'ไม่มีอินเทอร์เน็ต','auth/unauthorized-domain':'โดเมนนี้ยังไม่ได้รับอนุญาตใน Firebase (Authorized domains)','auth/operation-not-allowed':'ยังไม่ได้เปิดการล็อกอินแบบ Email/Password ใน Firebase'};
    S.loginErr=(M[c]||'เข้าสู่ระบบไม่สำเร็จ')+(c?` [${c.replace('auth/','')}]`:'')+(c==='auth/invalid-email'?` · แอปอ่านได้ว่า "${email}" (${email.length} ตัวอักษร)`:'');console.error(err);renderGate();const e2=$('#em');if(e2)e2.value=email}});

/* lock again when the app returns after 60s in the background */
let hiddenAt=0;
document.addEventListener('visibilitychange',()=>{if(document.hidden)hiddenAt=Date.now();else if(S.user&&!S.locked&&Date.now()-hiddenAt>60000&&store.get(pinKey())){S.locked=true;S.pinMode='enter';S.sheet=null;render()}});
addEventListener('online',()=>{S.online=true;render();trySeed()});
addEventListener('offline',()=>{S.online=false;render()});
matchMedia('(prefers-color-scheme: dark)').addEventListener?.('change',render);

let seeded=false;
async function trySeed(){if(seeded||!S.user)return;try{seeded=await fb.seedOnce(DEFAULTS)}catch(e){console.warn(e)}}
fb.setErrorHandler(e=>{console.error(e);toast(e.code==='permission-denied'?'ไม่มีสิทธิ์เข้าถึงข้อมูล (ตรวจสอบกฎ Firestore)':'บันทึกไม่สำเร็จ: '+(e.code||e.message))});
let rt;
fb.onUser(u=>{
  S.user=u||null;S.busy=false;seeded=false;S.cats=[];S.wals=[];S.inst=[];S.tx=[];S.pend={};
  if(u){S.locked=true;S.pinMode=store.get(pinKey())?'enter':'new';S.pin='';
    fb.listen(u.uid,(col,docs,pend)=>{S[col]=docs;S.pend[col]=pend;clearTimeout(rt);rt=setTimeout(render,30)});
    trySeed()}
  render()});

if('serviceWorker' in navigator)addEventListener('load',()=>navigator.serviceWorker.register('sw.js').catch(e=>console.warn('sw',e)));
