/* Bộ máy học Tin học. Lộ trình: lo-trinh.js. Clip: clip.js. Bài học: bai/l<lớp>-<bài>.js, sinh từ soan/ (xem HUONG-DAN-SOAN.md). */
(function(){
'use strict';
var L=window.LT,CO=window.CO||{},B=window.BAI=window.BAI||{},app=document.getElementById('app'),KEY='tin.v1',CL=window.CLIP||{},st;
try{st=JSON.parse(localStorage.getItem(KEY))||{}}catch(e){st={}}
['xong','on','bai','tick'].forEach(function(k){st[k]=st[k]||{}});
function luu(){try{localStorage.setItem(KEY,JSON.stringify(st))}catch(e){}}
function esc(s){return String(s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
function hl(s){var c=[];return esc(s).replace(/~([^~]+)~/g,function(a,b){c.push(b);return '\u0001'+(c.length-1)+'\u0002'}).replace(/\*([^*]+)\*/g,'<mark>$1</mark>').replace(/(^|[\s(])_([^_]+)_(?=$|[\s.,;:!?)])/g,'$1<i>$2</i>').replace(/\u0001(\d+)\u0002/g,function(a,b){return '<code>'+c[b]+'</code>'})}
function maLenh(a){return a&&a.length?'<pre class="ma" tabindex="0"><code>'+esc(a.join('\n'))+'</code></pre>':''}
function $(s){return app.querySelector(s)}
function $$(s){return Array.prototype.slice.call(app.querySelectorAll(s))}
function mix(a){a=a.slice();for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1)),t=a[i];a[i]=a[j];a[j]=t}return a}
function ngay(){var d=new Date();return Math.floor((d.getTime()-d.getTimezoneOffset()*6e4)/864e5)}
function mon(){return 'Tin học'}

/* ---- đọc nội dung bài ---- */
var LOAI={'#':'note','?':'mc','&':'group','~':'order','%':'tim','_':'fill','"':'open','^':'essay',':':'speak','>':'read','[':'clip','<':'lab'};
var cache={};
function doc(g,u){
  var k=g+'.'+u;if(k in cache)return cache[k];
  var t=B[g]&&B[g][u];if(!t)return null;
  var R={buoi:[],sd:[],tn:[]},cur=null,mode='';
  t.replace(/\r/g,'').trim().split(/\n\s*\n/).forEach(function(b){
    var l=b.split('\n').map(function(x){return x.trim()}).filter(Boolean),h=l[0];
    if(h.slice(0,3)==='==='){var p=h.slice(3).trim().split('|');cur={ten:p[0],phu:p[1],phut:p[2],items:[],bai:[]};R.buoi.push(cur);mode='';l.shift();if(!l.length)return;h=l[0]}
    if(h==='=SD'){mode='sd';l.shift()}
    if(h==='=TN'){mode='tn';l.shift()}
    if(mode){l.forEach(function(x){var i=x.indexOf(':');if(mode==='sd')R.sd.push([x.slice(0,i),x.slice(i+1).split(';').map(function(y){return y.trim()})]);else R.tn.push([x.slice(0,i),x.slice(i+1).trim()])});return}
    cur.items.push(muc(l,cur));
  });
  return cache[k]=R;
}
function muc(l,cur){
  var o={t:LOAI[l[0][0]],q:l[0].slice(1).trim(),l:[],ok:[],no:[],tc:[],mau:[],gt:'',go:'',ma:[]};
  if(!o.t)throw Error('Ký hiệu lạ: '+l[0]);
  var raw=[];
  l.slice(1).forEach(function(x){
    var c=x[0],r=x.slice(1).trim();
    if(o.t==='read'||o.t==='note'){raw.push(x);return}
    if(c==='|'){o.ma.push(x.slice(1));return}
    if(o.t==='lab'&&c==='='){o.mau.push(x.slice(1));return}
    if(o.t==='lab'&&c==='+'){o.l.push(r);return}
    if(c==='!')o.gt+=(o.gt?'\n':'')+r;
    else if(c==='$')o.go=r;
    else if(c==='@')o.n=+r;
    else if(c==='=')o.mau.push(r);
    else if(c==='*'&&x[1]===' ')o.tc.push(r);
    else if((o.t==='mc'||o.t==='tim')&&(c==='+'||c==='-')){o.l.push([r,c==='+'])}
    else if(c==='-')o.l.push(r);
    else if(o.t==='group'){var i=x.indexOf(':');o.l.push([x.slice(0,i),x.slice(i+1).split(';').map(function(y){return y.trim()}).filter(Boolean)])}
    else if(o.t==='order')o.l.push(x);
    else o.q+='\n'+x;
  });
  if(o.t==='read'){var p=o.q.split('|');o.ten=p[0].trim();o.ng=(p[1]||'').trim();o.mp3=(p[2]||'').trim();o.doan=raw;cur.bai.push(o);cur.nay=o}
  else if(o.t==='note')o.l=raw;
  else if(o.t==='clip'){var q=o.q.split('|');o.q=q[0].trim();o.hoi=(q[1]||'').trim()}
  else if(o.t==='lab'){var w=o.q.split('|');o.ng=w[0].trim();o.q=w.slice(1).join('|').trim()}
  o.ctx=cur.nay||null;
  return o;
}
function thanBai(o){
  var h='',v=[];
  function x(){if(v.length){h+='<p class="th">'+v.map(hl).join('\n')+'</p>';v=[]}}
  o.doan.forEach(function(d){if(d[0]==='/'){var s=d.slice(1).trim();if(s)v.push(s);else x()}else{x();h+='<p>'+hl(d)+'</p>'}});x();
  return h;
}
function giay(o,dong){
  return '<article class="giay'+(dong?' dong':'')+'"><div class="hg" style="justify-content:space-between"><h3>'+hl(o.ten)+'</h3>'+(dong!==undefined?'<button class="nut nh mobai" type="button">'+(dong?'Mở bài đọc':'Thu gọn')+'</button>':'')+'</div><div class="than">'+(o.mp3?'<audio controls preload="metadata" onerror="this.remove()" src="am-thanh/'+o.mp3+'.mp3" aria-label="Nghe đọc bài"></audio>':'')+thanBai(o)+'<p class="ng">'+hl(o.ng)+'</p></div></article>';
}
function noiGiay(){var b=$('.mobai');if(b)b.onclick=function(){var d=$('.giay').classList.toggle('dong');b.textContent=d?'Mở bài đọc':'Thu gọn'}}

/* ---- tiến độ ---- */
function id(g,u,b){return g+'.'+u+'.'+b}
function demXong(g,u){var R=CO[g]&&CO[g][u],n=0;if(!R)return[0,0];R.forEach(function(x,i){if(st.xong[id(g,u,i+1)])n++});return[n,R.length]}
function canOn(){var t=ngay();return Object.keys(st.on).filter(function(k){return st.on[k].d<=t})}
var HEN=[1,3,7,14,30];
function ghiOn(k,dung){var o=st.on[k];
  if(!dung)st.on[k]={h:0,d:ngay()+1};
  else if(o&&o.d<=ngay()){o.h++;if(o.h>=HEN.length)delete st.on[k];else o.d=ngay()+HEN[o.h]}
  luu()}
function layMuc(k){var p=k.split('.'),R=doc(p[0],p[1]),b=R&&R.buoi[p[2]-1];return b&&b.items[p[3]]}

/* ---- các trang ---- */
function trang(h){app.innerHTML=h;window.scrollTo(0,0)}
function thanh(ve,chu){return '<div class="w rong bar"><a href="#'+ve+'">← '+chu+'</a><span class="hg" style="gap:20px"><a href="#/on">Ôn tập'+(canOn().length?' ('+canOn().length+')':'')+'</a><a href="#/clip">Kho clip</a><a href="#/thu">Chạy thử</a><a href="#/so-tay">Sổ tay</a></span></div>'}
var CHAN='<footer><div class="w rong">Lộ trình theo tên bài trong bộ sách Kết nối tri thức với cuộc sống. Các em học cùng sách giáo khoa. Phần giảng, câu hỏi, bài thực hành và clip do người làm trang biên soạn; đây không phải trang của Nhà xuất bản.</div></footer>';
function nha(){
  var n=canOn().length;
  function khoi(t,p,a){return '<section><h2>'+t+'</h2><p class="mo">'+p+'</p><div class="lop">'+a.map(function(g){var s=[0,0];Object.keys(CO[g]||{}).forEach(function(u){var d=demXong(g,u);s[0]+=d[0];s[1]+=d[1]});return '<a href="#/'+g+'"><b>'+g+'</b><span>Lớp '+g+'</span><span>'+(s[0]?'Đã học '+s[0]+'/'+s[1]+' buổi':'Chưa học')+'</span></a>'}).join('')+'</div></section>'}
  var nc=Object.keys(CL).length;
  trang('<header class="to"><div class="w rong"><h1>Tự học Tin học<br>lớp 3 đến lớp 12</h1><p>Theo lộ trình sách Kết nối tri thức với cuộc sống. Xem clip ngắn, làm bài tập và chạy thử chương trình ngay trên trang.</p></div></header><main class="w rong">'+
  (tenCuoi()?'<section><h2>Học tiếp</h2><div class="hg"><a class="nut" href="#/'+st.cuoi.replace(/\./g,'/')+'">Lớp '+st.cuoi.split('.')[0]+': '+esc(tenCuoi())+'</a>'+(n?'<a class="nut nh" href="#/on">Ôn '+n+' câu đến hạn</a>':'')+'</div></section>':'')+
  khoi('Tiểu học','Làm quen máy tính, tìm thông tin, tạo bài trình chiếu và chương trình đầu tiên.',[3,4,5])+
  khoi('Trung học cơ sở','Hiểu thông tin và mạng, dùng bảng tính, nghĩ theo thuật toán.',[6,7,8,9])+
  khoi('Trung học phổ thông','Lập trình Python, cơ sở dữ liệu và SQL, trang web với HTML và CSS, trí tuệ nhân tạo.',[10,11,12])+
  '<section><h2>Dùng thêm khi cần</h2><ul class="ds"><li><a href="#/clip"><span class="so">▶</span><span><b>Kho clip</b><span class="mo">'+nc+' clip ngắn dưới một phút, tìm theo từ khóa hoặc chủ đề</span></span><span class="tt">Mở</span></a></li><li><a href="#/thu"><span class="so">›_</span><span><b>Chạy thử</b><span class="mo">Viết và chạy Python, SQL, HTML và CSS ngay trên trang, không cần cài đặt</span></span><span class="tt">Mở</span></a></li></ul></section>'+
  '<section><h2>Cách học một bài</h2><ol class="buoc"><li><span><b>Đoán trước.</b> Trả lời câu hỏi mở đầu rồi mới xem clip hoặc đọc phần giảng.</span></li><li><span><b>Làm trên máy.</b> Bài có khung lệnh thì tự gõ, bấm Chạy thử, sửa cho đến khi vừa ý rồi mới nộp.</span></li><li><span><b>Sai thì đọc lời giải.</b> Máy chỉ ra chỗ khác nhau và cho học tiếp ngay.</span></li><li><span><b>Ôn đúng hẹn.</b> Câu làm sai tự quay lại sau 1, 3, 7, 14 và 30 ngày trong mục Ôn tập.</span></li></ol></section></main>'+CHAN);
}
function tenCuoi(){if(!st.cuoi)return '';var p=st.cuoi.split('.'),R=CO[p[0]]&&CO[p[0]][p[1]];return R&&R[p[2]-1]||''}
function trangLop(g){
  var X=L[g];if(!X)return nha();
  var h='',ky='';
  X.bai.forEach(function(u){
    if(u.ky!==ky){ky=u.ky;h+=(h?'</div></section>':'')+'<section><h2>'+esc(ky)+'</h2><div>'}
    var d=demXong(g,u.so),co=d[1]>0,cl=clipBai(g,u.so);
    var ten='<span><b>'+esc(u.ten)+'</b>'+(cl.length?'<span class="mo" style="display:block">'+cl.length+' clip</span>':'')+'</span>';
    if(co)h+='<ul class="ds" style="border-top:0"><li><a href="#/'+g+'/'+u.so+'"><span class="so">'+u.hs+'</span>'+ten+'<span class="tt'+(d[0]===d[1]?' x':'')+'">'+(d[0]===d[1]?'Đã xong':d[0]?d[0]+'/'+d[1]+' buổi':'Vào học')+'</span></a></li></ul>';
    else if(cl.length)h+='<details class="u"><summary><span class="so">'+u.hs+'</span>'+ten+'<span class="tt c">Xem clip trước</span></summary><div class="trong"><p>Bài học đang soạn. Em xem clip trước nhé.</p>'+luoi(cl)+'</div></details>';
    else h+='<div class="u cho"><span class="so">'+u.hs+'</span>'+ten+'<span class="tt c">Đang soạn</span></div>';
  });
  trang(thanh('/','Chọn lớp')+'<header class="to"><div class="w rong"><h1>'+mon(g)+' '+g+'</h1><p>'+esc(X.mt)+'</p></div></header><main class="w">'+
  '<section><h2>Nhịp học gợi ý</h2><p>'+esc(X.nhip)+'</p></section>'+h+'</div></section></main>'+CHAN);
}
/* ---- clip ---- */
function clipBai(g,u){return Object.keys(CL).filter(function(m){return CL[m].b.indexOf(g+'.'+u)>=0})}
function xemClip(m){var x=CL[m];if(!x)return '';return '<figure class="clip"><video controls playsinline preload="none" poster="clip/'+x.f+'.jpg" src="clip/'+x.f+'.mp4"></video><figcaption><b>'+esc(x.t)+'</b><span>'+esc(x.mo)+'</span></figcaption></figure>'}
function luoi(a){return '<ul class="luoi">'+a.map(function(m){var x=CL[m];return '<li data-t="'+esc(boDau((x.t+' '+x.mo+' '+x.ds).toLowerCase()))+'"><a href="#/clip/'+m+'"><img loading="lazy" width="108" height="192" alt="" src="clip/'+x.f+'.jpg"><span>'+esc(x.t)+'</span></a></li>'}).join('')+'</ul>'}
function khoClip(m){
  var x=CL[m];
  if(x){var b=x.b.filter(function(k){var p=k.split('.');return timBai(p[0],p[1])});
    trang(thanh('/clip','Kho clip')+'<main class="w"><section>'+xemClip(m)+(x.hoi?'<h2>Nghĩ thêm</h2><p>'+esc(x.hoi)+'</p>':'')+'</section>'+(b.length?'<section><h2>Học cùng bài</h2><ul class="ds">'+b.map(function(k){var p=k.split('.'),u=timBai(p[0],p[1]),co=CO[p[0]]&&CO[p[0]][p[1]];return '<li><a href="#/'+p[0]+(co?'/'+p[1]:'')+'"><span class="so">'+p[0]+'</span><span><b>Bài '+u.hs+'. '+esc(u.ten)+'</b><span class="mo">Lớp '+p[0]+'</span></span><span class="tt'+(co?'':' c')+'">'+(co?'Vào học':'Đang soạn')+'</span></a></li>'}).join('')+'</ul></section>':'')+'</main>');return}
  var D={},T=[];Object.keys(CL).forEach(function(k){var d=CL[k].ds;if(!D[d]){D[d]=[];T.push(d)}D[d].push(k)});
  trang(thanh('/','Trang chính')+'<main class="w rong"><section><h1 style="color:var(--muc);font-size:32px">Kho clip</h1><p>'+Object.keys(CL).length+' clip ngắn. Mỗi clip trả lời một câu hỏi.</p><input class="go" id="tim" type="search" placeholder="Tìm: mật khẩu, vòng lặp, RAM, SQL…" aria-label="Tìm clip"></section>'+T.map(function(d){return '<section class="nc"><h2>'+esc(d)+'</h2>'+luoi(D[d])+'</section>'}).join('')+'<p id="ko" hidden>Chưa có clip nào khớp. Em thử từ ngắn hơn.</p></main>');
  $('#tim').oninput=function(){var q=boDau(this.value.trim().toLowerCase()),c=0;$$('.luoi li').forEach(function(l){var s=l.getAttribute('data-t').indexOf(q)>=0;l.hidden=!s;if(s)c++});$$('.nc').forEach(function(s){s.hidden=!s.querySelector('li:not([hidden])')});$('#ko').hidden=c>0};
}
/* ---- chạy lệnh ---- */
var THU={python:'Python',sql:'SQL',html:'HTML và CSS'},CDN='https://cdn.jsdelivr.net/npm/',dangTai={},DB=null;
var BANG="CREATE TABLE hoc_sinh(ma TEXT PRIMARY KEY, ten TEXT, lop TEXT, diem REAL);INSERT INTO hoc_sinh VALUES('HS01','Lan','11A1',8.5),('HS02','Nam','11A2',6.0),('HS03','An','11A1',9.0),('HS04','Bình','11A3',7.5),('HS05','Chi','11A2',8.0),('HS06','Dũng','11A1',5.5);CREATE TABLE sach(ma TEXT PRIMARY KEY, ten TEXT, loai TEXT);INSERT INTO sach VALUES('S1','Dế Mèn phiêu lưu kí','Truyện'),('S2','Python cơ bản','Tin học'),('S3','Lịch sử Việt Nam','Lịch sử'),('S4','Thiết kế web','Tin học');CREATE TABLE muon(ma_hs TEXT, ma_sach TEXT, ngay TEXT);INSERT INTO muon VALUES('HS01','S2','2027-01-05'),('HS03','S1','2027-01-06'),('HS03','S4','2027-01-12'),('HS05','S2','2027-01-15');";
function taiMa(a,xong,hong){
  (function b(i){if(i>=a.length)return xong();if(dangTai[a[i]])return b(i+1);
    var s=document.createElement('script');s.src=CDN+a[i];s.onload=function(){dangTai[a[i]]=1;b(i+1)};s.onerror=function(){s.remove();hong()};document.head.appendChild(s)})(0)}
var MANG='Chưa tải được bộ chạy lệnh. Em kiểm tra mạng rồi bấm lại nhé.';
function loiPy(e){var t=e.toString(),d=/line (\d+)/.exec(t),g={NameError:'Có tên chưa được tạo hoặc gõ sai chính tả.',SyntaxError:'Câu lệnh viết sai quy tắc. Em xem dấu hai chấm, dấu ngoặc và dấu nháy.',ParseError:'Câu lệnh viết sai quy tắc. Em xem dấu hai chấm, dấu ngoặc và dấu nháy.',IndentationError:'Lề thụt vào chưa đúng.',TypeError:'Đang dùng lẫn kiểu dữ liệu, ví dụ cộng chữ với số.',ValueError:'Giá trị không đổi được sang kiểu cần dùng.',ZeroDivisionError:'Đang chia cho 0.',IndexError:'Chỉ số vượt ra ngoài danh sách.',TimeLimitError:'Chương trình chạy quá lâu, có thể vòng lặp không dừng.'},n=/^(\w+)/.exec(t);
  return (d?'Dòng '+d[1]+': ':'')+(g[n&&n[1]]||'Chương trình gặp lỗi.')+'\n'+t}
function chayPy(ma,vao,xong){
  taiMa(['skulpt@1.2.0/dist/skulpt.min.js','skulpt@1.2.0/dist/skulpt-stdlib.js'],function(){
    var S=window.Sk,ra='',i=0;
    S.configure({output:function(t){ra+=t;if(ra.length>20000)throw new Error('In ra quá nhiều')},read:function(f){if(!S.builtinFiles||!S.builtinFiles.files[f])throw "Không có tệp "+f;return S.builtinFiles.files[f]},inputfun:function(){if(vao&&i<vao.length)return vao[i++];if(vao)throw new Error('Chương trình đọc nhiều dữ liệu hơn đề bài cho');var v=window.prompt(arguments[0]||'Nhập dữ liệu:');return v===null?'':v},inputfunTakesPrompt:true,__future__:S.python3,execLimit:4000});
    S.misceval.asyncToPromise(function(){return S.importMainWithBody('<stdin>',false,ma,true)}).then(function(){xong({ra:ra})},function(e){xong({ra:ra,loi:loiPy(e)})})
  },function(){xong({mang:MANG})})}
function chaySql(ma,xong){
  taiMa(['sql.js@1.13.0/dist/sql-asm.js'],function(){
    (DB?Promise.resolve(DB):window.initSqlJs().then(function(q){return DB=q})).then(function(q){
      var d=new q.Database(),o={};
      try{d.run(BANG);o.kq=d.exec(ma);o.het=['hoc_sinh','sach','muon'].map(function(b){try{return JSON.stringify(d.exec('SELECT * FROM '+b+' ORDER BY 1,2,3')[0]||{values:[]})}catch(e){return 'mất bảng '+b}})}catch(e){o.loi='Câu lệnh chưa chạy được: '+e.message}
      d.close();xong(o)},function(){xong({mang:MANG})})
  },function(){xong({mang:MANG})})}
function bangSql(r){return r.map(function(t){return '<div class="cuon"><table><thead><tr>'+t.columns.map(function(c){return '<th>'+esc(c)+'</th>'}).join('')+'</tr></thead><tbody>'+t.values.map(function(d){return '<tr>'+d.map(function(c){return '<td>'+esc(c===null?'NULL':c)+'</td>'}).join('')+'</tr>'}).join('')+'</tbody></table></div>'}).join('')}
function phong(cha,ng,ma,vao){
  var d=document.createElement('div');d.className='phong';
  d.innerHTML='<textarea class="sm" spellcheck="false" autocapitalize="off" autocomplete="off" autocorrect="off" aria-label="Khung viết lệnh '+THU[ng]+'"></textarea><div class="phim">'+(ng==='python'?['    ',':','(',')','"','=','[',']']:ng==='sql'?["'",'=','*',',','>','<',';','(',')']:['<','>','/','=','"','{','}',':',';']).map(function(p){return '<button type="button" data-p="'+esc(p)+'">'+(p==='    '?'Thụt lề':esc(p))+'</button>'}).join('')+'</div><div class="hg"><button class="nut nh" type="button">Chạy thử</button>'+(ng==='sql'?'<details class="bg"><summary class="lk">Xem các bảng dữ liệu</summary><div></div></details>':'')+'</div><div class="ra" hidden role="status"></div>';
  cha.appendChild(d);
  var e=d.querySelector('textarea'),ra=d.querySelector('.ra'),n=d.querySelector('.hg .nut'),bg=d.querySelector('.bg');e.value=ma;
  function cao(){e.style.height='auto';e.style.height=Math.max(132,e.scrollHeight+4)+'px'}
  function chen(t){var a=e.selectionStart,b=e.selectionEnd;e.value=e.value.slice(0,a)+t+e.value.slice(b);e.selectionStart=e.selectionEnd=a+t.length;e.focus();cao()}
  e.oninput=cao;cao();
  e.onkeydown=function(v){if(v.key==='Enter'&&ng==='python'&&!v.isComposing){var l=e.value.slice(0,e.selectionStart).split('\n').pop(),t=/^ */.exec(l)[0];if(/:\s*$/.test(l))t+='    ';if(t){v.preventDefault();chen('\n'+t)}}};
  Array.prototype.forEach.call(d.querySelectorAll('.phim button'),function(b){b.onmousedown=function(v){v.preventDefault()};b.onclick=function(){chen(b.getAttribute('data-p'))}});
  function hien(h){ra.hidden=false;ra.innerHTML=h}
  if(bg)bg.ontoggle=function(){if(bg.open&&!bg.dataset.r)chaySql('SELECT * FROM hoc_sinh;SELECT * FROM sach;SELECT * FROM muon',function(r){if(r.mang)return hien(esc(r.mang));bg.dataset.r=1;bg.lastChild.innerHTML=['hoc_sinh','sach','muon'].map(function(t,i){return '<p><b>'+t+'</b></p>'+bangSql([r.kq[i]])}).join('')})};
  n.onclick=function(){
    if(ng==='html'){hien('<iframe sandbox="" title="Kết quả trang web"></iframe>');ra.firstChild.srcdoc=e.value;return}
    n.disabled=true;n.textContent='Đang chạy…';
    function xong(r){n.disabled=false;n.textContent='Chạy thử';if(r.mang)return hien('<p>'+esc(r.mang)+'</p>');
      if(ng==='python')hien((r.ra?'<pre>'+esc(r.ra)+'</pre>':r.loi?'':'<p>Chương trình chạy xong nhưng chưa in gì ra màn hình.</p>')+(r.loi?'<p class="lo">'+esc(r.loi)+'</p>':''));
      else hien(r.loi?'<p class="lo">'+esc(r.loi)+'</p>':r.kq.length?bangSql(r.kq):'<p>Đã thực hiện. Câu lệnh này không trả về bảng kết quả. Muốn xem bảng sau khi đổi, em viết thêm một câu SELECT.</p>')}
    var m=e.value;if(ng==='python')chayPy(m,vao&&vao.length&&vao[0]!==''?vao[0].split(';').map(function(t){return t.trim()}):null,xong);else chaySql(m,xong)};
  return{lay:function(){return e.value},khoa:function(){e.readOnly=true},bao:function(t){hien('<p>'+esc(t)+'</p>')}}}
function dep(s){return s.split('\n').map(function(x){return x.replace(/\s+/g,' ').trim()}).join('\n').trim()}
function chamMa(o,ma,xong){
  var mau=o.mau.join('\n');
  if(!ma.trim())return xong({d:false,kem:'<p>Khung lệnh còn trống.</p>'});
  if(o.ng==='python'){
    var T=o.l.length?o.l:[''],i=0;
    (function b(){if(i>=T.length)return xong({d:true,kem:'<p>Chạy đúng với '+(T.length>1?'cả '+T.length+' bộ dữ liệu thử':'yêu cầu của đề')+'.</p>'});
      var v=T[i]===''?[]:T[i].split(';').map(function(t){return t.trim()});
      chayPy(mau,v,function(m){if(m.mang)return xong(m);chayPy(ma,v,function(e){if(e.mang)return xong(e);
        if(e.loi||dep(e.ra)!==dep(m.ra))return xong({d:false,mauLoi:m.loi,kem:(v.length?'<p>Khi nhập '+esc(v.join(', '))+':</p>':'')+'<p><b>Kết quả của em</b></p><pre>'+esc(e.ra||'(không in gì)')+(e.loi?'\n'+esc(e.loi):'')+'</pre><p><b>Kết quả cần có</b></p><pre>'+esc(m.ra)+'</pre>'});
        i++;b()})})})();
  }else if(o.ng==='sql'){
    chaySql(mau,function(m){if(m.mang)return xong(m);chaySql(ma,function(e){if(e.mang)return xong(e);if(e.loi)return xong({d:false,kem:'<p class="lo">'+esc(e.loi)+'</p>'});
      function g(r){var t=r.kq.length?r.kq[r.kq.length-1].values.map(function(x){return JSON.stringify(x)}):[];return(/order\s+by/i.test(mau)?t:t.sort()).join('|')}
      var d=m.het.join()===e.het.join()&&(!m.kq.length||g(m)===g(e));
      xong({d:d,mauLoi:m.loi,kem:d?'':'<p><b>Kết quả của em</b></p>'+(e.kq.length?bangSql(e.kq.slice(-1)):'<p>(không có bảng kết quả)</p>')+(m.kq.length?'<p><b>Kết quả cần có</b></p>'+bangSql(m.kq.slice(-1)):'<p>Dữ liệu trong bảng sau khi chạy chưa giống yêu cầu.</p>')})})});
  }else{
    var D=new DOMParser().parseFromString(ma,'text/html'),t=[];
    o.l.forEach(function(x){var k=x.lastIndexOf('|'),p=[x.slice(0,k),x.slice(k+1)],s=p[0].trim(),ok;if(s[0]==='/')ok=new RegExp(s.slice(1),'i').test(ma);else try{ok=!!D.querySelector(s)}catch(e){ok=false}if(!ok)t.push(p[1].trim())});
    xong({d:!t.length,kem:t.length?'<p>Còn thiếu:</p><ul>'+t.map(function(y){return '<li>'+hl(y)+'</li>'}).join('')+'</ul>':''});
  }}
function phongThu(ng){ng=THU[ng]?ng:'python';
  var M={python:'ten = input("Bạn tên gì? ")\nprint("Chào", ten)\nfor i in range(1, 6):\n    print(i, "x 2 =", i * 2)',sql:"SELECT ten, lop, diem\nFROM hoc_sinh\nWHERE diem >= 8\nORDER BY diem DESC;",html:'<style>\n  h1 { color: teal; }\n</style>\n<h1>Trang của em</h1>\n<p>Xin chào các bạn!</p>\n<ul>\n  <li>Thích đọc sách</li>\n  <li>Thích lập trình</li>\n</ul>'};
  trang(thanh('/','Trang chính')+'<main class="w"><section id="ps"><h1 style="color:var(--muc);font-size:32px">Chạy thử</h1><p>Viết lệnh rồi bấm *Chạy thử*. Lần đầu cần có mạng. Khung này không tự lưu, em sao chép lại nếu cần giữ.</p><div class="hg">'.replace('*Chạy thử*','<b>Chạy thử</b>')+Object.keys(THU).map(function(t){return '<a class="nut'+(t===ng?'':' nh')+'" href="#/thu/'+t+'"'+(t===ng?' aria-current="page"':'')+'>'+THU[t]+'</a>'}).join('')+'</div></section></main>');
  phong($('#ps'),ng,M[ng]);}
function timBai(g,u){return L[g]&&L[g].bai.filter(function(x){return String(x.so)===String(u)})[0]}
function trangBai(g,u){
  var X=timBai(g,u),R=doc(g,u);if(!X||!R)return trangLop(g);
  var d=demXong(g,u);
  trang(thanh('/'+g,'Lớp '+g)+'<main class="w"><section><p class="loai">'+mon(g)+' '+g+' · '+'Bài '+X.hs+'</p><h1 style="color:var(--muc);font-size:clamp(28px,7vw,40px);line-height:1.2">'+esc(X.ten)+'</h1><div class="vach" role="progressbar" aria-valuenow="'+d[0]+'" aria-valuemax="'+d[1]+'" aria-label="Số buổi đã học"><i style="width:'+d[0]/d[1]*100+'%"></i></div></section>'+
  '<section><ul class="ds">'+R.buoi.map(function(b,i){var s=st.xong[id(g,u,i+1)];return '<li><a href="#/'+g+'/'+u+'/'+(i+1)+'"><span class="so">'+(i+1)+'</span><span><b>'+esc(b.ten)+'</b><span class="mo">'+esc(b.phu)+' · khoảng '+b.phut+' phút</span></span><span class="tt'+(s?' x':'')+'">'+(s?(s.t?s.d+'/'+s.t+' đúng':'Đã học'):'Vào học')+'</span></a></li>'}).join('')+'</ul></section>'+
  '<section><div class="hg"><a class="nut nh" href="#/'+g+'/'+u+'/so-do">Sơ đồ tư duy của bài</a></div></section>'+
(clipBai(g,u).length?'<section><h2>Clip của bài</h2>'+luoi(clipBai(g,u))+'</section>':'')+'</main>'+CHAN);
}
var MAU=['#4b2a7b','#a81f45','#0f6a63','#9a4a00','#2557a7','#5d6b12'];
function soDo(g,u){
  var X=timBai(g,u),R=doc(g,u);if(!R)return trangLop(g);
  function ve(a,o){return a.map(function(x){return '<div class="n" style="--m:'+MAU[x[2]%6]+'"><b>'+esc(x[0])+'</b><ul>'+x[1].map(function(y){return '<li><span>'+hl(y)+'</span></li>'}).join('')+'</ul></div>'}).join('')}
  var a=R.sd.map(function(x,i){return[x[0],x[1],i]});
  trang(thanh('/'+g+'/'+u,'Về bài học')+'<main class="w rong"><section><h1 style="color:var(--muc);font-size:28px">Sơ đồ tư duy</h1><p>Đọc qua một lượt, bấm *Tự nhớ* để che các ý, nói to từng ý rồi chạm vào để kiểm tra.</p><div class="hg"><button class="nut" id="tn" type="button">Tự nhớ</button><button class="nut nh" type="button" id="in">In sơ đồ</button></div></section><div class="sd"><div class="tam">'+esc(X.ten)+'</div><div class="nhanh trai">'+ve(a.filter(function(x,i){return i%2}))+'</div><div class="nhanh phai">'+ve(a.filter(function(x,i){return !(i%2)}))+'</div></div></main>');
  app.innerHTML=app.innerHTML.replace('*Tự nhớ*','<b>Tự nhớ</b>');
  $('#tn').onclick=function(){var c=$('.sd').classList.toggle('che');$$('.sd li').forEach(function(x){x.classList.remove('mo2');if(c)x.tabIndex=0;else x.removeAttribute('tabindex')});this.textContent=c?'Hiện tất cả':'Tự nhớ'};
  $$('.sd li').forEach(function(x){x.onclick=x.onkeydown=function(e){if(e.type==='click'||e.key==='Enter')x.classList.toggle('mo2')}});
  $('#in').onclick=function(){window.print()};
}
function soTay(){
  var h='',n=0;
  Object.keys(window.STAY).forEach(function(g){Object.keys(STAY[g]).forEach(function(u){h+='<section data-g="'+g+'"><h2>Lớp '+g+', bài '+timBai(g,u).hs+': '+esc(timBai(g,u).ten)+'</h2><dl class="tn">'+STAY[g][u].map(function(x){n++;return '<div><dt>'+esc(x[0])+'</dt><dd>'+hl(x[1])+'</dd></div>'}).join('')+'</dl></section>'})});
  trang(thanh('/','Trang chính')+'<main class="w"><section><h1 style="color:var(--muc);font-size:32px">Sổ tay thuật ngữ</h1><p>'+n+' khái niệm cần nhớ, giải thích ngắn kèm ví dụ.</p><input class="go" id="tim" type="search" placeholder="Tìm: bit, biến, khóa chính, thẻ…" aria-label="Tìm thuật ngữ"></section>'+h+'<p id="ko" hidden>Chưa có khái niệm này. Em thử từ ngắn hơn nhé.</p></main>'+CHAN);
  $('#tim').oninput=function(){var q=boDau(this.value.trim().toLowerCase()),c=0;$$('.tn div').forEach(function(d){var s=boDau(d.textContent.toLowerCase()).indexOf(q)>=0;d.hidden=!s;if(s)c++});$$('section[data-g]').forEach(function(s){s.hidden=!s.querySelector('.tn div:not([hidden])')});$('#ko').hidden=c>0};
}

/* ---- so câu trả lời gõ ---- */
function boDau(s){return s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/đ/g,'d').replace(/Đ/g,'D').normalize('NFC')}
function gon(s){var z=s.trim();s=s.normalize('NFD').toLowerCase();
  s=s.replace(/([ou])([\u0300\u0301\u0303\u0309\u0323])([aey])(?![a-zđ\u0300-\u036f])/g,'$1$3$2');
  return s.normalize('NFC').replace(/[.,;:!?"“”'‘’()…\-–]/g,' ').replace(/\s+/g,' ').trim()||z}
function soChu(s){return(s.trim().match(/\S+/g)||[]).length}

/* ---- phòng học ---- */
var KHEN=[['Giỏi lắm!','Chính xác!','Em nhớ bài tốt quá!','Tuyệt vời!','Đúng rồi!'],['Chính xác!','Suy luận tốt!','Đúng rồi, tiếp tục nhé!','Nắm bài rất chắc!','Cẩn thận lắm!'],['Chính xác.','Nắm vững rồi.','Suy luận chặt chẽ.','Đọc đề rất kĩ.','Làm rất gọn.']];
function khen(g,chuoi){if(chuoi>=5&&chuoi%5===0)return chuoi+' câu đúng liên tiếp!';var a=KHEN[g<6?0:g<10?1:2];return a[Math.floor(Math.random()*a.length)]}
var TEN={note:'Kiến thức',clip:'Xem clip',lab:'Thực hành trên máy',mc:'Chọn câu trả lời đúng',group:'Xếp nhóm',order:'Sắp xếp theo thứ tự',tim:'Tìm trong câu',fill:'Gõ câu trả lời',open:'Viết câu trả lời',essay:'Làm sản phẩm',speak:'Trình bày',read:'Đọc bài'};
var dongHo=null;
function hoc(g,u,b){
  var R=doc(g,u),X=R&&R.buoi[b-1];if(!X)return trangBai(g,u);
  st.cuoi=id(g,u,b);luu();
  chay(X.items.map(function(x,i){return[id(g,u,b)+'.'+i,x]}),+g,X.ten,'/'+g+'/'+u,function(d,t){
    st.xong[id(g,u,b)]={d:d,t:t,n:ngay()};
    var nx=R.buoi[b]?'/'+g+'/'+u+'/'+(+b+1):'';st.cuoi=nx?id(g,u,+b+1):id(g,u,b);luu();
    return{nx:nx,sd:'/'+g+'/'+u+'/so-do'}});
}
function onTap(){
  var a=canOn().filter(layMuc).slice(0,15);
  if(!a.length){var c=Object.keys(st.on).length;trang(thanh('/','Trang chính')+'<main class="w"><section><h1 style="color:var(--muc);font-size:32px">Ôn tập</h1><p>'+(c?'Hôm nay không có câu nào đến hạn. Còn '+c+' câu sẽ quay lại trong những ngày tới.':'Chưa có câu nào cần ôn. Khi em làm sai một câu, câu đó sẽ xuất hiện ở đây vào hôm sau.')+'</p><div><a class="nut" href="#/">Vào học bài</a></div></section></main>');return}
  chay(a.map(function(k){return[k,layMuc(k)]}),+a[0].split('.')[0],'Ôn tập','/',function(){return{}});
}
function chay(Q,g,ten,ve,xong){
  var i=0,dung=0,tong=0,chuoi=0;
  function buoc(){
    clearInterval(dongHo);
    if(i>=Q.length)return het();
    var k=Q[i][0],o=Q[i][1],hai=o.ctx&&o.t!=='read'&&o.t!=='essay'&&o.t!=='note'&&o.t!=='speak'&&o.t!=='clip'&&o.t!=='lab';
    trang('<div class="w rong"><div class="bar"><a href="#'+ve+'">← Thoát</a><span class="mo">'+esc(ten)+' · '+(i+1)+'/'+Q.length+'</span></div><div class="vach"><i style="width:'+i/Q.length*100+'%"></i></div></div><div class="w'+(hai?' rong hoc hai':' hoc')+'">'+(hai?giay(o.ctx,true):'')+'<div class="cot" id="c"><p class="loai">'+TEN[o.t]+'</p></div></div>');
    noiGiay();VE[o.t](o,k,$('#c'));
  }
  function tiep(c,chu){var d=document.createElement('div');d.className='hg';d.innerHTML='<button class="nut" type="button">'+(chu||'Tiếp tục')+'</button>';c.appendChild(d);var n=d.firstChild;n.onclick=function(){i++;buoc()};return n}
  function cham(c,o,k,d,kem){
    tong++;if(d){dung++;chuoi++}else chuoi=0;ghiOn(k,d);
    var x=document.createElement('div');x.className='kq '+(d?'d':'s');x.setAttribute('role','status');
    x.innerHTML='<b>'+(d?khen(g,chuoi):'Chưa đúng. Em xem lại nhé.')+'</b>'+(kem?'<p>'+kem+'</p>':'')+(o.gt?'<p>'+hl(o.gt)+'</p>':'');
    c.appendChild(x);var n=tiep(c);n.focus({preventScroll:true});x.scrollIntoView({block:'nearest'})}
  function de(o){return '<p class="de">'+hl(o.q)+'</p>'+(o.t==='lab'?'':maLenh(o.ma))+(o.go?'<details><summary class="lk">Gợi ý</summary><p>'+hl(o.go)+'</p></details>':'')}
  function them(c,h){var d=document.createElement('div');d.style.display='grid';d.style.gap='16px';d.innerHTML=h;c.appendChild(d);return d}
  var VE={
    note:function(o,k,c){var h='',ul=0,m=[];function xm(){if(m.length){h+=maLenh(m);m=[]}}o.l.forEach(function(x){if(x[0]==='|'){if(ul){h+='</ul>';ul=0}m.push(x.slice(1));return}xm();if(x[0]==='-'){h+=(ul?'':'<ul>')+'<li>'+hl(x.slice(1).trim())+'</li>';ul=1}else{h+=(ul?'</ul>':'')+'<p>'+hl(x)+'</p>';ul=0}});them(c,'<h2>'+hl(o.q)+'</h2><div class="ghi">'+h+(ul?'</ul>':'')+maLenh(m)+'</div>');tiep(c,'Em đã hiểu')},
    read:function(o,k,c){them(c,giay(o));tiep(c,'Em đã đọc xong')},
    mc:function(o,k,c){var a=mix(o.l),x=them(c,de(o)+'<div class="pa">'+a.map(function(y){return '<button type="button">'+hl(y[0])+'</button>'}).join('')+'</div>');
      var n=Array.prototype.slice.call(x.querySelectorAll('.pa button'));n.forEach(function(e,j){e.onclick=function(){n.forEach(function(z,m){z.disabled=true;if(a[m][1])z.classList.add('dung')});if(!a[j][1])e.classList.add('sai');cham(c,o,k,a[j][1])}})},
    tim:function(o,k,c){var x=them(c,de(o)+'<p class="cau">'+o.l.map(function(y){return '<button type="button">'+hl(y[0])+'</button>'}).join(' ')+'</p><div class="hg"><button class="nut" type="button" disabled>Kiểm tra</button></div>');
      var n=Array.prototype.slice.call(x.querySelectorAll('.cau button')),ok=x.querySelector('.nut'),s=-1;
      n.forEach(function(e,j){e.onclick=function(){n.forEach(function(z){z.classList.remove('chon')});e.classList.add('chon');s=j;ok.disabled=false}});
      ok.onclick=function(){n.forEach(function(z,m){z.disabled=true;z.classList.remove('chon');if(o.l[m][1])z.classList.add('dung')});if(!o.l[s][1])n[s].classList.add('sai');ok.parentNode.remove();cham(c,o,k,o.l[s][1])}},
    group:function(o,k,c){var w=[];o.l.forEach(function(x,j){x[1].forEach(function(y){w.push([y,j])})});w=mix(w);
      var x=them(c,de(o)+'<div class="nhom">'+w.map(function(y){return '<div><b>'+hl(y[0])+'</b><span class="hg">'+o.l.map(function(z){return '<button type="button" aria-pressed="false">'+esc(z[0])+'</button>'}).join('')+'</span></div>'}).join('')+'</div><div class="hg"><button class="nut" type="button" disabled>Kiểm tra</button></div>');
      var r=Array.prototype.slice.call(x.querySelectorAll('.nhom>div')),s=w.map(function(){return -1}),ok=x.lastChild.firstChild;
      r.forEach(function(e,j){var n=Array.prototype.slice.call(e.querySelectorAll('button'));n.forEach(function(z,m){z.onclick=function(){n.forEach(function(y){y.classList.remove('chon');y.setAttribute('aria-pressed','false')});z.classList.add('chon');z.setAttribute('aria-pressed','true');s[j]=m;ok.disabled=s.indexOf(-1)>=0}})});
      ok.onclick=function(){var d=0;r.forEach(function(e,j){var y=s[j]===w[j][1];if(y)d++;e.className=y?'d':'s';e.querySelector('b').setAttribute('data-d',o.l[w[j][1]][0]);e.querySelectorAll('button').forEach(function(z){z.disabled=true})});ok.parentNode.remove();cham(c,o,k,d===w.length,d<w.length?'Đúng '+d+'/'+w.length+' mục.':'')}},
    order:function(o,k,c){var a;do a=mix(o.l);while(o.l.length>1&&a.join()===o.l.join());var s=[];
      var x=them(c,de(o)+'<p class="mo">Chạm lần lượt theo thứ tự đúng. Chạm lại để bỏ chọn.</p><div class="xep">'+a.map(function(y){return '<button type="button"><i></i><span>'+hl(y)+'</span></button>'}).join('')+'</div><div class="hg"><button class="nut" type="button" disabled>Kiểm tra</button></div>');
      var n=Array.prototype.slice.call(x.querySelectorAll('.xep button')),ok=x.lastChild.firstChild;
      function v(){n.forEach(function(e,j){var p=s.indexOf(j);e.querySelector('i').textContent=p<0?'':p+1});ok.disabled=s.length<n.length}
      n.forEach(function(e,j){e.onclick=function(){var p=s.indexOf(j);if(p<0)s.push(j);else s.splice(p,1);v()}});
      ok.onclick=function(){var d=s.every(function(j,p){return a[j]===o.l[p]});n.forEach(function(e){e.disabled=true});ok.parentNode.remove();cham(c,o,k,d,d?'':'Thứ tự đúng:<br>'+o.l.map(function(y,p){return (p+1)+'. '+hl(y)}).join('<br>'))}},
    fill:function(o,k,c){var x=them(c,'<form style="display:grid;gap:16px">'+de(o)+'<input class="go" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="Câu trả lời"><div class="hg"><button class="nut">Kiểm tra</button></div></form>'),f=x.firstChild,e=f.querySelector('input');
      f.onsubmit=function(v){v.preventDefault();if(!e.value.trim()||e.disabled)return;var a=o.mau.join('|').split('|').map(function(y){return y.trim()}),t=gon(e.value),d=a.some(function(y){return gon(y)===t}),m=!d&&a.some(function(y){return boDau(gon(y))===boDau(t)});
        e.disabled=true;f.querySelector('.nut').parentNode.remove();cham(c,o,k,d||m,m?'Nhớ viết đủ dấu: <b>'+esc(a[0])+'</b>':d?'':'Đáp án: <b>'+esc(a[0])+'</b>')}},
    clip:function(o,k,c){var x=CL[o.q];them(c,(o.hoi?'<p class="de">'+hl(o.hoi)+'</p>':'')+xemClip(o.q));tiep(c,'Em đã xem xong')},
    lab:function(o,k,c){var x=them(c,de(o));
      var P=phong(x,o.ng,o.ma.join('\n'),o.l),h=document.createElement('div');h.className='hg';h.innerHTML='<button class="nut" type="button">Nộp bài</button><button class="lk tron" type="button">Xem lời giải</button>';x.appendChild(h);
      var n=h.children;
      function xongLab(d,kem){h.remove();P.khoa();cham(c,o,k,d,kem+(d?'':'<b>Lời giải tham khảo</b>'+maLenh(o.mau)))}
      n[0].onclick=function(){n[0].disabled=n[1].disabled=true;n[0].textContent='Đang chấm…';chamMa(o,P.lay(),function(r){if(r.mang){n[0].disabled=n[1].disabled=false;n[0].textContent='Nộp bài';P.bao(r.mang);return}xongLab(r.d,r.kem||'')})};
      n[1].onclick=function(){xongLab(false,'')}},
    open:function(o,k,c){viet(o,k,c,false)},
    essay:function(o,k,c){viet(o,k,c,true)},
    speak:function(o,k,c){var n=o.n||60,x=them(c,de(o)+(o.l.length?'<div><h3>Em có thể nói theo các ý</h3><ul>'+o.l.map(function(y){return '<li>'+hl(y)+'</li>'}).join('')+'</ul></div>':'')+'<div class="hg"><span class="dem" aria-live="off">'+gio(n)+'</span><button class="nut" type="button">Bắt đầu nói</button></div>'),dem=x.querySelector('.dem'),nut=x.querySelector('.nut'),r=n;
      nut.onclick=function(){clearInterval(dongHo);if(nut.dataset.c){xongNoi();return}nut.dataset.c=1;nut.textContent='Em nói xong';dongHo=setInterval(function(){r--;dem.textContent=gio(Math.max(r,0));if(r<=0){clearInterval(dongHo);xongNoi()}},1000)};
      function xongNoi(){clearInterval(dongHo);if(!nut.parentNode)return;nut.remove();them(c,'<div class="kq"><b>Em tự đánh giá</b>'+tick(o,k)+'</div>');noiTick(c,k);tiep(c)}}
  };
  function gio(s){return Math.floor(s/60)+':'+('0'+s%60).slice(-2)}
  function tick(o,k){var t=st.tick[k]||[];return '<div class="tick">'+o.tc.map(function(y,j){return '<label><input type="checkbox" data-j="'+j+'"'+(t.indexOf(j)>=0?' checked':'')+'><span>'+hl(y)+'</span></label>'}).join('')+'</div>'}
  function noiTick(c,k){c.querySelectorAll('.tick input').forEach(function(e){e.onchange=function(){st.tick[k]=[].slice.call(c.querySelectorAll('.tick input:checked')).map(function(x){return +x.dataset.j});luu()}})}
  function viet(o,k,c,dai){
    var x=them(c,de(o)+(dai&&o.l.length?'<div><h3>Dàn ý gợi ý</h3><ul>'+o.l.map(function(y){return '<li>'+hl(y)+'</li>'}).join('')+'</ul></div>':'')+'<textarea'+(dai?' class="dai"':'')+' aria-label="Bài viết của em" placeholder="'+(dai?'Ghi bài làm hoặc ghi chú về sản phẩm ở đây. Bài được tự lưu trên máy này.':'Viết câu trả lời của em…')+'"></textarea><div class="hg"><button class="nut" type="button" disabled>'+(dai?'Viết xong, tự soát bài':'So với gợi ý')+'</button><button class="nut nh" type="button">'+(dai?'Để sau':'Em chưa nghĩ ra')+'</button><span class="mo" id="sc"></span></div>');
    var e=x.querySelector('textarea'),n=x.querySelectorAll('.nut'),sc=x.querySelector('#sc');e.value=st.bai[k]||'';
    function v(){var s=soChu(e.value);sc.textContent=s+' chữ'+(o.n?' / khoảng '+o.n:'');n[0].disabled=s<(dai?15:3)}
    e.oninput=function(){st.bai[k]=e.value;luu();v()};v();
    n[0].onclick=function(){hien(true)};
    n[1].onclick=function(){if(dai){i++;buoc()}else hien(false)};
    function hien(co){n[0].parentNode.remove();var s=soChu(e.value);
      them(c,'<div class="kq">'+(co?'<b>Đánh dấu những điều em đã làm được</b>'+(o.n&&s<o.n*.7?'<p>Bài của em có '+s+' chữ, còn ngắn so với yêu cầu. Em thử viết thêm lí do hoặc dẫn chứng.</p>':'')+tick(o,k):'<b>Không sao, em đọc gợi ý rồi viết lại bằng lời của mình nhé.</b><ul>'+o.tc.map(function(y){return '<li>'+hl(y)+'</li>'}).join('')+'</ul>')+'</div>'+(o.mau.length?'<details'+(dai?'':' open')+'><summary class="lk">'+(dai?'Đọc bài tham khảo':'Gợi ý trả lời')+'</summary><div class="mau">'+o.mau.map(function(y){return '<p>'+hl(y)+'</p>'}).join('')+'</div></details>':'')+(dai?'<div class="hg"><button class="nut nh" type="button" id="cp">Sao chép bài để gửi thầy cô</button></div>':''));
      noiTick(c,k);var b=$('#cp');if(b)b.onclick=function(){e.select();var ok=false;try{ok=document.execCommand('copy')}catch(z){}b.textContent=ok?'Đã sao chép':'Em giữ vào bài viết để sao chép'};
      tiep(c)}
  }
  function het(){
    var r=xong(dung,tong)||{},tl=tong?dung/tong:1;
    trang('<main class="w" style="padding-top:40px"><section><h1 style="color:var(--muc);font-size:34px;line-height:1.25">'+(tl>=.8?'Em đã hoàn thành rất tốt!':tl>=.5?'Em đã hoàn thành!':'Em đã cố gắng đến cuối!')+'</h1>'+(tong?'<p style="font-size:20px">Đúng <b>'+dung+'/'+tong+'</b> câu.</p><p>'+(dung<tong?'Những câu chưa đúng sẽ quay lại trong mục Ôn tập từ ngày mai.':'Không có câu nào phải ôn lại.')+'</p>':'<p>Em đã làm xong các hoạt động của buổi này.</p>')+'</section><section><h2>Nói lại bằng lời của em</h2><p>Không nhìn lại bài, nói to ba điều em nhớ nhất từ buổi học này. Chỗ nào chưa nói được thì xem lại'+(r.sd?' trên sơ đồ':'')+'.</p></section><div class="hg">'+(r.nx?'<a class="nut" href="#'+r.nx+'">Học buổi tiếp theo</a>':'')+(r.sd?'<a class="nut nh" href="#'+r.sd+'">Xem sơ đồ tư duy</a>':'')+'<a class="nut nh" href="#'+ve+'">'+(r.sd?'Về bài học':'Về trang chính')+'</a></div></main>');
  }
  buoc();
}
/* ---- tải bài của các lớp cần dùng ---- */
var daTai={};
function nap(a,xong){
  var S=[],con,hong=false;
  a.forEach(function(g){if(g==='ST'){if(!daTai['so-tay.js'])S.push('so-tay.js');return}Object.keys(CO[g]||{}).forEach(function(u){var f='bai/l'+g+'-'+u+'.js';if(!daTai[f])S.push(f)})});
  con=S.length;if(!con)return xong(true);
  trang('<main class="w" style="padding-top:60px"><p class="mo" role="status">Đang mở bài…</p></main>');
  S.forEach(function(f){var s=document.createElement('script');
    s.onload=function(){daTai[f]=1;if(!--con)xong(!hong)};
    s.onerror=function(){hong=true;s.remove();if(!--con)xong(false)};
    s.src=f+'?v='+window.PB;document.head.appendChild(s)});
}
var luot=0;
function di(){
  clearInterval(dongHo);
  var p=location.hash.replace(/^#\/?/,'').split('/'),n=++luot,a=[];
  if(p[0]==='so-tay')a=['ST'];
  else if(p[0]==='on')canOn().forEach(function(k){var g=k.split('.')[0];if(a.indexOf(g)<0)a.push(g)});
  else if(p[0]&&p[1]&&p[0]!=='clip'&&p[0]!=='thu')a=[p[0]];
  nap(a,function(duoc){if(n!==luot)return;
    if(!duoc){trang(thanh('/','Trang chính')+'<main class="w"><section><p>Chưa tải được bài học. Em kiểm tra mạng rồi bấm nút bên dưới nhé.</p><div><button class="nut" id="lai" type="button">Tải lại</button></div></section></main>');$('#lai').onclick=di;return}
    mo(p)});
}
function mo(p){
  if(!p[0])nha();else if(p[0]==='on')onTap();else if(p[0]==='so-tay')soTay();else if(p[0]==='clip')khoClip(p[1]);else if(p[0]==='thu')phongThu(p[1]);
  else if(!p[1])trangLop(p[0]);else if(!p[2])trangBai(p[0],p[1]);else if(p[2]==='so-do')soDo(p[0],p[1]);else hoc(p[0],p[1],p[2]);
}
window.addEventListener('hashchange',di);
window.TIN={doc:doc,gon:gon,nap:nap,chamMa:chamMa};
di();
})();
