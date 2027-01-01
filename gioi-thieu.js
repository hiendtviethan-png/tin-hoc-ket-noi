/* Trang giới thiệu chương trình: mỗi .man vừa một màn hình để chụp ảnh. Các con số lấy từ lộ trình (LT) và mục lục (SL), không ghi tay. */
window.GIOITHIEU=function(soClip){
'use strict';
var L=window.LT,S=window.SL,t={bai:0,buoi:0,phut:0,lab:0},G=[3,4,5,6,7,8,9,10,11,12];
G.forEach(function(g){t.bai+=L[g].bai.length;t.buoi+=S[g].buoi;t.phut+=S[g].phut;t.lab+=S[g].lab});
function gio(p){return Math.round(p/60)}
function cap(g){return g<6?'th':g<10?'cs':'pt'}
function man(c,h,k){return '<section class="man'+(k?' '+k:'')+'"'+(c?' data-cap="'+c+'"':'')+'><div class="w rong">'+h+'</div></section>'}
function dau(h,p){return '<div class="dau-man"><h2>'+h+'</h2><p>'+p+'</p></div>'}
function so(n,c){return '<li><b>'+n+'</b><span>'+c+'</span></li>'}
function lop(g,ten,lam){return '<li><a href="#/'+g+'"><b class="phim-so">'+g+'</b><span class="ten-lop"><b>'+ten+'</b><span>Làm được: '+lam+'</span></span><span class="sl">'+L[g].bai.length+' bài<br>khoảng '+gio(S[g].phut)+' giờ</span></a></li>'}
function chang(c,ten,loi,ds){return man(c,dau(ten,loi)+'<ul class="cac-lop">'+ds+'</ul>','chang')}
function o(h,p){return '<div><h3>'+h+'</h3><p>'+p+'</p></div>'}
var NGAN={may:'Máy tính',mang:'Mạng',luu:'Lưu trữ, tìm kiếm',dao:'Đạo đức số',ung:'Ứng dụng',giai:'Lập trình, dữ liệu',nghe:'Hướng nghiệp'};
var dem={};
G.forEach(function(g){dem[g]={};L[g].bai.forEach(function(u){var m=MACHCUA(u.ky);dem[g][m]=(dem[g][m]||0)+1})});
var bang='<table class="ban-do"><thead><tr><th scope="col">Lớp</th>'+MACH.map(function(m){return '<th scope="col">'+HINH(m[0])+'<span>'+NGAN[m[0]]+'</span></th>'}).join('')+'</tr></thead><tbody>'+G.map(function(g){return '<tr data-cap="'+cap(g)+'"><th scope="row"><a href="#/'+g+'">'+g+'</a></th>'+MACH.map(function(m){var n=dem[g][m[0]]||0;return '<td class="m'+(n?n<3?1:n<6?2:n<10?3:4:0)+'">'+(n||'<span class="an">không có</span>')+'</td>'}).join('')+'</tr>'}).join('')+'</tbody></table><ul class="chu-giai" aria-hidden="true">'+MACH.map(function(m){return '<li>'+HINH(m[0])+'<span>'+NGAN[m[0]]+'</span></li>'}).join('')+'</ul>';
return '<div class="gt">'+
man('','<h1>Chương trình tự học Tin học<br>lớp 3 đến lớp 12</h1><p class="mo-ta">Từ cú nháy chuột đầu tiên đến trang web của riêng em. Theo lộ trình sách Kết nối tri thức với cuộc sống.</p><ul class="con-so">'+so(t.bai,'bài học')+so(t.buoi,'buổi, mỗi buổi <span style="white-space:nowrap">12–30 phút</span>')+so(t.lab,'bài viết lệnh máy chấm')+so(soClip,'clip ngắn')+'</ul><div class="hg"><button class="nut" type="button" data-man="1">Xem chương trình</button><a class="nut nh" href="#/">Vào học</a></div>','bia')+
chang('th','Tiểu học','Em học dùng máy an toàn và ghép những chương trình đầu tiên, có bạn Bit đi cùng.',
 lop(3,'Dùng chuột, bàn phím, sắp xếp gọn gàng','một bài trình chiếu ngắn về thiên nhiên.')+lop(4,'Tìm thông tin, tạo bài trình chiếu','một chương trình nhỏ kể câu chuyện của em.')+lop(5,'Soạn văn bản, lập trình có lặp và rẽ nhánh','bài viết có hình ảnh, trò chơi đơn giản.'))+
chang('cs','Trung học cơ sở','Em hiểu thông tin số, dùng mạng có trách nhiệm, làm chủ bảng tính và nghĩ theo thuật toán.',
 lop(6,'Thông tin, Internet và thuật toán','sổ lưu niệm của lớp, sơ đồ tư duy.')+lop(7,'Bảng tính, tìm kiếm và sắp xếp','bảng tính có công thức và hàm.')+lop(8,'Phân tích dữ liệu, viết chương trình','biểu đồ từ dữ liệu thật.')+lop(9,'Bảng tính nâng cao hoặc làm video','bảng quản lí tiền trong nhà hoặc một video.'))+
chang('pt','Trung học phổ thông','Em viết chương trình thật, truy vấn dữ liệu, dựng trang web và hiểu trí tuệ nhân tạo.',
 lop(10,'Biểu diễn dữ liệu và lập trình Python','chương trình có hàm, danh sách và kiểm thử.')+lop(11,'Cơ sở dữ liệu và SQL','cơ sở dữ liệu nhiều bảng, các câu truy vấn.')+lop(12,'Trí tuệ nhân tạo, mạng, HTML và CSS','một trang web hoàn chỉnh.'))+
man('',dau('Bản đồ chương trình','Bảy mạch kiến thức sâu dần qua từng năm. Mỗi ô là số bài của mạch đó, tính cả nhánh tự chọn.')+bang,'man-do')+
man('',dau('Một buổi học diễn ra thế nào','Đọc ít, làm nhiều và biết ngay mình đúng hay chưa.')+'<ol class="nam-buoc"><li><b>Đoán trước</b><span>Trả lời câu hỏi mở đầu hoặc xem một clip ngắn.</span></li><li><b>Học một ý</b><span>Phần giảng vài dòng, có ví dụ gần gũi.</span></li><li><b>Làm ngay</b><span>Xếp nhóm, sắp thứ tự, gõ đáp án, viết lệnh.</span></li><li><b>Nói lại</b><span>Kể ba điều em nhớ, so với sơ đồ tư duy.</span></li><li><b>Ôn đúng hẹn</b><span>Câu sai quay lại sau 1, 3, 7, 14 và 30 ngày.</span></li></ol>')+
man('',dau('Chọn nhánh và chuẩn bị','Học theo nhánh lớp em đang dạy. Muốn biết thêm thì học cả hai.')+'<div class="bon-o">'+o('Nhánh A và B','Có ở lớp 4, 5, 8 và 9. Ví dụ lớp 9 chọn bảng tính nâng cao hoặc làm video.')+o('Định hướng lớp 11, 12','Khoa học máy tính đi sâu vào thuật toán và dữ liệu. Tin học ứng dụng làm ra sản phẩm.')+o('Thiết bị','Điện thoại đủ để học và làm bài. Gõ phím, bảng tính, lập trình nên dùng máy tính.')+o('Mạng','Cần mạng để mở trang. Xem clip và chạy lệnh nên dùng Wi-Fi.')+'</div>')+
man('',dau('Dành cho ba mẹ và thầy cô','Chương trình đi cùng sách giáo khoa và giờ học trên lớp, không thay thế.')+'<div class="bon-o">'+o('Máy chấm gì','Câu hỏi và bài viết lệnh. Phần viết tự do và phần nói cần người lớn góp ý.')+o('Nhịp học','Tiểu học 1 đến 2 buổi mỗi tuần, THCS 2 buổi, THPT 2 đến 3 buổi.')+o('Kết quả học','Lưu trên thiết bị đang học, nên em dùng cùng một máy, cùng trình duyệt.')+o('An toàn','Lớp 3 đến lớp 5 nên có người lớn ngồi cùng khi lên Internet.')+'</div><div class="chon-cuoi"><h3>Em đang học lớp mấy?</h3><div class="hang-phim">'+G.map(function(g){return '<a class="phim-so" data-cap="'+cap(g)+'" href="#/'+g+'" aria-label="Lớp '+g+'">'+g+'</a>'}).join('')+'</div></div>')+'</div>'};
