/* Song ngữ Anh – Việt, tra từ và Sổ từ. tin.js gọi SONGNGU(T) một lần khi mở trang.
   Dữ liệu tự sinh: bai-en/*.js (câu dịch), tu-dien.js (từ điển, thuật ngữ), tieng/*.js (giọng đọc). */
window.SONGNGU=function(T){
'use strict';
var app=T.app,esc=T.esc,hl=T.hl,st=T.st,bai='',lop=0,bang=null,thanhChon=null;
var goc=document.documentElement;
function batTat(){goc.classList.toggle('sn',!!st.en)}
batTat();

/* ---- câu tiếng Anh đặt dưới câu tiếng Việt ---- */
var CHU=/(<code>[\s\S]*?<\/code>|<[^>]+>|&[a-z]+;)|[A-Za-z]+(?:['’-][A-Za-z]+)*/g;
function boc(h){return h.replace(CHU,function(a,b){return b||(a.length<2&&!/[aiAI]/.test(a))?a:'<span class="t">'+a+'</span>'})}
function tim1(s){var B=window.BEN&&BEN[bai];return B&&Object.prototype.hasOwnProperty.call(B,s)?B[s]:''}
/* w=1: chạm được vào từng từ */
function en(s,w){
  var co=false,r=String(s).split('\n').map(function(x){var e=tim1(x.trim());if(e)co=true;return e||x});
  return co?cau(r.join('\n'),w):'';
}
function cau(e,w){return '<span class="en" lang="en">'+(w?boc(hl(e)):hl(e))+'</span>'}
function song(s,w){return hl(s)+en(s,w)}
var UI={'Kiến thức':'Learn','Xem clip':'Watch','Thực hành trên máy':'Practise on the computer','Chọn câu trả lời đúng':'Choose the correct answer','Xếp nhóm':'Put into groups','Sắp xếp theo thứ tự':'Put in order','Tìm trong câu':'Find it in the sentence','Gõ câu trả lời':'Type your answer','Viết câu trả lời':'Write your answer','Làm sản phẩm':'Make something','Xử lí tình huống':'Solve a real situation','Bước':'Step','Bước tiếp theo':'Next step','Đúng rồi.':'Correct.','Chưa hợp lí.':'Not the best choice.','Đọc bài':'Read','Tiếp tục':'Continue','Em đã hiểu':'Got it','Em đã xem xong':'I have watched it','Em đã đọc xong':'I have finished reading','Kiểm tra':'Check'};
function ui(s){return esc(s)+(UI[s]?'<span class="en-n" lang="en"> · '+UI[s]+'</span>':'')}
function kemEn(s){return s?'<span class="en-n" lang="en"> · '+esc(s)+'</span>':''}

/* ---- từ điển ---- */
var TU=null,BQ={},TN=null;
function moTu(){
  if(TU||!window.TDT)return;TU={};
  TDT.split('\n').forEach(function(l){var a=l.split('|');TU[a[0]]={w:a[0],vi:a[1],ip:a[2]?'/'+a[2]+'/':''}});
  TBQ.split(' ').forEach(function(p){p=p.split(':');BQ[p[0]]=p[1]});
  TN=TTN.map(function(x){return{b:x[0],g:+x[0].split('.')[0],vi:x[1],en:x[2],dv:x[3],de:x[4]}});
}
var DUOI=[["'s",''],['ies','y'],['ied','y'],['ier','y'],['iest','y'],['ily','y'],['es',''],['s',''],['ed',''],['ed','e'],['ing',''],['ing','e'],['er',''],['er','e'],['est',''],['est','e'],['ly','']];
function tra(s){
  s=ma(s);if(!TU)return null;if(TU[s])return TU[s];if(BQ[s]&&TU[BQ[s]])return TU[BQ[s]];
  for(var i=0;i<DUOI.length;i++){var d=DUOI[i],n=s.length-d[0].length;if(n<2||s.slice(n)!==d[0])continue;
    var g=s.slice(0,n),c=[g+d[1]];if(/([a-z])\1$/.test(g)&&!d[1])c.push(g.slice(0,-1));
    for(var j=0;j<c.length;j++){if(TU[c[j]])return TU[c[j]];if(BQ[c[j]]&&TU[BQ[c[j]]])return TU[BQ[c[j]]]}}
  return null;
}
/* thuật ngữ: ưu tiên bài đang học, rồi lớp đang học, rồi lớp thấp hơn */
function thuatNgu(s,k){
  s=ma(s);var r=null,diem=-1;if(!TN)return null;
  TN.forEach(function(x){if(ma(x[k])!==s&&!(k==='en'&&ma(x.en)+'s'===s))return;var d=x.b===bai?99:x.g===lop?50:x.g<lop?20+x.g:12-x.g;if(d>diem){diem=d;r=x}});
  return r;
}

/* ---- giọng đọc: tệp ghi sẵn trong tieng/, chạy được cả trong Zalo; từ lạ nhờ giọng của trình duyệt ---- */
var GOI={},au=null,luot=0;
function goi(s){s=s.replace(/[^a-z]/g,'');var h=5381;for(var i=0;i<s.length;i++)h=(h*33^s.charCodeAt(i))>>>0;return h%400}
function mo(s,cb){var n=goi(s),G=GOI[n];
  if(!G||G.hong){G=GOI[n]={q:[]};var e=document.createElement('script'),x=function(ok){return function(){if(G.xong)return;G.xong=1;G.hong=!ok;clearTimeout(t);G.q.splice(0).forEach(function(f){f()})}},t=setTimeout(x(0),12000);e.src='tieng/'+n+'.js?v=2';e.onload=x(1);e.onerror=x(0);G.q.push(cb);document.head.appendChild(e)}
  else if(G.xong)cb();else G.q.push(cb)}
function co(s){return window.TIENG&&TIENG[s]}
function san(s,cb){s=ma(s);mo(s,function(){if(co(s))return cb&&cb([s]);var p=s.split(' '),n=p.length;if(n<2)return cb&&cb(null);p.forEach(function(w){mo(w,function(){if(!--n&&cb)cb(p.every(co)?p:null)})})})}
function nghe(s,bao){
  var me=++luot,cho=setTimeout(function(){if(me===luot)bao('Đang tải âm thanh…')},250);if(au)au.pause();
  san(s,function(L){clearTimeout(cho);if(me!==luot)return;
    if(L){bao('');au=au||new Audio();var i=0;(function phat(){if(me!==luot||i>=L.length)return;au.src='data:audio/mpeg;base64,'+co(L[i++]);au.onended=phat;var p=au.play();if(p&&p.catch)p.catch(function(e){if(me===luot&&e.name!=='AbortError')bao('Máy chưa cho phát âm thanh. Em bấm Nghe lần nữa.')})})();return}
    var S=window.speechSynthesis;if(!S||!window.SpeechSynthesisUtterance)return bao(navigator.onLine===false?'Máy đang mất mạng nên chưa nghe được.':'Từ này chưa có âm thanh. Em mở trang bằng Chrome hoặc Safari để nghe nhé.');
    bao('');S.cancel();var u=new SpeechSynthesisUtterance(s);u.lang='en-GB';u.rate=.85;u.onerror=function(){if(me===luot)bao('Máy này chưa đọc được từ này.')};S.speak(u)})}

/* ---- kho từ trên máy ---- */
var K='tin.sotu.v1',HEN=[0,1,3,7,14,30];
function ma(s){return String(s).toLowerCase().replace(/[’‘]/g,"'").replace(/\s+/g,' ').trim()}
function kho(){try{var x=JSON.parse(localStorage.getItem(K));return x&&Array.isArray(x.w)?x.w:[]}catch(e){return[]}}
function ghi(a){try{localStorage.setItem(K,JSON.stringify({w:a}));return true}catch(e){return false}}
function coTu(s){s=ma(s);return kho().filter(function(x){return x.k===s||x.f===s})[0]||null}
function luuTu(o){var a=kho(),k=ma(o.w),c=a.filter(function(x){return x.k===k})[0];if(!c){c={k:k,b:0,d:T.ngay(),due:T.ngay()};a.unshift(c)}Object.keys(o).forEach(function(n){if(o[n]!=null)c[n]=o[n]});return ghi(a)}
function xoaTu(k){return ghi(kho().filter(function(x){return x.k!==k}))}
function chamTu(k,ok){var a=kho();a.forEach(function(x){if(x.k!==k)return;x.b=ok?Math.min(5,(x.b||0)+1):0;x.due=T.ngay()+(ok?HEN[x.b]:1)});ghi(a)}
function canOnTu(){var t=T.ngay();return kho().filter(function(x){return x.due<=t})}
function nhanSoTu(){var n=kho().length;return 'Sổ từ'+(n?' ('+n+')':'')}

/* ---- bảng tra từ ---- */
function dong(){if(bang){bang.remove();bang=null}app.querySelectorAll('.dang').forEach(function(e){e.classList.remove('dang')})}
function bao(h){var c=document.querySelector('.bao');if(c)c.remove();var d=document.createElement('div');d.className='bao';d.setAttribute('role','status');d.innerHTML=h;document.body.appendChild(d);setTimeout(function(){d.remove()},5000)}
function noiDung(e){e=e.cloneNode(true);e.querySelectorAll('.en,.en-n,button').forEach(function(x){x.remove()});return e.textContent.replace(/\s+/g,' ').trim()}
function catCau(s,tu){ /* giữ câu chứa từ cần nhớ */
  s=s.replace(/\s+/g,' ').trim();if(s.length<=220)return s;
  var c=s.match(/[^.!?]+[.!?]*/g)||[s];for(var i=0;i<c.length;i++)if(ma(c[i]).indexOf(ma(tu))>=0)return c[i].trim().slice(0,220);return s.slice(0,220)}
function nguon(){if(!bai)return{src:'',url:''};var p=bai.split('.'),u=T.timBai(p[0],p[1]);return u?{src:'Lớp '+p[0]+', bài '+u.hs,url:p[0]+'/'+p[1]}:{src:'',url:''}}
/* o: {w, ng: 'en'|'vi', ex: câu chứa từ, tn: thuật ngữ, lai: mở rộng cụm} */
function moBang(o){
  dong();boChon();
  var en=o.ng==='en',t=en?tra(o.w):null,tn=o.tn||thuatNgu(o.w,en?'en':'vi');
  var w=tn?(en?tn.en:tn.vi):t?t.w:o.w,nghia=tn?(en?tn.vi:tn.dv):t?t.vi:'',ip=t&&(!tn||t.w===ma(tn.en))?t.ip:'';
  var c=coTu(w)||coTu(o.w),doc=en?o.w:tn&&tn.en,d=document.createElement('div');
  d.className='tra';d.setAttribute('role','dialog');d.setAttribute('aria-label','Tra từ '+o.w);
  d.innerHTML='<div class="h"><h3'+(en?' lang="en"':'')+'>'+esc(o.w)+'</h3><button type="button" data-x>Đóng</button></div>'+
    (en&&(ip||ma(w)!==ma(o.w))?'<p class="ip">'+(ma(w)!==ma(o.w)?'Từ gốc: <b>'+esc(w)+'</b> ':'')+esc(ip)+'</p>':'')+
    (!en&&tn&&ma(tn.en)!==ma(tn.vi)?'<p class="ip">Tiếng Anh: <b lang="en">'+esc(tn.en)+'</b></p>':'')+
    '<p class="ng">'+(nghia?esc(nghia):TU?'<span class="mo">'+(en&&/^[A-Z]/.test(o.w)?'Có thể là tên riêng. ':'Chưa có giải thích sẵn. ')+(en?'Em xem câu tiếng Việt rồi tự ghi nghĩa.':'Em ghi lại theo cách hiểu của mình, hoặc lưu lại để hỏi thầy cô.')+'</span>':'Đang mở từ điển…')+'</p>'+
    (en&&tn&&tn.dv?'<p class="mo">'+esc(tn.dv)+'</p>':'')+(!en&&tn&&tn.de?'<p class="mo" lang="en">'+esc(tn.de)+'</p>':'')+
    '<div class="hg">'+(doc?'<button type="button" data-n>Nghe'+(en?'':' tiếng Anh')+'</button>':'')+(o.truoc?'<button type="button" data-t>+ từ trước</button>':'')+(o.sau?'<button type="button" data-s>+ từ sau</button>':'')+'</div><p class="mo am" role="status" hidden></p>'+
    '<label>'+(en?'Nghĩa em muốn nhớ':'Giải thích em muốn nhớ')+'<input maxlength="160" autocomplete="off" value="'+esc(c?c.vi||'':nghia)+'"></label><div class="hg"><button type="button" class="chinh" data-l>'+(c?'Lưu thay đổi':'Lưu vào Sổ từ')+'</button>'+(c?'<button type="button" data-b>Bỏ khỏi sổ</button>':'')+'</div>';
  document.body.appendChild(d);bang=d;if(o.to)o.to.forEach(function(e){e.classList.add('dang')});
  function f(s){return d.querySelector(s)}
  d.onkeydown=function(v){if(v.key==='Escape')dong();else if(v.key==='Enter'&&v.target.tagName==='INPUT'&&!v.isComposing)f('[data-l]').click()};
  f('[data-x]').onclick=dong;
  if(doc){san(doc);f('[data-n]').onclick=function(){nghe(doc,function(x){var a=f('.am');a.textContent=x;a.hidden=!x})}}
  if(o.truoc)f('[data-t]').onclick=o.truoc;if(o.sau)f('[data-s]').onclick=o.sau;
  f('[data-l]').onclick=function(){
    var n=nguon(),g=c?c.w:w;
    var ok=luuTu({w:g,f:ma(o.w),l:o.ng,vi:f('input').value.trim(),ip:ip||undefined,en:!en&&tn&&ma(tn.en)!==ma(tn.vi)?tn.en:undefined,ex:o.ex?catCau(o.ex,o.w):undefined,src:n.src||undefined,url:n.url||undefined});
    if(!ok){var a=f('.am');a.hidden=false;a.textContent='Máy không cho lưu. Em tắt chế độ ẩn danh rồi thử lại.';return}
    st.daLuu=(st.daLuu||0)+1;T.luu();dong();toMau();capNhat();bao('Đã lưu “'+esc(g)+'”. Em xem lại trong <b>Sổ từ</b> ở trang chính.')};
  if(c)f('[data-b]').onclick=function(){xoaTu(c.k);dong();toMau();capNhat()};
  if(!TU)T.tai('tu-dien.js',function(ok){moTu();if(!TU)TU={};if(bang===d&&ok)moBang(o)});
  if(o.to&&window.innerWidth<760){var r=o.to[0].getBoundingClientRect(),h=d.getBoundingClientRect();if(r.bottom>h.top-10)window.scrollBy(0,r.bottom-h.top+40)}
}
function capNhat(){document.querySelectorAll('[data-so-tu]').forEach(function(e){e.textContent=nhanSoTu()})}
/* chạm vào một từ tiếng Anh: thử cụm 4, 3, 2 từ trước, rồi mới tới từ đơn */
function bangAnh(cha,a,b,san_){
  var W=Array.prototype.slice.call(cha.querySelectorAll('.t'));
  function lien(i,j){var r=document.createRange();r.setStartBefore(W[i]);r.setEndAfter(W[j]);return r.toString()}
  function gon_(i,j){return W.slice(i,j+1).map(function(e){return e.textContent}).join(' ')}
  if(!san_)[4,3,2].some(function(n){for(var i=Math.max(0,a-n+1);i<=a&&i+n<=W.length;i++){var s=lien(i,i+n-1);if(!/^[A-Za-z'’ -]+$/.test(s))continue;var k=gon_(i,i+n-1),x=TU&&TU[ma(k)];if(x||thuatNgu(k,'en')){a=i;b=i+n-1;return true}}});
  moBang({w:gon_(a,b),ng:'en',ex:cha.textContent,to:W.slice(a,b+1),
    truoc:a>0&&b-a<5?function(){bangAnh(cha,a-1,b,1)}:null,sau:b<W.length-1&&b-a<5?function(){bangAnh(cha,a,b+1,1)}:null});
}
function chamTuAnh(e){var cha=e.closest('.en'),W=Array.prototype.slice.call(cha.querySelectorAll('.t')),i=W.indexOf(e);
  if(TU)bangAnh(cha,i,i);else T.tai('tu-dien.js',function(){moTu();if(!TU)TU={};bangAnh(cha,i,i)})}
document.addEventListener('click',function(v){
  var t=v.target.closest('.t');if(t&&app.contains(t))return chamTuAnh(t);
  t=v.target.closest('.tk');if(t){var w=t.getAttribute('data-w')||t.textContent,p=t.closest('p,li,dd,h2')||t;moBang({w:w,ng:'vi',tn:thuatNgu(w,'vi'),ex:t.tagName==='BUTTON'?'':noiDung(p),to:[t]})}
});
document.addEventListener('pointerdown',function(v){if(bang&&!bang.contains(v.target)&&!v.target.closest('.t,.tk'))dong()});
document.addEventListener('keydown',function(v){if(v.key==='Escape')dong();
  if(v.key==='Enter'&&v.target.classList&&v.target.classList.contains('tk')&&v.target.tagName!=='BUTTON')v.target.click()});

/* ---- bôi đen một từ hoặc cụm từ bất kì để lưu ---- */
function boChon(){if(thanhChon){thanhChon.remove();thanhChon=null}}
var hanChon=0;
document.addEventListener('selectionchange',function(){clearTimeout(hanChon);hanChon=setTimeout(function(){
  var s=window.getSelection(),c=s&&!s.isCollapsed?s.toString().replace(/\s+/g,' ').trim().replace(/^[.,;:!?“”"()]+|[.,;:!?“”"()]+$/g,''):'',n=s&&s.anchorNode,e=n&&(n.nodeType===1?n:n.parentNode);
  if(!c||c.length>60||!/[A-Za-zÀ-ỹ]{2}/.test(c)||!e||!app.contains(e)||!e.closest('.hoc,.trang-bai,.ket-qua')||e.closest('textarea,input'))return boChon();
  boChon();var d=thanhChon=document.createElement('div');d.className='chon-tu';d.innerHTML='<span>“'+esc(c)+'”</span><button type="button">Tra và lưu từ này</button>';document.body.appendChild(d);
  var anh=!!e.closest('.en'),p=e.closest('p,li,h2,dd,button')||e,ex=anh?e.closest('.en').textContent:noiDung(p);
  d.firstChild.nextSibling.onpointerdown=function(v){v.preventDefault()};
  d.lastChild.onclick=function(){var x={w:c,ng:anh?'en':'vi',ex:ex};window.getSelection().removeAllRanges();boChon();moBang(x)}},250)});

/* ---- gạch chân thuật ngữ tiếng Việt, tô vàng từ đã lưu ---- */
function thoat(s){return s.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')}
var nenRe='',RE=null;
function lapRe(){ /* thuật ngữ nhiều tiếng: mọi lớp tới lớp đang học; thuật ngữ một tiếng: chỉ của bài đang học */
  if(nenRe===bai&&RE)return RE;nenRe=bai;var D={};
  TN.forEach(function(x){if(x.b===bai||(x.g<=lop&&/[ ]/.test(x.vi)))D[x.vi.toLowerCase()]=1});
  var a=Object.keys(D).sort(function(p,q){return q.length-p.length}).map(thoat);
  return RE=a.length?new RegExp('(^|[^A-Za-zÀ-ỹ0-9])('+a.join('|')+')(?![A-Za-zÀ-ỹ0-9])','i'):/$^/}
function gachChan(cha,da){
  if(!TN||!bai)return;var R=lapRe();
  var W=document.createTreeWalker(cha,NodeFilter.SHOW_TEXT,{acceptNode:function(n){return n.parentNode.closest('button,a,h1,code,pre,textarea,.en,.en-n,.tk,.hd-tu,summary,.loai,.nhom,iframe,.ra')?2:1}}),L=[],n;
  while(n=W.nextNode())L.push(n);
  L.forEach(function(n){var m;while(n&&(m=R.exec(n.data))){var i=m.index+m[1].length,k=m[2].toLowerCase(),sau=n.splitText(i),con=sau.splitText(m[2].length);
    if(!da[k]){da[k]=1;var s=document.createElement('span');s.className='tk';s.tabIndex=0;s.setAttribute('role','button');s.textContent=sau.data;s.setAttribute('data-w',sau.data);sau.parentNode.replaceChild(s,sau)}n=con}})}
function toMau(){
  var D={};kho().forEach(function(x){D[x.k]=1;if(x.f)D[x.f]=1});
  app.querySelectorAll('.t').forEach(function(e){var s=ma(e.textContent),t=tra(s);e.classList.toggle('luu',!!(D[s]||t&&D[t.w]))});
  app.querySelectorAll('.tk').forEach(function(e){e.classList.toggle('luu',!!D[ma(e.getAttribute('data-w')||e.textContent)])})}
var daGach={},dangXem=false;
/* gọi sau mỗi lần vẽ màn hình mới */
function veXong(){dong();boChon();daGach={};soi()}
function soi(){if(!app.querySelector('.hoc,.trang-bai,.tn'))return;
  if(!TU){if(!dangXem){dangXem=true;T.tai('tu-dien.js',function(ok){dangXem=false;if(ok){moTu();soi()}})}return}
  var h=app.querySelector('.hoc');if(h)gachChan(h,daGach);toMau()}
if(window.MutationObserver)new MutationObserver(function(a){if(a.some(function(m){return m.addedNodes.length&&m.target.closest&&m.target.closest('.hoc .cot')&&!m.target.closest('.phong')&&!Array.prototype.every.call(m.addedNodes,function(n){return n.nodeType===3||(n.classList&&(n.classList.contains('tk')||n.classList.contains('phong')))})}))soi()}).observe(app,{childList:true,subtree:true});

/* ---- nút song ngữ ---- */
function nutEn(){return '<button type="button" class="nut-en" data-en aria-pressed="'+!!st.en+'" aria-label="Song ngữ Anh – Việt">EN</button>'}
app.addEventListener('click',function(v){
  if(v.target.closest('[data-en]')){st.en=st.en?0:1;T.luu();batTat();document.querySelectorAll('[data-en]').forEach(function(b){b.setAttribute('aria-pressed',!!st.en)});dong();
    bao(st.en?'Đã bật <b>song ngữ</b>. Trong bài học, câu tiếng Anh nằm dưới câu tiếng Việt. Chạm vào từ tiếng Anh để xem nghĩa.':'Đã tắt song ngữ.');return}
  if(v.target.closest('[data-hd]')){var h=v.target.closest('.hd-tu'),d=h.querySelector('.ba'),m=d.hidden;d.hidden=!m;h.querySelector('.hd-nut').textContent=m?'Ẩn':'Cách dùng';h.querySelector('.hd-nut').setAttribute('aria-expanded',m);if(!m){st.hdTu=1;T.luu()}}
});
function huongDan(){var m=!st.hdTu;
  return '<div class="hd-tu"><p><span><b>Không hiểu từ nào, chạm vào từ đó.</b></span><button type="button" class="hd-nut" data-hd aria-expanded="'+m+'">'+(m?'Ẩn':'Cách dùng')+'</button></p><div class="ba"'+(m?'':' hidden')+'><ol><li><b>Từ có gạch chấm</b>, ví dụ <span class="vd">bộ nhớ</span>: chạm để xem giải thích.</li><li><b>Từ khác</b>: nhấn giữ (máy tính thì bôi đen) rồi bấm <b>Tra và lưu từ này</b>.</li><li><b>Muốn đọc tiếng Anh</b>: bấm nút <b>EN</b> ở đầu trang, rồi chạm vào từ tiếng Anh bất kì.</li></ol><p>Bấm <b>Lưu vào Sổ từ</b> để ôn lại sau. Từ đã lưu được tô vàng.</p><button type="button" class="nut nh" data-hd>Em hiểu rồi</button></div></div>'}

/* ---- trang Sổ từ ---- */
var loc='',nguonLoc='',sua='';
function $(s){return app.querySelector(s)}
function on(s,f){app.querySelectorAll(s).forEach(function(b){b.onclick=function(){f(b)}})}
function lich(x){var d=x.due-T.ngay();return d<=0?'Cần ôn hôm nay':'Ôn lại sau '+d+' ngày'}
function toEx(x,che){
  if(!x.ex)return '';var s=[x.f,x.k].filter(Boolean).map(thoat).join('|').replace(/'/g,"['’]"),m=new RegExp('(^|[^A-Za-zÀ-ỹ])('+s+')(?![A-Za-zÀ-ỹ])','i').exec(x.ex);
  if(!m)return che?'':esc(x.ex);var i=m.index+m[1].length;return esc(x.ex.slice(0,i))+(che?'<b>______</b>':'<mark>'+esc(m[2])+'</mark>')+esc(x.ex.slice(i+m[2].length))}
function khung(tab,h){
  var n=kho().length,c=canOnTu().length;
  T.trang(T.thanh('/','Trang chính')+'<main class="w so-tu"><section><h1 class="tr">Sổ từ của em</h1><p>'+(n?'Em đã lưu '+n+' từ. '+(c?'Hôm nay cần ôn '+c+' từ.':'Hôm nay không có từ nào đến hạn ôn.'):'Từ em lưu trong các bài học sẽ nằm ở đây.')+'</p><div class="hg"><a class="nut'+(tab?' nh':'')+'" href="#/so-tu"'+(tab?'':' aria-current="page"')+'>Danh sách</a><a class="nut'+(tab?'':' nh')+'" href="#/so-tu/on"'+(tab?' aria-current="page"':'')+'>Ôn tập'+(c?' ('+c+')':'')+'</a></div></section>'+h+'</main>')}
function baoAm(x){if(x)bao(esc(x))}
function trangSoTu(tab){
  bai='';lop=0;if(tab==='on')return batDau(false);
  var a=kho(),N=a.map(function(x){return x.src||''}).filter(function(x,i,b){return b.indexOf(x)===i}).sort(function(x,y){return x.localeCompare(y,'vi',{numeric:true})});if(N.indexOf(nguonLoc)<0)nguonLoc='';
  khung('',(a.length?'<section><div class="loc"><label>Tìm từ<input class="go" id="tim" type="search" autocomplete="off" value="'+esc(loc)+'"></label><label>Bài học<select class="go" id="ng"><option value="">Tất cả</option>'+N.filter(Boolean).map(function(s){return '<option'+(s===nguonLoc?' selected':'')+'>'+esc(s)+'</option>'}).join('')+'</select></label></div><div id="ds-tu"></div></section>':
    '<section class="trong-so"><h2>Sổ còn trống</h2><ol><li>Mở một bài học. Gặp từ chưa hiểu thì chạm vào từ có gạch chấm, hoặc nhấn giữ một từ bất kì.</li><li>Đọc giải thích, sửa lại cho dễ nhớ nếu muốn.</li><li>Bấm <b>Lưu vào Sổ từ</b>. Từ đó sẽ xuất hiện ở đây kèm câu trong bài.</li></ol><div><a class="nut" href="#/">Chọn bài học</a></div></section>')+
    '<section><h2>Tự thêm một từ</h2><form class="loc" id="them"><label>Từ hoặc thuật ngữ<input class="go" id="tw" autocomplete="off" autocapitalize="off" maxlength="60" required></label><label>Nghĩa hoặc giải thích<input class="go" id="tv" autocomplete="off" maxlength="160"></label><div class="hg"><button class="nut">Thêm vào sổ</button><span class="mo" id="tl" role="status"></span></div></form></section>'+
    (a.length?'<section><div class="hg"><button class="nut nh" type="button" id="cp">Sao chép danh sách</button><button class="nut nh" type="button" id="in">In danh sách</button></div><p class="mo" id="tb" role="status"></p><p class="mo">Sổ từ lưu trên máy này. Đổi máy hoặc xóa dữ liệu trình duyệt thì sổ sẽ trống, vì vậy thỉnh thoảng em nên sao chép hoặc in ra.</p></section>':''));
  $('#them').onsubmit=function(v){v.preventDefault();var w=$('#tw').value.trim(),n=$('#tv').value.trim();if(!w)return;if(coTu(w)){$('#tl').textContent='Từ này đã có trong sổ.';return}
    function them(){var t=tra(w),k=thuatNgu(w,'vi'),anh=!k&&!!(t||thuatNgu(w,'en')),e=anh&&thuatNgu(w,'en');luuTu({w:w,f:ma(w),l:anh?'en':'vi',vi:n||(k?k.dv:e?e.vi:t?t.vi:''),ip:t&&t.ip||undefined,en:k&&ma(k.en)!==ma(k.vi)?k.en:undefined});loc=nguonLoc='';trangSoTu()}
    if(TU)them();else T.tai('tu-dien.js',function(){moTu();them()})};
  if(!a.length)return;
  $('#tim').oninput=function(){loc=this.value;veDs()};$('#ng').onchange=function(){nguonLoc=this.value;veDs()};
  $('#in').onclick=function(){window.print()};
  $('#cp').onclick=function(){var t=locDs().map(function(x){return x.w+(x.ip?' '+x.ip:'')+(x.en?' ('+x.en+')':'')+': '+(x.vi||'')+(x.ex?'\n   '+x.ex:'')}).join('\n'),e=document.createElement('textarea');e.value=t;document.body.appendChild(e);e.select();var ok=false;try{ok=document.execCommand('copy')}catch(z){}e.remove();$('#tb').textContent=ok?'Đã sao chép. Em dán vào Zalo hoặc Word nhé.':'Máy không cho sao chép. Em dùng nút In nhé.'};
  veDs();
}
function locDs(){var q=T.boDau(ma(loc));return kho().filter(function(x){return(!nguonLoc||x.src===nguonLoc)&&(!q||T.boDau(ma(x.k+' '+(x.f||'')+' '+(x.vi||'')+' '+(x.en||''))).indexOf(q)>=0)})}
function veDs(){
  var L=locDs();
  $('#ds-tu').innerHTML=L.length?L.map(function(x){var e=sua===x.k;
    return '<div class="tu" data-k="'+esc(x.k)+'"><p class="d"><b'+(x.l==='en'?' lang="en"':'')+'>'+esc(x.w)+'</b>'+(x.ip?'<i>'+esc(x.ip)+'</i>':'')+(x.en?'<i lang="en">'+esc(x.en)+'</i>':'')+'</p>'+
    (e?'<label>Nghĩa hoặc giải thích<input class="go" data-i maxlength="160" value="'+esc(x.vi||'')+'"></label>':'<p class="v'+(x.vi?'':' k')+'">'+esc(x.vi||'Chưa có nghĩa. Em hỏi thầy cô rồi bấm Sửa để ghi.')+'</p>')+
    (x.ex?'<p class="ex">'+toEx(x)+'</p>':'')+'<p class="mo">'+(x.url?'<a href="#/'+esc(x.url)+'">'+esc(x.src)+'</a>':'Em tự thêm')+' · Mức nhớ '+(x.b||0)+'/5 · '+lich(x)+'</p>'+
    '<div class="hg">'+(x.l==='en'||x.en?'<button type="button" data-n>Nghe</button>':'')+'<button type="button" data-s>'+(e?'Lưu':'Sửa')+'</button><button type="button" data-d>Xóa</button></div></div>'}).join(''):'<p>Không có từ nào khớp.</p>';
  function k(b){return b.closest('.tu').getAttribute('data-k')}
  on('.tu [data-n]',function(b){var x=coTu(k(b));nghe(x.en||x.w,baoAm)});
  on('.tu [data-s]',function(b){var w=k(b);if(sua===w){var x=coTu(w);luuTu({w:x.w,vi:$('[data-i]').value.trim()});sua=''}else sua=w;veDs();var i=$('[data-i]');if(i){i.focus();i.onkeydown=function(z){if(z.key==='Enter'&&!z.isComposing)i.closest('.tu').querySelector('[data-s]').click()}}});
  on('.tu [data-d]',function(b){var w=k(b);if(b.dataset.chac){xoaTu(w);trangSoTu()}else{b.dataset.chac=1;b.textContent='Bấm lần nữa để xóa'}});
}
/* ôn: từ mới xem thẻ rồi tự đánh giá; từ tiếng Anh đã nhớ từ 2 lần thì gõ lại */
var Q=[],qi=0,nho=0,themLuot=false;
function batDau(tatCa){Q=T.mix(tatCa?kho():canOnTu()).slice(0,tatCa?10:15);qi=nho=0;themLuot=tatCa;the()}
function the(){
  var n=kho().length;
  if(!Q.length){khung('on','<section class="trong-so"><h2>'+(n?'Hôm nay em đã ôn xong':'Chưa có từ để ôn')+'</h2><p>'+(n?'Từ sẽ quay lại sau 1, 3, 7, 14 và 30 ngày để em nhớ lâu.':'Em lưu vài từ trong bài học trước nhé.')+'</p><div>'+(n?'<button class="nut" type="button" id="nua">Ôn thêm 10 từ bất kì</button>':'<a class="nut" href="#/">Chọn bài học</a>')+'</div></section>');if(n)$('#nua').onclick=function(){batDau(true)};return}
  if(qi>=Q.length){var c=canOnTu().length;khung('on','<section class="trong-so"><h2>Xong lượt ôn!</h2><p>Em nhớ '+nho+'/'+Q.length+' từ.'+(nho<Q.length&&!themLuot?' Từ chưa nhớ sẽ quay lại vào ngày mai.':'')+'</p><div class="hg">'+(c&&!themLuot?'<button class="nut" type="button" id="nua">Ôn tiếp '+Math.min(c,15)+' từ</button>':'')+'<a class="nut'+(c&&!themLuot?' nh':'')+'" href="#/so-tu">Về danh sách</a></div></section>');if($('#nua'))$('#nua').onclick=function(){batDau(false)};return}
  var x=Q[qi],anh=x.l==='en',go=anh&&(x.b||0)>=2&&x.vi,dau='<section><p class="mo">Từ '+(qi+1)+'/'+Q.length+'</p>';
  if(anh||x.en)san(x.en||x.w);
  if(go){khung('on',dau+'<form class="the-tu" id="g"><p class="v">'+esc(x.vi)+'</p>'+(toEx(x,1)?'<p class="ex" lang="en">'+toEx(x,1)+'</p>':'')+'<label>Em gõ từ tiếng Anh<input class="go" id="v" lang="en" autocapitalize="off" autocomplete="off" autocorrect="off" spellcheck="false"></label><div><button class="nut">Kiểm tra</button></div></form><div id="kq"></div></section>');
    $('#v').focus({preventScroll:true});
    $('#g').onsubmit=function(v){v.preventDefault();var s=ma($('#v').value);if(!s||$('#v').disabled)return;var ok=s===x.k||s===x.f;$('#v').disabled=true;$('#g .nut').hidden=true;nghe(x.w,function(){});
      $('#kq').innerHTML='<div class="kq '+(ok?'d':'s')+'" role="status"><b>'+(ok?'Great! Đúng rồi.':'Chưa đúng. Đáp án là “'+esc(x.w)+'”.')+'</b>'+(x.ex?'<p>'+toEx(x)+'</p>':'')+'</div><div class="hg" style="margin-top:14px"><button class="nut" type="button" id="t">Từ tiếp theo</button></div>';$('#t').onclick=function(){xongThe(x,ok)};$('#t').focus()};return}
  khung('on',dau+'<div class="the-tu"><p class="to"'+(anh?' lang="en"':'')+'>'+esc(x.w)+'</p>'+(x.ip?'<p class="mo">'+esc(x.ip)+'</p>':'')+(x.ex?'<p class="ex">'+toEx(x)+'</p>':'')+'<div id="n" hidden><p class="v">'+esc(x.vi||'Từ này chưa có nghĩa. Em ghi nghĩa trong Danh sách nhé.')+'</p>'+(x.en?'<p class="mo" lang="en">'+esc(x.en)+'</p>':'')+'</div>'+(anh||x.en?'<div><button class="nut nh" type="button" id="ng2">Nghe'+(anh?'':' tiếng Anh')+'</button></div>':'')+'</div><div class="hg" id="p"><button class="nut" type="button" id="xem">Nhớ lại, rồi bấm để xem nghĩa</button></div></section>');
  if($('#ng2'))$('#ng2').onclick=function(){nghe(x.en||x.w,baoAm)};
  $('#xem').onclick=function(){$('#n').hidden=false;$('#p').innerHTML='<button class="nut nh" type="button" id="k">Em chưa nhớ</button><button class="nut" type="button" id="o">Em nhớ đúng</button>';$('#k').onclick=function(){xongThe(x,false)};$('#o').onclick=function(){xongThe(x,true)};$('#o').focus({preventScroll:true})};
}
function xongThe(x,ok){if(!themLuot)chamTu(x.k,ok);if(ok)nho++;qi++;the()}

return{nghe:nghe,luuTu:luuTu,en:en,song:song,cau:cau,ui:ui,kemEn:kemEn,nutEn:nutEn,huongDan:huongDan,veXong:veXong,trangSoTu:trangSoTu,nhan:nhanSoTu,canOn:canOnTu,soLuu:function(){return kho().length},
  dat:function(k){bai=k||'';lop=bai?+bai.split('.')[0]:0},
  /* tên bài, tên buổi: i = 0 là tên bài */
  ten:function(g,u,i){var x=window.MLE&&MLE[g]&&MLE[g][u]&&MLE[g][u][i||0];return x?cau(x):''},
  anhCua:function(k,vi){moTu();if(!TN)return '';var r='';TN.some(function(x){if(x.b===k&&x.vi===vi){r=ma(x.en)===ma(x.vi)?'':x.en;return true}});return r}};
};
