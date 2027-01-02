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
var LOAI={'#':'note','?':'mc','&':'group','~':'order','%':'tim','_':'fill','"':'open','^':'essay',';':'case','>':'read','[':'clip','<':'lab'};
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
    // clip trọng tâm (mã B..) thêm sau, không chiếm số thứ tự để câu ôn tập đã lưu vẫn đúng
    var mu=muc(l,cur);cur.items.push(mu);mu.stt=mu.t==='clip'&&mu.q.charAt(0)==='B'?'c':(cur.dem=(cur.dem||0)+1)-1;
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
    if(o.t==='case'){var z=o.l[o.l.length-1];if(c==='?')o.l.push({q:r,l:[],gt:''});else if(c==='!')z.gt=r;else z.l.push([r,c==='+']);return}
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
/* trắc nghiệm cuối bài: TNB['lớp.bài']=[[câu hỏi,[đáp án đúng,sai,sai…],giải thích]…], khóa ôn tập 'lớp.bài.tn.số thứ tự' */
function cauTN(k,j){var x=window.TNB&&TNB[k]&&TNB[k][j];return x&&{t:'mc',tn:1,q:x[0],l:x[1].map(function(y,i){return[y,!i]}),gt:x[2],go:'',ma:[],ok:[],no:[],tc:[],mau:[],ctx:null}}
function kiemTra(g,u){
  var k=g+'.'+u,Q=window.TNB&&TNB[k];if(!Q)return trangBai(g,u);
  chay(mix(Q.map(function(x,j){return[k+'.tn.'+j,cauTN(k,j)]})),+g,'Trắc nghiệm','/'+g+'/'+u,function(d,t){
    st.tn=st.tn||{};var cu=st.tn[k];if(!cu||d>=cu.d)st.tn[k]={d:d,t:t};luu();
    var B=L[g].bai,i=B.indexOf(timBai(g,u)),n=B[i+1];
    return{tn:1,g:g,u:u,nx:n&&CO[g][n.so]?'/'+g+'/'+n.so:''}});
}
function layMuc(k){var p=k.split('.');if(p[2]==='tn')return cauTN(p[0]+'.'+p[1],p[3]);var R=doc(p[0],p[1]),b=R&&R.buoi[p[2]-1];return b&&b.items.filter(function(x){return x.stt==p[3]})[0]}

/* ---- các trang ---- */
function capCua(g){g=+g;return !g?'':g<6?'th':g<10?'cs':'pt'}
function datCap(g){var d=document.documentElement,c=capCua(g);if(c)d.setAttribute('data-cap',c);else d.removeAttribute('data-cap')}
function trang(h){app.innerHTML=h;khoaCo();window.scrollTo(0,0);var t=app.querySelector('h1');if(t){t=t.cloneNode(true);t.querySelectorAll('br').forEach(function(e){e.replaceWith(' ')});t.querySelectorAll('.en').forEach(function(e){e.remove()})}SN.veXong();document.title=(t&&location.hash.length>2?t.textContent+' · ':'')+'Tin học trong tầm tay'}
/* Tiến độ từng bước, mỗi ô là một bước */
function oBuoc(i,n,nhan){var h='';for(var j=0;j<n;j++)h+='<i'+(j<i?' class="x"':j===i?' class="n"':'')+'></i>';return '<div class="vach" role="progressbar" aria-valuemin="0" aria-valuenow="'+i+'" aria-valuemax="'+n+'" aria-label="'+nhan+'">'+h+'</div>'}
function cuonToi(e){if(e)e.scrollIntoView({behavior:window.matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth',block:'start'})}
/* Cỡ chữ: nhớ trên máy, áp dụng cho mọi trang */
/* tải một tệp phụ rồi báo lại; thiếu tệp vẫn học được */
var PHU={};
function tai(f,cb){var x=PHU[f];if(x&&x.ok)return cb(true);if(x){x.q.push(cb);return}x=PHU[f]={q:[cb]};var s=document.createElement('script');s.src=f+'?v='+window.PB;s.onload=function(){x.ok=1;x.q.splice(0).forEach(function(c){c(true)})};s.onerror=function(){s.remove();delete PHU[f];x.q.forEach(function(c){c(false)})};document.head.appendChild(s)}
var SN=window.SONGNGU({app:app,esc:esc,hl:hl,st:st,luu:luu,ngay:ngay,mix:mix,boDau:boDau,tai:tai,trang:function(h){trang(h)},thanh:function(a,b){return thanh(a,b)},timBai:function(g,u){return timBai(g,u)}});
var VU=window.VUI({app:app,esc:esc,st:st,luu:luu,mix:mix,SN:SN,trang:function(h){trang(h)},thanh:function(a,b){return thanh(a,b)},nutCo:function(x){return nutCo(x)},datCap:function(g){datCap(g)}});
var CO_CHU=[.9,1,1.12,1.25];
function datCo(){var z=CO_CHU[st.co===undefined?1:st.co]||1;document.documentElement.style.setProperty('--z',z)}
function nutCo(gon){return '<span class="co">'+(gon?'':SN.nutEn())+'<span class="co" role="group" aria-label="Cỡ chữ"><button type="button" data-co="-1" aria-label="Chữ nhỏ hơn">A−</button><button type="button" data-co="1" aria-label="Chữ to hơn">A+</button></span></span>'}
function khoaCo(){var c=st.co===undefined?1:st.co;$$('[data-co]').forEach(function(b){b.disabled=b.dataset.co==='1'?c>=CO_CHU.length-1:c<=0})}
app.addEventListener('click',function(e){var b=e.target.closest('[data-co]');if(!b)return;st.co=Math.max(0,Math.min(CO_CHU.length-1,(st.co===undefined?1:st.co)+ +b.dataset.co));luu();datCo();khoaCo()});
datCo();
function thanh(ve,chu){return '<div class="w rong bar"><a href="#'+ve+'">← '+chu+'</a>'+nutCo()+'<span class="lien"><a href="#/on">Ôn tập'+(canOn().length?' ('+canOn().length+')':'')+'</a><a href="#/so-tu" data-so-tu>'+SN.nhan()+'</a><a href="#/anh">Tiếng Anh</a><a href="#/clip">Kho clip</a><a href="#/thu">Chạy thử</a><a href="#/so-tay">Sổ tay</a></span></div>'}
var CHAN='<footer><div class="w rong"><p><a href="#/gioi-thieu">Giới thiệu chương trình</a></p>Lộ trình theo tên bài trong bộ sách Kết nối tri thức với cuộc sống. Các em học cùng sách giáo khoa. Phần giảng, câu hỏi, bài thực hành và clip do người làm trang biên soạn; đây không phải trang của Nhà xuất bản.</div></footer>';
function buoiLop(g){var s=[0,0];Object.keys(CO[g]||{}).forEach(function(u){var d=demXong(g,u);s[0]+=d[0];s[1]+=d[1]});return s}
/* Bảng điểm ảnh: 9 hàng, mỗi hàng 16 ô = 2 byte */
var ANH=['0000000000000000','0111110111010001','0001000010011001','0001000010011001','0001000010010101','0001000010010011','0001000010010011','0001000111010001','0000000000000000'];
function bangAnh(){return '<figure class="anh"><div class="o" role="group" aria-label="Bảng điểm ảnh vẽ chữ TIN. Dùng phím mũi tên để di chuyển, phím cách để bật tắt ô.">'+ANH.map(function(r,y){return r.split('').map(function(c,x){return '<button type="button" class="'+(x<6?'a':x<10?'b':'c')+'" style="--t:'+(x*18+y*12)+'ms" aria-pressed="'+(c==='1')+'" aria-label="Hàng '+(y+1)+', cột '+(x+1)+'" tabindex="'+(x||y?-1:0)+'"></button>'}).join('')}).join('')+'</div><figcaption><span>Chạm vào ô để bật hoặc tắt.<span class="rong-moi"> Máy tính nhớ hình này bằng 144 số 0 và 1.</span></span><code class="nhi" aria-live="polite">Hàng 2: 01111101 11010001</code></figcaption></figure>'}
function noiAnh(){var n=$$('.o button'),m=$('.nhi');if(!n.length)return;
  function doc2(y){var t=n.slice(y*16,y*16+16).map(function(e){return e.getAttribute('aria-pressed')==='true'?1:0}).join('');m.textContent='Hàng '+(y+1)+': '+t.slice(0,8)+' '+t.slice(8)}
  n.forEach(function(e,i){e.onclick=function(){e.setAttribute('aria-pressed',e.getAttribute('aria-pressed')!=='true');doc2(Math.floor(i/16))};
    e.onkeydown=function(v){var d={ArrowRight:1,ArrowLeft:-1,ArrowDown:16,ArrowUp:-16}[v.key],t=n[i+d];if(!d||!t)return;v.preventDefault();e.tabIndex=-1;t.tabIndex=0;t.focus()}})}
function phimLop(a){return '<div class="lop">'+a.map(function(g){var s=buoiLop(g);return '<a href="#/'+g+'"><b class="phim-so" aria-label="Lớp '+g+'">'+g+'</b>'+(s[0]?'<span class="mo">'+s[0]+'/'+s[1]+'<i> buổi</i></span>':'')+'</a>'}).join('')+'</div>'}
var LENH={10:'ten = input()\nfor i in range(3):\n    print("Chào", ten)',11:"SELECT ten, diem\nFROM hoc_sinh\nWHERE lop = '11A1';",12:'<h1>Trang của em</h1>\n<p>Xin chào!</p>\n<a href="bai.html">Vào học</a>'};
var TEP={10:'chao.py',11:'hoi.sql',12:'trang.html'};
function cuaSo(g){return '<div class="cua-so" aria-hidden="true"><span>'+TEP[g]+'</span><pre>'+LENH[g].split('\n').map(function(d){return '<i></i>'+esc(d).replace(/(&quot;.*?&quot;|'[^']*')/g,'<s>$1</s>').replace(/\b(for|in|print|input|range|SELECT|FROM|WHERE)\b/g,'<u>$1</u>').replace(/(&lt;\/?)(h1|p|a)\b/g,'$1<u>$2</u>')}).join('\n')+'</pre></div>'}
function nha(){
  datCap('');
  var n=canOn().length,nc=Object.keys(CL).length,tc=tenCuoi();
  function khoi(c,hinh,t,p,a){return '<section class="cap" data-cap="'+c+'"><div class="tranh">'+hinh+'</div><div class="trong-cap"><h2>'+t+'</h2><p>'+p+'</p>'+phimLop(a)+'</div></section>'}
  trang('<div class="man-dau"><header class="mo-dau"><div class="w rong bar"><b class="ten-trang">'+HINH('may')+'Lớp 3–12</b>'+nutCo()+'<span class="lien"><a href="#/gioi-thieu">Giới thiệu</a><a href="#/so-tu">'+SN.nhan()+'</a><a href="#/clip">Kho clip</a><a href="#/thu">Chạy thử</a><a href="#/so-tay">Sổ tay</a></span></div><div class="w rong hai-ben"><div class="loi"><h1>Tin học<br>trong tầm tay</h1><p>Xem clip ngắn, làm bài và chạy thử lệnh ngay trên trang.<span class="rong-moi"> Lộ trình theo sách Kết nối tri thức với cuộc sống.</span></p><div class="hg">'+(tc?'<a class="nut" href="#/'+st.cuoi.replace(/\./g,'/')+'">Học tiếp lớp '+st.cuoi.split('.')[0]+', bài '+timBai(st.cuoi.split('.')[0],st.cuoi.split('.')[1]).hs+'</a>':'')+(n?'<a class="nut'+(tc?' nh':'')+'" href="#/on">Ôn '+n+' câu đến hạn</a>':'')+'<a class="nut'+(tc||n?' nh':'')+'" href="#/gioi-thieu">Giới thiệu<span class="rong-moi">chương trình</span></a><a class="nut nh" href="#/anh">Vui học tiếng Anh</a></div></div>'+bangAnh()+'</div></header>'+
  '<div class="w rong"><div class="ba-cap" id="chon-lop">'+
  khoi('th',HINH('bit'),'Tiểu học','Làm quen máy tính, gõ phím, tìm thông tin và ghép chương trình đầu tiên.',[3,4,5])+
  khoi('cs','<table aria-hidden="true"><tr><td></td><th>A</th><th>B</th><th>C</th></tr><tr><th>1</th><td>Món</td><td>Giá</td><td>Số</td></tr><tr><th>2</th><td>Vở</td><td>9000</td><td>4</td></tr><tr><th>3</th><td>Tổng</td><td class="ct" colspan="2">=B2*C2</td></tr></table>','Trung học cơ sở','Hiểu thông tin và mạng, làm chủ bảng tính, nghĩ theo thuật toán.',[6,7,8,9])+
  khoi('pt',cuaSo(10),'Trung học phổ thông','Lập trình Python, truy vấn SQL, làm trang web và hiểu trí tuệ nhân tạo.',[10,11,12])+'</div></div></div><main class="w rong">'+
  '<section><h2>Dùng thêm khi cần</h2><ul class="dung-cu"><li><a href="#/anh"><b>Vui học tiếng Anh</b><span>Học 6 từ mỗi chủ đề rồi chơi trò chơi, lớp 3 đến lớp 12</span></a></li><li><a href="#/so-tu"><b>Sổ từ</b><span>'+(SN.soLuu()?SN.soLuu()+' từ em đã lưu'+(SN.canOn().length?', '+SN.canOn().length+' từ cần ôn hôm nay':''):'Lưu từ chưa hiểu trong bài để ôn lại')+'</span></a></li><li><a href="#/clip"><b>Kho clip</b><span>'+nc+' clip dưới một phút, tìm theo từ khóa hoặc chủ đề</span></a></li><li><a href="#/thu"><b>Chạy thử</b><span>Viết và chạy Python, SQL, HTML mà không cần cài đặt</span></a></li><li><a href="#/so-tay"><b>Sổ tay</b><span>Tra nhanh thuật ngữ của mọi lớp</span></a></li><li><a href="#/on"><b>Ôn tập</b><span>'+(n?n+' câu đang chờ em':'Câu làm sai sẽ quay lại đây đúng hẹn')+'</span></a></li></ul></section></main>'+CHAN);
  noiAnh();noiCuon();
}
function noiCuon(){$$('[data-cuon]').forEach(function(e){e.onclick=function(){cuonToi(document.getElementById(e.getAttribute('data-cuon')))}})}
function gioiThieu(){
  trang('<div class="thanh-gt"><div class="w rong bar mot"><a href="#/">← Trang chính</a>'+nutCo()+'<span class="lat"><button type="button" aria-label="Phần trước">‹</button><span aria-live="polite"></span><button type="button" aria-label="Phần sau">›</button></span></div></div>'+GIOITHIEU(Object.keys(CL).length)+CHAN);
  var M=$$('.man'),L2=$$('.lat button'),so=$('.lat span'),i=0;
  function ve(){so.textContent=(i+1)+'/'+M.length;L2[0].disabled=i===0;L2[1].disabled=i===M.length-1}
  function toi(j){cuonToi(M[Math.max(0,Math.min(M.length-1,j))])}
  L2[0].onclick=function(){toi(i-1)};L2[1].onclick=function(){toi(i+1)};$('[data-man]').onclick=function(){toi(1)};
  if(window.IntersectionObserver){var O=new IntersectionObserver(function(a){a.forEach(function(x){if(x.isIntersecting){i=M.indexOf(x.target);ve()}})},{rootMargin:'-50% 0px -49% 0px'});M.forEach(function(m){O.observe(m)})}
  ve();
}
function tiepLop(g){var r=null;L[g].bai.some(function(u){var R=CO[g]&&CO[g][u.so];return R&&R.some(function(t,i){if(st.xong[id(g,u.so,i+1)])return false;r={u:u,b:i+1,t:t};return true})});return r}
function tenCuoi(){if(!st.cuoi)return '';var p=st.cuoi.split('.'),R=CO[p[0]]&&CO[p[0]][p[1]];return R&&R[p[2]-1]||''}
function trangLop(g){
  var X=L[g];if(!X)return nha();
  datCap(g);
  var c=capCua(g),K=[],s=buoiLop(g),T=tiepLop(g);
  X.bai.forEach(function(u){var k=K[K.length-1];if(!k||k.ky!==u.ky){k={ky:u.ky,b:[],x:0,t:0};K.push(k)}var d=demXong(g,u.so);k.b.push([u,d]);k.x+=d[0];k.t+=d[1]});
  var h=K.map(function(k,i){return '<section class="chu-de" id="cd'+i+'"><div class="dau-cd">'+HINH(MACHCUA(k.ky))+'<h2>'+esc(k.ky)+'</h2></div><ul class="ds">'+k.b.map(function(y){var u=y[0],d=y[1],cl=clipBai(g,u.so).length,kt=st.tn&&st.tn[g+'.'+u.so],
      ten='<span><b>'+esc(u.ten)+SN.ten(g,u.so)+'</b>'+(cl||kt?'<span class="mo">'+(cl?cl+' clip':'')+(kt?(cl?' · ':'')+'trắc nghiệm '+kt.d+'/'+kt.t:'')+'</span>':'')+'</span>';
      return d[1]?'<li'+(d[0]===d[1]?' class="xong"':'')+'><a href="#/'+g+'/'+u.so+'"><span class="so">'+u.hs+'</span>'+ten+'<span class="tt'+(d[0]===d[1]?' x':'')+'">'+(d[0]===d[1]?'Đã xong':d[0]?d[0]+'/'+d[1]+' buổi':'Vào học')+'</span></a></li>':'<li><div class="cho"><span class="so">'+u.hs+'</span>'+ten+'<span class="tt c">Đang soạn</span></div></li>'}).join('')+'</ul></section>'}).join('');
  var nut=T?'<a class="nut" href="#/'+g+'/'+T.u.so+'/'+T.b+'">'+(s[0]?'Học tiếp':'Bắt đầu')+': bài '+T.u.hs+', buổi '+T.b+'</a>':'<a class="nut" href="#/on">Ôn tập</a>';
  var vat=c==='th'?'<div class="ban-bit">'+HINH(s[0]?'vui':'bit')+'<p>'+(T?(s[0]?'Mình đã học '+s[0]+' buổi rồi! Hôm nay học “'+esc(T.t)+'” nhé.':'Chào bạn, mình là Bit. Mình cùng học “'+esc(T.t)+'” nhé!'):'Chúng mình học hết rồi! Giờ ôn lại cho nhớ lâu nhé.')+'</p></div>':
    c==='cs'?'<div class="bang-tinh"><p class="ham" aria-hidden="true"><b>C'+(K.length+2)+'</b><span>=SUM(C2:C'+(K.length+1)+')</span></p><table><thead><tr><th aria-hidden="true"></th><th scope="col">Chủ đề</th><th scope="col">Số buổi</th><th scope="col">Đã học</th></tr></thead><tbody>'+K.map(function(k,i){return '<tr><th aria-hidden="true">'+(i+2)+'</th><td><button type="button" data-cuon="cd'+i+'">'+esc(TENKY(k.ky))+'</button></td><td>'+k.t+'</td><td>'+k.x+'</td></tr>'}).join('')+'<tr class="tong"><th aria-hidden="true">'+(K.length+2)+'</th><td>Tổng</td><td>'+s[1]+'</td><td>'+s[0]+'</td></tr></tbody></table></div>':cuaSo(g);
  var muc=c==='pt'?'<details class="muc"'+(window.innerWidth>=1000?' open':'')+'><summary>Mục lục '+K.length+' chủ đề</summary><ol>'+K.map(function(k,i){return '<li><button type="button" data-cuon="cd'+i+'">'+esc(k.ky.replace(/^Định hướng ([^.]+)\. Chủ đề \d+\. /,'$1: ').replace(/^Chủ đề \d+\. /,''))+'<span>'+k.x+'/'+k.t+'</span></button></li>'}).join('')+'</ol></details>':'';
  trang(thanh('/','Chọn lớp')+'<header class="dau-lop"><div class="w rong"><div class="loi"><h1>Tin học '+g+'</h1><p>'+esc(X.mt)+'</p><div class="hg">'+nut+'<a class="nut nh" href="#/anh/'+g+'">Chơi tiếng Anh</a></div><p class="nhip">'+esc(X.nhip)+'</p></div>'+vat+'</div></header><main class="w rong lop-'+c+'">'+muc+'<div class="cac-cd">'+h+'</div></main>'+CHAN);
  noiCuon();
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
  trang(thanh('/','Trang chính')+'<main class="w rong"><section><h1 class="tr">Kho clip</h1><p>'+Object.keys(CL).length+' clip ngắn. Mỗi clip trả lời một câu hỏi.</p><input class="go" id="tim" type="search" placeholder="Tìm: mật khẩu, vòng lặp, RAM, SQL…" aria-label="Tìm clip"></section>'+T.map(function(d){return '<section class="nc"><h2>'+esc(d)+'</h2>'+luoi(D[d])+'</section>'}).join('')+'<p id="ko" hidden>Chưa có clip nào khớp. Em thử từ ngắn hơn.</p></main>');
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
  trang(thanh('/','Trang chính')+'<main class="w"><section id="ps"><h1 class="tr">Chạy thử</h1><p>Viết lệnh rồi bấm *Chạy thử*. Lần đầu cần có mạng. Khung này không tự lưu, em sao chép lại nếu cần giữ.</p><div class="hg">'.replace('*Chạy thử*','<b>Chạy thử</b>')+Object.keys(THU).map(function(t){return '<a class="nut'+(t===ng?'':' nh')+'" href="#/thu/'+t+'"'+(t===ng?' aria-current="page"':'')+'>'+THU[t]+'</a>'}).join('')+'</div></section></main>');
  phong($('#ps'),ng,M[ng]);}
function timBai(g,u){return L[g]&&L[g].bai.filter(function(x){return String(x.so)===String(u)})[0]}
function theTN(g,u){var k=g+'.'+u,Q=window.TNB&&TNB[k],s=st.tn&&st.tn[k];return Q?'<a class="the-tn'+(s?' xong':'')+'" href="#/'+g+'/'+u+'/kiem-tra"><span class="so" aria-hidden="true">✓</span><span><b>Trắc nghiệm cuối bài</b><span class="mo">'+Q.length+' câu hỏi'+(s?', kết quả tốt nhất':'')+'</span></span><span class="tt'+(s?' x':'')+'">'+(s?s.d+'/'+s.t+' đúng':'Làm bài')+'</span></a>':''}
function trangBai(g,u){
  var X=timBai(g,u),R=doc(g,u);if(!X||!R)return trangLop(g);
  datCap(g);SN.dat(g+'.'+u);
  trang(thanh('/'+g,'Lớp '+g)+'<main class="w trang-bai"><section><p class="loai">'+HINH(MACHCUA(X.ky))+'<span>'+esc(TENKY(X.ky))+'</span></p><h1 class="tr">Bài '+X.hs+'. '+esc(X.ten)+SN.ten(g,u)+'</h1></section>'+SN.huongDan()+
  '<section><ul class="ds cac-buoi">'+R.buoi.map(function(b,i){var s=st.xong[id(g,u,i+1)];return '<li'+(s?' class="xong"':'')+'><a href="#/'+g+'/'+u+'/'+(i+1)+'"><span class="so" aria-label="Buổi '+(i+1)+'">'+(i+1)+'</span><span><b>'+esc(b.ten)+SN.ten(g,u,i+1)+'</b><span class="mo">'+esc(b.phu)+' · khoảng '+b.phut+' phút</span></span><span class="tt'+(s?' x':'')+'">'+(s?(s.t?s.d+'/'+s.t+' đúng':'Đã học'):'Vào học')+'</span></a></li>'}).join('')+'</ul>'+theTN(g,u)+'</section>'+
  '<section><div class="hg"><a class="nut nh" href="#/'+g+'/'+u+'/so-do">Sơ đồ tư duy của bài</a></div></section>'+
(clipBai(g,u).length?'<section><h2>Clip của bài</h2>'+luoi(clipBai(g,u))+'</section>':'')+'</main>'+CHAN);
}
var MAU=['#4b2a7b','#a81f45','#0f6a63','#9a4a00','#2557a7','#5d6b12'];
function soDo(g,u){
  var X=timBai(g,u),R=doc(g,u);if(!R)return trangLop(g);datCap(g);
  function ve(a,o){return a.map(function(x){return '<div class="n" style="--m:'+MAU[x[2]%6]+'"><b>'+esc(x[0])+'</b><ul>'+x[1].map(function(y){return '<li><span>'+hl(y)+'</span></li>'}).join('')+'</ul></div>'}).join('')}
  var a=R.sd.map(function(x,i){return[x[0],x[1],i]});
  trang(thanh('/'+g+'/'+u,'Về bài học')+'<main class="w rong"><section><h1 class="tr">Sơ đồ tư duy</h1><p>Đọc qua một lượt, bấm *Tự nhớ* để che các ý, nhớ lại từng ý rồi chạm vào để kiểm tra.</p><div class="hg"><button class="nut" id="tn" type="button">Tự nhớ</button><button class="nut nh" type="button" id="in">In sơ đồ</button></div></section><div class="sd"><div class="tam">'+esc(X.ten)+SN.ten(g,u)+'</div><div class="nhanh trai">'+ve(a.filter(function(x,i){return i%2}))+'</div><div class="nhanh phai">'+ve(a.filter(function(x,i){return !(i%2)}))+'</div></div></main>');
  app.innerHTML=app.innerHTML.replace('*Tự nhớ*','<b>Tự nhớ</b>');
  $('#tn').onclick=function(){var c=$('.sd').classList.toggle('che');$$('.sd li').forEach(function(x){x.classList.remove('mo2');if(c)x.tabIndex=0;else x.removeAttribute('tabindex')});this.textContent=c?'Hiện tất cả':'Tự nhớ'};
  $$('.sd li').forEach(function(x){x.onclick=x.onkeydown=function(e){if(e.type==='click'||e.key==='Enter')x.classList.toggle('mo2')}});
  $('#in').onclick=function(){window.print()};
}
function soTay(){
  var h='',n=0;
  Object.keys(window.STAY).forEach(function(g){Object.keys(STAY[g]).forEach(function(u){h+='<section data-g="'+g+'"><h2>Lớp '+g+', bài '+timBai(g,u).hs+': '+esc(timBai(g,u).ten)+'</h2><dl class="tn">'+STAY[g][u].map(function(x){n++;var ea=SN.anhCua(g+'.'+u,x[0]);return '<div><dt><button type="button" class="tk" data-w="'+esc(x[0])+'">'+esc(x[0])+'</button>'+(ea?' <i lang="en">'+esc(ea)+'</i>':'')+'</dt><dd>'+hl(x[1])+'</dd></div>'}).join('')+'</dl></section>'})});
  trang(thanh('/','Trang chính')+'<main class="w"><section><h1 class="tr">Sổ tay thuật ngữ</h1><p>'+n+' khái niệm cần nhớ, kèm tên tiếng Anh. Chạm vào tên để nghe và lưu vào Sổ từ.</p><input class="go" id="tim" type="search" placeholder="Tìm: bit, biến, khóa chính, thẻ…" aria-label="Tìm thuật ngữ"></section>'+h+'<p id="ko" hidden>Chưa có khái niệm này. Em thử từ ngắn hơn nhé.</p></main>'+CHAN);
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
var TEN={note:'Kiến thức',clip:'Xem clip',lab:'Thực hành trên máy',mc:'Chọn câu trả lời đúng',group:'Xếp nhóm',order:'Sắp xếp theo thứ tự',tim:'Tìm trong câu',fill:'Gõ câu trả lời',open:'Viết câu trả lời',essay:'Làm sản phẩm','case':'Xử lí tình huống',read:'Đọc bài'};
function hoc(g,u,b){
  var R=doc(g,u),X=R&&R.buoi[b-1];if(!X)return trangBai(g,u);
  st.cuoi=id(g,u,b);luu();
  chay(X.items.map(function(x,i){return[id(g,u,b)+'.'+x.stt,x]}),+g,X.ten,'/'+g+'/'+u,function(d,t){
    st.xong[id(g,u,b)]={d:d,t:t,n:ngay()};
    var nx=R.buoi[b]?'/'+g+'/'+u+'/'+(+b+1):'';st.cuoi=nx?id(g,u,+b+1):id(g,u,b);luu();
    return{nx:nx,sd:'/'+g+'/'+u+'/so-do',kt:!nx&&window.TNB&&TNB[g+'.'+u]?'/'+g+'/'+u+'/kiem-tra':''}});
}
function onTap(){
  var a=canOn().filter(layMuc).slice(0,15);
  if(!a.length){var c=Object.keys(st.on).length;trang(thanh('/','Trang chính')+'<main class="w"><section><h1 class="tr">Ôn tập</h1><p>'+(c?'Hôm nay không có câu nào đến hạn. Còn '+c+' câu sẽ quay lại trong những ngày tới.':'Chưa có câu nào cần ôn. Khi em làm sai một câu, câu đó sẽ xuất hiện ở đây vào hôm sau.')+'</p><div><a class="nut" href="#/">Vào học bài</a></div></section></main>');return}
  chay(a.map(function(k){return[k,layMuc(k)]}),+a[0].split('.')[0],'Ôn tập','/',function(){return{}});
}
function chay(Q,g,ten,ve,xong){
  var i=0,dung=0,tong=0,chuoi=0,sai=[];datCap(g);
  function buoc(){
    if(i>=Q.length)return het();
    var k=Q[i][0],o=Q[i][1],hai=o.ctx&&o.t!=='read'&&o.t!=='essay'&&o.t!=='note'&&o.t!=='case'&&o.t!=='clip'&&o.t!=='lab';
    SN.dat(k.split('.').slice(0,2).join('.'));
    trang('<div class="w rong"><div class="bar mot buoi"><a href="#'+ve+'">← Thoát</a><span class="mo">'+esc(ten)+' · '+(i+1)+'/'+Q.length+'</span>'+nutCo()+'</div>'+oBuoc(i,Q.length,'Các bước của buổi học')+'</div><div class="w'+(hai?' rong hoc hai':' hoc')+'">'+(hai?giay(o.ctx,true):'')+'<div class="cot" id="c">'+(i===0&&!o.tn?SN.huongDan():'')+'<p class="loai">'+SN.ui(TEN[o.t])+'</p></div></div>');
    noiGiay();VE[o.t](o,k,$('#c'));
  }
  function tiep(c,chu){var d=document.createElement('div');d.className='hg';d.innerHTML='<button class="nut" type="button">'+SN.ui(chu||'Tiếp tục')+'</button>';c.appendChild(d);var n=d.firstChild;n.onclick=function(){i++;buoc()};return n}
  function cham(c,o,k,d,kem){
    tong++;if(d){dung++;chuoi++}else{chuoi=0;sai.push(o)}ghiOn(k,d);
    var x=document.createElement('div');x.className='kq '+(d?'d':'s')+(g<6?' co-bit':'');x.setAttribute('role','status');
    x.innerHTML='<b>'+(d?khen(g,chuoi)+SN.kemEn(chuoi>=3?'Brilliant!':'Well done!'):'Chưa đúng. Em xem lại nhé.'+SN.kemEn('Not quite. Look again.'))+'</b>'+(kem?'<p>'+kem+'</p>':'')+(o.gt?'<p>'+SN.song(o.gt,1)+'</p>':'')+(g<6?HINH(d?'vui':'nghi'):'');
    c.appendChild(x);var n=tiep(c);n.focus({preventScroll:true});x.scrollIntoView({block:'nearest'})}
  function de(o){return '<p class="de">'+SN.song(o.q,1)+'</p>'+(o.t==='lab'?'':maLenh(o.ma))+(o.go?'<details><summary class="lk">Gợi ý'+SN.kemEn('Hint')+'</summary><p>'+SN.song(o.go,1)+'</p></details>':'')}
  function them(c,h){var d=document.createElement('div');d.style.display='grid';d.style.gap='16px';d.innerHTML=h;c.appendChild(d);return d}
  var VE={
    note:function(o,k,c){var h='',ul=0,m=[];function xm(){if(m.length){h+=maLenh(m);m=[]}}o.l.forEach(function(x){if(x[0]==='|'){if(ul){h+='</ul>';ul=0}m.push(x.slice(1));return}xm();if(x[0]==='-'){h+=(ul?'':'<ul>')+'<li>'+SN.song(x.slice(1).trim(),1)+'</li>';ul=1}else{h+=(ul?'</ul>':'')+'<p>'+SN.song(x,1)+'</p>';ul=0}});them(c,'<h2>'+SN.song(o.q,1)+'</h2><div class="ghi">'+h+(ul?'</ul>':'')+maLenh(m)+'</div>');tiep(c,'Em đã hiểu')},
    read:function(o,k,c){them(c,giay(o));tiep(c,'Em đã đọc xong')},
    mc:function(o,k,c){var a=mix(o.l),x=them(c,de(o)+'<div class="pa">'+a.map(function(y){return '<button type="button">'+(o.tn?hl(y[0]):SN.song(y[0]))+'</button>'}).join('')+'</div>');
      var n=Array.prototype.slice.call(x.querySelectorAll('.pa button'));n.forEach(function(e,j){e.onclick=function(){n.forEach(function(z,m){z.disabled=true;if(a[m][1])z.classList.add('dung')});if(!a[j][1])e.classList.add('sai');n.forEach(function(z,m){var d=document.createElement('div');d.className=z.className;d.innerHTML=o.tn?hl(a[m][0]):SN.song(a[m][0],1);z.parentNode.replaceChild(d,z)});cham(c,o,k,a[j][1])}})},
    tim:function(o,k,c){var x=them(c,de(o)+'<p class="cau">'+o.l.map(function(y){return '<button type="button">'+hl(y[0])+'</button>'}).join(' ')+'</p><div class="hg"><button class="nut" type="button" disabled>'+SN.ui('Kiểm tra')+'</button></div>');
      var n=Array.prototype.slice.call(x.querySelectorAll('.cau button')),ok=x.querySelector('.nut'),s=-1;
      n.forEach(function(e,j){e.onclick=function(){n.forEach(function(z){z.classList.remove('chon')});e.classList.add('chon');s=j;ok.disabled=false}});
      ok.onclick=function(){n.forEach(function(z,m){z.disabled=true;z.classList.remove('chon');if(o.l[m][1])z.classList.add('dung')});if(!o.l[s][1])n[s].classList.add('sai');ok.parentNode.remove();cham(c,o,k,o.l[s][1])}},
    group:function(o,k,c){var w=[];o.l.forEach(function(x,j){x[1].forEach(function(y){w.push([y,j])})});w=mix(w);
      var x=them(c,de(o)+'<div class="nhom">'+w.map(function(y){return '<div><b>'+hl(y[0])+'</b><span class="hg">'+o.l.map(function(z){return '<button type="button" aria-pressed="false">'+esc(z[0])+'</button>'}).join('')+'</span></div>'}).join('')+'</div><div class="hg"><button class="nut" type="button" disabled>'+SN.ui('Kiểm tra')+'</button></div>');
      var r=Array.prototype.slice.call(x.querySelectorAll('.nhom>div')),s=w.map(function(){return -1}),ok=x.lastChild.firstChild;
      r.forEach(function(e,j){var n=Array.prototype.slice.call(e.querySelectorAll('button'));n.forEach(function(z,m){z.onclick=function(){n.forEach(function(y){y.classList.remove('chon');y.setAttribute('aria-pressed','false')});z.classList.add('chon');z.setAttribute('aria-pressed','true');s[j]=m;ok.disabled=s.indexOf(-1)>=0}})});
      ok.onclick=function(){var d=0;r.forEach(function(e,j){var y=s[j]===w[j][1];if(y)d++;e.className=y?'d':'s';e.querySelector('b').setAttribute('data-d',o.l[w[j][1]][0]);e.querySelectorAll('button').forEach(function(z){z.disabled=true})});ok.parentNode.remove();cham(c,o,k,d===w.length,d<w.length?'Đúng '+d+'/'+w.length+' mục.':'')}},
    order:function(o,k,c){var a;do a=mix(o.l);while(o.l.length>1&&a.join()===o.l.join());var s=[];
      var x=them(c,de(o)+'<p class="mo">Chạm lần lượt theo thứ tự đúng. Chạm lại để bỏ chọn.</p><div class="xep">'+a.map(function(y){return '<button type="button"><i></i><span>'+hl(y)+'</span></button>'}).join('')+'</div><div class="hg"><button class="nut" type="button" disabled>'+SN.ui('Kiểm tra')+'</button></div>');
      var n=Array.prototype.slice.call(x.querySelectorAll('.xep button')),ok=x.lastChild.firstChild;
      function v(){n.forEach(function(e,j){var p=s.indexOf(j);e.querySelector('i').textContent=p<0?'':p+1});ok.disabled=s.length<n.length}
      n.forEach(function(e,j){e.onclick=function(){var p=s.indexOf(j);if(p<0)s.push(j);else s.splice(p,1);v()}});
      ok.onclick=function(){var d=s.every(function(j,p){return a[j]===o.l[p]});n.forEach(function(e){e.disabled=true});ok.parentNode.remove();cham(c,o,k,d,d?'':'Thứ tự đúng:<br>'+o.l.map(function(y,p){return (p+1)+'. '+hl(y)}).join('<br>'))}},
    fill:function(o,k,c){var x=them(c,'<form style="display:grid;gap:16px">'+de(o)+'<input class="go" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="Câu trả lời"><div class="hg"><button class="nut">'+SN.ui('Kiểm tra')+'</button></div></form>'),f=x.firstChild,e=f.querySelector('input');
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
    /* một chuyện, nhiều bước: chọn cách làm, xem giải thích rồi sang bước sau */
    'case':function(o,k,c){var x=them(c,'<div class="chuyen">'+SN.song(o.q,1)+'</div>'),i=0,d=0;
      function buocTH(){var y=o.l[i],a=mix(y.l),e=them(x,'<p class="buoc-th">'+SN.ui('Bước')+' '+(i+1)+'/'+o.l.length+'</p><p class="de">'+SN.song(y.q,1)+'</p><div class="pa">'+a.map(function(z){return '<button type="button">'+SN.song(z[0])+'</button>'}).join('')+'</div>');
        e.className='mot-buoc';var p=e.querySelector('.pa'),n=[].slice.call(p.children);
        if(i)e.scrollIntoView({block:'start',behavior:'auto'});
        n.forEach(function(b,j){b.onclick=function(){var ok=a[j][1];if(ok)d++;
          p.innerHTML=a.map(function(z,m){return z[1]||m===j?'<div class="'+(z[1]?'dung':'sai')+'">'+SN.song(z[0],1)+'</div>':''}).join('');
          var t=them(e,'<p class="vi-sao '+(ok?'d':'s')+'" role="status"><b>'+SN.ui(ok?'Đúng rồi.':'Chưa hợp lí.')+'</b> '+SN.song(y.gt,1)+'</p>');i++;
          if(i<o.l.length){var q=tiepTH(t);q.focus({preventScroll:true});t.scrollIntoView({block:'nearest'})}
          else cham(c,o,k,d===o.l.length,'Em xử lí đúng '+d+'/'+o.l.length+' bước.')}})}
      function tiepTH(t){var h=document.createElement('div');h.className='hg';h.innerHTML='<button class="nut" type="button">'+SN.ui('Bước tiếp theo')+'</button>';t.appendChild(h);h.firstChild.onclick=function(){h.remove();buocTH()};return h.firstChild}
      buocTH()}
  };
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
  function hetTN(r){
    var n=Math.round(dung/tong*3),c=capCua(g),loi=dung===tong?['Em đúng hết rồi! Giỏi quá!','Trọn vẹn! Em đã nắm chắc bài này.','Đúng tất cả. Em đã nắm chắc bài này.']:dung/tong>=.6?['Giỏi lắm! Sắp được trọn vẹn rồi.','Tốt lắm! Xem lại vài câu là chắc bài.','Khá tốt. Xem lại các câu bên dưới là chắc bài.']:['Em đã cố gắng! Xem lại bài rồi thử lần nữa nhé.','Em nên xem lại bài rồi thử lại.','Nên đọc lại phần kiến thức rồi làm lại.'];
    trang('<main class="w ket-qua"><section class="diem-tn">'+(g<6?HINH(dung/tong>=.6?'vui':'nghi','to'):'')+'<p class="so-diem"><b>'+dung+'</b>/'+tong+'</p><p class="sao to" role="img" aria-label="'+n+' trên 3 sao">'+[1,2,3].map(function(j){return '<i'+(j<=n?' class="c"':'')+'>★</i>'}).join('')+'</p><h1 class="tr">'+loi[c==='th'?0:c==='cs'?1:2]+'</h1></section>'+
      (sai.length?'<section><h2>Câu cần xem lại</h2><ul class="xem-lai">'+sai.map(function(o){return '<li><p>'+hl(o.q)+'</p><p><b>'+hl(o.l.filter(function(y){return y[1]})[0][0])+'</b></p>'+(o.gt?'<p class="mo">'+hl(o.gt)+'</p>':'')+'</li>'}).join('')+'</ul><p class="mo">Các câu này sẽ quay lại trong mục Ôn tập từ ngày mai.</p></section>':'')+
      '<div class="hg">'+(r.nx?'<a class="nut" href="#'+r.nx+'">Sang bài tiếp theo</a>':'<a class="nut" href="#/'+r.g+'">Về lớp '+r.g+'</a>')+'<button class="nut nh" type="button" id="lai">Làm lại</button><a class="nut nh" href="#'+ve+'">Về bài học</a></div></main>');
    $('#lai').onclick=function(){kiemTra(r.g,r.u)};
  }
  function het(){
    var r=xong(dung,tong)||{},tl=tong?dung/tong:1;
    if(r.tn)return hetTN(r);
    trang('<main class="w ket-qua"><section>'+(g<6?HINH('vui','to'):'')+'<h1 class="tr">'+(tl>=.8?'Em đã hoàn thành rất tốt!':tl>=.5?'Em đã hoàn thành!':'Em đã cố gắng đến cuối!')+'</h1>'+(tong?'<p style="font-size:20px">Đúng <b>'+dung+'/'+tong+'</b> câu.</p><p>'+(dung<tong?'Những câu chưa đúng sẽ quay lại trong mục Ôn tập từ ngày mai.':'Không có câu nào phải ôn lại.')+'</p>':'<p>Em đã làm xong các hoạt động của buổi này.</p>')+'</section><section><h2>Em còn nhớ gì?</h2><p>Không nhìn lại bài, em nhớ lại ba điều quan trọng nhất của buổi học này. Chỗ nào chưa nhớ thì xem lại'+(r.sd?' trên sơ đồ':'')+'.</p></section><div class="hg">'+(r.nx?'<a class="nut" href="#'+r.nx+'">Học buổi tiếp theo</a>':'')+(r.kt?'<a class="nut" href="#'+r.kt+'">Làm trắc nghiệm cuối bài</a>':'')+(r.sd?'<a class="nut nh" href="#'+r.sd+'">Xem sơ đồ tư duy</a>':'')+(SN.soLuu()?'<a class="nut nh" href="#/so-tu" data-so-tu>'+SN.nhan()+'</a>':'')+'<a class="nut nh" href="#'+ve+'">'+(r.sd?'Về bài học':'Về trang chính')+'</a></div></main>');
  }
  buoc();
}
/* ---- tải bài của các lớp cần dùng ---- */
var daTai={};
function nap(a,xong){
  var S=[],P=[],con,hong=false;
  a.forEach(function(g){if(g==='ST'){if(!daTai['so-tay.js'])S.push('so-tay.js');return}if(/\.js$/.test(g)){if(!PHU[g]||!PHU[g].ok)P.push(g);return}var m=String(g).split('.');g=m[0];(m[1]?[m[1]]:Object.keys(CO[g]||{})).forEach(function(u){if(!CO[g]||!CO[g][u])return;var f='bai/l'+g+'-'+u+'.js';if(!daTai[f])S.push(f);f='bai-en/l'+g+'-'+u+'.js';if(!PHU[f]||!PHU[f].ok)P.push(f)})});
  con=S.length+P.length;if(!con)return xong(true);
  trang('<main class="w" style="padding-top:60px"><p class="mo" role="status">Đang mở bài…</p></main>');
  S.forEach(function(f){var s=document.createElement('script');
    s.onload=function(){daTai[f]=1;if(!--con)xong(!hong)};
    s.onerror=function(){hong=true;s.remove();if(!--con)xong(false)};
    s.src=f+'?v='+window.PB;document.head.appendChild(s)});
  P.forEach(function(f){tai(f,function(){if(!--con)xong(!hong)})});
}
var luot=0;
function di(){
  VU.dung();
  var p=location.hash.replace(/^#\/?/,'').split('/'),n=++luot,a=[];
  if(p[0]==='so-tay')a=['ST','tu-dien.js'];
  else if(p[0]==='on')canOn().forEach(function(k){var g=k.split('.').slice(0,2).join('.');if(a.indexOf(g)<0)a.push(g)});
  else if(/^\d/.test(p[0])&&p[1])a=[p[0]+'.'+p[1]];
  if(/^\d+$/.test(p[0]))a.push('muc-luc-en.js');
  if(p[0]==='anh')a=['anh.js'];
  nap(a,function(duoc){if(n!==luot)return;
    if(!duoc){trang(thanh('/','Trang chính')+'<main class="w"><section><p>Chưa tải được bài học. Em kiểm tra mạng rồi bấm nút bên dưới nhé.</p><div><button class="nut" id="lai" type="button">Tải lại</button></div></section></main>');$('#lai').onclick=di;return}
    mo(p)});
}
function mo(p){
  if(!/^\d/.test(p[0])){datCap('');SN.dat('')}else if(!p[1])SN.dat('');
  if(!p[0])nha();else if(p[0]==='gioi-thieu')gioiThieu();else if(p[0]==='on')onTap();else if(p[0]==='so-tay')soTay();else if(p[0]==='anh'){if(window.VUITU)VU.mo(p);else nha()}else if(p[0]==='so-tu')SN.trangSoTu(p[1]);else if(p[0]==='clip')khoClip(p[1]);else if(p[0]==='thu')phongThu(p[1]);
  else if(!p[1])trangLop(p[0]);else if(!p[2])trangBai(p[0],p[1]);else if(p[2]==='so-do')soDo(p[0],p[1]);else if(p[2]==='kiem-tra')kiemTra(p[0],p[1]);else hoc(p[0],p[1],p[2]);
}
window.addEventListener('hashchange',di);
window.TIN={doc:doc,gon:gon,nap:nap,chamMa:chamMa};
di();
})();
