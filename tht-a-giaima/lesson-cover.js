(function(){const data=window.GMDT_CATALOG;
const svg=(bg,body)=>'<svg viewBox="0 0 280 155" preserveAspectRatio="xMidYMid meet" aria-hidden="true"><rect width="280" height="155" fill="'+bg+'"/><path d="M0 130 Q140 153 280 120V155H0z" fill="#ffffff" opacity=".32"/>'+body+'</svg>';
const label=(x,y,t,size=20,c="#16244a")=>'<text x="'+x+'" y="'+y+'" text-anchor="middle" font-size="'+size+'" font-weight="800" fill="'+c+'">'+t+'</text>';
const rect=(x,y,w,h,r,f,s="none")=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+r+'" fill="'+f+'" stroke="'+s+'" stroke-width="2"/>';
const circ=(x,y,r,f)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+f+'"/>';
function art(id){switch(id){
case"SH002":return svg("#e2ecff",rect(35,72,56,52,10,"#fff","#6ea0f5")+label(63,104,"1")+rect(113,72,56,52,10,"#f2c357")+label(141,104,"7")+label(102,104,"+")+rect(198,72,50,52,10,"#2f6ad9")+label(223,104,"8",22,"white")+label(183,104,"="));
case"CK001":return svg("#d9ebf7",'<path d="M14 111 142 37 266 107 142 148z" fill="#8ec2b4"/><path d="m35 100 184 46 31-15L66 85zm24 27 145-83 29 14-144 83z" fill="#54718e"/><path d="M50 92 233 138M74 134 217 51" fill="none" stroke="#efdb9b" stroke-width="2.5" stroke-dasharray="9 6"/><g fill="#70b79b"><circle cx="36" cy="55" r="18"/><circle cx="236" cy="46" r="16"/></g><path d="M36 65v21m200-30v22" stroke="#a08e68" stroke-width="4"/>'+rect(111,14,55,105,14,"#26395a")+circ(138,39,11,"#8c4a57")+circ(138,67,14,"#ffda64")+circ(138,95,11,"#357a6c")+rect(134,119,9,26,1,"#728da2")+circ(211,70,26,"#fff")+label(211,76,"33s",16));
case"DL001":return svg("#e2f4ee",rect(45,85,30,44,5,"#8abbd5")+rect(88,48,30,81,5,"#159e85")+rect(131,96,30,33,5,"#8abbd5")+rect(174,48,30,81,5,"#159e85")+rect(217,68,30,61,5,"#8abbd5")+label(103,42,"10",16)+label(189,42,"10",16));
case"TT002":return svg("#fff0d0",[0,1,2,3].map(v=>rect(34+v*55,42,42,79,7,v===3?"#6dd0bd":"#f9fbff","#8bb5dd")+label(55+v*55,93,v===3?"TẶNG":"VỞ",12)).join(""));
case"CS003":return svg("#dce9fc",[4,7,2,5].map((v,i)=>rect(35+i*55,38,42,37,6,v%2?"#f8cf6d":"#78cfc5")+label(56+i*55,64,v)).join("")+rect(37,91,93,39,8,"#7ad0c1")+label(83,116,"6",22)+rect(151,91,93,39,8,"#f8cf6d")+label(198,116,"12",22));
case"DS002":return svg("#e7edff",[13,16,22,24,28].map((v,i)=>rect(12+i*53,65,43,42,7,i===4?"#2f6ad9":"white")+label(33+i*53,92,v,18,i===4?"white":"#16244a")).join("")+label(58,57,"+3",13)+label(111,57,"+6",13)+label(164,57,"+2",13)+label(217,57,"+4",13));
case"MP002":return svg("#fff0dc",[0,1,2].map(v=>circ(58+v*82,91,25,["#8bcfe2","#f5b96a","#83d8ca"][v])+label(58+v*82,98,[5,2,3][v],21)).join("")+rect(114,20,54,32,8,"#c98951")+circ(132,36,6,"#ffb2c2")+circ(151,36,6,"#fff2a0"));
case"LH003":return svg("#dceaf9",'<path d="M25 122H255M25 90H255M25 58H255M25 26H255M40 20V140M80 20V140M120 20V140M160 20V140M200 20V140M240 20V140" stroke="#9bb8d2" opacity=".6"/>'+rect(40,58,120,64,3,"#68a5ee","#2f6ad9")+rect(120,26,120,64,3,"#f0c46a","#c79a38")+rect(120,58,40,32,1,"#2da792")+label(140,79,"4",16,"white"));
case"XK016":return svg("#e9e1fa",["d","a","n","a","n","g"].map((v,i)=>rect(27+i*38,37,30,30,6,"white","#b3a3e1")+label(42+i*38,59,v,17)).join("")+["d","x","a","e","n","b","a","n","g"].map((v,i)=>rect(18+i*28,94,24,25,5,[1,3,5].includes(i)?"#c5bfd6":"#67cdb8")+label(30+i*28,112,v,14)).join(""));
case"TU004":return svg("#dfeefb",[1,1,8].map((v,i)=>Array.from({length:v},(_,j)=>rect(44+i*79,126-j*10,56,8,2,["#7acbb9","#f0c46a","#6ea0f5"][(i+j)%3])).join("")+label(72+i*79,149,v,14)).join("")+'<path d="M216 21Q160 1 114 39" stroke="#1d4aa8" fill="none" stroke-width="3" stroke-dasharray="5 4"/>');
default:{const p=data.find(x=>x.id===id);return (p&&window.GMDTCovers.cover(p))||svg("#eaf0fc",label(140,80,"Python"));}}}

window.lessonCover=art})();
