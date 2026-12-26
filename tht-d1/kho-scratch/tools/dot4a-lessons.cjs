module.exports=({V,E,L,G,A,M,X,abs,J,S,C,I,H,T,D,P,findPath})=>{
const bad=(s,p,w,kind='variable')=>({path:findPath(s,p),kind,wrong:w});
const or=(a,b)=>['hoặc',a,b],not=a=>['not',a],and=(a,b)=>['và',a,b];
const at=(a,b)=>['ofX',a,b];
return [
{
id:'S027',bg:'dong-co',positions:[[-130,-95],[-130,-30],[208,65]],sizes:[22,22,50],pen:true,vars:['Đổi','Bận'],hiddenVars:['Bận'],
guide:'Bấm Cờ để cả hai đi từ trái sang phải 260 bước, lên 130 bước, nhưng Thỏ đi ngang trước còn Rùa đi dọc trước. Bấm lần nữa đổi thứ tự. Hai nét màu có độ dài bằng nhau; về đích cùng vùng.',
scripts:[
[2,['flag'],S('Đổi',0),S('Bận',0),['clear']],
[2,['click'],['if',E(V('Bận'),0),[S('Bận',1),S('Đổi',M(1,V('Đổi'))),['clear'],['send','Đường'],S('Bận',0)]]],
[0,['receive','Đường'],['up'],['go',-130,-95],['penColor','#1f84a8'],['width',3],['down'],['either',E(V('Đổi'),1),[['glide',.6,130,-95],['glide',.6,130,35]],[['glide',.6,-130,35],['glide',.6,130,35]]],['up']],
[1,['receive','Đường'],['up'],['go',-130,-30],['penColor','#c37825'],['width',3],['down'],['either',E(V('Đổi'),1),[['glide',.6,-130,100],['glide',.6,130,100]],[['glide',.6,130,-30],['glide',.6,130,100]]],['up']]
],
gestures:[T([H(2),D(1.8)],{Đổi:1,x:130,y:35,other:130,otherY:100,penLength:780}),T([H(2),D(.35)],{Đổi:1,y:-95,other:-130}),T([H(2),D(1.8),H(2),D(1.8)],{Đổi:0,x:130,y:35,other:130,otherY:100,penLength:780})],
bug:s=>bad(s,r=>r[0]==='glide'&&r[2]===130&&r[3]===35,['glide',.6,130,15]),criteria:['Hai bạn đi ngang/dọc theo thứ tự trái nhau','Bấm lại đổi thứ tự, không chen lượt đang chạy','Đến hai điểm cùng cột, tổng đường của mỗi bạn 390 bước','Đường lệch · đoạn cuối ngắn','Đổi y đích Thỏ từ 35 thành 15.'],hint:'Đổi lộ trình:Thử cùng đi 200 ngang và 100 dọc, vẫn bằng nhau.'
},
{
id:'S037',bg:'dong-co',positions:[[-170,-100],[170,-105],[0,0],[0,0]],sizes:[24,25,100,65],layers:[3,4,1,2],upright:false,rotationStyle:'all around',vars:['Cánh','Góc','N','Bước'],hiddenVars:['Bước'],
guide:'Bấm Ong để chọn 4, 5 hoặc 6 cánh; Bướm đặt lại cùng số cánh. Bấm cánh hồng ngoài nhụy: cánh quay từng góc 360 chia số cánh và để lại một cánh đã đặt. Khi đủ, bông hoa khép một vòng, không thêm cánh nữa.',
scripts:[
[2,['flag'],S('N',4),S('Cánh',0),S('Góc',90),S('Bước',90),['dir',90],['show']],
[0,['click'],S('N',A(4,['mod',M(V('N'),3),3])),['send','Mới']],
[1,['click'],['send','Mới']],
[2,['receive','Mới'],['remove'],S('Cánh',0),S('Góc',90),S('Bước',['/',360,V('N')]),['dir',90],['show']],
[2,['click'],['if',and(L(V('Cánh'),V('N')),E(['heading'],V('Góc'))),[C('Cánh',1),['clone','_myself_'],C('Góc',V('Bước')),['if',G(V('Góc'),180),[C('Góc',-360)]],['dir',V('Góc')],['if',E(V('Cánh'),V('N')),[['hide'],['send','Đủ']]]]]],
[3,['receive','Đủ'],['say','Khép vòng']]
],
gestures:[T([H(2),H(2),H(2),H(2)],{N:4,Cánh:4,say:'Khép vòng',petals:4,petalDirs:'-90,0,90,180'}),T([H(2),H(2)],{N:4,Cánh:2,Góc:-90,petals:3}),T([H(0),H(2)],{N:5,Cánh:1,Góc:162,petals:2}),T([H(0),H(0),H(2),H(2)],{N:6,Cánh:2,Góc:-150,petals:3}),T([H(2),H(2),H(1),H(2)],{N:4,Cánh:1,Góc:180,petals:2})],
bug:s=>bad(s,r=>r[0]==='add'&&r[1]==='Cánh',C('Cánh',2)),criteria:['Chọn số cánh và tính góc 360/N','Mỗi bấm đặt một cánh thật quanh cùng tâm','Đủ N thì khóa, đổi N phải bỏ các bản sao cũ','Hoa thiếu · đếm đôi','Mỗi bấm tăng Cánh 2 thay vì 1.'],hint:'Đổi số cánh:Thử 8 cánh, góc 45 độ.',printCompact:true
},
{
id:'S038',bg:'duong-pho',positions:[[-180,-55],[0,100],[110,-120],[0,10]],sizes:[26,25,37,55],layers:[4,3,1,2],vars:['Ga','Bậc','Đoạn','Bận','i'],hiddenVars:['i','Bận'],lists:{Dãy:[]},visibleLists:{Dãy:[315,10,150,170]},
guide:'Rô-bốt chọn ga tối đa 2 hoặc 3. Bấm Cầu thang để xe chạy từng bậc từ 1 lên ga, rồi giảm từng bậc về 1. Mỗi bậc đi 20 nhân bậc; bảng lưu quãng đường mỗi bậc. Không chạy chồng lượt.',
scripts:[
[2,['flag'],S('Ga',3),S('Bậc',0),S('Đoạn',0),S('Bận',0),['wipe','Dãy']],
[1,['click'],['if',E(V('Bận'),0),[S('Ga',M(5,V('Ga'))),['say',J('Ga ',V('Ga'))],['send','Đích']]]],
[2,['click'],['if',E(V('Bận'),0),[S('Bận',1),['send','Chạy'],S('Bận',0)]]],
[0,['receive','Chạy'],['go',-180,-55],['wipe','Dãy'],S('Bậc',1),S('Đoạn',0),['repeat',V('Ga'),[['send','Bậc'],C('Bậc',1)]],C('Bậc',-2),['repeat',M(V('Ga'),1),[['send','Bậc'],C('Bậc',-1)]],['say','Dừng']],
[3,['flag'],['go',0,10]],
[3,['receive','Đích'],['go',M(X(100,V('Ga')),300),10]],
[0,['receive','Bậc'],S('Đoạn',X(20,V('Bậc'))),['repeat',3,[['dx',['/',V('Đoạn'),3]],['wait',.12]]],['push',V('Đoạn'),'Dãy']]
],
gestures:[T([H(2),D(3.5)],{Ga:3,Bậc:0,x:0,fourthX:0,list:'20,40,60,40,20'}),T([H(1),H(2),D(2)],{Ga:2,x:-100,fourthX:-100,list:'20,40,20'}),T([H(2),D(3.5),H(1),H(2),D(2)],{Ga:2,x:-100,fourthX:-100,list:'20,40,20'})],
bug:s=>bad(s,r=>r[0]==='add'&&r[1]==='Bậc'&&r[2]===-1,C('Bậc',1)),criteria:['Chọn đúng ga tối đa trước chuyến','Ba nhịp bằng thời lượng mỗi bậc, đoạn đi bằng 20 nhân bậc','Giảm bậc trước khi dừng, bảng phản ánh mỗi đoạn','Không hạ ga · tăng khi về','Đổi giảm Bậc thành tăng.'],hint:'Đường khác:Thử bước 15 và ga tối đa 4.'
},
{
id:'S039',bg:'ben-cang',positions:[[-145,0],[160,-115],[0,70],[0,-70]],sizes:[24,21,58,58],pen:true,vars:['Trên','Dưới','Bờ'],
guide:'Kéo hai phao lên/xuống để nối thành dải nước, giữ phao trên cao hơn phao dưới. Kéo thuyền về vị trí muốn đến: thuyền đi theo chuột nhưng bị chặn ở hai bờ, báo Trên/Dưới nếu bỏ ra ngoài. Bấm cờ xanh thử lại.',
scripts:[
[2,['flag'],S('Trên',70),S('Dưới',-70),S('Bờ','Trong'),['go',0,70],['send','Vẽ']],
[3,['flag'],['go',0,-70]],
[2,['click'],['until',not(['pressed']),[['if',G(['my'],A(V('Dưới'),20)),[S('Trên',['my']),['go',0,V('Trên')]]]]],['send','Vẽ']],
[3,['click'],['until',not(['pressed']),[['if',L(['my'],M(V('Trên'),20)),[S('Dưới',['my']),['go',0,V('Dưới')]]]]],['send','Vẽ']],
[0,['flag'],['go',-145,0]],
[0,['click'],['until',not(['pressed']),[['x',['mx']],['either',G(['my'],V('Trên')),[['sety',V('Trên')],S('Bờ','Trên')],[['either',L(['my'],V('Dưới')),[['sety',V('Dưới')],S('Bờ','Dưới')],[['sety',['my']],S('Bờ','Trong')]]]]]],['say',V('Bờ')]],
[0,['receive','Vẽ'],['if',G(['height'],V('Trên')),[['sety',V('Trên')]]],['if',L(['height'],V('Dưới')),[['sety',V('Dưới')]]]],
[1,['receive','Vẽ'],['clear'],['penColor','#164e7b'],['width',3],['go',-210,V('Trên')],['down'],['go',210,V('Trên')],['up'],['go',-210,V('Dưới')],['down'],['go',210,V('Dưới')],['up']]
],
gestures:[T([{drag:[[-145,0],[-100,55],[-60,115]],startActor:0}],{Trên:70,Dưới:-70,Bờ:'Trên',x:-60,y:70,penLength:840}),T([{drag:[[-145,0],[-100,-50],[-60,-120]],startActor:0}],{Bờ:'Dưới',x:-60,y:-70,penLength:840}),T([{drag:[[0,70],[0,85],[0,100]],startActor:2},{drag:[[-145,0],[-100,60],[-60,85]],startActor:0}],{Trên:100,Bờ:'Trong',y:85,thirdY:100,penLength:840}),T([{drag:[[0,-70],[0,-30],[0,-20]],startActor:3},{drag:[[-145,0],[-100,-40],[-60,-80]],startActor:0}],{Dưới:-20,Bờ:'Dưới',y:-20,penLength:840}),T([{drag:[[-145,0],[-100,-30],[-60,-50]],startActor:0},{drag:[[0,-70],[0,-40],[0,-20]],startActor:3}],{Dưới:-20,x:-60,y:-20,penLength:840})],
bug:s=>bad(s,r=>r[0]==='sety'&&r[1]?.[1]==='Trên',['sety',['my']]),criteria:['Phao trên/dưới kéo thật, không cho chồng bờ','Hai nét bút theo hai phao; thuyền chặn y trong dải','Báo đúng hướng vượt và thử dải mới','Tràn bờ · không chặn trên','Dùng y chuột thay y phao trên.'],hint:'An toàn hơn:Cộng 10 vào bờ dưới, trừ 10 khỏi bờ trên.',printCompact:true
},
{
id:'S046',bg:'duong-pho',positions:[[-170,-60],[0,105],[-55,10],[55,10],[165,10]],sizes:[24,35,55,55,55],layers:[5,4,1,2,3],vars:['Giờ đi','Đến','Trễ','Phút/chặng','i','Bận','Phút'],hiddenVars:['i','Bận','Phút'],lists:{Dãy:[],Giờ:[0,3,7,-2]},visibleLists:{Dãy:[300,10,174,114]},
guide:'Lịch đến ba trạm là phút 10,20,30. Bấm Đồng hồ đổi giờ rời bến 0,3,7 hoặc -2 (sớm 2 phút). Bấm Xe bắt đầu: mỗi chặng bình thường 10 phút; nếu muộn được bù tối đa 2 phút/chặng. Xe đi nhanh/chậm thật, ghi từng phút đến / số phút lệch lịch và báo sớm/muộn; không chồng chuyến.',
scripts:[
[1,['flag'],S('Giờ đi',0),S('Đến',0),S('Trễ',0),S('Phút/chặng',0),S('Bận',0),S('Phút',1),['wipe','Dãy']],
[1,['click'],['if',E(V('Bận'),0),[S('Phút',A(1,['mod',V('Phút'),4])),S('Giờ đi',I(V('Phút'),'Giờ'))]]],
[0,['click'],['if',E(V('Bận'),0),[S('Bận',1),['send','Chuyến'],S('Bận',0)]]],
[0,['receive','Chuyến'],['go',-170,-60],S('Đến',V('Giờ đi')),S('i',0),['wipe','Dãy'],['send','Trạm'],['repeat',3,[S('Trễ',M(V('Đến'),X(10,V('i')))),S('Phút/chặng',10),['if',G(V('Trễ'),0),[S('Phút/chặng',M(10,V('Trễ'))),['if',L(V('Phút/chặng'),8),[S('Phút/chặng',8)]]]],C('i',1),['glide',['/',V('Phút/chặng'),10],A(-165,X(V('i'),110)),-60],C('Đến',V('Phút/chặng')),['push',J(J(J(J(V('i'),': '),V('Đến')),' / '),M(V('Đến'),X(10,V('i')))),'Dãy'],['send','Trạm']]],S('Trễ',M(V('Đến'),30)),['either',L(V('Trễ'),0),[['say',J('Sớm ',abs(V('Trễ')))]],[['say',J('Trễ ',V('Trễ'))]]]],
[2,['receive','Trạm'],['either',E(V('i'),1),[['effect','brightness',30]],[['effect','brightness',0]]]],
[3,['receive','Trạm'],['either',E(V('i'),2),[['effect','brightness',30]],[['effect','brightness',0]]]],
[4,['receive','Trạm'],['either',E(V('i'),3),[['effect','brightness',30]],[['effect','brightness',0]]]]
],
gestures:[T([H(1),H(0),D(4.5)],{'Giờ đi':3,Đến:30,Trễ:0,x:165,list:'1: 11 / 1,2: 20 / 0,3: 30 / 0'}),T([H(0),D(4.5)],{'Giờ đi':0,Đến:30,Trễ:0,list:'1: 10 / 0,2: 20 / 0,3: 30 / 0'}),T([H(1),H(1),H(0),D(4.5)],{'Giờ đi':7,Đến:31,Trễ:1,list:'1: 15 / 5,2: 23 / 3,3: 31 / 1'}),T([H(1),H(1),H(1),H(0),D(4.5)],{'Giờ đi':-2,Đến:28,Trễ:-2,list:'1: 8 / -2,2: 18 / -2,3: 28 / -2',say:'Sớm 2'})],
bug:s=>bad(s,r=>r[0]==='set'&&r[1]==='Phút/chặng'&&r[2]===8,S('Phút/chặng',6)),criteria:['Chọn mốc giờ rời bến, mỗi lần chạy xóa bảng cũ','Tính trễ từng trạm và bù tối đa hai phút','Xe thật đến từng trạm, thời gian lướt theo phút/chặng','Bù quá mức · 6 phút','Giảm chặng tối thiểu 8 xuống 6.'],hint:'Khảo sát:Đổi mức bù tối đa thành một phút rồi so bốn lịch.',printCompact:true
},
{
id:'S077',bg:'dong-co',positions:[[-75,-30],[135,15],[0,-100],[-75,45]],sizes:[32,30,68,62],layers:[2,4,3,5],vars:['Cây','Ong','Đủ'],
guide:'Bấm Mầm cây hứa bén rễ, Ong hứa tìm phấn. Mỗi bạn chọn xong một lần, bấm Giọt nước chỉ tưới khi cả hai lời hứa xong. Khi đủ, hoa hiện trên cây; bấm lại không tưới hai lần.',
scripts:[
[2,['flag'],S('Cây',0),S('Ong',0),S('Đủ',0),['show'],['go',0,-100]],
[0,['flag'],['wear','Một']],
[0,['click'],['if',E(V('Đủ'),0),[S('Cây',1),['say','Đã bén rễ']]]],
[1,['click'],['if',E(V('Đủ'),0),[S('Ong',1),['say','Đã tìm phấn']]]],
[2,['click'],['if',and(E(A(V('Cây'),V('Ong')),2),E(V('Đủ'),0)),[S('Đủ',1),['send','Nở'],['glide',.4,-75,-30],['hide']]]],
[0,['receive','Nở'],['wear','Hai'],['say','']],
[3,['flag'],['hide'],['wear','Hai']],
[3,['receive','Nở'],['show']],
[1,['receive','Nở'],['say','Cùng giữ lời']]
],
gestures:[T([H(0),H(2)],{Cây:1,Ong:0,Đủ:0,wear:1,thirdVisible:1,fourthVisible:0}),T([H(1),H(0),H(2),D(.8)],{Cây:1,Ong:1,Đủ:1,wear:2,thirdVisible:0,fourthVisible:1}),T([H(0),H(0),H(1),H(2),D(.8)],{Đủ:1,wear:2,thirdVisible:0,fourthVisible:1}),T([H(2)],{Đủ:0,wear:1,fourthVisible:0})],
bug:s=>bad(s,r=>r[0]==='='&&r[1]?.[0]==='+'&&r[2]===2,E(A(V('Cây'),V('Ong')),1),'condition'),criteria:['Mỗi bạn có biến lời hứa riêng','Chỉ đủ cả hai mới cho tưới, không tính lặp','Giọt lướt tới cây rồi biến mất, hoa hiện thật','Tưới sớm · thiếu một bạn','So tổng hai lời hứa bằng 1.'],hint:'Thêm bạn:Thêm một lời hứa và sửa tổng cần đủ 3.'
},
{
id:'S078',bg:'lop-hoc',positions:[[-150,15],[145,-65],[0,-95]],sizes:[30,27,75],vars:['Trang','i','Thiếu','Báo'],hiddenVars:['i'],lists:{Dãy:[1,2,4,5]},visibleLists:{Dãy:[320,10,145,170]},
guide:'Sách có 1,2,4,5. Bấm Bạn nhỏ lật từng trang, kiểm nếu trang kế không bằng trang trước +1 thì dừng và báo số thiếu. Bấm Cú để điền đoạn còn thiếu vào đúng vị trí, rồi lật hết. Cờ xanh phục hồi sách thiếu ban đầu.',
scripts:[
[2,['flag'],S('Trang',1),S('i',1),S('Thiếu',0),S('Báo','Trang 1'),['wipe','Dãy'],['push',1,'Dãy'],['push',2,'Dãy'],['push',4,'Dãy'],['push',5,'Dãy'],['wear','Một']],
[1,['click'],['if',and(E(V('Thiếu'),0),L(V('i'),['length','Dãy'])),[['either',E(I(A(V('i'),1),'Dãy'),A(V('Trang'),1)),[C('i',1),S('Trang',I(V('i'),'Dãy')),S('Báo',J('Trang ',V('Trang')))],[S('Thiếu',A(V('Trang'),1)),S('Báo',J('Thiếu ',V('Thiếu')))]]]],['send','Trang']],
[0,['click'],['if',G(V('Thiếu'),0),[['insert',V('Thiếu'),A(1,V('i')),'Dãy'],S('Thiếu',0),S('Báo','Đã chèn'),['send','Trang']]]],
[2,['receive','Trang'],['wear','Hai'],['say',V('Báo')]]
],
gestures:[T([H(1),H(1),H(0),H(1)],{Trang:3,Thiếu:0,list:'1,2,3,4,5',Báo:'Trang 3'}),T([H(1),H(1),H(1)],{Trang:2,Thiếu:3,list:'1,2,4,5',Báo:'Thiếu 3'}),T([H(0),H(1)],{Trang:2,Thiếu:0,list:'1,2,4,5'}),T([H(1),H(1),H(0),H(1),H(1),H(1),H(1)],{Trang:5,Thiếu:0,list:'1,2,3,4,5'})],
bug:s=>bad(s,r=>r[0]==='insert',['insert',V('Thiếu'),V('i'),'Dãy']),criteria:['Lật từng mục thật trong danh sách trang','Kiểm số kế, dừng tại lỗ hổng và ghi số thiếu','Chèn đúng vị trí, đọc lại không nhảy đoạn','Chèn nhầm · trước trang hiện tại','Chèn tại i thay vì i+1.'],hint:'Sách dài:Thử danh sách 1,2,3,5,6 và phát hiện thiếu 4.'
},
{
id:'S089',bg:'nha-ga',positions:[[-150,-55],[0,100],[0,-55],[150,10]],sizes:[32,40,65,70],vars:['Còn','Cách','Đến','Bận','Phút'],hiddenVars:['Bận','Phút'],guide:'Tàu rời ga sau 4, 5 hoặc 7 phút (bấm Đồng hồ đổi). Bấm Trạm nghỉ để chờ xe 4 phút rồi đi xe 2 phút; bấm Bạn nhỏ để đi bộ 5 phút. Khi tới ga so với thời gian còn; đúng giờ vẫn kịp. Bấm lại sau chuyến để thử cách khác; 1 phút mô phỏng là 0,3 giây.',
scripts:[
[1,['flag'],S('Còn',4),S('Cách','Chưa'),S('Đến',0),S('Bận',0),S('Phút',0)],
[1,['click'],['if',E(V('Bận'),0),[S('Phút',A(1,['mod',V('Phút'),3])),S('Còn',I(V('Phút'),'Giờ')),['say',J('Còn ',V('Còn'))]]]],
[0,['click'],['if',E(V('Bận'),0),[S('Bận',1),S('Cách','Đi bộ'),['send','Tới'],S('Bận',0)]]],
[2,['click'],['if',E(V('Bận'),0),[S('Bận',1),S('Cách','Chờ xe'),['send','Tới'],S('Bận',0)]]],
[0,['receive','Tới'],['go',-150,-55],S('Đến',0),['either',E(V('Cách'),'Đi bộ'),[['glide',1.5,150,-55],S('Đến',5)],[['wait',1.2],['glide',.6,150,-55],S('Đến',6)]],['send','Ga']],
[3,['flag'],['wear','Một']],
[3,['receive','Ga'],['either',G(V('Đến'),V('Còn')),[['wear','Ba'],['say','Lỡ chuyến']],[['wear','Hai'],['say','Kịp chuyến']]]]
],
lists:{Giờ:[5,7,4]},
gestures:[T([H(1),H(0),D(2.2)],{Còn:5,Cách:'Đi bộ',Đến:5,x:150,say:'Kịp chuyến',fourthWear:2}),T([H(2),D(2.4)],{Còn:4,Cách:'Chờ xe',Đến:6,say:'Lỡ chuyến',fourthWear:3}),T([H(1),H(1),H(2),D(2.4)],{Còn:7,Đến:6,say:'Kịp chuyến',fourthWear:2})],
bug:s=>bad(s,r=>r[0]==='>'&&r[1]?.[1]==='Đến',not(L(V('Đến'),V('Còn'))),'condition'),criteria:['Chọn thời gian còn và cách đi, không chạy chồng','Chờ/đi thật khác nhịp, đúng tổng phút','Đến đúng hạn được tính kịp, báo rõ cách đi','Lỡ dù đúng giờ · điều kiện quá chặt','Đổi lớn hơn thành không nhỏ hơn.'],hint:'Điều chỉnh:Thêm phương án xe đạp 4 phút.'
},
{
id:'S090',bg:'san-truong',positions:[[-135,5],[135,5],[0,-90],[0,125]],sizes:[30,30,70,60],vars:['Người','Sự việc','A','B','Biết'],lists:{Dãy:[]},visibleLists:{Dãy:[300,5,174,118]},hiddenVars:['A','B'],
guide:'Cùng một sự việc: lá thư rơi cạnh cờ. Bấm Bạn nhỏ kể từ phía trái, Bạn đồng hành kể từ phía phải; mỗi người chỉ thấy một phần (vết chân hoặc gió). Bấm Cờ đổi sự việc giữa lá thư rơi và lá thư được đặt. Bấm Lá thư khi cả hai đã kể để ghép lời, phân biệt điều quan sát và kết luận.',
scripts:[
[2,['flag'],S('Người','Chưa'),S('Sự việc',1),S('A',0),S('B',0),S('Biết','Chưa đủ'),['wipe','Dãy'],['wear','Một']],
[3,['click'],S('Sự việc',M(3,V('Sự việc'))),S('A',0),S('B',0),S('Biết','Chưa đủ'),['wipe','Dãy'],['send','Cảnh']],
[2,['receive','Cảnh'],['either',E(V('Sự việc'),1),[['go',0,-90],['wear','Một']],[['go',0,-15],['wear','Hai']]]],
[0,['receive','Cảnh'],['say','']],
[1,['receive','Cảnh'],['say','']],
[0,['click'],S('Người','Trái'),S('A',1),['either',E(V('Sự việc'),1),[['say','Thấy vết chân']],[['say','Thấy bạn đi xa']]]],
[1,['click'],S('Người','Phải'),S('B',1),['either',E(V('Sự việc'),1),[['say','Thấy gió mạnh']],[['say','Thấy thư trên bàn']]]],
[2,['click'],['wipe','Dãy'],['either',E(A(V('A'),V('B')),2),[S('Biết','Đủ hai phía'),['either',E(V('Sự việc'),1),[['push','Trái: vết chân','Dãy'],['push','Phải: gió mạnh','Dãy'],['push','Chưa rõ ai làm rơi','Dãy']],[['push','Trái: bạn đi xa','Dãy'],['push','Phải: thư trên bàn','Dãy'],['push','Chưa rõ ai đặt','Dãy']]]],[S('Biết','Chưa đủ')]]]
],
gestures:[T([H(0),H(2)],{'Sự việc':1,A:1,B:0,Biết:'Chưa đủ',list:''}),T([H(1),H(0),H(2)],{Người:'Trái',Biết:'Đủ hai phía',list:'Trái: vết chân,Phải: gió mạnh,Chưa rõ ai làm rơi'}),T([H(0),H(1),H(3),H(1),H(0),H(2)],{'Sự việc':2,thirdY:-15,Biết:'Đủ hai phía',list:'Trái: bạn đi xa,Phải: thư trên bàn,Chưa rõ ai đặt'})],
bug:s=>bad(s,r=>r[0]==='='&&r[1]?.[0]==='+'&&r[2]===2,E(A(V('A'),V('B')),1),'condition'),criteria:['Hai nhân vật kể từ hai góc riêng, giữ cùng sự việc','Chỉ ghép khi cả hai đã kể; đổi sự việc xóa trạng thái cũ','Lá thư đổi vị trí thật; bảng giữ hai quan sát, không kết luận thiếu căn cứ','Kể thiếu · ghép khi chỉ một người','So tổng lời kể bằng 1.'],hint:'Thêm góc nhìn:Thêm người ở giữa, chỉ ghép khi cả ba đã kể.',printCompact:true
},
{
id:'S091',bg:'lop-hoc',positions:[[-145,-5],[0,-95],[205,-95],[0,20],[145,20]],sizes:[30,28,50,65,65],vars:['Sáng','Phòng','Báo','i','Đến'],hiddenVars:['i'],lists:{Dãy:[0,0,0]},visibleLists:{Dãy:[315,4,150,114]},
guide:'Ba phòng A/B/C, bấm từng đèn bật/tắt, chỉ tối đa 2 đèn sáng. Cú đi từ trái qua giữa rồi tới phải; bấm Cú để sang phòng kế nếu đèn phòng đó sáng. Cửa trăng mở khi Cú đã đến đủ 3 phòng. Muốn bật đèn thứ ba phải tắt một đèn trước.',
scripts:[
[1,['flag'],['back','Đêm'],S('Sáng',0),S('Phòng',0),S('Đến',0),S('Báo','Bật đèn'),['wipe','Dãy'],['repeat',3,[['push',0,'Dãy']]],['go',-180,-95],['send','Đèn'],['send','Ra']],
[0,['click'],S('i',1),['send','Đổi']],
[3,['click'],S('i',2),['send','Đổi']],
[4,['click'],S('i',3),['send','Đổi']],
[2,['receive','Đổi'],['either',E(I(V('i'),'Dãy'),1),[['replace',V('i'),0,'Dãy'],C('Sáng',-1),S('Báo','Đã tắt')],[['either',L(V('Sáng'),2),[['replace',V('i'),1,'Dãy'],C('Sáng',1),S('Báo','Đã bật')],[S('Báo','Hết điện')]]]],['send','Đèn']],
[0,['receive','Đèn'],['effect','brightness',M(X(60,I(1,'Dãy')),35)]],
[3,['receive','Đèn'],['effect','brightness',M(X(60,I(2,'Dãy')),35)]],
[4,['receive','Đèn'],['effect','brightness',M(X(60,I(3,'Dãy')),35)]],
[1,['click'],['if',L(V('Phòng'),3),[['either',E(I(A(1,V('Phòng')),'Dãy'),1),[C('Phòng',1),['go',A(-290,X(145,V('Phòng'))),-95],S('Báo','Đi tiếp'),['if',E(V('Phòng'),3),[S('Đến',1),['send','Ra']]]],[S('Báo','Phòng tối')]]]]],
[2,['receive','Ra'],['either',E(V('Đến'),1),[['wear','Hai'],['say','Ra an toàn']],[['wear','Một'],['say','']]]]
],
gestures:[T([H(0),H(3),H(4)],{back:2,Sáng:2,Báo:'Hết điện',list:'1,1,0',Đến:0,brightness:25,bookBrightness:25,fifthBrightness:-35}),T([H(1)],{back:2,Phòng:0,Báo:'Phòng tối',Đến:0}),T([H(0),H(3),H(1),H(1),H(0),H(4),H(1)],{back:2,Sáng:2,Phòng:3,Đến:1,list:'0,1,1',other:145,brightness:-35,bookBrightness:25,fifthBrightness:25,thirdWear:2,say:'Ra an toàn'})],
bug:s=>bad(s,r=>r[0]==='<'&&r[1]?.[1]==='Sáng'&&r[2]===2,L(V('Sáng'),3),'condition'),criteria:['Mỗi công tắc lưu trạng thái phòng riêng, sáng tối trực quan','Chặn bật thứ 3, tắt một rồi mới bật được','Cú đi theo thứ tự chỉ qua phòng sáng, tới cửa mới mở','Quá điện · ba đèn','Đổi giới hạn 2 thành 3.'],hint:'Đổi giới hạn:Cho phép chỉ bật một phòng một lúc.',printCompact:true
}
,
{
id:'S115',bg:'lop-hoc',positions:[[-115,-10],[115,-10]],sizes:[55,55],vars:['Mẫu','Thẻ'],
guide:'Bấm Đèn đổi mức mẫu 1 hoặc 2. Bấm Bạn nhỏ đổi số lựa chọn 1 hoặc 2; Bạn nhỏ báo Có hoặc Không theo mức đèn hiện tại. Đèn đổi trạng thái hiển thị thật.',
scripts:[
[0,['flag'],S('Mẫu',1),S('Thẻ',1),['wear','Một']],
[0,['click'],S('Mẫu',M(3,V('Mẫu'))),['wear',V('Mẫu')]],
[1,['click'],S('Thẻ',M(3,V('Thẻ'))),['either',E(V('Thẻ'),V('Mẫu')),[['say','Có']],[['say','Không']]]]
],
gestures:[T([H(0),H(1)],{Mẫu:2,Thẻ:2,say:'Có',wear:2}),T([H(1)],{Mẫu:1,Thẻ:2,say:'Không'}),T([H(0),H(0),H(1),H(1)],{Mẫu:1,Thẻ:1,say:'Có',wear:1})],
bug:s=>bad(s,r=>r[0]==='='&&r[1]?.[1]==='Thẻ',E(V('Thẻ'),1),'condition'),criteria:['Đèn chọn đúng 1,2 và đổi trang phục','Bạn nhỏ đổi lựa chọn độc lập qua 1,2','So hai mức hiện tại, báo đúng khi trùng','Tín hiệu · so một mức cố định','So Thẻ bằng 1 thay vì Mẫu.'],hint:'Mức thứ ba:Thử đổi mẫu và thẻ sang 3 mức.'
},
{
id:'S116',bg:'lop-hoc',positions:[[-145,-25],[75,-25],[75,-25]],sizes:[42,95,95],layers:[3,1,2],vars:['Còn'],upright:false,rotationStyle:'all around',
guide:'Bấm Đồng hồ: kim dài quay 90 độ mỗi 0,6 giây, đủ bốn mốc thì dừng. Bấm giữa lượt không mở lượt thứ hai; bấm sau khi dừng để chạy lại đủ 4 mốc. Còn là số mốc chưa quay.',
scripts:[
[0,['flag'],S('Còn',0)],
[0,['click'],['if',E(V('Còn'),0),[S('Còn',4),['send','Quay']]]],
[2,['flag'],['dir',0]],
[2,['receive','Quay'],['dir',0],['repeat',4,[['wait',.6],['turn',90],C('Còn',-1)]]]
],
gestures:[T([H(0),D(2.9)],{Còn:0,thirdDir:0}),T([H(0),D(.84)],{Còn:3,thirdDir:90}),T([H(0),D(.8),H(0),D(2.2)],{Còn:0,thirdDir:0})],
bug:s=>bad(s,r=>r[0]==='repeat'&&r[1]===4,['repeat',3,[['wait',.6],['turn',90],C('Còn',-1)]]),criteria:['Cờ xanh đặt Còn 0','Kim xoay từng góc 90 đúng thời lượng','Đủ 4 mốc và không chồng lượt','Tích tắc · thiếu mốc','Lặp 3 thay vì 4.'],hint:'Chia khác:Thử 6 mốc, mỗi góc 60 độ.'
},
{
id:'S146',bg:'ao-sen',positions:[[-180,-70],[170,-115],[-95,20],[10,-45],[115,-35]],sizes:[25,25,75,75,75],layers:[5,4,1,2,3],vars:['Lá','i','Bận','X','Y','Xa','Tổng'],hiddenVars:['i','Bận','X','Y','Xa'],lists:{Dãy:[],XL:[-95,10,115],YL:[20,-45,-35]},visibleLists:{Dãy:[325,6,145,150]},
guide:'Chọn tối đa 4 lá theo thứ tự bằng cách bấm từng lá. Rô-bốt chạy: Ếch quay về bờ, lần lượt nhảy lên các lá đã chọn; mỗi chặng tính khoảng cách thật, thời lượng bằng khoảng cách/120 giây. Bấm Ếch để xóa tuyến; đang chạy không sửa tuyến. Không cần loa.',
scripts:[
[0,['flag'],['go',-180,-70],['say','']],
[1,['flag'],S('Bận',0),S('Tổng',0),S('Lá',0),['wipe','Dãy']],
[2,['click'],['if',E(V('Bận'),0),[S('Lá',1),['send','Ghi']]]],
[3,['click'],['if',E(V('Bận'),0),[S('Lá',2),['send','Ghi']]]],
[4,['click'],['if',E(V('Bận'),0),[S('Lá',3),['send','Ghi']]]],
[1,['receive','Ghi'],['if',L(['length','Dãy'],4),[['push',V('Lá'),'Dãy']]]],
[0,['click'],['if',E(V('Bận'),0),[['wipe','Dãy'],S('Tổng',0),['go',-180,-70],['say','Mời chọn']]]],
[1,['click'],['if',and(E(V('Bận'),0),G(['length','Dãy'],0)),[S('Bận',1),['send','Nhảy'],S('Bận',0)]]],
[0,['receive','Nhảy'],['go',-180,-70],S('Tổng',0),S('i',0),['repeat',['length','Dãy'],[C('i',1),S('X',I(I(V('i'),'Dãy'),'XL')),S('Y',I(I(V('i'),'Dãy'),'YL')),S('Y',A(V('Y'),15)),S('Xa',['math','sqrt',A(X(M(V('X'),['pos']),M(V('X'),['pos'])),X(M(V('Y'),['height']),M(V('Y'),['height'])))]),C('Tổng',['round',V('Xa')]),['glide',['/',V('Xa'),120],V('X'),V('Y')]]]]
],
gestures:[T([H(4),H(1),D(3.7)],{list:'3',x:115,y:-20,Tổng:299,Bận:0}),T([H(2),H(3),H(1),D(3.4)],{list:'1,2',x:10,y:-30,Tổng:258,Bận:0}),T([H(3),H(2),H(3),H(4),H(2)],{list:'2,1,2,3'}),T([H(2),H(0)],{list:'',x:-180,y:-70,Tổng:0})],
bug:s=>bad(s,r=>r[0]==='set'&&r[1]==='X',S('X',I(V('i'),'XL'))),criteria:['Ghi tuyến tối đa 4 bằng lá được bấm, không sửa khi đang chạy','Đọc tọa độ theo từng mục; cộng khoảng cách thật và lướt theo độ xa','Chạy đúng tuyến, thử thứ tự khác, xóa tuyến khi rảnh','Đường nhảy · đọc nhầm chỉ số','Lấy XL theo i thay vì số lá trong Dãy.'],hint:'Thêm tuyến:Thêm lá thứ tư và cặp tọa độ.',printCompact:true
},
{
id:'S147',bg:'bang-lop-hoc',positions:[[-160,0],[-170,-105],[-55,-100],[55,-100],[165,-100]],sizes:[15,27,80,80,80],pen:true,vars:['Đã có','Thiếu','Chọn','Báo','i','Bận'],hiddenVars:['i','Bận'],lists:{Dãy:[],Mốc:[5,6,7]},visibleLists:{Dãy:[320,5,150,118]},
guide:'Bạn nhỏ đổi phần đường đã có 5,6 hoặc 7 đơn vị trong khung 8. Bút vẽ vạch mỗi đơn vị 35 bước. Bấm một thẻ 1/2/3 để điền; chỉ khi tổng bằng 8 mới nối vào, đủ đến đầu khung. Bấm Bạn nhỏ để thử lại, bảng ghi các lần chọn.',
scripts:[
[1,['flag'],S('Đã có',5),S('Thiếu',3),S('Báo','Chọn thẻ'),S('Chọn',0),['wipe','Dãy'],['send','Khung']],
[1,['click'],['if',E(V('Bận'),0),[S('Đã có',A(5,['mod',M(V('Đã có'),4),3])),S('Thiếu',M(8,V('Đã có'))),S('Chọn',0),S('Báo','Chọn thẻ'),['wipe','Dãy'],['send','Khung']]]],
[2,['click'],['if',E(V('Bận'),0),[S('Chọn',1),['send','Thử']]]],
[3,['click'],['if',E(V('Bận'),0),[S('Chọn',2),['send','Thử']]]],
[4,['click'],['if',E(V('Bận'),0),[S('Chọn',3),['send','Thử']]]],
[1,['receive','Thử'],['if',['not',E(V('Báo'),'Đủ')],[['push',V('Chọn'),'Dãy'],['either',E(A(V('Đã có'),V('Chọn')),8),[S('Báo','Đủ'),['send','Nối']],[['either',G(V('Chọn'),V('Thiếu')),[S('Báo','Thừa')],[S('Báo','Thiếu')]]]]]],['say',V('Báo')]],
[0,['receive','Khung'],S('Bận',1),['clear'],['up'],['go',-140,35],['width',2],['penColor','#667789'],['down'],['go',140,35],['up'],S('i',0),['repeat',9,[['go',A(-140,X(35,V('i'))),27],['down'],['go',['pos'],43],['up'],C('i',1)]],['go',-140,0],['penColor','#347ba1'],['width',6],['down'],['go',A(-140,X(35,V('Đã có'))),0],['up'],S('Bận',0)],
[0,['receive','Nối'],['penColor','#2c9a71'],['down'],['dx',X(35,V('Chọn'))],['up']]
],
gestures:[T([D(1),H(2),H(4),D(.6)],{'Đã có':5,Thiếu:3,Báo:'Đủ',list:'1,3',x:140,penLength:704}),T([D(1),H(1),D(1),H(4),H(3),D(.6)],{'Đã có':6,Thiếu:2,Báo:'Đủ',list:'3,2',x:140,penLength:704}),T([D(1),H(1),D(1),H(1),D(1),H(3),D(.5)],{'Đã có':7,Thiếu:1,Báo:'Thừa',list:'2',x:105,penLength:669}),T([D(1),H(4),H(2)],{Báo:'Đủ',list:'3',x:140})],
bug:s=>bad(s,r=>r[0]==='='&&r[1]?.[0]==='+',E(A(V('Đã có'),V('Chọn')),7),'condition'),criteria:['Tính phần thiếu 8 trừ Đã có, vẽ khung 8 đơn vị','Thẻ riêng 1/2/3, phân biệt thiếu/thừa/vừa đủ','Chỉ nối khi vừa đủ, ghi lựa chọn, không nối lần hai','Bù đoạn · tổng bằng 7','Đổi điều kiện tổng từ 8 thành 7.'],hint:'Khung dài:Thử 10 đơn vị và thẻ 4.',printCompact:true
},
{
id:'S148',bg:'lop-hoc',positions:[[0,75],[0,-40],[145,-20],[-130,-115],[130,-115]],sizes:[33,28,26,72,72],vars:['Lượt','Mốc','Đúng','Sai','Báo','Đang','Bận','Giây','Lệch','Tổng','Lớn'],hiddenVars:['Bận','Giây','Lệch','Tổng','Lớn'],lists:{Dãy:[]},visibleLists:{Dãy:[330,6,143,112]},
guide:'Nút Chạy bắt đầu một lượt, mục tiêu mốc 2 giây, biến Đang hiển thị thời gian thật. Bấm Bạn nhỏ một lần: tính độ lệch theo đồng hồ thật (làm tròn đến giây), đúng nếu lệch 0, sớm nếu âm, muộn nếu dương. Rô-bốt báo tổng sai và độ lệch lớn nhất; Nút xóa xóa kết quả. Bỏ lượt chờ nếu chưa chạy.',
scripts:[
[0,['flag'],S('Lượt',0),S('Mốc',2),S('Đúng',0),S('Sai',0),S('Báo','Chờ'),S('Bận',0),S('Đang',0),S('Tổng',0),S('Lớn',0),['wipe','Dãy']],
[3,['click'],['if',E(V('Bận'),0),[S('Bận',1),['reset'],S('Báo','Đang đợi'),['together','Chờ']]]],
[0,['receive','Chờ'],['until',E(V('Bận'),0),[S('Đang',['/',['round',X(10,['timer'])],10]),['wait',.05]]]],
[1,['click'],['if',E(V('Bận'),1),[S('Bận',0),S('Giây',['round',['timer']]),S('Lệch',M(V('Giây'),V('Mốc'))),C('Lượt',1),C('Tổng',abs(V('Lệch'))),['if',G(abs(V('Lệch')),V('Lớn')),[S('Lớn',abs(V('Lệch')))]] ,['either',E(V('Lệch'),0),[C('Đúng',1),S('Báo','Đúng')],[C('Sai',1),['either',L(V('Lệch'),0),[S('Báo','Sớm')],[S('Báo','Muộn')]]]],['push',J(J(V('Báo'),' '),V('Lệch')),'Dãy'],['say',V('Báo')]]]],
[2,['click'],['if',G(V('Lượt'),0),[['say',J(J(J('Max ',V('Lớn')),' / TB '),['/',V('Tổng'),V('Lượt')])]]]],
[4,['click'],S('Bận',0),S('Đang',0),S('Lượt',0),S('Đúng',0),S('Sai',0),S('Tổng',0),S('Lớn',0),S('Báo','Chờ'),['wipe','Dãy'],['send','Xóa']],
[1,['receive','Xóa'],['say','']],
[2,['receive','Xóa'],['say','']]
],
gestures:[T([H(3),D(.1),H(1)],{Lượt:1,Đúng:0,Sai:1,Báo:'Sớm',Lớn:2,list:'Sớm -2'}),T([H(3),D(1.8),H(1)],{Lượt:1,Đúng:1,Sai:0,Báo:'Đúng',list:'Đúng 0'}),T([H(3),D(3.05),H(1),H(1),H(2)],{Lượt:1,Đúng:0,Sai:1,Báo:'Muộn',Lớn:1,list:'Muộn 1',say:'Max 1 / TB 1'}),T([H(1),H(2)],{Lượt:0,Đúng:0,Sai:0,list:''}),T([H(3),D(.1),H(1),H(4)],{Lượt:0,Báo:'Chờ',list:''}),T([H(3),D(.8)],{Bận:1,Lượt:0,Đúng:0,Sai:0,Báo:'Đang đợi',list:''})],
bug:s=>bad(s,r=>r[0]==='set'&&r[1]==='Lệch',S('Lệch',M(V('Mốc'),V('Giây')))),criteria:['Bắt đầu bằng nút, đo đồng hồ thật; chỉ ghi một lần mỗi lượt','Làm tròn thời gian, phân loại lệch âm/0/dương','Bảng lưu độ lệch, thống kê max và trung bình, đặt lại đúng','Giờ sai · đảo phép trừ','Lấy Mốc trừ Giây thay vì Giây trừ Mốc.'],hint:'Mốc mới:Đổi mục tiêu lên 3 giây.',printCompact:true
},

{
id:'S179',bg:'san-truong',positions:[[0,-100],[-145,50],[145,50]],sizes:[10,70,70],layers:[1,3,4],pen:true,vars:['Bước'],upright:false,
guide:'Kéo Mốc trái bên trái và Mốc phải bên phải theo chiều ngang, chọn đầu trái ở bên trái và đầu phải bên phải, kéo khoảng cách đủ cho cờ. Bút vẽ dây nối hai đầu, rồi treo 4 tam giác cạnh ngang 20, ở giữa 4 phần đều nhau; hai màu đối lập xen kẽ. Cờ xanh xóa dây và đặt lại hai đầu.',
scripts:[
[0,['flag'],['up'],['clear']],
[1,['flag'],['go',-145,50]],
[2,['flag'],['go',145,50]],
[1,['click'],['until',not(['pressed']),[['x',['mx']]]],['send','Vẽ']],
[2,['click'],['until',not(['pressed']),[['x',['mx']]]],['send','Vẽ']],
[0,['receive','Vẽ'],['clear'],['go',at('x position','Mốc phải'),50],['down'],['go',at('x position','Mốc trái'),50],['up'],S('Bước',['/',M(at('x position','Mốc phải'),at('x position','Mốc trái')),4]),['dx',['/',V('Bước'),2]],['repeat',4,[['penHue','color',50],['dir',150],['down'],['repeat',3,[['move',20],['turn',120]]],['up'],['dx',V('Bước')]]]]
],
gestures:[T([D(1),{drag:[[-145,50],[-120,50],[-100,50]],startActor:1},D(1)],{other:-100,thirdX:145,Bước:61.25,lines:13,penLength:485}),T([D(1),{drag:[[145,50],[165,50],[185,50]],startActor:2},D(1)],{other:-145,thirdX:185,Bước:82.5,lines:13}),T([D(1),{drag:[[-145,50],[-170,50],[-190,50]],startActor:1},D(1)],{other:-190,thirdX:145,Bước:83.75,lines:13})],
bug:s=>bad(s,r=>r[0]==='set'&&r[1]==='Bước',S('Bước',['/',M(at('x position','Mốc phải'),at('x position','Mốc trái')),5])),criteria:['Kéo độc lập hai đầu thật, lấy tọa độ để chia','Tính bước theo khoảng cách và bốn phần','Treo bốn tam giác và đổi màu xen kẽ, đầu cuối có cùng khoảng cách','Dây cờ · chia năm','Chia khoảng cách cho 5 thay vì 4.'],hint:'Thêm cờ:Thử năm cờ và chia khoảng cách cho 5.',printCompact:true
},
{
id:'S180',bg:'duong-pho',positions:[[-100,-55],[-100,-100],[150,-110]],sizes:[12,24,80],layers:[1,4,3],pen:true,vars:['Cua','Góc','Bước','Bận'],hiddenVars:['Bận'],upright:true,
guide:'Bấm Mốc vàng chọn góc cua 45 hoặc 90 độ. Bấm Xe: Bút vẽ đường từ x=-100,y=-55, đi 6 bước bằng nhau, mỗi bước quay góc Cua/6 rồi đi 15. Xe sau đó đi chính đường đã vẽ theo 6 bước ngắn có thời gian chờ. Không chạy chồng lượt.',
scripts:[
[1,['flag'],['go',-100,-100],S('Cua',90),S('Góc',15),S('Bước',0),S('Bận',0),['clear']],
[2,['click'],['if',E(V('Bận'),0),[S('Cua',M(135,V('Cua'))),S('Góc',['/',V('Cua'),6])]]],
[1,['click'],['if',E(V('Bận'),0),[S('Bận',1),['together','Chuyến']]]],
[0,['receive','Chuyến'],['send','Vẽ'],['send','Đi'],S('Bận',0)],
[0,['receive','Vẽ'],['up'],['clear'],['go',-100,-55],['dir',90],['width',4],['down'],['repeat',6,[['turn',M(0,V('Góc'))],['move',15]]],['up']],
[1,['receive','Đi'],['go',-100,-55],['dir',90],S('Bước',0),['repeat',6,[['turn',M(0,V('Góc'))],['move',15],C('Bước',1),['wait',.15]]]]
],
gestures:[T([H(1),D(2)],{Cua:90,Góc:15,Bước:6,lines:6,penLength:90,x:-100+Array.from({length:6},(_,i)=>15*Math.cos((i+1)*Math.PI/12)).reduce((a,b)=>a+b,0),other:-100+Array.from({length:6},(_,i)=>15*Math.cos((i+1)*Math.PI/12)).reduce((a,b)=>a+b,0)}),T([H(2),H(1),D(2)],{Cua:45,Góc:7.5,Bước:6,lines:6,penLength:90,x:-100+Array.from({length:6},(_,i)=>15*Math.cos((i+1)*Math.PI/24)).reduce((a,b)=>a+b,0)}),T([H(2)],{Cua:45,Góc:7.5,Bước:0,lines:0}),T([H(1),D(.3),H(2),H(1),D(2)],{Cua:90,Góc:15,Bước:6,Bận:0,lines:6,penLength:90})],
bug:s=>bad(s,r=>r[0]==='turn'&&r[1]?.[0]==='-',['turn',-90]),criteria:['Chọn góc 45 hoặc 90, chia cho 6','Bút quay góc nhỏ mỗi bước, đúng 6 nét dài 15','Xe men từng đoạn theo cùng góc và độ dài','Khúc cua · quay 90 mỗi bước','Đổi góc nhỏ của Bút thành -90.'],hint:'Mịn hơn:Thử 12 bước dài 7,5.',printCompact:true
},
{
id:'S181',bg:'ao-sen',positions:[[0,0],[-170,-100],[-40,0],[20,0]],sizes:[8,25,60,50],layers:[1,4,3,2],pen:true,vars:['X','R','Góc'],hiddenVars:['Góc'],
guide:'Kéo Giọt nước tới tâm mới theo hàng ngang y=0 trong khoảng x=-100..100. Khi thả, Bút vẽ 3 vòng 12 đoạn chung tâm, bán kính 20,40,60. Phao nằm ở mép phải vòng ngoài. Bấm Cá vẽ lại tại tâm đã chọn.',
scripts:[
[2,['flag'],['go',-40,0],S('X',-40),['send','Vẽ']],
[2,['click'],['until',not(['pressed']),[['if',L(abs(['mx']),101),[['x',['mx']]]]]],S('X',['pos']),['send','Vẽ']],
[1,['click'],['send','Vẽ']],
[3,['receive','Vẽ'],['go',A(V('X'),60),0]],
[0,['receive','Vẽ'],['clear'],['up'],S('R',0),['width',2],['repeat',3,[C('R',20),S('Góc',0),['go',A(V('X'),V('R')),0],['down'],['repeat',12,[C('Góc',30),['go',A(V('X'),X(V('R'),['math','cos',V('Góc')])),X(V('R'),['math','sin',V('Góc')])]]],['up']]]]
],
gestures:[T([D(2),{drag:[[-40,0],[-20,0],[30,0]],startActor:2},D(2)],{X:30,R:60,lines:36,penLength:24*120*Math.sin(Math.PI/12),fourthX:90,fourthY:0,x:90,y:0}),T([D(2),{drag:[[-40,0],[-60,0],[-90,0]],startActor:2},D(2)],{X:-90,R:60,fourthX:-30,fourthY:0,lines:36}),T([D(2),H(1),D(2)],{X:-40,R:60,lines:36})],
bug:s=>bad(s,r=>r[0]==='add'&&r[1]==='R',C('R',15)),criteria:['Kéo giọt thật và lấy tâm đã thả','Ba vòng cùng tâm, bán kính tăng 20; 12 đoạn mỗi vòng','Nhấc bút khi chuyển vòng; phao trùng điểm ngoài','Sóng tròn · tăng 15','Tăng R thêm 15 thay vì 20.'],hint:'Vòng mịn:Thử 24 đoạn với góc 15 độ.',printCompact:true
},
{
id:'S188',bg:'bang-lop-hoc',positions:[[-120,80],[-180,-120],[-75,-140],[100,-70]],sizes:[9,25,85,90],layers:[1,4,3,2],pen:true,vars:['Rộng','Cao','Ô','Cột','Hàng','Số ô','i'],hiddenVars:['i'],
guide:'Góc trái trên cố định (-120,80). Kéo Mốc vàng ở góc phải dưới, trong x=0..180, y=-120..0. Bấm Thẻ ô đổi cạnh ô 40 hoặc 50. Bút vẽ lưới chỉ những ô đầy đủ, tính cột/hàng bằng phần nguyên của Rộng/Ô và Cao/Ô. Rô-bốt báo số ô.',
scripts:[
[3,['flag'],['go',100,-70],S('Ô',40),['send','Tính']],
[3,['click'],['until',not(['pressed']),[['if',and(L(abs(M(['mx'],90)),91),L(abs(A(['my'],60)),61)),[['go',['mx'],['my']]]]]],['send','Tính']],
[2,['click'],S('Ô',M(90,V('Ô'))),['send','Tính']],
[0,['receive','Tính'],S('Rộng',A(120,at('x position','Mốc vàng'))),S('Cao',M(80,at('y position','Mốc vàng'))),S('Cột',['math','floor',['/',V('Rộng'),V('Ô')]]),S('Hàng',['math','floor',['/',V('Cao'),V('Ô')]]),S('Số ô',X(V('Cột'),V('Hàng'))),['clear'],['up'],['penColor','#d8f1f9'],['width',2],S('i',0),['repeat',A(V('Cột'),1),[['go',A(-120,X(V('i'),V('Ô'))),80],['down'],['go',['pos'],M(80,X(V('Hàng'),V('Ô')))],['up'],C('i',1)]],S('i',0),['repeat',A(V('Hàng'),1),[['go',-120,M(80,X(V('i'),V('Ô')))],['down'],['go',A(-120,X(V('Cột'),V('Ô'))),['height']],['up'],C('i',1)]],['send','Báo']],
[1,['receive','Báo'],['tell',J('Ô: ',V('Số ô')),.9]]
],
gestures:[T([D(1),{drag:[[100,-70],[130,-90],[150,-100]],startActor:3},D(1)],{Rộng:270,Cao:180,Ô:40,Cột:6,Hàng:4,'Số ô':24,lines:12,penLength:2320,say:'Ô: 24'}),T([D(1),H(2),D(1)],{Rộng:220,Cao:150,Ô:50,Cột:4,Hàng:3,'Số ô':12,lines:9,penLength:1550}),T([D(1),{drag:[[100,-70],[50,-20],[0,0]],startActor:3},D(1)],{Rộng:120,Cao:80,Cột:3,Hàng:2,'Số ô':6,lines:7,penLength:680}),T([D(1),{drag:[[100,-70],[130,-90],[150,-100]],startActor:3},D(1),{drag:[[150,-100],[130,-80],[100,-70]],startActor:3},D(1)],{Rộng:220,Cao:150,Ô:40,Cột:5,Hàng:3,'Số ô':15,lines:10,penLength:1520})],
bug:s=>bad(s,r=>r[0]==='set'&&r[1]==='Cột',S('Cột',['round',['/',V('Rộng'),V('Ô')]])),criteria:['Kéo góc và tính rộng/cao theo vị trí thật','Chỉ tính phần nguyên của hai chiều, đổi cạnh ô','Hai vòng lặp vẽ đủ hàng/cột, báo diện tích ô nguyên','Lưới · làm tròn lên','Dùng làm tròn thay vì floor để tính cột.'],hint:'Lề nhỏ:Thêm phần dư chiều rộng và chiều cao.',printCompact:true
},
{
id:'S189',bg:'ao-sen',positions:[[-125,80],[-175,-100],[150,0],[155,-115]],sizes:[10,25,55,55],layers:[1,4,2,3],pen:true,vars:['Nước','i','Dài','Cao','Báo'],hiddenVars:['i','Dài','Cao'],
guide:'Kéo Phao lên/xuống trong khoảng -40..40 để chọn mặt nước. Bấm Cờ vẽ ba tầng nổi, dài lần lượt 120,90,60 ở trên mặt nước, cao 20,40,60. Bóng ở dưới đối xứng y qua mặt nước nhưng dài 90,60,30 và màu nhạt dần. Cá báo độ cao mặt nước.',
scripts:[
[2,['flag'],['go',150,0],S('Nước',0),['send','Vẽ']],
[2,['click'],['until',not(['pressed']),[['if',L(abs(['my']),41),[['go',150,['my']]]]]],S('Nước',['height']),['send','Vẽ']],
[3,['click'],['send','Vẽ']],
[0,['receive','Vẽ'],['clear'],['up'],['go',-200,V('Nước')],['width',3],['penColor','#417f9d'],['down'],['go',200,V('Nước')],['up'],S('i',0),['repeat',3,[C('i',1),S('Dài',M(150,X(30,V('i')))),S('Cao',X(20,V('i'))),['go',M(0,['/',V('Dài'),2]),A(V('Nước'),V('Cao'))],['penColor','#22694c'],['down'],['go',['/',V('Dài'),2],['height']],['up'],C('Dài',-30),['go',M(0,['/',V('Dài'),2]),M(V('Nước'),V('Cao'))],['either',E(V('i'),1),[['penColor','#508c9e']],[['either',E(V('i'),2),[['penColor','#79adb8']],[['penColor','#a4cbd2']]]]],['down'],['go',['/',V('Dài'),2],['height']],['up']]],S('Báo',J('Mặt nước ',V('Nước'))),['send','Báo']],
[1,['receive','Báo'],['say',V('Báo')]]
],
gestures:[T([D(1),{drag:[[150,0],[150,10],[150,30]],startActor:2},D(1)],{Nước:30,lines:7,penLength:850,maxY:90,minY:-30,say:'Mặt nước 30'}),T([D(1),{drag:[[150,0],[150,-20],[150,-35]],startActor:2},D(1)],{Nước:-35,lines:7,penLength:850,maxY:25,minY:-95}),T([D(1),H(3),D(1)],{Nước:0,lines:7,penLength:850,maxY:60,minY:-60})],
bug:s=>bad(s,r=>r[0]==='go'&&r[2]?.[0]==='-'&&r[2]?.[1]?.[1]==='Nước',['go',M(0,['/',V('Dài'),2]),A(V('Nước'),V('Cao'))]),criteria:['Kéo mặt nước thật, lấy y của phao','Vẽ ba tầng nổi và ba bóng đối xứng theo y, bóng ngắn hơn','Mỗi bóng có màu nhạt dần, đổi mặt nước vẫn đúng','Mặt hồ · bóng phía trên','Cộng Cao thay vì trừ Cao khi đặt bóng.'],hint:'Thêm tầng:Thử bốn tầng và giảm chiều dài 20.',printCompact:true
}

,
{
id:'S214',bg:'dong-co',positions:[[-160,-75],[155,-75],[-48,0],[0,0]],sizes:[24,24,85,70],layers:[3,4,1,2],vars:['Cánh'],
guide:'Cờ xanh tạo 3 cánh cùng bông ở trái, trên, phải. Bấm từng cánh hồng; cánh đã đếm đổi xanh, bấm lại không tăng. Đếm đủ 3; cờ xanh làm lại.',
scripts:[
[2,['flag'],S('Cánh',0),['wear','Một'],['go',-48,0],['clone','_myself_'],['go',0,46],['clone','_myself_'],['go',48,0]],
[2,['click'],['if',E(['costume','number'],1),[['wear','Hai'],C('Cánh',1)]]]
],
gestures:[T([P(-48,0,'Cánh đếm'),P(-48,0,'Cánh đếm'),P(0,46,'Cánh đếm')],{Cánh:2,petalCount:3,markedPetals:2}),T([P(48,0,'Cánh đếm')],{Cánh:1,markedPetals:1}),T([P(-48,0,'Cánh đếm'),P(0,46,'Cánh đếm'),P(48,0,'Cánh đếm')],{Cánh:3,markedPetals:3})],
bug:s=>bad(s,r=>r[0]==='add'&&r[1]==='Cánh',C('Cánh',2)),criteria:['Cờ xanh tạo ba cánh độc lập','Bấm cánh chưa đếm đổi màu và tăng 1','Bấm lại không tính; đủ 3 cánh','Đếm đôi · tăng 2','Đổi tăng Cánh 1 thành 2.'],hint:'Thêm cánh:Thử bốn cánh ở bốn vị trí.'
},
{
id:'S215',bg:'nha-ga',positions:[[-145,-30],[120,-65]],sizes:[32,100],vars:['Vé','Dư'],
guide:'Túi có 20 nghìn, mỗi vé 5 nghìn. Bấm Vé A chọn số vé đã mua từ 1 đến 4. Tính tiền còn sau khi mua thêm đúng một vé. Dư âm nghĩa là thiếu, bằng 0 là vừa đủ.',
scripts:[
[1,['flag'],S('Vé',1),S('Dư',10)],
[1,['click'],S('Vé',A(1,['mod',V('Vé'),4])),S('Dư',M(20,X(5,A(V('Vé'),1)))),['send','Báo']],
[0,['receive','Báo'],['say',J('Dư ',V('Dư'))]]
],
gestures:[T([H(1),H(1),H(1)],{Vé:4,Dư:-5,say:'Dư -5'}),T([H(1)],{Vé:2,Dư:5,say:'Dư 5'}),T([H(1),H(1)],{Vé:3,Dư:0,say:'Dư 0'}),T([H(1),H(1),H(1),H(1)],{Vé:1,Dư:10})],
bug:s=>bad(s,r=>r[0]==='set'&&r[1]==='Dư'&&Array.isArray(r[2]),S('Dư',M(20,X(5,V('Vé'))))),criteria:['Chọn số vé từ 1 đến 4','Tính số tiền của số vé cộng đúng 1','Phân biệt dư dương, vừa đủ và thiếu âm','Một vé nữa · quên cộng 1','Nhân 5 với Vé thay vì Vé+1.'],hint:'Giá khác:Thử vé 4 nghìn và túi 18 nghìn.'
},
{
id:'S216',bg:'ao-sen',positions:[[-145,-70],[145,-70],[0,-60],[0,0]],sizes:[27,28,100,100],layers:[3,4,5,1],vars:['Nước','Thiếu'],
guide:'Bình chứa 6 đơn vị. Bấm vạch nước để chọn mực 0,2,4,6. Vạch đi lên từng mức thật, Thiếu là 6 trừ lượng đang có. Khi Thiếu=0 bình đầy; bấm tiếp chọn lại 0.',
scripts:[
[2,['flag'],S('Nước',0),S('Thiếu',6),['go',0,-60]],
[2,['click'],S('Nước',['mod',A(V('Nước'),2),8]),S('Thiếu',M(6,V('Nước'))),['sety',A(-60,X(20,V('Nước')))]]
],
gestures:[T([H(2),H(2),H(2)],{Nước:6,Thiếu:0,thirdY:60}),T([H(2)],{Nước:2,Thiếu:4,thirdY:-20}),T([H(2),H(2)],{Nước:4,Thiếu:2,thirdY:20}),T([H(2),H(2),H(2),H(2)],{Nước:0,Thiếu:6,thirdY:-60})],
bug:s=>bad(s,r=>r[0]==='set'&&r[1]==='Thiếu'&&Array.isArray(r[2]),S('Thiếu',V('Nước'))),criteria:['Vạch chọn lần lượt 0,2,4,6','Tính phần thiếu bằng sức chứa trừ mực','Vạch nằm đúng độ cao, đầy khi Thiếu 0','Bình đầy · lấy lượng có','Đặt Thiếu=Nước thay vì 6-Nước.'],hint:'Bình khác:Thử sức chứa 8 và bước 2.'
},
{
id:'S239',bg:'nha-ga',positions:[[-65,30],[-155,-90],[0,-115],[150,-45]],sizes:[35,28,26,85],vars:['Giờ','Thường','Giảm','Tiền','Giá'],hiddenVars:['Giá'],lists:{Dãy:[]},visibleLists:{Dãy:[318,5,155,140]},
guide:'Vé thường 10 nghìn, giảm còn 7 nghìn từ đúng 8 giờ tới hết 10 giờ. Bấm Đồng hồ chọn 7,8,9,10,11. Bấm Vé A mua một vé, lưu giờ/giá. Rô-bốt đặt lại sổ; đếm riêng vé thường và giảm. Bạn nhỏ báo tổng tiền.',
scripts:[
[2,['flag'],S('Giờ',7),S('Thường',0),S('Giảm',0),S('Tiền',0),['wipe','Dãy']],
[2,['click'],S('Thường',0),S('Giảm',0),S('Tiền',0),['wipe','Dãy'],['send','Báo']],
[0,['click'],S('Giờ',A(7,['mod',M(V('Giờ'),6),5])),['say',J('Giờ ',V('Giờ'))]],
[3,['click'],['either',and(not(L(V('Giờ'),8)),not(G(V('Giờ'),10))),[S('Giá',7),C('Giảm',1)],[S('Giá',10),C('Thường',1)]],C('Tiền',V('Giá')),['push',J(J(V('Giờ'),' giờ / '),V('Giá')),'Dãy'],['send','Báo']],
[1,['receive','Báo'],['say',J(J('Vé ',A(V('Thường'),V('Giảm'))),J(' / Tổng ',V('Tiền')))]]
],
gestures:[T([H(0),H(3),H(0),H(0),H(3)],{Giờ:10,Thường:0,Giảm:2,Tiền:14,list:'8 giờ / 7,10 giờ / 7'}),T([H(3),H(0),H(0),H(0),H(0),H(3)],{Giờ:11,Thường:2,Giảm:0,Tiền:20,list:'7 giờ / 10,11 giờ / 10'}),T([H(0),H(0),H(3),H(3),H(3)],{Giờ:9,Giảm:3,Thường:0,Tiền:21,list:'9 giờ / 7,9 giờ / 7,9 giờ / 7'}),T([H(3),H(2)],{Thường:0,Giảm:0,Tiền:0,list:''})],
bug:s=>bad(s,r=>r[0]==='not'&&r[1]?.[0]==='<'&&r[1]?.[1]?.[1]==='Giờ',G(V('Giờ'),8),'condition'),criteria:['Chọn 7–11, nhận cả mốc 8 và 10','Tính giá theo khoảng đóng, cộng từng vé thật','Đếm riêng thường/giảm, sổ ghi giờ và giá, đặt lại','Giờ ưu đãi · loại mốc 8','So Giờ lớn hơn 8 thay vì không nhỏ hơn 8.'],hint:'Khoảng mới:Thử ưu đãi 9 tới hết 12 giờ.',printCompact:true
},
{
id:'S247',bg:'nha-ga',positions:[[-150,5],[-165,-125],[160,-125],[100,-20],[0,-125]],sizes:[29,27,26,64,75],layers:[3,4,5,1,6],vars:['Cỡ','Trống','Xe','i','Tổ','Hàng','Bận'],hiddenVars:['i','Tổ','Hàng','Bận'],lists:{Dãy:[],ToL:[3,4,2,5,3]},visibleLists:{Dãy:[295,5,178,150]},
guide:'Các tổ đến theo thứ tự 3,4,2,5,3 bạn. Bấm Thẻ cỡ xe chọn 6, 8, 10 chỗ. Bấm Bạn nhỏ xếp lần lượt: nếu tổ kế không đủ chỗ thì xe hiện tại rời trạm, mở xe mới; không tách tổ, không đổi thứ tự. Dãy ghi số bạn từng tổ / chỗ trống. Rô-bốt xóa lượt khi không chạy.',
scripts:[
[2,['flag'],S('Cỡ',6),S('Trống',6),S('Xe',0),S('Bận',0),['wipe','Dãy']],
[4,['click'],['if',E(V('Bận'),0),[S('Cỡ',A(6,['mod',M(V('Cỡ'),4),6])),S('Trống',V('Cỡ'))]]],
[2,['click'],['if',E(V('Bận'),0),[S('Xe',0),S('Trống',V('Cỡ')),['wipe','Dãy'],['send','Mới']]]],
[1,['receive','Mới'],['say','']],
[1,['click'],['if',E(V('Bận'),0),[S('Bận',1),['together','Xếp']]]],
[1,['receive','Xếp'],['wipe','Dãy'],S('Xe',0),S('Trống',V('Cỡ')),S('Hàng',''),S('i',0),['repeat',5,[C('i',1),S('Tổ',I(V('i'),'ToL')),['if',G(V('Tổ'),V('Trống')),[['send','Rời'],S('Trống',V('Cỡ')),S('Hàng','')]],['either',E(V('Hàng'),''),[S('Hàng',V('Tổ'))],[S('Hàng',J(J(V('Hàng'),'+'),V('Tổ')))]],C('Trống',M(0,V('Tổ'))),['wait',.12]]],['send','Rời'],S('Bận',0),['say',J('Xe ',V('Xe'))]],
[0,['receive','Rời'],C('Xe',1),['push',J(J(V('Hàng'),' / '),V('Trống')),'Dãy'],['go',-150,5],['glide',.45,90,5],['glide',.25,165,5],['go',-150,5]]
],
gestures:[T([H(1),D(4.8)],{Cỡ:6,Xe:4,Trống:3,Bận:0,list:'3 / 3,4+2 / 0,5 / 1,3 / 3',say:'Xe 4'}),T([H(4),H(1),D(4.2)],{Cỡ:8,Xe:3,Trống:5,list:'3+4 / 1,2+5 / 1,3 / 5'}),T([H(4),H(4),H(1),D(3.5)],{Cỡ:10,Xe:2,Trống:2,list:'3+4+2 / 1,5+3 / 2'}),T([H(1),D(4.8),H(2)],{Xe:0,Trống:6,list:''})],
bug:s=>bad(s,r=>r[0]==='>'&&r[1]?.[1]==='Tổ',not(L(V('Tổ'),V('Trống'))),'condition'),criteria:['Chọn cỡ xe và đọc tổ đúng thứ tự','Chỉ mở xe mới khi tổ kế lớn hơn chỗ trống; không tách tổ','Xe lướt rời trạm thật, sổ đủ mỗi xe và chỗ trống','Giữ nhóm · mở xe khi vừa khít','Dùng không nhỏ hơn thay vì lớn hơn.'],hint:'Đoàn khác:Thử dãy 2,3,4,2 và cỡ 6.',printCompact:true
},
{
id:'S271',bg:'san-truong',positions:[[-150,-50],[-55,-115],[140,-45]],sizes:[26,26,85],layers:[4,3,1],vars:['i','Tên','Mới','Đến'],hiddenVars:['i','Đến'],lists:{Dãy:[],TênL:['An','Bình','Chi']},visibleLists:{Dãy:[325,5,145,114]},
guide:'Bấm Bạn đồng hành để đổi tên An, Bình, Chi. Bấm Bạn nhỏ cho bạn bước vào cổng. Chỉ lần đầu thấy tên thì thêm vào Dãy, tăng Mới, chào Xin chào. Gặp lại báo Gặp lại. Cờ xanh bắt đầu ngày mới.',
scripts:[
[0,['flag'],S('i',1),S('Tên','An'),S('Mới',0),['wipe','Dãy'],['go',-150,-50]],
[1,['click'],S('i',A(1,['mod',V('i'),3])),S('Tên',I(V('i'),'TênL'))],
[0,['click'],S('Đến',V('Tên')),['go',-150,-50],['glide',.6,100,-50],['either',['contains',V('Đến'),'Dãy'],[['say','Gặp lại']],[['push',V('Đến'),'Dãy'],C('Mới',1),['say','Xin chào']]]]
],
gestures:[T([H(0),D(1),H(0),D(1)],{Tên:'An',Mới:1,list:'An',say:'Gặp lại',x:100}),T([H(1),H(0),D(1)],{Tên:'Bình',Mới:1,list:'Bình',say:'Xin chào'}),T([H(0),D(1),H(1),H(0),D(1),H(1),H(0),D(1)],{Tên:'Chi',Mới:3,list:'An,Bình,Chi'}),T([H(0),D(.1),H(1),D(1)],{Tên:'Bình',Đến:'An',Mới:1,list:'An'})],
bug:s=>bad(s,r=>r[0]==='contains',not(['contains',V('Đến'),'Dãy']),'condition'),criteria:['Đổi tên và bước vào cổng thật','Kiểm tên có trong danh sách ngày hôm nay','Chỉ thêm tên mới, gặp lại không tăng','Đón bạn · đảo điều kiện','Phủ định kiểm tên đã có.'],hint:'Ngày mới:Thêm tên thứ tư và thử chào lại.',printCompact:true
},
{
id:'S272',bg:'ben-cang',positions:[[-160,-105],[0,-20],[135,-20],[75,-20]],sizes:[25,75,70,75],layers:[4,2,1,5],upright:false,rotationStyle:'all around',vars:['Bên','Hướng'],
guide:'Phao luôn ở phía đông của thuyền. Bấm Thuyền hướng để xoay mũi 90 độ lần lượt Đông, Nam, Tây, Bắc. Phao ở trước/sau hoặc bên trái/phải tùy hướng đang nhìn; Cá báo vị trí tương đối.',
scripts:[
[1,['flag'],['dir',0],S('Hướng',0),S('Bên','Phải')],
[1,['click'],['turn',90],S('Hướng',['heading']),['either',E(V('Hướng'),90),[S('Bên','Trước')],[['either',E(V('Hướng'),-90),[S('Bên','Sau')],[['either',E(V('Hướng'),180),[S('Bên','Trái')],[S('Bên','Phải')]]]]]],['send','Báo']],
[0,['receive','Báo'],['say',V('Bên')]],
[3,['flag'],['toward','Phao']],
[3,['receive','Báo'],['toward','Phao']]
],
gestures:[T([H(1),H(1)],{Hướng:180,Bên:'Trái',otherDir:180,say:'Trái',fourthDir:90}),T([H(1)],{Hướng:90,Bên:'Trước',otherDir:90}),T([H(1),H(1),H(1)],{Hướng:-90,Bên:'Sau',otherDir:-90}),T([H(1),H(1),H(1),H(1)],{Hướng:0,Bên:'Phải',otherDir:0})],
bug:s=>bad(s,r=>r[0]==='set'&&r[1]==='Bên'&&r[2]==='Trái',S('Bên','Phải')),criteria:['Thuyền xoay từng góc 90 thật','Xác định trước, sau, trái, phải theo hướng hiện tại','Phao và mũi tên luôn chỉ về đông; cá báo đúng quan hệ tương đối','Phao bên nào · đảo mạn','Hướng Nam báo Phải thay vì Trái.'],hint:'Đổi vị trí:Đặt phao ở phía tây và đổi các kết luận.'
},
{
id:'S273',bg:'san-truong',positions:[[-160,-100],[150,-100],[0,-20],[0,-118.75]],sizes:[26,26,75,84],layers:[3,4,5,1],vars:['Cao','Nảy','Cuối','H'],hiddenVars:['H'],
guide:'Bấm Thỏ chọn độ cao thả 80 hoặc 120 cho lượt kế. Bấm Bóng để đưa lên độ cao đó, rồi thả xuống vạch đất (tâm bóng y=-100), mỗi lần nảy có độ cao bằng nửa lần trước. Bấm lại khởi động lượt mới. Dừng trước lần nảy thấp hơn 10; Nảy đếm lần còn nhìn thấy, Cuối lưu độ cao lần nảy gần nhất.',
scripts:[
[2,['flag'],S('Cao',80),S('Nảy',0),S('Cuối',0),['go',0,-20]],
[1,['click'],S('Cao',M(200,V('Cao')))],
[2,['click'],['go',0,A(-100,V('Cao'))],S('Nảy',0),S('Cuối',0),S('H',['/',V('Cao'),2]),['glide',.3,0,-100],['until',L(V('H'),10),[['glide',.25,0,A(-100,V('H'))],['glide',.25,0,-100],C('Nảy',1),S('Cuối',V('H')),S('H',['/',V('H'),2])]]]
],
gestures:[T([H(2),D(2.5)],{Cao:80,Nảy:3,Cuối:10,H:5,thirdY:-100}),T([H(1),H(2),D(2.5)],{Cao:120,Nảy:3,Cuối:15,H:7.5,thirdY:-100}),T([H(1)],{Cao:120,Nảy:0,Cuối:0,thirdY:-20}),T([H(2),{waitVar:{Nảy:1}}],{Cao:80,Nảy:1,Cuối:40,H:20})],
bug:s=>bad(s,r=>r[0]==='set'&&r[1]==='H'&&r[2]?.[1]?.[1]==='H',S('H',['/',V('H'),3])),criteria:['Chọn độ cao thả và đưa bóng lên đúng nơi','Bóng lướt lên/xuống, mỗi độ cao giảm một nửa','Dừng dưới 10, đếm và lưu độ cao lần nảy cuối thấy được','Bật thấp dần · chia ba','Chia H cho 3 thay vì 2.'],hint:'Ngưỡng khác:Thử ngưỡng nhìn thấy là 15.',printCompact:true
},
{
id:'S296',bg:'duoi-bien',positions:[[-100,0],[-175,-115],[185,0],[-165,50],[-155,-50]],sizes:[23,25,65,45,45],layers:[5,4,1,2,3],vars:['Đàn','Lượt','Báo','A','B','Bận'],hiddenVars:['A','B','Bận'],
guide:'Kéo Cá đầu đàn tới vị trí trong sân. Khi thả, hai cá theo thực hiện 4 nhịp. Nếu hai cá sát dưới 30 thì cùng quay ra xa nhau; nếu cách đầu đàn hơn 55 thì đuổi về 25 bước; vừa đủ thì giữ. Khi đầu đàn cách Phao không quá 30, Rùa đếm cả đầu đàn và cá theo cách đầu đàn không quá 55. Cờ xanh đặt lại.',
scripts:[
[0,['flag'],['go',-100,0],S('Đàn',0),S('Lượt',0),S('Báo','Chưa tới'),S('Bận',0)],
[3,['flag'],['go',-165,50]],
[4,['flag'],['go',-155,-50]],
[0,['click'],['if',E(V('Bận'),0),[S('Bận',1),['until',not(['pressed']),[['if',and(L(abs(['mx']),201),L(abs(['my']),121)),[['go',['mx'],['my']]]]]],S('Lượt',0),['repeat',4,[['send','Đo'],['send','Theo'],C('Lượt',1),['wait',.15]]],['send','Đếm'],S('Bận',0)]]],
[3,['receive','Đo'],S('A',['distance','Cá theo B'])],
[4,['receive','Đo'],S('B',['distance','Cá theo A'])],
[3,['receive','Theo'],['either',L(V('A'),30),[['toward','Cá theo B'],['turn',180],['move',15]],[['if',G(['distance','Cá'],55),[['toward','Cá'],['move',25]]]]]],
[4,['receive','Theo'],['either',L(V('B'),30),[['toward','Cá theo A'],['turn',180],['move',15]],[['if',G(['distance','Cá'],55),[['toward','Cá'],['move',25]]]]]],
[1,['receive','Đếm'],S('Đàn',0),['send','Kết'],['say',J(V('Báo'),J(' / ',V('Đàn')))]],
[0,['receive','Kết'],['either',not(G(['distance','Phao'],30)),[S('Đàn',1),['if',not(G(['distance','Cá theo A'],55)),[C('Đàn',1)]],['if',not(G(['distance','Cá theo B'],55)),[C('Đàn',1)]],S('Báo','Tới phao')],[S('Báo','Chưa tới')]]]
],
gestures:[T([{drag:[[-100,0],[-40,0],[0,0]],startActor:0},D(1.8)],{Lượt:4,Đàn:0,Báo:'Chưa tới',x:0,Bận:0,fourthX:-69.29755955665264}),T([{drag:[[-100,0],[100,0],[180,0]],startActor:0},D(1.8)],{Lượt:4,Đàn:1,Báo:'Tới phao',x:180}),T([{drag:[[-100,0],[-120,0],[-145,0]],startActor:0},D(1.8)],{Lượt:4,Đàn:0,Báo:'Chưa tới',x:-145}),T([{drag:[[-100,0],[-40,0],[0,0]],startActor:0},D(1.8),{drag:[[0,0],[8,0],[0,0]],startActor:0},D(1.8)],{Lượt:4,Đàn:0,Báo:'Chưa tới',x:0,awayMoves:2}),T([{drag:[[-100,0],[-40,0],[0,0]],startActor:0},D(1.8),{drag:[[0,0],[40,0],[80,0]],startActor:0},D(1.8),{drag:[[80,0],[130,0],[180,0]],startActor:0},D(1.8),{drag:[[180,0],[170,0],[180,0]],startActor:0},D(1.8)],{Lượt:4,Đàn:2,Báo:'Tới phao',x:180}),T([{drag:[[-100,0],[100,0],[155,0]],startActor:0},D(1.8)],{Lượt:4,Đàn:1,Báo:'Tới phao',x:155}),T([{drag:[[-100,0],[100,0],[154,0]],startActor:0},D(1.8)],{Lượt:4,Đàn:0,Báo:'Chưa tới',x:154}),T([{drag:[[-100,0],[-40,0],[0,0]],startActor:0},D(1.8),{drag:[[0,0],[40,0],[80,0]],startActor:0},D(1.8),{drag:[[80,0],[130,0],[180,0]],startActor:0},D(1.8),{drag:[[180,0],[170,0],[180,0]],startActor:0},D(1.8),{drag:[[180,0],[170,0],[180,0]],startActor:0},D(1.8)],{Lượt:4,Đàn:3,Báo:'Tới phao',x:180})],
bug:s=>bad(s,r=>r[0]==='move'&&r[1]===25,['move',5]),criteria:['Kéo đầu đàn thật, mỗi lần thả thực hiện bốn nhịp','Cá quá xa đuổi 25; cá quá sát tách 15; còn lại giữ','Khi tới phao đếm đúng cá đầu và cá theo trong bán kính 55','Giữ đàn · đuổi quá ngắn','Đổi cá theo A bước 25 thành 5.'],hint:'Thử đàn lớn:Thêm cá C và kiểm khoảng cách tới hai bạn.',printCompact:true
},
{
id:'S297',bg:'san-truong',positions:[[-170,-132],[165,-132],[-150,90],[0,0],[0,-130]],sizes:[26,26,12,65,66],layers:[3,4,1,5,6],pen:true,vars:['Chạm cuối','Lượt','Biên','Ra','Số','Báo'],hiddenVars:['Ra'],varPositions:{'Chạm cuối':[6,6],Lượt:[160,6],Biên:[285,6],Số:[6,34],Báo:[160,34]},
guide:'Sân giới hạn x=-150..150, y=-90..90. Bấm Bạn nhỏ (1) hoặc Thỏ (2) để chọn người chạm cuối. Kéo Bóng thật: nếu tâm vượt một biên, ghi biên đầu tiên (nếu cùng lúc ở góc thì ưu tiên biên trái/phải), chặn kéo tiếp và giao lượt cho người kia. Khi thả, bóng về điểm x -120 hoặc 120, y=-65 của lượt mới. Nếu thả trong sân, giữ bóng. Nút Xóa đặt lại.',
scripts:[
[2,['flag'],['send','Sân']],
[3,['flag'],S('Chạm cuối',1),S('Lượt',1),S('Biên','Trong'),S('Ra',0),S('Số',0),S('Báo','Chọn người'),['go',0,0]],
[0,['click'],S('Chạm cuối',1),S('Báo','Bạn chạm')],
[1,['click'],S('Chạm cuối',2),S('Báo','Thỏ chạm')],
[4,['click'],['send','Mới']],
[3,['receive','Mới'],S('Chạm cuối',1),S('Lượt',1),S('Biên','Trong'),S('Ra',0),S('Số',0),S('Báo','Chọn người'),['go',0,0]],
[2,['receive','Sân'],['clear'],['up'],['go',-150,90],['penColor','#f4f9e7'],['width',3],['down'],['go',150,90],['go',150,-90],['go',-150,-90],['go',-150,90],['up']],
[3,['click'],S('Ra',0),S('Biên','Trong'),['until',not(['pressed']),[['if',E(V('Ra'),0),[['go',['mx'],['my']],['either',G(['pos'],150),[S('Biên','Phải'),S('Ra',1)],[['either',L(['pos'],-150),[S('Biên','Trái'),S('Ra',1)],[['either',G(['height'],90),[S('Biên','Trên'),S('Ra',1)],[['if',L(['height'],-90),[S('Biên','Dưới'),S('Ra',1)]]]]]]]]]]]],['if',E(V('Ra'),1),[S('Lượt',M(3,V('Chạm cuối'))),C('Số',1),['either',E(V('Lượt'),1),[['go',-120,-65],S('Báo','Bạn nhận')],[['go',120,-65],S('Báo','Thỏ nhận')]]]],['say',V('Biên')]]
],
gestures:[T([{drag:[[0,0],[100,20],[175,20],[190,110]],startActor:3}],{'Chạm cuối':1,Lượt:2,Biên:'Phải',Ra:1,Số:1,fourthX:120,fourthY:-65,Báo:'Thỏ nhận'}),T([H(1),{drag:[[0,0],[0,60],[0,115]],startActor:3}],{'Chạm cuối':2,Lượt:1,Biên:'Trên',Số:1,fourthX:-120,fourthY:-65,Báo:'Bạn nhận'}),T([{drag:[[0,0],[-100,-40],[-150,-90]],startActor:3}],{Lượt:1,Biên:'Trong',Ra:0,Số:0,fourthX:-150,fourthY:-90}),T([H(1),{drag:[[0,0],[-100,0],[-180,0]],startActor:3},H(4)],{Lượt:1,Biên:'Trong',Số:0,fourthX:0,fourthY:0}),T([{drag:[[0,0],[30,-60],[30,-115]],startActor:3}],{Lượt:2,Biên:'Dưới',Số:1,fourthX:120,fourthY:-65}),T([H(1),{drag:[[0,0],[-100,0],[-180,0]],startActor:3}],{Lượt:1,Biên:'Trái',Số:1,fourthX:-120,fourthY:-65}),T([{drag:[[0,0],[150,90],[175,115]],startActor:3}],{Lượt:2,Biên:'Phải',Số:1,fourthX:120,fourthY:-65})],
bug:s=>bad(s,r=>r[0]==='set'&&r[1]==='Lượt'&&Array.isArray(r[2]),S('Lượt',V('Chạm cuối'))),criteria:['Xét tâm bóng, kéo thật, giữ bóng trong hoặc trên vạch','Ghi biên đầu vượt, không ghi đè nếu chuột tiếp tục đi','Giao lượt đối thủ, về đúng điểm, đếm một lần và đặt lại','Bóng ngoài sân · trao người chạm cuối','Đặt Lượt=Chạm cuối thay vì 3-Chạm cuối.'],hint:'Sân khác:Thử biên ngang ±170 và dọc ±100.',printCompact:true
},
{
id:'S315',bg:'lop-hoc',positions:[[-160,-110],[160,-110],[0,0]],sizes:[25,25,100],vars:['Chuỗi'],
guide:'Bấm vào số bé hơn trên bộ thẻ 2 và 7. Hai thẻ đổi chỗ sau mỗi lần đúng, Chuỗi tăng 1. Chọn nhầm thì bộ thẻ biến mất, giữ chuỗi tới cờ xanh.',
scripts:[
[2,['flag'],S('Chuỗi',0),['wear','Một'],['show']],
[2,['click'],['either',E(L(['mx'],0),E(['costume','number'],1)),[C('Chuỗi',1),['nextCostume']],[['hide']]]]
],
gestures:[T([P(-75,0,'Bộ thẻ'),P(75,0,'Bộ thẻ')],{Chuỗi:2,thirdWear:1}),T([P(-75,0,'Bộ thẻ')],{Chuỗi:1,thirdWear:2}),T([P(75,0,'Bộ thẻ')],{Chuỗi:0,thirdWear:1,thirdVisible:0}),T([P(-75,0,'Bộ thẻ'),P(-75,0,'Bộ thẻ')],{Chuỗi:1,thirdWear:2,thirdVisible:0})],
bug:s=>bad(s,r=>r[0]==='add'&&r[1]==='Chuỗi',C('Chuỗi',2)),criteria:['Chọn đúng số bé trên hai vùng bấm','Đổi vị trí thật sau lần đúng','Nhầm lần đầu dừng chuỗi cho tới cờ xanh','Chuỗi số bé · cộng đôi','Đổi tăng Chuỗi từ 1 thành 2.'],hint:'Thử số mới:Đổi hai mặt thẻ thành 4 và 8.'
},
{
id:'S316',bg:'duong-pho',positions:[[-175,-110],[170,-100],[-110,10],[110,10]],sizes:[25,22,50,75],vars:[],
guide:'Kéo Lá thư tới khe hòm có tâm (110,10). Khi thả, khoảng cách từ tâm thư tới khe nhỏ hơn 25 là đúng. Chim sẻ mang xác nhận. Thả lệch thì thư trở về chỗ cũ.',
scripts:[
[2,['flag'],['go',-110,10]],
[2,['click'],['until',not(['pressed']),[['goMouse','_mouse_']]],['either',L(['distance','Hòm'],25),[['go',110,10],['send','Đúng']],[['go',-110,10]]]],
[1,['receive','Đúng'],['tell','Đã gửi',1]]
],
gestures:[T([{drag:[[-110,10],[0,10],[88,10]],startActor:2}],{thirdX:110,thirdY:10,say:'Đã gửi'}),T([{drag:[[-110,10],[0,10],[110,50]],startActor:2}],{thirdX:-110,thirdY:10}),T([{drag:[[-110,10],[40,10],[85,10]],startActor:2}],{thirdX:-110}),T([{drag:[[-110,10],[40,10],[86,10]],startActor:2}],{thirdX:110})],
bug:s=>bad(s,r=>r[0]==='<'&&r[2]===25,['<',['distance','Hòm'],8]),criteria:['Kéo thư theo chuột thật','Thả trong vùng khe mới xác nhận','Thả ngoài quay về và không tính gửi','Khe quá nhỏ · khoảng 8','Đổi điều kiện khoảng cách <25 thành <8.'],hint:'Khe khác:Đặt tâm hòm tại x=150 và sửa vị trí lá thư.'
},
{
id:'S331',bg:'lop-hoc',positions:[[-180,-120],[180,-112],[-125,0],[0,0],[125,0]],sizes:[25,25,65,65,65],vars:['Chia','Đầu','Thiếu','Cặp','Báo','Bạn'],hiddenVars:['Bạn'],
guide:'Bấm Cáo chọn số chia 2, 3 hoặc 4. Bấm thẻ 4 làm gốc, rồi chọn thẻ 7 hoặc 10: nếu phần dư bằng nhau, Cặp=1. Màn hình hiện phần dư gốc và Thiếu=1 nếu chưa có bạn. Đổi số chia đặt lại.',
scripts:[
[0,['flag'],S('Chia',2),S('Đầu',0),S('Thiếu',0),S('Cặp',0),S('Báo','Chọn 4')],
[1,['click'],S('Chia',A(2,['mod',M(V('Chia'),1),3])),S('Đầu',0),S('Thiếu',0),S('Cặp',0),S('Báo','Chọn 4')],
[2,['click'],S('Đầu',['mod',4,V('Chia')]),S('Thiếu',1),S('Cặp',0),S('Báo','Tìm bạn')],
[3,['click'],S('Bạn',7),['send','So']],
[4,['click'],S('Bạn',10),['send','So']],
[0,['receive','So'],['if',E(V('Thiếu'),1),[['either',E(['mod',V('Bạn'),V('Chia')],V('Đầu')),[S('Thiếu',0),S('Cặp',1),S('Báo','Cùng dư')],[S('Báo','Khác dư')]]]]]
],
gestures:[T([H(2),H(3),H(4)],{Chia:2,Đầu:0,Thiếu:0,Cặp:1,Báo:'Cùng dư'}),T([H(1),H(2),H(3)],{Chia:3,Đầu:1,Thiếu:0,Cặp:1}),T([H(1),H(1),H(2),H(4)],{Chia:4,Đầu:0,Thiếu:1,Cặp:0,Báo:'Khác dư'}),T([H(4)],{Cặp:0,Thiếu:0,Báo:'Chọn 4'}),T([H(2),H(4),H(1)],{Chia:3,Cặp:0,Thiếu:0})],
bug:s=>bad(s,r=>r[0]==='='&&r[1]?.[0]==='mod',E(V('Bạn'),4)),criteria:['Chọn số chia rồi xác lập phần dư của 4','So phần dư chứ không so giá trị','Chọn đúng hết thiếu, chọn sai không mất lượt ghép, đổi chia reset','Không thể ghép · so số gốc','So Bạn=4 thay cho phần dư.'],hint:'Thử thẻ mới:Thêm thẻ 16 để luyện chia 4.'
},
{
id:'S332',bg:'duong-pho',positions:[[-175,-120],[175,-120],[-165,0],[-60,75],[60,75],[165,75]],sizes:[25,25,45,75,75,75],vars:['Mã','Địa chỉ','Đến','Đích'],hiddenVars:['Đích','Mã'],lists:{Mẫu:['12 Hoa','12 Sông','14 Hoa']},
guide:'Bấm Bạn nhỏ đổi thư 12 Hoa, 12 Sông, 14 Hoa. Kéo Lá thư tới đúng hòm. Phải khớp cả số nhà và tên phố trong địa chỉ hiển thị; nếu sai thì thư về nguồn. Chim sẻ báo biên nhận, thư biến mất; bấm Bạn nhỏ để lấy thư tiếp.',
scripts:[
[0,['flag'],S('Mã',1),S('Đến',0),['send','Chọn']],
[0,['click'],S('Mã',A(1,['mod',V('Mã'),3])),['send','Chọn']],
[2,['receive','Chọn'],S('Địa chỉ',I(V('Mã'),'Mẫu')),['go',-165,0],['show']],
[2,['click'],['until',not(['pressed']),[['go',['mx'],['my']]]],S('Đích','Ngoài'),['if',L(['distance','Hòm Hoa'],30),[S('Đích','12 Hoa')]],['if',L(['distance','Hòm Sông'],30),[S('Đích','12 Sông')]],['if',L(['distance','Hòm Hoa B'],30),[S('Đích','14 Hoa')]],['either',E(V('Đích'),V('Địa chỉ')),[C('Đến',1),['hide'],['send','Báo']],[['go',-165,0]]]],
[1,['receive','Báo'],['say',J('Đã gửi ',V('Địa chỉ'))]]
],
gestures:[T([{drag:[[-165,0],[0,30],[60,75]],startActor:2}],{ 'Địa chỉ':'12 Hoa',Đến:0,thirdX:-165}),T([{drag:[[-165,0],[-110,30],[-60,75]],startActor:2}],{'Địa chỉ':'12 Hoa',Đến:1,thirdX:-60,say:'Đã gửi 12 Hoa'}),T([H(0),{drag:[[-165,0],[0,30],[60,75]],startActor:2}],{'Địa chỉ':'12 Sông',Đến:1,say:'Đã gửi 12 Sông'}),T([H(0),H(0),{drag:[[-165,0],[70,40],[165,75]],startActor:2}],{'Địa chỉ':'14 Hoa',Đến:1,say:'Đã gửi 14 Hoa'}),T([H(0),H(0),{drag:[[-165,0],[-100,40],[-60,75]],startActor:2}],{Đến:0,thirdX:-165})],
bug:s=>bad(s,r=>r[0]==='='&&r[1]?.[1]==='Đích',E(['letter',2,V('Đích')],['letter',2,V('Địa chỉ')])),criteria:['Kéo thực tới ba hòm','So toàn địa chỉ gồm số và phố','Biên nhận đúng; gửi sai quay lại','Trùng số khác phố · thiếu khóa phố','Chỉ so chữ số thứ hai của địa chỉ thay cho cả chuỗi.'],hint:'Địa chỉ mới:Thêm hòm 14 Sông, điều chỉnh danh sách lựa chọn.',printCompact:true
},
{
id:'S333',bg:'bien-dao',positions:[[-175,0],[170,-115],[0,75],[0,-75]],sizes:[9,25,20,20],vars:['Rộng','Hẹp nhất','Qua','Đoạn','Vướng'],hiddenVars:['Đoạn','Vướng'],lists:{Mẫu:[150,100,60]},
guide:'Bấm Cá đổi bề rộng giữa hai phao 150,100,60. Kéo Thuyền qua luồng. Khi kéo, tâm thuyền phải cách hai bờ ít nhất 12. Qua bên phải không vướng thì tính lượt và ghi đoạn hẹp nhất đã qua; sau lượt về đầu.',
scripts:[
[1,['flag'],S('Đoạn',1),S('Hẹp nhất',150),S('Qua',0),['send','Luồng']],
[1,['click'],S('Đoạn',A(1,['mod',V('Đoạn'),3])),['send','Luồng']],
[2,['receive','Luồng'],S('Rộng',I(V('Đoạn'),'Mẫu')),['go',0,['/',V('Rộng'),2]]],
[3,['receive','Luồng'],['go',0,['/',M(0,I(V('Đoạn'),'Mẫu')),2]]],
[0,['click'],S('Vướng',0),['until',not(['pressed']),[['go',['mx'],['my']],['if',G(abs(['height']),M(['/',V('Rộng'),2],12)),[S('Vướng',1)]]]],['if',and(E(V('Vướng'),0),G(['pos'],30)),[C('Qua',1),['if',L(V('Rộng'),V('Hẹp nhất')),[S('Hẹp nhất',V('Rộng'))]]]],['go',-175,0]]
],
gestures:[T([H(1),H(1),{drag:[[-175,0],[-80,8],[0,10],[110,10]],startActor:0}],{Rộng:60,Qua:1,'Hẹp nhất':60,Vướng:0,x:-175,thirdY:30}),T([H(1),H(1),{drag:[[-175,0],[-80,20],[0,25],[110,10]],startActor:0}],{Rộng:60,Qua:0,Vướng:1}),T([{drag:[[-175,0],[-80,25],[0,35],[110,30]],startActor:0}],{Rộng:150,Qua:1,'Hẹp nhất':150}),T([H(1),{drag:[[-175,0],[-80,0],[0,0],[110,0]],startActor:0},H(1),{drag:[[-175,0],[-80,0],[0,0],[110,0]],startActor:0}],{Qua:2,'Hẹp nhất':60})],
bug:s=>bad(s,r=>r[0]==='set'&&r[1]==='Hẹp nhất'&&Array.isArray(r[2]),S('Hẹp nhất',150)),criteria:['Hai phao đổi vị trí thật','Kéo thuyền qua giữa giữ khoảng cách an toàn','Vướng không tính; lưu đoạn hẹp nhất','Không lưu đoạn hẹp · luôn 150','Đặt Hẹp nhất thành 150 thay cho Rộng.'],hint:'Luồng mới:Thử thêm độ rộng 80.',printCompact:true
},
{
id:'S374',bg:'lop-hoc',positions:[[-175,-120],[165,-115],[-115,10],[0,10],[115,10]],sizes:[25,25,75,75,75],vars:['A','B','C','Đều'],
guide:'Ba ô bắt đầu đỏ, xanh, xanh. Bấm ô A đảo màu A và B. Bấm ô C đảo B và C. Ô B chỉ hiển thị. Khi ba ô cùng màu, Đều=1. Cờ xanh đặt lại.',
scripts:[
[0,['flag'],S('A',1),S('B',2),S('C',2),['send','Hiện']],
[2,['click'],S('A',M(3,V('A'))),S('B',M(3,V('B'))),['send','Hiện']],
[4,['click'],S('B',M(3,V('B'))),S('C',M(3,V('C'))),['send','Hiện']],
[2,['receive','Hiện'],['wear',V('A')]],
[3,['receive','Hiện'],['wear',V('B')]],
[4,['receive','Hiện'],['wear',V('C')]],
[1,['receive','Hiện'],S('Đều',X(E(V('A'),V('B')),E(V('B'),V('C'))))]
],
gestures:[T([H(4)],{A:1,B:1,C:1,Đều:1,thirdWear:1,fourthWear:1,fifthWear:1}),T([H(2)],{A:2,B:1,C:2,Đều:0,thirdWear:2,fourthWear:1,fifthWear:2}),T([H(2),H(2),H(4)],{A:1,B:1,C:1,Đều:1}),T([H(4),H(2)],{A:2,B:2,C:1,Đều:0})],
bug:s=>bad(s,r=>r[0]==='set'&&r[1]==='C'&&Array.isArray(r[2]),S('C',V('C'))),criteria:['Đảo đúng hai ô mỗi lần bấm','Màu thật đổi theo trạng thái từng ô','So cả ba ô, đánh dấu đồng màu đúng','C không đổi · bỏ đảo','Giữ C thay vì 3-C.'],hint:'Thử lưới lớn:Thêm ô thứ tư và một cặp đảo nữa.'
},
{
id:'S375',bg:'duong-pho',positions:[[-170,-120],[-175,0],[0,55],[150,-110]],sizes:[27,20,75,70],vars:['Tuyến','Trạm','Nối'],
guide:'Bấm Bạn nhỏ chọn tuyến 1 hoặc 2. Bấm Xe, xe chạy tới bến chung. Bấm Vé chuyển chỉ ở bến và chỉ tuyến 2 mới được nối. Xe rời bến đến cuối khi đã nối; nếu chưa nối thì xe vẫn ở bến.',
scripts:[
[1,['flag'],S('Tuyến',1),S('Trạm',0),S('Nối',0),['go',-175,0]],
[0,['click'],['if',E(['ofX','x position','Xe nhỏ'],-175),[S('Tuyến',M(3,V('Tuyến')))]]],
[1,['click'],['either',E(V('Trạm'),0),[['glide',.5,0,0],S('Trạm',1)],[['if',E(V('Trạm'),1),[['if',E(V('Nối'),1),[['glide',.5,175,0],S('Trạm',2)]]]]]]],
[3,['click'],['if',and(E(V('Trạm'),1),E(V('Tuyến'),2)),[S('Nối',1)]]]
],
gestures:[T([H(0),H(1),D(.8),H(3),H(1),D(.8)],{Tuyến:2,Trạm:2,Nối:1,other:175}),T([H(1),D(.8),H(3),H(1)],{Tuyến:1,Trạm:1,Nối:0,other:0}),T([H(0),H(3),H(1),D(.8),H(1)],{Tuyến:2,Trạm:1,Nối:0}),T([H(0),H(1),D(.8),H(3)],{Trạm:1,Nối:1,other:0})],
bug:s=>bad(s,r=>r[0]==='='&&r[1]?.[1]==='Tuyến',E(V('Tuyến'),1)),criteria:['Chọn tuyến trước khi xe rời','Xe tới bến thật và dùng đúng vé chuyển','Chỉ khi có biên nhận nối mới đi tiếp','Vé sai tuyến · chấp nhận tuyến 1','Đổi Tuyến=2 thành Tuyến=1.'],hint:'Thêm tuyến:Cho tuyến 3 cần một thẻ chuyển khác.'
},
{
id:'S376',bg:'lop-hoc',positions:[[-165,-105],[-90,-18],[160,-100],[90,-18]],sizes:[27,26,70,60],vars:['Phòng','Sáng'],lists:{Dãy:[]},visibleLists:{Dãy:[320,6,145,120]},varPositions:{Phòng:[6,6],Sáng:[120,6]},
guide:'Phòng A có đèn trái, phòng B có đèn phải. Bấm công tắc chuyển phòng: đèn cũ tắt, đèn phòng mới sáng, sổ ghi A/B luân phiên. Bạn nhỏ đi đúng phòng. Cờ xanh đặt lại A.',
scripts:[
[0,['flag'],S('Phòng',1),S('Sáng','A'),['wipe','Dãy'],['send','Đổi']],
[2,['click'],S('Phòng',M(3,V('Phòng'))),['send','Đổi'],['push',V('Sáng'),'Dãy']],
[0,['receive','Đổi'],['either',E(V('Phòng'),1),[['go',-90,-93],S('Sáng','A')],[['go',90,-93],S('Sáng','B')]]],
[1,['receive','Đổi'],['effect','brightness',M(25,X(60,M(V('Phòng'),1)))]],
[3,['receive','Đổi'],['effect','brightness',M(25,X(60,M(2,V('Phòng'))))]]
],
gestures:[T([H(2),H(2),H(2)],{Phòng:2,Sáng:'B',list:'B,A,B',x:90,otherBrightness:-35,bookBrightness:25}),T([H(2)],{Phòng:2,Sáng:'B',list:'B',x:90,bookBrightness:25}),T([H(2),H(2)],{Phòng:1,Sáng:'A',list:'B,A',x:-90,bookBrightness:-35})],
bug:s=>bad(s,r=>r[0]==='set'&&r[1]==='Phòng'&&Array.isArray(r[2]),S('Phòng',1)),criteria:['Chuyển phòng luân phiên thật','Đèn phòng cũ tắt, phòng mới sáng','Sổ theo đúng thứ tự chuyển; cờ xanh xóa sổ','Không luân phiên · giữ A','Đổi Phòng thành 1 thay vì 3-Phòng.'],hint:'Phòng thứ ba:Thử vòng A, B, C và chỉ sáng một đèn.'
},
{
id:'S382',bg:'dong-co',positions:[[-40,-105],[-180,0],[175,-105]],sizes:[28,28,60],vars:['Thẻ','Còn','Bước','Tăng','Bận'],hiddenVars:['Bận'],
guide:'Bấm Thẻ số để nhặt tăng tốc trước hoặc trong chuyến. Chỉ có hiệu lực đúng 3 bước tiếp theo. Bấm Chạy: Thỏ đi 6 bước, mỗi bước 20, nếu Còn>0 đi 30 rồi giảm Còn. Tăng ghi thêm 10 cho mỗi bước tăng tốc. Thẻ đã nhặt trong chuyến không cộng dồn.',
scripts:[
[1,['flag'],S('Thẻ',0),S('Còn',0),S('Bước',0),S('Tăng',0),S('Bận',0),['go',-180,0]],
[0,['click'],['if',E(V('Thẻ'),0),[S('Thẻ',1),S('Còn',3),['say','+10 ×3']]]],
[2,['click'],['if',E(V('Bận'),0),[S('Bận',1),['together','Chuyến']]]],
[1,['receive','Chuyến'],['go',-180,0],S('Bước',0),S('Tăng',0),['repeat',6,[['either',G(V('Còn'),0),[['dx',30],C('Còn',-1),C('Tăng',10)],[['dx',20]]],C('Bước',1),['wait',.35]]],S('Thẻ',0),S('Còn',0),S('Bận',0)]
],
gestures:[T([H(0),H(0),H(2),D(3)],{Thẻ:0,Còn:0,Bước:6,Tăng:30,other:-30}),T([H(2),D(3)],{Bước:6,Tăng:0,other:-60}),T([H(2),{waitVar:{Bước:2}},H(0),D(3)],{Bước:6,Tăng:30,other:-30}),T([H(2),D(3),H(0),H(2),D(3)],{Bước:6,Tăng:30,other:-30})],
bug:s=>bad(s,r=>r[0]==='set'&&r[1]==='Còn'&&r[2]===3,S('Còn',6)),criteria:['Thẻ kích hoạt bằng bấm thật','Đúng ba bước 30 rồi về 20; sáu bước thật','Tổng tăng 30, không cộng dồn hoặc giữ qua chuyến','Hiệu lực quá dài · 6 bước','Đặt Còn 6 thay vì 3.'],hint:'Thời hạn khác:Thử thẻ hai bước, đi thêm 15 mỗi bước.'
},
{
id:'S383',bg:'duong-pho',positions:[[-170,-45],[170,-100],[30,62],[0,-120]],sizes:[23,25,65,70],vars:['Vòng','Dài','Chờ','Đến','Bận'],hiddenVars:['Bận'],lists:{Dãy:[]},visibleLists:{Dãy:[315,6,150,140]},varPositions:{Vòng:[6,6],Dài:[120,6],Chờ:[6,34],Đến:[120,34]},
guide:'Bấm Rô-bốt chọn đi thẳng hay đi vòng. Xe tới đích theo đường thực: thẳng đi 200 bước, chờ 4 nhịp và chạy 2 nhịp; vòng đi 300 bước, chờ 1 nhịp, chạy 3 nhịp. Một nhịp 0,25 giây. Sổ ghi giờ đến theo thứ tự thử tuyến. Bấm nút xóa để so lại.',
scripts:[
[1,['flag'],S('Vòng',0),S('Dài',0),S('Chờ',0),S('Đến',0),S('Bận',0),['wipe','Dãy']],
[1,['click'],['if',E(V('Bận'),0),[S('Vòng',M(1,V('Vòng')))]]],
[3,['click'],['if',E(V('Bận'),0),[['wipe','Dãy'],S('Đến',0),S('Dài',0),S('Chờ',0)]]],
[0,['click'],['if',E(V('Bận'),0),[S('Bận',1),['together','Đi']]]],
[0,['receive','Đi'],['go',-170,-45],['either',E(V('Vòng'),0),[S('Dài',200),S('Chờ',4),['wait',1],['glide',.5,30,-45]],[S('Dài',300),S('Chờ',1),['wait',.25],['glide',.125,-170,5],['glide',.5,30,5],['glide',.125,30,-45]]],S('Đến',A(V('Chờ'),['/',V('Dài'),100])),['push',V('Đến'),'Dãy'],S('Bận',0)]
],
gestures:[T([H(0),D(2),H(1),H(0),D(1.5)],{Vòng:1,Dài:300,Chờ:1,Đến:4,x:30,y:-45,list:'6,4'}),T([H(0),D(2)],{Vòng:0,Dài:200,Chờ:4,Đến:6,x:30,y:-45,list:'6'}),T([H(1),H(0),D(1.5)],{Vòng:1,Dài:300,Đến:4,x:30,y:-45,list:'4'}),T([H(0),D(2),H(3)],{Đến:0,Dài:0,list:''})],
bug:s=>bad(s,r=>r[0]==='set'&&r[1]==='Đến'&&Array.isArray(r[2]),S('Đến',V('Chờ'))),criteria:['Chọn tuyến trước khi xe chạy, không chen lượt','Thẳng 200 bước/6 nhịp, vòng 300 bước/4 nhịp có chờ thực','Lưu hai giờ đến; đường dài hơn có thể đến sớm hơn','Nhầm thời gian · quên chạy','Chỉ lấy Chờ cho Đến, bỏ thời gian chạy.'],hint:'Tuyến mới:Thử chờ tuyến thẳng giảm còn 1 nhịp.',printCompact:true
}
,
{
id:'S436',bg:'san-truong',positions:[[-170,-115],[170,-115],[0,115],[0,0]],sizes:[25,25,40,35],pen:true,vars:['Tỉ lệ','Ngang','Dọc','Ô ngang','Ô dọc','Bận'],hiddenVars:['Bận'],
guide:'Sân thật rộng 24 m, dài 36 m. Bấm Bạn nhỏ đổi tỉ lệ 2/3/4 mét mỗi ô. Bấm Rô-bốt vẽ hình chữ nhật, mỗi ô trên giấy 10 bước. Thước ghi số ô ngang và dọc; nhân lại hai cạnh để đối chiếu. Chỉ đổi tỉ lệ khi đã vẽ xong.',
scripts:[
[0,['flag'],S('Tỉ lệ',2),S('Ngang',0),S('Dọc',0),S('Bận',0),['clear']],
[0,['click'],['if',E(V('Bận'),0),[S('Tỉ lệ',A(2,['mod',M(V('Tỉ lệ'),1),3]))]]],
[1,['click'],['if',E(V('Bận'),0),[S('Bận',1),['send','Vẽ'],S('Bận',0)]]],
[3,['receive','Vẽ'],S('Ô ngang',['/',24,V('Tỉ lệ')]),S('Ô dọc',['/',36,V('Tỉ lệ')]),['clear'],['up'],['go',-70,-80],['dir',90],['penColor','#246c80'],['width',3],['down'],['repeat',2,[['move',X(10,V('Ô ngang'))],['turn',-90],['move',X(10,V('Ô dọc'))],['turn',-90]]],['up'],S('Ngang',X(V('Ô ngang'),V('Tỉ lệ'))),S('Dọc',X(V('Ô dọc'),V('Tỉ lệ')))],
[2,['receive','Vẽ'],['say','Sân 24 × 36 m']]
],
gestures:[T([H(1),D(.8)],{'Tỉ lệ':2,'Ô ngang':12,'Ô dọc':18,Ngang:24,Dọc:36,penLength:600}),T([H(0),H(1),D(.8)],{'Tỉ lệ':3,'Ô ngang':8,'Ô dọc':12,penLength:400}),T([H(0),H(0),H(1),D(.8)],{'Tỉ lệ':4,'Ô ngang':6,'Ô dọc':9,penLength:300})],
bug:s=>bad(s,r=>r[0]==='set'&&r[1]==='Ô ngang',S('Ô ngang',24)),criteria:['Tính số ô theo mét/ô','Vẽ hai cạnh đúng tỉ lệ và khép kín hình','Nhân ngược kiểm kích thước thật','Sai tỉ lệ · bỏ chia cạnh','Gán Ô ngang bằng 24 không chia tỉ lệ.'],hint:'Sân nhỏ hơn:Thay 24 và 36 bằng 12 và 18, so số ô.',printCompact:true
},
{
id:'S437',bg:'lop-hoc',positions:[[-165,-100],[165,-100],[-12,-40],[0,85]],sizes:[28,28,68,65],vars:['Thứ','Ngày','Hẹn','Tuần','Dời','Bận'],hiddenVars:['Bận','Ngày','Tuần'],lists:{Dãy:[]},visibleLists:{Dãy:[315,10,154,155]},
guide:'Ngày 1 là thứ hai. Chọn thứ hẹn bằng Bạn nhỏ (thứ 2, 4, 6); Đồng hồ lập 4 tuần. Ngày 10 và 26 là ngày nghỉ: nếu trùng, dời một ngày rồi tuần sau vẫn giữ thứ ban đầu. Sách ghi 4 ngày hẹn.',
scripts:[
[0,['flag'],S('Thứ',2),S('Dời',0),S('Bận',0),['wipe','Dãy']],
[0,['click'],['if',E(V('Bận'),0),[S('Thứ',A(2,['mod',V('Thứ'),6]))]]],
[1,['click'],['if',E(V('Bận'),0),[S('Bận',1),['send','Lịch'],S('Bận',0)]]],
[2,['receive','Lịch'],['wipe','Dãy'],S('Ngày',M(V('Thứ'),1)),S('Dời',0),S('Tuần',1),['repeat',4,[S('Hẹn',V('Ngày')),['if',or(E(V('Hẹn'),10),E(V('Hẹn'),26)),[C('Hẹn',1),C('Dời',1)]],['push',V('Hẹn'),'Dãy'],['say',J(J(J('Tuần ',V('Tuần')),': '),V('Hẹn'))],['wait',.1],C('Ngày',7),C('Tuần',1)]],['say',J('Dời ',V('Dời'))],['send','Lịch xong']],
[3,['flag'],['effect','brightness',-25]],
[3,['receive','Lịch xong'],['effect','brightness',25]]
],
gestures:[T([H(0),H(1),D(1.4)],{Thứ:4,Dời:1,list:'3,11,17,24'}),T([H(1),D(1.4)],{Thứ:2,Dời:0,list:'1,8,15,22'}),T([H(0),H(0),H(1),D(1.4)],{Thứ:6,Dời:1,list:'5,12,19,27'})],
bug:s=>bad(s,r=>r[0]==='add'&&r[1]==='Ngày',C('Ngày',8)),criteria:['Chọn thứ trước khi lập lịch','Lặp đúng 7 ngày, dời riêng ngày nghỉ','Bảng bốn tuần không làm lệch thứ tuần sau','Lịch trượt · tuần tám ngày','Tăng Ngày 8 thay cho 7.'],hint:'Lịch mới:Thêm ngày nghỉ 17 và xem trường hợp thứ tư.',printCompact:true
},
{
id:'S438',bg:'ben-cang',positions:[[-150,-35],[170,-115],[150,20],[0,105]],sizes:[22,25,40,30],vars:['Trễ B','Phút','A đi','B đi','Gặp','Bận'],hiddenVars:['Bận'],guide:'Hai bến cách 300 bước. A đi 30 bước/phút; B đi 20 bước/phút, trễ 0 hoặc 2 phút (bấm Cá). Bấm Phao để bắt đầu. Hai thuyền tiến theo phút, dừng khi tổng đường đủ 300. Ở phút cuối đi vừa phần còn lại, phao đánh dấu điểm gặp.',
scripts:[
[1,['flag'],S('Trễ B',0),S('Bận',0),S('Gặp',0),['send','Đầu']],
[3,['flag'],['go',0,105]],
[1,['click'],['if',E(V('Bận'),0),[S('Trễ B',M(2,V('Trễ B')))]]],
[3,['click'],['if',E(V('Bận'),0),[S('Bận',1),S('Phút',0),S('Gặp',0),['send','Đầu'],['repeat',8,[['if',E(V('Gặp'),0),[C('Phút',1),['send','A'],['send','B'],['if',not(L(A(V('A đi'),V('B đi')),300)),[S('Gặp',V('Phút'))]],['wait',.1]]]]],['go',A(-150,V('A đi')),105],S('Bận',0)]]],
[0,['receive','Đầu'],['go',-150,-35],S('A đi',0)],
[2,['receive','Đầu'],['go',150,20],S('B đi',0)],
[0,['receive','A'],S('A đi',A(V('A đi'),30)),['if',G(A(V('A đi'),V('B đi')),300),[S('A đi',M(300,V('B đi')))]],['x',A(-150,V('A đi'))]],
[2,['receive','B'],['if',G(V('Phút'),V('Trễ B')),[C('B đi',20),['if',G(A(V('A đi'),V('B đi')),300),[S('B đi',M(300,V('A đi')))]],['x',M(150,V('B đi'))]]]]
],
gestures:[T([H(3),D(2)],{'Trễ B':0,Phút:6,'A đi':180,'B đi':120,Gặp:6,x:30,thirdX:30,fourthX:30}),T([H(1),H(3),D(2)],{'Trễ B':2,Phút:7,'A đi':210,'B đi':90,Gặp:7,x:60,thirdX:60,fourthX:60}),T([H(1),H(1),H(3),D(2)],{Gặp:6,x:30,thirdX:30})],
bug:s=>bad(s,r=>r[0]==='add'&&r[1]==='B đi',C('B đi',30)),criteria:['Chọn số phút trễ của B','Hai thuyền tiến đúng quãng đường từng phút','Xác định lúc tổng đường đủ 300, dừng chính xác','Gặp quá sớm · B đi nhanh','Đổi bước B từ 20 thành 30.'],hint:'Chuyến muộn:Thử trễ một phút và so vị trí gặp.',printCompact:true
},
{
id:'S449',bg:'lop-hoc',positions:[[-175,-115],[175,-115],[-115,20],[0,20],[115,20]],sizes:[25,25,55,55,75],vars:['Giờ','Nước','Giấy','A','B','C','Đạt'],hiddenVars:['A','B','C'],guide:'Quỹ 6 giờ: A tiết kiệm 4 nước mất 3 giờ, B tiết kiệm 5 giấy mất 2 giờ, C tiết kiệm 2 nước và 2 giấy mất 2 giờ. Bấm mỗi việc để chọn/bỏ. Rô-bốt kiểm mục tiêu ít nhất 4 nước, 5 giấy, không quá 6 giờ. Bạn nhỏ đặt lại. Việc đã chọn sáng lên.',
scripts:[
[0,['flag'],['send','Mới']],
[0,['click'],['send','Mới']],
[1,['receive','Mới'],S('A',0),S('B',0),S('C',0),S('Đạt',0),['send','Tính']],
[2,['click'],S('A',M(1,V('A'))),['send','Tính']],
[3,['click'],S('B',M(1,V('B'))),['send','Tính']],
[4,['click'],S('C',M(1,V('C'))),['send','Tính']],
[1,['receive','Tính'],S('Giờ',A(A(X(3,V('A')),X(2,V('B'))),X(2,V('C')))),S('Nước',A(X(4,V('A')),X(2,V('C')))),S('Giấy',A(X(5,V('B')),X(2,V('C')))),S('Đạt',0),['if',and(not(G(V('Giờ'),6)),and(not(L(V('Nước'),4)),not(L(V('Giấy'),5)))),[S('Đạt',1)]],['either',E(V('Đạt'),1),[['say','Đạt cả hai']],[['say','Chưa đạt']]]],
[2,['receive','Tính'],['effect','brightness',M(X(45,V('A')),20)]],
[3,['receive','Tính'],['effect','brightness',M(X(45,V('B')),20)]],
[4,['receive','Tính'],['effect','brightness',M(X(45,V('C')),20)]]
],
gestures:[T([H(2),H(3)],{Giờ:5,Nước:4,Giấy:5,Đạt:1}),T([H(2),H(3),H(4)],{Giờ:7,Nước:6,Giấy:7,Đạt:0}),T([H(3),H(4)],{Giờ:4,Nước:2,Giấy:7,Đạt:0}),T([H(2),H(3),H(2)],{Giờ:2,Nước:0,Giấy:5,Đạt:0}),T([H(2),H(3),H(0)],{Giờ:0,Nước:0,Giấy:0,Đạt:0})],
bug:s=>bad(s,r=>r[0]==='set'&&r[1]==='Nước',S('Nước',X(2,V('A')))),criteria:['Mỗi việc bật/tắt, không tính lặp','Tính giờ, nước, giấy từ tập được chọn','Đạt cả hai mục tiêu và không vượt quỹ','Tiết kiệm sai · A chỉ hai nước','Gán Nước bằng 2 nhân A, bỏ phần C.'],hint:'Quỹ nhỏ:Giảm quỹ giờ còn 4, tìm có phương án đạt không.',printCompact:true
},
{
id:'S450',bg:'lop-hoc',positions:[[-155,-75],[155,-75],[0,-110],[165,10],[0,-15]],sizes:[32,32,45,45,63],pen:true,varPositions:{'Trắng':[6,6],'Đã bỏ':[6,34],'Hợp lệ':[6,62],'% A':[6,90],'% B':[6,118],Còn:[6,146]},vars:['A','B','Trắng','Đã bỏ','Hợp lệ','% A','% B','Còn','Khóa'],hiddenVars:['Khóa','A','B'],guide:'Có 6 lượt bỏ phiếu vô danh. Bấm Bạn nhỏ chọn A, Bạn đồng hành chọn B, Phiếu trắng bỏ trắng. Hòm mở kết quả chỉ sau đủ 6 lượt; Thẻ số đặt lại. Phần trăm tính theo số phiếu hợp lệ, không tính trắng; nếu tất cả trắng thì báo 0. Hòm vẽ hai thanh ngang: A xanh, B cam, độ dài bằng phần trăm nhân 1,6; hai nhân vật đổi độ sáng theo kết quả.',
scripts:[
[2,['flag'],['send','Mới']],
[2,['click'],['send','Mới']],
[3,['receive','Mới'],S('A',0),S('B',0),S('Trắng',0),S('Đã bỏ',0),S('Hợp lệ',0),S('% A',0),S('% B',0),S('Còn',6),S('Khóa',0),['clear'],['send','Hiện']],
[0,['click'],['if',L(V('Đã bỏ'),6),[C('A',1),['send','Phiếu']]]],
[1,['click'],['if',L(V('Đã bỏ'),6),[C('B',1),['send','Phiếu']]]],
[4,['click'],['if',L(V('Đã bỏ'),6),[C('Trắng',1),['send','Phiếu']]]],
[3,['receive','Phiếu'],S('Đã bỏ',A(A(V('A'),V('B')),V('Trắng'))),S('Còn',M(6,V('Đã bỏ')))],
[3,['click'],['if',and(E(V('Đã bỏ'),6),E(V('Khóa'),0)),[S('Khóa',1),S('Hợp lệ',A(V('A'),V('B'))),['if',G(V('Hợp lệ'),0),[S('% A',['round',['/',X(100,V('A')),V('Hợp lệ')]]),S('% B',['round',['/',X(100,V('B')),V('Hợp lệ')]])]],['send','Hiện'],['clear'],['up'],['width',12],['go',-45,110],['penColor','#207a89'],['down'],['dx',X(1.6,V('% A'))],['up'],['go',-45,75],['penColor','#c4772a'],['down'],['dx',X(1.6,V('% B'))],['up'],['go',165,10],['say',J('Hợp lệ ',V('Hợp lệ'))]]]],
[0,['receive','Hiện'],['effect','brightness',M(['/',V('% A'),2],25)]],
[1,['receive','Hiện'],['effect','brightness',M(['/',V('% B'),2],25)]]
],
gestures:[T([H(0),H(0),H(0),H(1),H(4),H(4),H(3)],{'Đã bỏ':6,'Hợp lệ':4,Trắng:2,'% A':75,'% B':25,Còn:0,penLength:160}),T([H(0),H(1),H(3)],{'Đã bỏ':2,'Hợp lệ':0,'% A':0,'% B':0,Còn:4,penLength:0}),T([H(4),H(4),H(4),H(4),H(4),H(4),H(3)],{'Đã bỏ':6,Trắng:6,'Hợp lệ':0,'% A':0,'% B':0,penLength:0}),T([H(0),H(0),H(0),H(1),H(1),H(1),H(1),H(3)],{'Đã bỏ':6,'Hợp lệ':6,'% A':50,'% B':50,penLength:160}),T([H(0),H(2)],{'Đã bỏ':0,Còn:6})],
bug:s=>bad(s,r=>r[0]==='set'&&r[1]==='Hợp lệ'&&Array.isArray(r[2]),S('Hợp lệ',V('Đã bỏ'))),criteria:['Ghi tối đa sáu phiếu, không lưu danh tính','Chỉ khi đủ lượt mới mở kết quả; bỏ trắng khỏi mẫu số','Không chia cho 0, biểu đồ hai thanh theo phần trăm, đặt lại sạch','Sai mẫu số · tính phiếu trắng','Lấy Đã bỏ làm Hợp lệ.'],hint:'Lớp đông hơn:Đổi tổng lượt thành 8, thử 3 trắng.',printCompact:true
},
{
id:'S464',bg:'khu-vuon',positions:[[140,-55],[-170,-95],[0,0]],sizes:[36,25,65],vars:['Cân','Quả','Vượt'],guide:'Mỗi quả nặng 3 lạng. Bấm Quả để cho vào giỏ đến khi đủ ít nhất 8 lạng. Khi đã đủ thì không thêm được nữa, giỏ báo phần vượt. Bấm cờ xanh thử lại.',
scripts:[
[0,['flag'],S('Cân',0),S('Quả',0),S('Vượt',0)],
[2,['click'],['if',L(V('Cân'),8),[C('Cân',3),C('Quả',1),['if',not(L(V('Cân'),8)),[S('Vượt',M(V('Cân'),8))]]]]]
],
gestures:[T([H(2),H(2),H(2),H(2)],{Cân:9,Quả:3,Vượt:1}),T([H(2)],{Cân:3,Quả:1,Vượt:0}),T([H(2),H(2)],{Cân:6,Quả:2,Vượt:0})],
bug:s=>bad(s,r=>r[0]==='add'&&r[1]==='Cân',C('Cân',4)),criteria:['Cộng đúng 3 mỗi quả','Dừng khi đủ 8, bấm tiếp không thêm','Tính phần vượt cân','Cân lệch · quả bốn lạng','Tăng Cân 4 thay cho 3.'],hint:'Cân mười:Đổi yêu cầu thành 10 lạng, đo số quả cần.'
},
{
id:'S465',bg:'lop-hoc',positions:[[-115,0],[110,-75],[150,75]],sizes:[42,27,40],vars:['Giờ đến','Thức','Chuẩn bị'],guide:'Trường vào lúc 420, 450 hoặc 480 phút kể từ nửa đêm (7:00, 7:30, 8:00). Bấm trường đổi giờ. Bạn nhỏ cần 25 phút chuẩn bị và 15 phút đi bộ. Bấm Đồng hồ để tính lúc thức dậy (phút kể từ nửa đêm).',
scripts:[[0,['flag'],S('Giờ đến',420),S('Chuẩn bị',40),S('Thức',380)],[2,['click'],S('Giờ đến',A(420,['mod',M(V('Giờ đến'),390),90]))],[0,['click'],S('Thức',M(V('Giờ đến'),V('Chuẩn bị'))),['say',J('Thức phút ',V('Thức'))]]],
gestures:[T([H(2),H(0)],{'Giờ đến':450,Thức:410}),T([H(0)],{'Giờ đến':420,Thức:380}),T([H(2),H(2),H(0)],{'Giờ đến':480,Thức:440})],
bug:s=>bad(s,r=>r[0]==='set'&&r[1]==='Thức'&&Array.isArray(r[2]),S('Thức',A(V('Giờ đến'),V('Chuẩn bị')))),criteria:['Đổi giờ đến theo 30 phút','Trừ 40 phút để lùi giờ','Đồng hồ báo đúng phút thức','Giờ lùi sai · cộng phút','Cộng thay vì trừ thời gian chuẩn bị.'],hint:'Đi bộ lâu hơn:Tăng tổng chuẩn bị lên 50 phút.'
},
{
id:'S476',bg:'lop-hoc',positions:[[-100,0],[125,-70]],sizes:[85,33],vars:['Chục','Đơn','Gốc','Đảo','So'],guide:'Bấm thẻ để đổi số gốc 40 đến 47; Rô-bốt đảo hàng chục và đơn vị. Số mới có thể chỉ một chữ số. So số mới lớn hơn hay nhỏ hơn số gốc. Không đổi biến gốc khi đảo.',
scripts:[
[0,['flag'],S('Chục',4),S('Đơn',0),S('Gốc',40),S('Đảo',0),S('So','Chưa đảo')],
[0,['click'],S('Đơn',['mod',A(V('Đơn'),1),8]),S('Gốc',A(X(10,V('Chục')),V('Đơn'))),S('So','Chưa đảo')],
[1,['click'],S('Đảo',A(X(10,V('Đơn')),V('Chục'))),['either',G(V('Đảo'),V('Gốc')),[S('So','Lớn')],[S('So','Nhỏ')]],['if',E(V('Đảo'),V('Gốc')),[S('So','Bằng')]],['say',J('Số mới ',V('Đảo'))]]
],
gestures:[T([H(1)],{Gốc:40,Đảo:4,So:'Nhỏ'}),T([H(0),H(1)],{Gốc:41,Đảo:14,So:'Nhỏ'}),T([H(0),H(0),H(0),H(0),H(1)],{Gốc:44,Đảo:44,So:'Bằng'}),T([H(0),H(0),H(0),H(0),H(0),H(0),H(0),H(1)],{Gốc:47,Đảo:74,So:'Lớn'})],
bug:s=>bad(s,r=>r[0]==='set'&&r[1]==='Đảo'&&Array.isArray(r[2]),S('Đảo',V('Gốc'))),criteria:['Tách chục và đơn vị','Đổi vị trí bằng nhân 10, kể cả số 0','Giữ nguyên số ban đầu khi so','Không đảo · giữ nguyên số','Gán Đảo bằng Gốc.'],hint:'Đảo số lớn:Đặt Đơn ban đầu là 7, so với 47.'
},
{
id:'S477',bg:'duong-pho',positions:[[-165,-90],[150,-65],[0,10]],sizes:[30,28,65],vars:['Giờ','Quét','Hạn','Còn','Báo'],guide:'Bấm Bạn nhỏ làm đồng hồ tiến 10 phút kể từ 0. Bấm Vé lần đầu để quét, hạn 30 phút từ thời điểm quét. Bấm Xe kiểm vé; lần quét sau không kéo dài hạn. Đúng giờ hết hạn thì còn 0, không được đi.',
scripts:[
[0,['flag'],S('Giờ',0),S('Quét',-1),S('Hạn',0),S('Còn',0),S('Báo','Chưa quét')],
[0,['click'],C('Giờ',10)],
[2,['click'],['if',E(V('Quét'),-1),[S('Quét',V('Giờ')),S('Hạn',A(V('Quét'),30))]]],
[1,['click'],['either',and(not(E(V('Quét'),-1)),L(V('Giờ'),V('Hạn'))),[S('Còn',M(V('Hạn'),V('Giờ'))),S('Báo','Đi')],[S('Còn',0),S('Báo','Dừng')]],['say',V('Báo')]]
],
gestures:[T([H(0),H(2),H(0),H(2),H(1)],{Giờ:20,Quét:10,Hạn:40,Còn:20,Báo:'Đi'}),T([H(2),H(0),H(0),H(0),H(1)],{Giờ:30,Còn:0,Báo:'Dừng'}),T([H(1)],{Quét:-1,Còn:0,Báo:'Dừng'}),T([H(0),H(0),H(2),H(1)],{Quét:20,Còn:30,Báo:'Đi'})],
bug:s=>bad(s,r=>r[0]==='set'&&r[1]==='Hạn'&&Array.isArray(r[2]),S('Hạn',30)),criteria:['Lưu thời điểm quét một lần','Hạn tính từ lần đầu, quét lại không cộng','Đúng hạn hết hiệu lực','Hạn cứng · luôn phút 30','Đặt Hạn bằng 30, bỏ giờ quét.'],hint:'Vé ngắn:Tăng bước giờ lên 5 phút, hạn còn 15.'
},
{
id:'S478',bg:'dong-co',positions:[[-130,-35],[-130,-90],[150,10]],sizes:[25,25,50],vars:['Cặp','A','B','Thắng'],lists:{Dãy:[]},visibleLists:{Dãy:[315,10,150,110]},guide:'Hai cặp đua theo thời gian: cặp 1 Thỏ 4, Rùa 6; cặp 2 Thỏ 7, Rùa 5. Bấm vạch đích thực hiện từng cặp và lưu bạn nhanh hơn. Người về đích trước tiến tới vạch; cặp thứ ba không được tính. Cờ xanh xóa bảng.',
scripts:[
[2,['flag'],S('Cặp',0),S('Thắng','Chưa'),['wipe','Dãy']],
[2,['click'],['if',L(V('Cặp'),2),[C('Cặp',1),S('A',A(1,X(3,V('Cặp')))),S('B',M(7,V('Cặp'))),['either',L(V('A'),V('B')),[S('Thắng','Thỏ'),['send','Thỏ']],[S('Thắng','Rùa'),['send','Rùa']]],['push',V('Thắng'),'Dãy']]]],
[0,['receive','Thỏ'],['go',150,-35]],
[1,['receive','Rùa'],['go',150,-90]],
[0,['flag'],['go',-130,-35]],
[1,['flag'],['go',-130,-90]]
],
gestures:[T([H(2),H(2),H(2)],{Cặp:2,Thắng:'Rùa',list:'Thỏ,Rùa',x:150,other:150}),T([H(2)],{Cặp:1,A:4,B:6,Thắng:'Thỏ',x:150,other:-130}),T([H(2),H(2)],{Cặp:2,A:7,B:5,list:'Thỏ,Rùa'})],
bug:s=>bad(s,r=>r[0]==='<'&&r[1]?.[1]==='A',G(V('A'),V('B')),'condition'),criteria:['Tính đúng thời gian hai cặp','Chọn thời gian nhỏ hơn, không phải lớn hơn','Ghi hai người thắng, chặn vòng thừa','Chọn người chậm · so ngược','Đổi A < B thành A > B.'],hint:'Cặp mới:Thêm một cặp với thời gian khác.'
}

];
};
