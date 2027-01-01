/* Trang "Vui học tiếng Anh": mỗi chủ đề 6 từ, học thẻ rồi chơi. Từ và câu nằm trong anh.js (sinh từ soan/vui.txt).
   Tiểu học: nghe chọn tranh, lật thẻ, ghép chữ. THCS: lật thẻ, mưa từ, xếp câu. THPT: mở khóa, gỡ lỗi câu, mưa từ. */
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
  loi:['Gỡ lỗi câu','Debug it','Trong câu có một từ sai. Hãy tìm ra nó.','🐞']};
var THEO={th:['nghe','lat','chu'],cs:['lat','mua','cau'],pt:['khoa','loi','mua']};
var hen=0,ctx=null,phien=0;
function cap(g){return g<6?'th':g<10?'cs':'pt'}
function dungLai(){clearTimeout(hen);phien++}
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
  T.trang(thanh('/','Trang chính')+'<main class="w vui-trang"><section><h1 class="tr">Vui học Tin học bằng tiếng Anh</h1><p>Mỗi chủ đề có 6 từ. Em học thẻ từ trước, rồi chơi ba trò ngắn.</p></section><section><h2>Em học lớp mấy?</h2><div class="hang-phim">'+Object.keys(window.VUITU).map(function(g){return '<a class="phim-so" href="#/anh/'+g+'" aria-label="Lớp '+g+'">'+g+'</a>'}).join('')+'</div></section></main>')}
function trangLop(g){
  T.trang(thanh('/anh','Chọn lớp')+'<main class="w vui-trang"><section class="vui-dau">'+HINH('bit')+'<div><h1 class="tr">Vui học tiếng Anh lớp '+g+'</h1><p>Chọn một chủ đề để bắt đầu.</p></div></section><div class="vui-bo">'+VUITU[g].map(function(b,i){
    var n=THEO[cap(g)].reduce(function(s,t){return s+sao(g,i+1,t)},0);
    return '<a href="#/anh/'+g+'/'+(i+1)+'">'+(b.w[0][2]?'<span class="hh" aria-hidden="true">'+b.w.slice(0,3).map(function(x){return x[2]}).join(' ')+'</span>':'')+'<b lang="en">'+esc(b.en)+'</b><span>'+esc(b.vi)+'</span><span class="mo">'+n+'/9 sao</span></a>'}).join('')+'</div></main>')}
function trangBo(g,i){
  var b=VUITU[g][i-1],hoc=sao(g,i,'hoc');
  T.trang(thanh('/anh/'+g,'Chủ đề khác')+'<main class="w vui-trang"><section><h1 class="tr" lang="en">'+esc(b.en)+'</h1><p>'+esc(b.vi)+'</p></section><section><div><a class="nut'+(hoc?' nh':'')+'" href="#/anh/'+g+'/'+i+'/hoc">'+(hoc?'Học lại 6 từ':'Học 6 từ trước')+'</a></div></section><section><h2>Chơi</h2><div class="vui-tro">'+THEO[cap(g)].map(function(t){return '<a href="#/anh/'+g+'/'+i+'/'+t+'"><span class="bt" aria-hidden="true">'+TRO[t][3]+'</span><span><b>'+TRO[t][0]+'</b><i lang="en">'+TRO[t][1]+'</i></span>'+veSao(sao(g,i,t))+'</a>'}).join('')+'</div></section></main>')}

/* ---- khung chung: Bit đi dần tới lá cờ ---- */
function khung(C,i,n,h){
  T.trang('<div class="w"><div class="bar mot buoi"><a href="#/anh/'+C.g+'/'+C.i+'">← Thoát</a><span class="mo">'+C.ten+'</span>'+T.nutCo(1)+'</div><div class="duong" role="progressbar" aria-label="Tiến độ" aria-valuemin="0" aria-valuenow="'+i+'" aria-valuemax="'+n+'"><span style="left:'+(n?i/n*100:0)+'%">'+HINH('bit')+'</span><i>⚑</i></div></div><main class="w vui" id="v">'+h+'</main>')}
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
    (C.sai.length?'<section class="nho"><p>Từ cần nhớ thêm</p><ul>'+C.sai.map(function(x){return '<li><b lang="en">'+esc(x[0])+'</b> '+esc(x[1])+'</li>'}).join('')+'</ul><button class="nut nh" type="button" id="luu">Lưu vào Sổ từ</button></section>':'')+
    '<div class="hg giua">'+(nx?'<a class="nut" href="#/anh/'+C.g+'/'+C.i+'/'+nx+'">Chơi '+TRO[nx][0]+'</a>':'<a class="nut" href="#/anh/'+C.g+'">Chọn chủ đề mới</a>')+'<button class="nut nh" type="button" id="lai">'+(C.t==='hoc'?'Xem lại':'Chơi lại')+'</button><a class="nut nh" href="#/anh/'+C.g+'/'+C.i+'">Về chủ đề</a></div></main>');
  if(s>1)for(var i=0,h='';i<18;i++)h+='<i style="left:'+(i*5.5+2)+'%;--d:'+(i*37%9)/10+'s;--m:'+['#ffc933','#e8553d','#2f9e63','#0d70d4'][i%4]+'"></i>';
  if(h){var d=document.createElement('div');d.className='hoa';d.setAttribute('aria-hidden','true');d.innerHTML=h;$('.vui-het').appendChild(d)}
  $('#lai').onclick=function(){vao(C.g,C.i,C.t)};
  if($('#luu'))$('#luu').onclick=function(){var ok=C.sai.every(function(x){return SN.luuTu({w:x[0],f:x[0],l:'en',vi:x[1],ex:x[3],src:'Vui học lớp '+C.g,url:'anh/'+C.g+'/'+C.i})});this.disabled=true;this.textContent=ok?'Đã lưu':'Máy không cho lưu'}}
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

var MAY={hoc:hoc,nghe:nghe,lat:lat,chu:chu,mua:mua,cau:cau,khoa:khoa,loi:loi};
function vao(g,i,t){dungLai();MAY[t]({g:g,i:i,t:t,w:VUITU[g][i-1].w,ten:t==='hoc'?'Học từ':TRO[t][0],sai:[],dung:0})}
return{dung:dungLai,
  mo:function(p){dungLai();var g=VUITU[p[1]]?+p[1]:0,i=g&&VUITU[g][p[2]-1]?+p[2]:0,t=p[3];T.datCap(g||'');
    if(!g)chonLop();else if(!i)trangLop(g);else if(!t||(t!=='hoc'&&THEO[cap(g)].indexOf(t)<0))trangBo(g,i);else vao(g,i,t)},
  tongSao:function(g){var n=0;Object.keys(st.vui||{}).forEach(function(k){if(k.split('.')[0]===String(g)&&!/hoc$/.test(k))n+=st.vui[k]});return n}};
};
