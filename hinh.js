/* Hình điểm ảnh của trang Tin học. Mỗi chữ là một ô màu, dấu chấm là ô trống. */
(function(){
'use strict';
var M={k:'#14213d',w:'#ffffff',y:'#ffc933',o:'#e08a1e',r:'#e8553d',g:'#2f9e63',b:'#9fd0f7',p:'var(--muc)'};
var H={
may:'............|.kkkkkkkkkk.|.kbbbbbbbbk.|.kbwbbbbbbk.|.kbwkbbkbbk.|.kbbkbbkbbk.|.kbkbbbbkbk.|.kbbkkkkbbk.|.kkkkkkkkkk.|.....kk.....|...kkkkkk...|............',
mang:'....pppp....|..ppggpppp..|.pggggppggp.|.pgggppgggp.|pppgpppgggpp|pppppppggppp|ppggppppgppp|pggggppppppp|.pgggppppgp.|.ppggppppgp.|..ppgppppp..|....pppp....',
luu:'............|.ooooo......|.oooooooooo.|.owwwwwwwwo.|.owwwwwwwwo.|.yyyyyyyyyy.|.yyyyyyyyyy.|.yyyyyyyyyy.|.yyyyyyyyyy.|.yyyyyyyyyy.|.oooooooooo.|............',
dao:'.pppppppppp.|.pbbbbbbbbp.|.pbbbbbbwbp.|.pbbbbbwwbp.|.pbwbbwwbbp.|.pbwwwwbbbp.|.pbbwwbbbbp.|..pbbbbbbp..|..pbbbbbbp..|...pbbbbp...|....pbbp....|.....pp.....',
ung:'kkkkkkkkkkkk|kwwwwwwwwwwk|kwwwwwwwrrwk|kwwwwwwwrrwk|kwwwwyywrrwk|kwwwwyywrrwk|kwggwyywrrwk|kwggwyywrrwk|kwwwwwwwwwwk|kkkkkkkkkkkk|....k..k....|...k....k...',
giai:'.rrrr.......|.rrrr..yyyy.|.rrrrkkyyyy.|.rrrr..yyyy.|..k....yyyy.|..k......k..|..k......k..|.gggg....k..|.gggg..pppp.|.ggggkkpppp.|.gggg..pppp.|.......pppp.',
nghe:'............|....kkkk....|....k..k....|.oooooooooo.|.oooooooooo.|.oooooooooo.|.kkkkyykkkk.|.ooooyyoooo.|.oooooooooo.|.oooooooooo.|.oooooooooo.|............',
bit:'.....yy.....|.....kk.....|.pppppppppp.|.pwwwwwwwwp.|.pwkwwwwkwp.|.pwkwwwwkwp.|.pwwwwwwwwp.|.pwkwwwwkwp.|.pwwkkkkwwp.|.pppppppppp.|...pppppp...|.yypyypppyy.|...pppppp...|...kk..kk...',
vui:'.y...yy...y.|.y...kk...y.|.pppppppppp.|.pwwwwwwwwp.|.pwkwwwwkwp.|.pwwwwwwwwp.|.pwkwwwwkwp.|.pwwkkkkwwp.|.pppppppppp.|...pppppp...|...pyyppp...|...pppppp...|..kk....kk..',
nghi:'.....rr.....|.....kk.....|.pppppppppp.|.pwwwwwwwwp.|.pwwkwwwkwp.|.pwwkwwwkwp.|.pwwwwwwwwp.|.pwwwwkkwwp.|.pppppppppp.|...pppppp.y.|.yypyypppyy.|...pppppp...|...kk..kk...'};
window.HINH=function(ten,lop){
  var d=H[ten].split('|'),h='';
  d.forEach(function(r,y){for(var x=0;x<r.length;){var c=r[x],n=1;while(r[x+n]===c)n++;if(c!=='.')h+='<rect x="'+x+'" y="'+y+'" width="'+n+'" height="1" style="fill:'+M[c]+'"/>';x+=n}});
  return '<svg class="px '+(lop||'')+'" viewBox="0 0 12 '+d.length+'" shape-rendering="crispEdges" aria-hidden="true">'+h+'</svg>'};
/* Bảy mạch chủ đề, chung cho mọi lớp */
window.MACH=[['may','Máy tính và đời sống'],['mang','Mạng và Internet'],['luu','Lưu trữ, tìm kiếm, trao đổi thông tin'],['dao','Đạo đức, pháp luật, văn hóa số'],['ung','Ứng dụng tin học'],['giai','Giải quyết vấn đề, lập trình, dữ liệu'],['nghe','Hướng nghiệp']];
window.TENKY=function(k){return k.replace(/^Định hướng [^.]+\. /,'').replace(/^Chủ đề \d+\. /,'')};
window.MACHCUA=function(k){k=TENKY(k);return /^Máy tính/.test(k)?'may':/^Mạng/.test(k)?'mang':/^Tổ chức/.test(k)?'luu':/^Đạo đức/.test(k)?'dao':/^(Ứng dụng|Phần mềm)/.test(k)?'ung':/^Hướng nghiệp/.test(k)?'nghe':'giai'};
})();
