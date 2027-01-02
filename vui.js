/* Trang "Vui học tiếng Anh": mỗi chủ đề 6 từ, học thẻ rồi chơi. Từ và câu nằm trong anh.js (sinh từ soan/vui.txt).
   Tiểu học: nghe chọn tranh, lật thẻ, ghép chữ, bóng bay, Bit tìm đường. THCS: lật thẻ, mưa từ, xếp câu, tìm từ ẩn, đua với máy.
   THPT: mở khóa, gỡ lỗi câu, mưa từ, tìm từ ẩn, bảo vệ máy chủ. Mọi lớp: thử thách 60 giây trộn cả 4 chủ đề. */
window.VUI=function(T){
'use strict';
var app=T.app,esc=T.esc,st=T.st,mix=T.mix,SN=T.SN;
function $(s){return app.querySelector(s)}
function $$(s){return Array.prototype.slice.call(app.querySelectorAll(s))}
var TRO={
  nghe:['Nghe và chọn tranh','Listen','Nghe một từ rồi chạm vào bức tranh đúng.','👂'],
  lat:['Lật thẻ','Memory','Tìm hai tấm thẻ đi với nhau.','🃏'],
  chu:['Ghép chữ','Spell it','Chạm từng chữ cái để ghép thành từ.','🔤'],
  mua:['Mưa từ','Word rain','Chạm vào từ đúng trước khi nó rơi xuống đất.','🌧️'],
  cau:['Xếp câu','Make a sentence','Chạm các từ theo thứ tự để thành câu.','🧩'],
  khoa:['Mở khóa','Crack the code','Đoán từng chữ cái. Sai 6 lần là khóa lại.','🔐'],
  loi:['Gỡ lỗi câu','Debug it','Trong câu có một từ sai. Hãy tìm ra nó.','🐞'],
  bong:['Bóng bay','Pop it','Đọc từ tiếng Anh rồi chạm vào quả bóng có hình đúng.','🎈'],
  duong:['Bit tìm đường','Robot maze','Ra lệnh cho Bit đi tới đúng hình.','🤖'],
  tim:['Tìm từ ẩn','Word search','Tìm từ tiếng Anh giấu trong bảng chữ.','🔎'],
  dua:['Đua với máy','Race the robot','Trả lời đúng để về đích trước máy.','🏁'],
  go:['Bảo vệ máy chủ','Defend the server','Gõ đúng từ tiếng Anh để chặn bọ trước khi nó chạm máy chủ.','🛡️']};
var THEO={th:['nghe','lat','bong','duong','chu'],cs:['lat','mua','dua','tim','cau'],pt:['khoa','loi','mua','tim','go']};
var hen=0,nhip=0,ctx=null,phien=0;
function cap(g){return g<6?'th':g<10?'cs':'pt'}
function dungLai(){clearTimeout(hen);clearInterval(nhip);phien++}
function sau(ms,f){var p=phien;clearTimeout(hen);hen=setTimeout(function(){if(p===phien)f()},ms)}
function sao(g,i,t){return st.vui&&st.vui[g+'.'+i+'.'+t]||0}
function veSao(n,to){return '<span class="sao'+(to?' to':'')+'" role="img" aria-label="'+n+' trên 3 sao">'+[1,2,3].map(function(k){return '<i'+(k<=n?' class="c"':'')+'>★</i>'}).join('')+'</span>'}
function doc(s){SN.nghe(s,function(){})}
/* tiếng "bíp" ngắn khi đúng hoặc sai, tự tạo nên không cần tệp */
function bip(d){try{var C=window.AudioContext||window.webkitAudioContext;if(!C)return;ctx=ctx||new C();var t=ctx.currentTime;(d?[660,880]:[300,240]).forEach(function(f,i){var o=ctx.createOscillator(),a=ctx.createGain();o.type='square';o.frequency.value=f;a.gain.setValueAtTime(.05,t+i*.09);a.gain.exponentialRampToValueAtTime(.001,t+i*.09+.12);o.connect(a);a.connect(ctx.destination);o.start(t+i*.09);o.stop(t+i*.09+.13)})}catch(e){}}
function hinh(x){return '<span class="hv" aria-hidden="true">'+x[2]+'</span>'}

/* thanh đầu trang chỉ có nút quay lại và cỡ chữ cho gọn */
function thanh(ve,chu){return '<div class="w bar mot"><a href="#'+ve+'">← '+chu+'</a><span class="mo"></span>'+T.nutCo(1)+'</div>'}
/* ---- chọn lớp, chọn chủ đề ---- */
function chonLop(){
  T.trang(thanh('/','Trang chính')+'<main class="w vui-trang"><section><h1 class="tr">Vui học Tin học bằng tiếng Anh</h1><p>Mỗi chủ đề có 6 từ. Em học thẻ từ trước, rồi chơi các trò ngắn.</p></section><section><h2>Em học lớp mấy?</h2><div class="hang-phim">'+Object.keys(window.VUITU).map(function(g){return '<a class="phim-so" href="#/anh/'+g+'" aria-label="Lớp '+g+'">'+g+'</a>'}).join('')+'</div></section></main>')}
function trangLop(g){
  T.trang(thanh('/anh','Chọn lớp')+'<main class="w vui-trang"><section class="vui-dau">'+HINH('bit')+'<div><h1 class="tr">Vui học tiếng Anh lớp '+g+'</h1><p>Chọn một chủ đề để bắt đầu.</p></div></section><a class="vui-60" href="#/anh/'+g+'/60"><span class="bt" aria-hidden="true">⏱️</span><span><b>Thử thách 60 giây</b><span>'+(st.kl&&st.kl[g]?'Kỉ lục của em: '+st.kl[g]+' từ':'Trộn từ của cả 4 chủ đề. Em trả lời được mấy từ?')+'</span></span></a><div class="vui-bo">'+VUITU[g].map(function(b,i){
    var n=THEO[cap(g)].reduce(function(s,t){return s+sao(g,i+1,t)},0);
    return '<a href="#/anh/'+g+'/'+(i+1)+'">'+(b.w[0][2]?'<span class="hh" aria-hidden="true">'+b.w.slice(0,3).map(function(x){return x[2]}).join(' ')+'</span>':'')+'<b lang="en">'+esc(b.en)+'</b><span>'+esc(b.vi)+'</span><span class="mo">'+n+'/'+THEO[cap(g)].length*3+' sao</span></a>'}).join('')+'</div></main>')}
function trangBo(g,i){
  var b=VUITU[g][i-1],hoc=sao(g,i,'hoc');
  T.trang(thanh('/anh/'+g,'Chủ đề khác')+'<main class="w vui-trang"><section><h1 class="tr" lang="en">'+esc(b.en)+'</h1><p>'+esc(b.vi)+'</p></section><section><div><a class="nut'+(hoc?' nh':'')+'" href="#/anh/'+g+'/'+i+'/hoc">'+(hoc?'Học lại 6 từ':'Học 6 từ trước')+'</a></div></section><section><h2>Chơi</h2><div class="vui-tro">'+THEO[cap(g)].map(function(t){return '<a href="#/anh/'+g+'/'+i+'/'+t+'"><span class="bt" aria-hidden="true">'+TRO[t][3]+'</span><span><b>'+TRO[t][0]+'</b><i lang="en">'+TRO[t][1]+'</i></span>'+veSao(sao(g,i,t))+'</a>'}).join('')+'</div></section></main>')}

/* ---- khung chung: Bit đi dần tới lá cờ ---- */
function khung(C,i,n,h){
  T.trang('<div class="w"><div class="bar mot buoi"><a href="#/anh/'+C.g+(C.i?'/'+C.i:'')+'">← Thoát</a><span class="mo">'+C.ten+'</span>'+T.nutCo(1)+'</div><div class="duong" role="progressbar" aria-label="Tiến độ" aria-valuemin="0" aria-valuenow="'+i+'" aria-valuemax="'+n+'"><span style="left:'+(n?i/n*100:0)+'%">'+HINH('bit')+'</span><i>⚑</i></div></div><main class="w vui" id="v">'+h+'</main>')}
function tiep(f,chu){var d=document.createElement('div');d.className='hg giua';d.innerHTML='<button class="nut" type="button">'+(chu||'Tiếp tục')+'</button>';$('#v').appendChild(d);d.firstChild.onclick=f;d.firstChild.focus({preventScroll:true});d.scrollIntoView({block:'nearest'})}
var KHEN=['Great!','Well done!','Awesome!','Super!','You did it!'];
function bao(ok,h){var d=document.createElement('p');d.className='vb '+(ok?'d':'s');d.setAttribute('role','status');d.innerHTML=h;$('#v').appendChild(d);return d}
/* đúng thì tự sang câu sau, sai thì hiện đáp án và chờ em bấm */
function ketCau(C,ok,x,toi){
  bip(ok);if(!ok&&C.sai.indexOf(x)<0)C.sai.push(x);if(ok)C.dung++;
  bao(ok,ok?'<b lang="en">'+KHEN[Math.floor(Math.random()*KHEN.length)]+'</b> <span lang="en">'+esc(x[0])+'</span>: '+esc(x[1]):'Đáp án là <b lang="en">'+esc(x[0])+'</b>: '+esc(x[1]));
  sau(350,function(){doc(x[0]);if(ok)sau(1300,toi)});
  if(!ok)tiep(toi)}
function het(C,s){
  dungLai();st.vui=st.vui||{};var k=C.g+'.'+C.i+'.'+C.t;st.vui[k]=Math.max(st.vui[k]||0,s);T.luu();
  var D=THEO[cap(C.g)],j=D.indexOf(C.t),nx=D[j+1];
  T.trang('<main class="w vui vui-het">'+HINH('vui','to')+'<h1 class="tr" lang="en">'+(s>2?'Amazing!':s>1?'Great job!':'Good try!')+'</h1>'+(C.t==='hoc'?'<p>Em đã xem đủ 6 từ. Giờ mình chơi nhé!</p>':veSao(s,1))+
    nho(C)+
    '<div class="hg giua">'+(nx?'<a class="nut" href="#/anh/'+C.g+'/'+C.i+'/'+nx+'">Chơi '+TRO[nx][0]+'</a>':'<a class="nut" href="#/anh/'+C.g+'">Chọn chủ đề mới</a>')+'<button class="nut nh" type="button" id="lai">'+(C.t==='hoc'?'Xem lại':'Chơi lại')+'</button><a class="nut nh" href="#/anh/'+C.g+'/'+C.i+'">Về chủ đề</a></div></main>');
  if(s>1)phaoHoa();
  $('#lai').onclick=function(){vao(C.g,C.i,C.t)};
  noiLuu(C)}
function nho(C){return C.sai.length?'<section class="nho"><p>Từ cần nhớ thêm</p><ul>'+C.sai.map(function(x){return '<li><b lang="en">'+esc(x[0])+'</b> '+esc(x[1])+'</li>'}).join('')+'</ul><button class="nut nh" type="button" id="luu">Lưu vào Sổ từ</button></section>':''}
function phaoHoa(){for(var i=0,h='';i<18;i++)h+='<i style="left:'+(i*5.5+2)+'%;--d:'+(i*37%9)/10+'s;--m:'+['#ffc933','#e8553d','#2f9e63','#0d70d4'][i%4]+'"></i>';
  var d=document.createElement('div');d.className='hoa';d.setAttribute('aria-hidden','true');d.innerHTML=h;$('.vui-het').appendChild(d)}
function noiLuu(C){if($('#luu'))$('#luu').onclick=function(){var ok=C.sai.every(function(x){return SN.luuTu({w:x[0],f:x[0],l:'en',vi:x[1],ex:x[3],src:'Vui học lớp '+C.g,url:'anh/'+C.g+(C.i?'/'+C.i:'')})});this.disabled=true;this.textContent=ok?'Đã lưu':'Máy không cho lưu'}}
function diem(C,n){return C.sai.length===0?3:C.dung>=n/2?2:1}

/* ---- thẻ từ ---- */
function hoc(C){var i=0;(function ve(){
  if(i>=C.w.length)return het(C,3);var x=C.w[i];
  khung(C,i,C.w.length,'<div class="the-v">'+(x[2]?hinh(x):'')+'<p class="tu-v" lang="en">'+esc(x[0])+'</p><p class="ng-v">'+esc(x[1])+'</p><button class="nut nh" type="button" id="n">Nghe</button><p class="cau-v" lang="en">'+esc(x[3])+'</p><p class="mo">'+esc(x[4])+'</p><button class="lk" type="button" id="c">Nghe cả câu</button></div>');
  $('#n').onclick=function(){SN.nghe(x[0],loa)};$('#c').onclick=function(){SN.nghe(x[3],loa)};
  var d=document.createElement('div');d.className='hg giua';d.innerHTML=(i?'<button class="nut nh" type="button">Từ trước</button>':'')+'<button class="nut" type="button">'+(i<C.w.length-1?'Từ tiếp theo':'Xong')+'</button>';$('#v').appendChild(d);
  d.lastChild.onclick=function(){i++;ve()};if(i)d.firstChild.onclick=function(){i--;ve()};
  sau(300,function(){doc(x[0])})})()}
function loa(s){if(!s)return;var e=$('.vb');if(e)e.remove();bao(false,esc(s))}

/* ---- nghe và chọn tranh ---- */
function nghe(C){var Q=mix(C.w),i=0;(function ve(){
  if(i>=Q.length)return het(C,diem(C,Q.length));
  var x=Q[i],A=mix([x].concat(mix(C.w.filter(function(y){return y!==x})).slice(0,3)));
  khung(C,i,Q.length,'<div class="hg giua"><button class="nut loa" type="button" id="n">Nghe lại</button></div><div class="tranh-chon">'+A.map(function(y){return '<button type="button" aria-label="'+esc(y[1])+'">'+hinh(y)+'</button>'}).join('')+'</div>');
  $('#n').onclick=function(){SN.nghe(x[0],loa)};sau(300,function(){doc(x[0])});
  var B=$$('.tranh-chon button');B.forEach(function(b,j){b.onclick=function(){B.forEach(function(z,m){z.disabled=true;if(A[m]===x)z.classList.add('d')});if(A[j]!==x)b.classList.add('s');$('#n').parentNode.remove();i++;ketCau(C,A[j]===x,x,ve)}})})()}

/* ---- lật thẻ ---- */
function lat(C){
  var P=[],mo=[],xong=0,luot=0,khoa=false;C.w.forEach(function(x){P.push([x,0],[x,1])});P=mix(P);
  khung(C,0,6,'<p class="giua mo" id="l">Chạm vào hai thẻ bất kì</p><div class="lat-the">'+P.map(function(p,i){return '<button type="button" aria-label="Thẻ '+(i+1)+', đang úp"><span class="up">?</span><span class="ngua">'+(p[1]?(p[0][2]?hinh(p[0]):'<small>'+esc(p[0][1])+'</small>'):'<b lang="en">'+esc(p[0][0])+'</b>')+'</span></button>'}).join('')+'</div>');
  var B=$$('.lat-the button');
  function nhan(i){return P[i][1]?P[i][0][1]:P[i][0][0]}
  B.forEach(function(b,i){b.onclick=function(){
    if(khoa||b.classList.contains('mo-the'))return;b.classList.add('mo-the');b.setAttribute('aria-label',nhan(i));mo.push(i);if(!P[i][1])doc(P[i][0][0]);if(mo.length<2)return;
    luot++;var a=mo[0];mo=[];
    if(P[a][0]===P[i][0]){bip(true);B[a].classList.add('hop');b.classList.add('hop');xong++;$('#l').textContent='Đúng rồi! '+P[i][0][0]+': '+P[i][0][1];$('.duong').setAttribute('aria-valuenow',xong);$('.duong span').style.left=xong/6*100+'%';if(P[i][1])doc(P[i][0][0]);if(xong===6)sau(1200,function(){het(C,luot<=10?3:luot<=15?2:1)})}
    else{khoa=true;$('#l').textContent='Chưa khớp, thử lại nhé';sau(1000,function(){khoa=false;[a,i].forEach(function(k){B[k].classList.remove('mo-the');B[k].setAttribute('aria-label','Thẻ '+(k+1)+', đang úp')})})}}})}

/* ---- ghép chữ ---- */
function chu(C){var Q=mix(C.w),i=0;(function ve(){
  if(i>=Q.length)return het(C,diem(C,Q.length));
  var x=Q[i],w=x[0].toLowerCase(),L=mix(w.split('')),k=0,hong=0;if(L.join('')===w)L.reverse();
  khung(C,i,Q.length,'<div class="giua">'+hinh(x)+'<p class="ng-v">'+esc(x[1])+'</p></div><p class="o-chu" lang="en" aria-live="polite">'+w.split('').map(function(){return '<i></i>'}).join('')+'</p><div class="phim-chu">'+L.map(function(c){return '<button type="button" lang="en">'+c+'</button>'}).join('')+'</div>');
  sau(300,function(){doc(x[0])});
  var O=$$('.o-chu i'),B=$$('.phim-chu button');
  B.forEach(function(b){b.onclick=function(){
    if(b.textContent===w[k]){O[k].textContent=w[k];b.disabled=true;k++;B.forEach(function(z){z.classList.remove('goi')});if(k===w.length){i++;B[0].parentNode.remove();ketCau(C,hong<3,x,ve)}}
    else{hong++;bip(false);b.classList.add('rung');setTimeout(function(){b.classList.remove('rung')},350);if(hong>=2){var g=B.filter(function(z){return !z.disabled&&z.textContent===w[k]})[0];if(g)g.classList.add('goi')}}}})})()}

/* ---- mưa từ ---- */
function mua(C){
  var Q=mix(C.w).concat(mix(C.w).slice(0,2)),i=0,cham=window.matchMedia('(prefers-reduced-motion:reduce)').matches;
  khung(C,0,Q.length,'<p class="giua ng-v">'+TRO.mua[2]+'</p>');tiep(ve,'Bắt đầu');
  function ve(){
    if(i>=Q.length)return het(C,diem(C,Q.length));
    var x=Q[i],A=mix([x].concat(mix(C.w.filter(function(y){return y!==x})).slice(0,2))),xong=false;
    khung(C,i,Q.length,'<p class="giua mo">Từ nào có nghĩa là</p><p class="giua ng-v lon">'+esc(x[1])+'</p><div class="troi'+(cham?' yen':'')+'" style="--g:'+(C.g<10?9:7)+'s">'+A.map(function(y,j){return '<button type="button" lang="en" style="--c:'+[0,.5,.2][j]+'s">'+esc(y[0])+'</button>'}).join('')+'</div>');
    var B=$$('.troi button');
    function kq(ok,b){if(xong)return;xong=true;$('.troi').classList.add('dung-lai');B.forEach(function(z,m){z.disabled=true;if(A[m]===x)z.classList.add('d')});if(b&&!ok)b.classList.add('s');i++;ketCau(C,ok,x,ve)}
    B.forEach(function(b,j){b.onclick=function(){kq(A[j]===x,b)};b.addEventListener('animationend',function(e){if(e.animationName==='roi'&&A[j]===x)kq(false)})})}}

/* ---- xếp câu ---- */
function cau(C){var Q=mix(C.w).slice(0,5),i=0;(function ve(){
  if(i>=Q.length)return het(C,diem(C,Q.length));
  var x=Q[i],D=x[3].split(' '),L=mix(D.map(function(t,j){return j})),S=[];if(L.every(function(a,j){return D[a]===D[j]}))L.reverse();
  khung(C,i,Q.length,'<p class="giua ng-v">'+esc(x[4])+'</p><div class="dong-cau" lang="en" aria-label="Câu của em" aria-live="polite"></div><div class="kho-tu" lang="en"></div>');
  function v(){
    $('.dong-cau').innerHTML=S.map(function(a){return '<button type="button" data-a="'+a+'">'+esc(D[a])+'</button>'}).join('');
    $('.kho-tu').innerHTML=L.map(function(a){return '<button type="button" data-a="'+a+'"'+(S.indexOf(a)>=0?' disabled':'')+'>'+esc(D[a])+'</button>'}).join('');
    $$('.kho-tu button').forEach(function(b){b.onclick=function(){S.push(+b.dataset.a);v();if(S.length===D.length)xet()}});
    $$('.dong-cau button').forEach(function(b){b.onclick=function(){S.splice(S.indexOf(+b.dataset.a),1);v()}})}
  function xet(){var ok=S.every(function(a,j){return D[a]===D[j]});$$('.dong-cau button').forEach(function(b){b.disabled=true});$('.dong-cau').classList.add(ok?'d':'s');$('.kho-tu').remove();bip(ok);if(ok)C.dung++;else C.sai.push(x);
    bao(ok,ok?'<b lang="en">'+KHEN[i%KHEN.length]+'</b>':'Câu đúng: <b lang="en">'+esc(x[3])+'</b>');i++;sau(350,function(){doc(x[3])});tiep(ve)}
  v()})()}

/* ---- mở khóa: đoán chữ cái ---- */
function khoa(C){var Q=mix(C.w).slice(0,5),i=0;(function ve(){
  if(i>=Q.length)return het(C,diem(C,Q.length));
  var x=Q[i],w=x[0].toLowerCase(),con=6,co={},R=new RegExp('\\b'+w+'(?=s?\\b)','i');
  khung(C,i,Q.length,'<p class="giua ng-v lon">'+esc(x[1])+'</p><p class="giua" lang="en">'+esc(x[3]).replace(R,'_____')+'</p><p class="o-chu" lang="en" aria-live="polite">'+w.split('').map(function(){return '<i></i>'}).join('')+'</p><p class="giua mo" id="con">Còn 6 lượt sai</p><div class="ban-chu" lang="en">'+'abcdefghijklmnopqrstuvwxyz'.split('').map(function(c){return '<button type="button">'+c+'</button>'}).join('')+'</div>');
  var O=$$('.o-chu i');
  $$('.ban-chu button').forEach(function(b){b.onclick=function(){
    var c=b.textContent,t=w.indexOf(c)>=0;b.disabled=true;b.classList.add(t?'d':'s');
    if(t){co[c]=1;O.forEach(function(o,j){if(w[j]===c)o.textContent=c})}else{con--;bip(false);$('#con').textContent='Còn '+con+' lượt sai'}
    var ok=w.split('').every(function(z){return co[z]});
    if(ok||!con){O.forEach(function(o,j){if(!o.textContent){o.textContent=w[j];o.className='lo'}});$('.ban-chu').remove();$('#con').remove();i++;ketCau(C,ok,x,ve)}}})})()}

/* ---- gỡ lỗi câu: một từ bị thay bằng từ khác cùng chủ đề ---- */
function loi(C){var Q=mix(C.w).slice(0,5),i=0;(function ve(){
  if(i>=Q.length)return het(C,diem(C,Q.length));
  var x=Q[i],R=new RegExp('\\b'+x[0]+'\\b','i'),D=x[3].split(' '),p=-1,y=mix(C.w.filter(function(z){return z!==x&&!new RegExp('\\b'+z[0]+'\\b','i').test(x[3])}))[0];
  D.forEach(function(t,j){if(p<0&&R.test(t))p=j});if(p<0)D.forEach(function(t,j){if(p<0&&t.toLowerCase().indexOf(x[0])>=0)p=j});
  var s=D[p],m=s.replace(new RegExp(x[0],'i'),function(a){return /^[A-Z]/.test(a)?y[0][0].toUpperCase()+y[0].slice(1):y[0]}),V=D.slice();V[p]=m;
  khung(C,i,Q.length,'<p class="giua mo">Chạm vào từ sai trong câu tiếng Anh</p><p class="giua ng-v">'+esc(x[4])+'</p><div class="cua-so cau-loi" lang="en"><span aria-hidden="true">error</span><div>'+V.map(function(t){return '<button type="button">'+esc(t)+'</button>'}).join(' ')+'</div></div>');
  var B=$$('.cau-loi button');B.forEach(function(b,j){b.onclick=function(){B.forEach(function(z){z.disabled=true});B[p].innerHTML='<s>'+esc(m)+'</s> <b>'+esc(s)+'</b>';if(j!==p)b.classList.add('s');B[p].classList.add('d');i++;ketCau(C,j===p,x,ve)}})})()}

/* ---- bóng bay: đọc và nghe từ, chạm quả bóng có hình đúng ---- */
function bong(C){
  var Q=mix(C.w),i=0;
  khung(C,0,Q.length,'<p class="giua ng-v">'+TRO.bong[2]+'</p>');tiep(ve,'Bắt đầu');
  function ve(){
    if(i>=Q.length)return het(C,diem(C,Q.length));
    var x=Q[i],A=mix([x].concat(mix(C.w.filter(function(y){return y!==x})).slice(0,2))),xong=false;
    khung(C,i,Q.length,'<p class="giua tu-v" lang="en">'+esc(x[0])+'</p><div class="troi bong'+(yen()?' yen':'')+'" style="--g:'+(C.g<4?13:C.g<5?12:11)+'s">'+A.map(function(y,j){return '<button type="button" aria-label="'+esc(y[1])+'" style="--c:'+[.4,0,.8][j]+'s;--m:'+['#e8553d','#0d70d4','#2f9e63'][j]+'">'+hinh(y)+'</button>'}).join('')+'</div>');
    sau(300,function(){doc(x[0])});
    var B=$$('.troi button');
    function kq(ok,b){if(xong)return;xong=true;$('.troi').classList.add('dung-lai');B.forEach(function(z,m){z.disabled=true;if(A[m]===x)z.classList.add('d')});if(b)b.classList.add(ok?'no':'s');i++;ketCau(C,ok,x,ve)}
    B.forEach(function(b,j){b.onclick=function(){kq(A[j]===x,b)};b.addEventListener('animationend',function(e){if(e.animationName==='bay'&&A[j]===x)kq(false)})})}}
function yen(){return window.matchMedia('(prefers-reduced-motion:reduce)').matches}

/* ---- Bit tìm đường: xếp lệnh up, down, left, right rồi chạy ---- */
var HUONG={up:[0,-1,'↑'],left:[-1,0,'←'],right:[1,0,'→'],down:[0,1,'↓']};
function timDuong(N,da,a,b){ // đường ngắn nhất từ ô a tới ô b, tránh đá
  var tu={},h=[a];tu[a]='';while(h.length){var o=h.shift();if(o===b)return tu[o].split(' ').filter(Boolean);
    Object.keys(HUONG).forEach(function(k){var x=o%N+HUONG[k][0],y=Math.floor(o/N)+HUONG[k][1],p=y*N+x;if(x<0||y<0||x>=N||y>=N||da.indexOf(p)>=0||p in tu)return;tu[p]=tu[o]+' '+k;h.push(p)})}return null}
function duong(C){
  var N=4,Q=mix(C.w).slice(0,5),i=0;(function ve(){
    if(i>=Q.length)return het(C,diem(C,Q.length));
    var x=Q[i],K=mix([x].concat(mix(C.w.filter(function(y){return y!==x})).slice(0,2))),o,cho,da,D;
    do{o=mix(Array.apply(null,Array(N*N)).map(function(z,j){return j}).slice(1));cho=o.slice(0,3);da=o.slice(3,C.g<4?5:6);D=cho.map(function(c){return timDuong(N,da,0,c)})}while(!D.every(function(d){return d&&d.length>1&&d.length<6}));
    var dich=cho[K.indexOf(x)],L=[],lan=0;
    khung(C,i,Q.length,'<p class="giua ng-v">Đưa Bit tới: <b lang="en">'+esc(x[0])+'</b> <button class="lk" type="button" id="n">Nghe</button></p><div class="me-cung" style="--n:'+N+'">'+o.concat(0).sort(function(a,b){return a-b}).map(function(c){var k=cho.indexOf(c);return '<div'+(da.indexOf(c)>=0?' class="da" role="img" aria-label="Bức tường">🧱':k>=0?' role="img" aria-label="'+esc(K[k][1])+'">'+hinh(K[k]):'>')+'</div>'}).join('')+'<span class="bit-di">'+HINH('bit')+'</span></div><p class="lenh-di" lang="en" aria-live="polite"></p><div class="nut-di" lang="en">'+Object.keys(HUONG).map(function(k){return '<button type="button" data-k="'+k+'"><i>'+HUONG[k][2]+'</i>'+k+'</button>'}).join('')+'</div><div class="hg giua"><button class="nut nh" type="button" id="xoa">Xóa lệnh cuối</button><button class="nut" type="button" id="chay">Chạy</button></div>');
    $('#n').onclick=function(){SN.nghe(x[0],loa)};sau(300,function(){doc(x[0])});
    var bit=$('.bit-di'),vt=0;
    function dat(){bit.style.transform='translate('+vt%N*100+'%,'+Math.floor(vt/N)*100+'%)'}
    function hien(chay){$('.lenh-di').innerHTML=L.length?L.map(function(k,j){return '<span'+(j===chay?' class="c"':'')+'>'+HUONG[k][2]+' '+k+'</span>'}).join(''):'<i class="mo" lang="vi">Chạm các mũi tên để ra lệnh</i>';$('#chay').disabled=$('#xoa').disabled=!L.length}
    function khoaNut(b){$$('.nut-di button').forEach(function(z){z.disabled=b});if(b)$('#chay').disabled=$('#xoa').disabled=true}
    dat();hien();
    $$('.nut-di button').forEach(function(b){b.onclick=function(){if(L.length<10){L.push(b.dataset.k);hien()}}});
    $('#xoa').onclick=function(){L.pop();hien()};
    $('#chay').onclick=function(){khoaNut(true);var j=0;(function buoc(){
      if(j>=L.length)return ket(vt===dich,'');
      var h=HUONG[L[j]],a=vt%N+h[0],b=Math.floor(vt/N)+h[1],p=b*N+a;hien(j);khoaNut(true);
      if(a<0||b<0||a>=N||b>=N)return ket(false,'Bit ra ngoài sân mất rồi.');
      if(da.indexOf(p)>=0)return ket(false,'Bit đụng phải tường.');
      vt=p;dat();j++;sau(420,buoc)})()};
    function ket(ok,vi){
      if(!ok&&!lan){lan=1;bip(false);var v=$('.vb');if(v)v.remove();bao(false,(vi||'Bit chưa tới đúng hình.')+' Em sửa lệnh rồi chạy lại nhé.');sau(1100,function(){vt=0;dat();khoaNut(false);hien()});return}
      var z=$('.vb');if(z)z.remove();$('.nut-di').remove();$('#chay').parentNode.remove();
      if(!ok){var d=D[K.indexOf(x)];$('.lenh-di').innerHTML='<i lang="vi">Một cách đi đúng:</i> '+d.map(function(k){return '<span>'+HUONG[k][2]+' '+k+'</span>'}).join('');vt=dich;dat()}
      i++;ketCau(C,ok,x,ve)}
  })()}

/* ---- tìm từ ẩn: chạm chữ đầu rồi chữ cuối ---- */
function oChu(W,N,cheo){ // trả về bảng chữ và vị trí từng từ
  for(var l=0;l<300;l++){var G=Array(N*N),V=[],ok=W.every(function(w){for(var t=0;t<80;t++){var h=[[1,0],[0,1],[1,1]][Math.floor(Math.random()*(cheo?3:2))],a=Math.floor(Math.random()*(N-h[0]*(w.length-1))),b=Math.floor(Math.random()*(N-h[1]*(w.length-1))),P=w.split('').map(function(c,j){return (b+h[1]*j)*N+a+h[0]*j});
      if(P.every(function(p,j){return !G[p]||G[p]===w[j]})&&!V.some(function(q){return P.filter(function(p){return q.indexOf(p)>=0}).length>1})){P.forEach(function(p,j){G[p]=w[j]});V.push(P);return true}}return false});
    if(ok){for(var j=0;j<N*N;j++)G[j]=G[j]||'abcdefghiklmnoprstuvwy'[Math.floor(Math.random()*22)];return{g:G,v:V}}}}
function tim(C){
  var W=mix(C.w.filter(function(x){return x[0].length<10})).slice(0,5).sort(function(a,b){return b[0].length-a[0].length}),N=Math.max(8,W[0][0].length),O=oChu(W.map(function(x){return x[0].toLowerCase()}),N,C.g>7),xong=[],dau=-1,goi=0;
  khung(C,0,W.length,'<p class="giua mo" id="l">Chạm chữ cái đầu, rồi chạm chữ cái cuối của từ</p><div class="bang-chu" lang="en" style="--n:'+N+'">'+O.g.map(function(c){return '<button type="button">'+c+'</button>'}).join('')+'</div><ul class="can-tim">'+W.map(function(x){return '<li>'+esc(x[1])+' <small>'+x[0].length+' chữ cái</small></li>'}).join('')+'</ul><div class="hg giua"><button class="nut nh" type="button" id="goi">Gợi ý</button></div>');
  var B=$$('.bang-chu button'),I=$$('.can-tim li');
  B.forEach(function(b,p){b.onclick=function(){
    if(dau<0){dau=p;b.classList.add('chon');return}
    var a=dau;dau=-1;B[a].classList.remove('chon');if(a===p)return;
    var k=-1;O.v.forEach(function(P,j){var z=P[P.length-1];if(xong.indexOf(j)<0&&(P[0]===a&&z===p||P[0]===p&&z===a))k=j});
    if(k<0){bip(false);$('#l').textContent='Chưa phải. Em tìm tiếp nhé.';[a,p].forEach(function(q){B[q].classList.add('rung')});setTimeout(function(){[a,p].forEach(function(q){B[q].classList.remove('rung')})},350);return}
    bip(true);xong.push(k);O.v[k].forEach(function(q){B[q].classList.add('thay','m'+k);B[q].classList.remove('goi')});I[k].className='d';I[k].innerHTML='<b lang="en">'+esc(W[k][0])+'</b> '+esc(W[k][1]);
    $('#l').textContent='Tìm được '+xong.length+'/'+W.length+' từ';$('.duong').setAttribute('aria-valuenow',xong.length);$('.duong span').style.left=xong.length/W.length*100+'%';doc(W[k][0]);
    if(xong.length===W.length){$('#goi').remove();sau(1700,function(){het(C,goi<1?3:goi<3?2:1)})}}});
  $('#goi').onclick=function(){for(var j=0;j<W.length;j++)if(xong.indexOf(j)<0&&!B[O.v[j][0]].classList.contains('goi')){goi++;if(C.sai.indexOf(W[j])<0)C.sai.push(W[j]);B[O.v[j][0]].classList.add('goi');$('#l').textContent='Từ “'+W[j][1]+'” bắt đầu ở ô sáng';return}$('#l').textContent='Các ô sáng là chữ cái đầu của từ còn lại'}}

/* ---- đua với máy ---- */
function cauChon(x,tat,ngc){ // câu hỏi 3 lựa chọn; ngc: cho tiếng Anh, chọn nghĩa
  var A=mix([x].concat(mix(tat.filter(function(y){return y[0]!==x[0]&&y[1]!==x[1]})).slice(0,2)));
  return{a:A,h:(ngc?'<p class="giua tu-v" lang="en">'+esc(x[0])+'</p>':(x[2]?'<div class="giua">'+hinh(x)+'</div>':'')+'<p class="giua ng-v lon">'+esc(x[1])+'</p>')+'<div class="pa-nhanh">'+A.map(function(y){return ngc?'<button type="button">'+esc(y[1])+'</button>':'<button type="button" lang="en">'+esc(y[0])+'</button>'}).join('')+'</div>'}}
function dua(C){
  var Q=mix(C.w).concat(mix(C.w),mix(C.w)),i=0,em=0,may=0,DICH=8,GIAY=C.g<8?50:44;
  khung(C,0,DICH,'<p class="giua ng-v">Trả lời đúng '+DICH+' câu để về đích trước máy. Sai thì xe đứng lại một chút.</p>');tiep(chay,'Xuất phát');
  function chay(){
    khung(C,0,DICH,'<div class="duong-dua"><p><span class="xe">'+HINH('bit')+'</span><i>🏁</i></p><p class="may"><span class="xe">👾</span><i>🏁</i></p></div><div id="h"></div>');
    var X=$$('.xe'),cu=Date.now();
    nhip=setInterval(function(){var t=Date.now();may+=Math.min(t-cu,400)/1000/GIAY;cu=t;X[1].style.left=Math.min(1,may)*100+'%';if(may>=1)xong(false)},200);ve();
    function xong(thang){clearInterval(nhip);$('#h').innerHTML='';bip(thang);bao(thang,thang?'<b lang="en">You win!</b> Em về đích trước máy.':'Máy về đích trước. Em thử lại để thắng nhé.');sau(1600,function(){het(C,thang?(C.sai.length?2:3):1)})}
    function ve(){var x=Q[i++%Q.length],c=cauChon(x,C.w,i%2===0);$('#h').innerHTML=c.h;var B=$$('.pa-nhanh button');
      B.forEach(function(b,j){b.onclick=function(){var ok=c.a[j]===x;bip(ok);B.forEach(function(z,m){z.disabled=true;if(c.a[m]===x)z.classList.add('d')});
        if(ok){em++;X[0].style.left=em/DICH*100+'%';$('.duong').setAttribute('aria-valuenow',em);$('.duong span').style.left=em/DICH*100+'%';if(em>=DICH)return xong(true)}else{b.classList.add('s');if(C.sai.indexOf(x)<0)C.sai.push(x)}
        sau(ok?450:1900,function(){if(may<1)ve()})}})}}}

/* ---- bảo vệ máy chủ: gõ từ tiếng Anh trước khi con bọ chạm máy ---- */
function go(C){
  var Q=mix(C.w).concat(mix(C.w).slice(0,2)),i=0,tim=3;
  khung(C,0,Q.length,'<p class="giua ng-v">'+TRO.go[2]+'</p><p class="giua mo">Máy chủ có 3 lớp khiên. Gõ xong từ là bọ bị chặn, không cần bấm Enter.</p>');tiep(ve,'Bắt đầu');
  function ve(){
    if(i>=Q.length||!tim)return het(C,!tim?1:C.sai.length?2:3);
    var x=Q[i],w=x[0].toLowerCase(),xong=false,G=12+w.length;
    khung(C,i,Q.length,'<p class="giua khien" aria-label="Còn '+tim+' lớp khiên">'+Array(tim+1).join('🛡️')+'</p><div class="troi bo'+(yen()?' yen':'')+'" style="--g:'+G+'s"><div class="con-bo">🐛 <b>'+esc(x[1])+'</b></div><span class="may-chu" aria-hidden="true">🖥️</span></div><form class="giua"><input class="go" id="g" lang="en" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" maxlength="20" aria-label="Gõ từ tiếng Anh nghĩa là '+esc(x[1])+'" placeholder="'+w[0]+' … ('+w.length+' chữ cái)"></form><div class="hg giua"><button class="lk" type="button" id="bo">Em chưa nhớ từ này</button></div>');
    var g=$('#g');g.focus({preventScroll:true});
    function kq(ok){if(xong)return;xong=true;$('.troi').classList.add('dung-lai');g.disabled=true;$('#bo').remove();if(ok)$('.con-bo').classList.add('no');else tim--;i++;ketCau(C,ok,x,ve)}
    g.oninput=function(){if(g.value.trim().toLowerCase()===w)kq(true)};
    $('form').onsubmit=function(e){e.preventDefault();if(g.value.trim()&&!xong){g.classList.add('rung');bip(false);setTimeout(function(){g.classList.remove('rung')},350)}};
    $('#bo').onclick=function(){kq(false)};
    $('.con-bo').addEventListener('animationend',function(e){if(e.animationName==='roi-bo')kq(false)})}}

/* ---- thử thách 60 giây ---- */
function nhanh(g){
  var W=[],C={g:g,i:'',t:'60',ten:'60 giây',sai:[]},n=0,con=60,i=0;VUITU[g].forEach(function(b,k){b.w.forEach(function(x){if(!W.some(function(y){return y[0]===x[0]}))W.push(x)})});
  var Q=mix(W);
  khung(C,0,60,'<div class="giua"><span class="hv" aria-hidden="true">⏱️</span></div><p class="giua ng-v">Em có 60 giây. Chọn từ đúng càng nhiều càng tốt.</p>'+(st.kl&&st.kl[g]?'<p class="giua mo">Kỉ lục của em: '+st.kl[g]+' từ</p>':''));tiep(chay,'Bắt đầu');
  function chay(){
    khung(C,0,60,'<div class="bang-diem"><span>Còn <b id="gi">60</b> giây</span><span>Đúng <b id="dg">0</b> từ</span></div><div id="h"></div>');
    var ket=Date.now()+60000;
    nhip=setInterval(function(){con=Math.max(0,Math.ceil((ket-Date.now())/1000));$('#gi').textContent=con;$('.duong span').style.left=(60-con)/60*100+'%';if(!con)xong()},250);ve()}
  function ve(){if(i&&i%Q.length===0)Q=mix(W);var x=Q[i++%Q.length],c=cauChon(x,W,g>5&&i%2===0);$('#h').innerHTML=c.h;var B=$$('.pa-nhanh button');
    B.forEach(function(b,j){b.onclick=function(){var ok=c.a[j]===x;bip(ok);B.forEach(function(z,m){z.disabled=true;if(c.a[m]===x)z.classList.add('d')});if(ok)$('#dg').textContent=++n;else{b.classList.add('s');if(C.sai.indexOf(x)<0)C.sai.push(x)}sau(ok?300:1300,function(){if(con)ve()})}})}
  function xong(){dungLai();st.kl=st.kl||{};var cu=st.kl[g]||0,moi=n>cu;if(moi){st.kl[g]=n;T.luu()}
    T.trang('<main class="w vui vui-het">'+HINH('vui','to')+'<h1 class="tr" lang="en">'+(moi&&cu?'New record!':n>14?'Amazing!':n>7?'Great job!':'Good try!')+'</h1><p class="ng-v lon">'+n+' từ trong 60 giây</p><p class="mo">'+(moi?(cu?'Kỉ lục cũ là '+cu+' từ.':'Đây là kỉ lục đầu tiên của em.'):'Kỉ lục của em: '+cu+' từ.')+'</p>'+nho(C)+'<div class="hg giua"><button class="nut" type="button" id="lai">Chơi lại</button><a class="nut nh" href="#/anh/'+g+'">Về các chủ đề</a></div></main>');
    if(moi)phaoHoa();$('#lai').onclick=function(){dungLai();nhanh(g)};noiLuu(C)}}

var MAY={hoc:hoc,nghe:nghe,lat:lat,chu:chu,mua:mua,cau:cau,khoa:khoa,loi:loi,bong:bong,duong:duong,tim:tim,dua:dua,go:go};
function vao(g,i,t){dungLai();MAY[t]({g:g,i:i,t:t,w:VUITU[g][i-1].w,ten:t==='hoc'?'Học từ':TRO[t][0],sai:[],dung:0})}
return{dung:dungLai,
  mo:function(p){dungLai();var g=VUITU[p[1]]?+p[1]:0,i=g&&VUITU[g][p[2]-1]?+p[2]:0,t=p[3];T.datCap(g||'');
    if(!g)chonLop();else if(p[2]==='60')nhanh(g);else if(!i)trangLop(g);else if(!t||(t!=='hoc'&&THEO[cap(g)].indexOf(t)<0))trangBo(g,i);else vao(g,i,t)},
  tongSao:function(g){var n=0;Object.keys(st.vui||{}).forEach(function(k){if(k.split('.')[0]===String(g)&&!/hoc$/.test(k))n+=st.vui[k]});return n}};
};
