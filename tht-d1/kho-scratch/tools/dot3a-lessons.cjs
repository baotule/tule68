module.exports=({V,E,L,G,A,M,X,abs,J,S,C,I,H,T,D,P,findPath})=>{
const bad=(s,p,w,kind='variable')=>({path:findPath(s,p),kind,wrong:w});
return [
{
id:'S013',bg:'khu-vuon',positions:[[0,0],[0,-115],[100,0]],sizes:[24,32,100],layers:[3,2,1],vars:[],upright:false,
guide:'Hoa ở bên phải. Bấm Hoa để Ong quay đúng hướng rồi tiến đến hoa. Bấm Bướm để chuyển hoa qua phía đối diện, rồi chọn Hoa lần nữa. Cờ xanh bắt đầu lại.',
scripts:[
[0,['flag'],['go',0,0]],
[1,['click'],['send','Đổi']],
[2,['receive','Đổi'],['x',X(-1,['pos'])]],
[2,['flag'],['go',100,0]],
[2,['click'],['send','Bay']],
[0,['receive','Bay'],['toward','Hoa'],['glideTo',0.4,'Hoa']]
],
gestures:[T([H(2),D(0.7)],{x:100,y:0,dir:90}),T([H(1),H(2),D(0.7)],{x:-100,y:0,dir:-90}),T([H(2),D(0.7),H(1),H(2),D(0.7)],{x:-100,dir:-90})],
bug:s=>bad(s,r=>r[0]==='toward',['dir',-90]),
criteria:['Ong quay hướng đúng trước khi di chuyển','Hoa chuyển qua trái/phải khi bấm Bướm','Ong tới đúng hoa cả hai phía và khi đổi lại','Hương đầu mùa · hướng sai','Luôn đặt hướng -90. Thử hoa bên phải.'],hint:'Đổi đích:Thay vị trí hoa từ 100 thành 80 rồi kiểm Ong có tới không.'
},
{
id:'S019',bg:'nui-rung',positions:[[-140,-75],[130,100],[0,-75]],sizes:[30,30,65],vars:['Mốc'],pen:true,
guide:'Kéo Mốc vàng sang trái/phải dọc vùng dưới. Bấm Rùa: Thỏ xuất phát từ (-140,-75), vẽ ngang tới đúng cột Mốc, quay một góc 90° rồi đi lên 80 bước. Đặt mốc khác và thử lại.',
scripts:[
[0,['flag'],S('Mốc',0),['clear']],
[2,['flag'],['go',0,-75],['loop',[['if',['pressed'],[['if',L(['my'],0),[['x',['mx']],S('Mốc',['pos'])]]]]]]],
[1,['click'],['send','Góc']],
[0,['receive','Góc'],['up'],['go',-140,-75],['clear'],['dir',90],['width',4],['down'],['go',V('Mốc'),-75],['turn',-90],['move',80],['up']]
],
gestures:[T([{drag:[[0,-75],[40,-75],[80,-75]]},H(1)],{Mốc:80,x:80,y:5,dir:0,lines:2}),T([{drag:[[0,-75],[-20,-75],[-60,-75]]},H(1)],{Mốc:-60,x:-60,y:5,lines:2}),T([H(1)],{Mốc:0,x:0,y:5,lines:2})],
bug:s=>bad(s,r=>r[0]==='turn',['turn',90]),
criteria:['Mốc nhận tọa độ kéo thật, giữ hàng y=-75','Vẽ đoạn ngang tới cột mốc, quay đúng 90°','Dừng ở y=5 cùng cột mốc, để lại góc vuông','Rẽ ở đồi · quay nhầm','Thay quay trái bằng quay phải.'],hint:'Đường cao hơn:Đổi đoạn lên từ 80 thành 100.'
},
{
id:'S026',bg:'duong-pho',positions:[[0,-120],[-155,35],[120,80]],sizes:[26,30,70],layers:[3,2,1],pen:true,vars:['Rẽ','Đến','Bận'],hiddenVars:['Bận'],
guide:'Xe tới tâm giao lộ (0,0) trước khi rẽ. Bấm Rô-bốt đổi lối trái/phải, trường đổi vị trí cổng. Bấm Xe chạy theo lối đã chọn, rẽ ngang rồi tiến lên. Cờ xanh thử lại.',
scripts:[
[0,['flag'],S('Rẽ',1),S('Đến',0),S('Bận',0),['up'],['clear'],['go',0,-120]],
[1,['click'],['if',E(V('Bận'),0),[S('Rẽ',X(-1,V('Rẽ'))),['send','Cổng']]]],
[2,['flag'],['go',120,80]],
[2,['receive','Cổng'],['x',X(120,V('Rẽ'))]],
[0,['click'],['if',E(V('Bận'),0),[S('Bận',1),['width',3],['down'],['dir',0],['glide',0.5,0,0],['dir',X(90,V('Rẽ'))],['glide',0.5,X(120,V('Rẽ')),0],['dir',0],['glide',0.5,X(120,V('Rẽ')),80],['up'],S('Đến',V('Rẽ')),['send','Đỗ']]]],
[1,['receive','Đỗ'],['say',J('Đã đỗ lối ',V('Đến'))]]
],
gestures:[T([H(0),D(2)],{Rẽ:1,Đến:1,x:120,y:80,thirdX:120}),T([H(1),H(0),D(2)],{Rẽ:-1,Đến:-1,x:-120,y:80,thirdX:-120}),T([H(1),H(1),H(0),D(2)],{Rẽ:1,Đến:1,x:120,y:80})],
bug:s=>bad(s,r=>r[0]==='glide'&&r[3]===80,['glide',0.5,X(120,V('Rẽ')),40]),
criteria:['Rô-bốt chọn cổng trái/phải trước khi xe chạy','Xe lướt tới tâm rồi đổi hướng thành ba đoạn','Cổng và xe cùng tọa độ cuối, không sửa tuyến khi đang chạy','Ngã tư · dừng non','Đổi y cuối thành 40, xe dừng trước cổng.'],hint:'Thêm đoạn đường:Đổi độ cao cổng lên 100 và cập nhật điểm dừng.',
printCompact:true
},
{
id:'S035',bg:'san-truong',positions:[[-140,-60],[0,5],[145,100],[-140,-20]],sizes:[30,30,35,70],vars:['Lượt','Bước','TX','RX','Báo'],hiddenVars:['TX','RX'],
guide:'Thỏ mang cờ từ x=-140, mỗi lần bấm chạy 35 bước về x=0. Bấm Rùa để chuyền: chỉ khi Thỏ đã tới cùng cột x=0 thì Rùa nhận. Rùa hạ xuống y=-60 để hai tâm thật sự gặp, rồi chạy tới x=140, cờ theo Rùa. Bấm Rùa sớm phải bị từ chối; cờ xanh thử lại.',
scripts:[
[0,['flag'],S('Lượt',1),S('Bước',0),S('TX',-140),S('RX',0),S('Báo','Chưa chuyền'),['go',-140,-60]],
[1,['flag'],['go',0,5]],
[3,['flag'],['go',-140,-20]],
[2,['flag'],['wear','Một']],
[0,['click'],['if',E(V('Lượt'),1),[['if',L(['pos'],0),[['dx',35],C('Bước',1),S('TX',['pos']),['send','Theo Thỏ']]]]]],
[3,['receive','Theo Thỏ'],['go',V('TX'),-20]],
[1,['click'],['either',E(V('Lượt'),1),[['either',L(abs(M(V('TX'),['pos'])),1),[['go',0,-60],S('Lượt',2),S('Báo','Đã chuyền'),['send','Theo Rùa'],['repeat',4,[['dx',35],S('RX',['pos']),['send','Theo Rùa'],['wait',0.22]]],S('Lượt',3),S('Báo','Về đích'),['send','Đích']],[S('Báo','Chưa gặp')]]],[S('Báo','Đã qua lượt')]]],
[3,['receive','Theo Rùa'],['go',V('RX'),-20]],
[2,['receive','Đích'],['wear','Hai'],['say','Về đích']]
],
gestures:[T([H(0),H(0),H(0),H(0),H(1),D(1.5)],{Bước:4,Lượt:3,Báo:'Về đích',x:0,other:140,fourthX:140}),T([H(0),H(1)],{Bước:1,Lượt:1,Báo:'Chưa gặp',x:-105,other:0,fourthX:-105}),T([H(1)],{Bước:0,Lượt:1,Báo:'Chưa gặp',other:0,fourthX:-140}),T([H(0),H(0),H(0),H(0),H(1),D(1.5),H(1)],{Lượt:3,other:140,Báo:'Đã qua lượt'})],
bug:s=>bad(s,r=>r[0]==='<'&&Array.isArray(r[1])&&r[1][0]==='math',G(abs(M(V('TX'),['pos'])),1),'condition'),
criteria:['Thỏ từng bước kéo cờ theo x thật','Chỉ chuyền khi hai bạn gặp ở x=0, từ chối lúc còn xa','Rùa chạy 4 bước và đưa cờ về đích, không chuyền lần hai','Tiếp sức · cho chuyền sớm','Đảo điều kiện khoảng cách để thấy cờ rời Thỏ sớm.'],hint:'Đổi cự ly:Thử 5 bước 28 thay vì 4 bước 35.',printCompact:true
},
{
id:'S045',bg:'khu-vuon',positions:[[-90,-100],[-5,-135],[-170,-10],[-165,-115],[-125,85]],sizes:[26,28,32,32,65],vars:['Cánh','Hướng','X','Y','Lượt','Báo','i','Bận'],hiddenVars:['Cánh','Hướng','Lượt','Báo','i','Bận'],lists:{Dãy:[]},visibleLists:{Dãy:[340,120,135,125]},pen:true,printCompact:true,
guide:'Ba hoa ở hàng trên có 1, 2, 3 cánh theo thứ tự trái sang phải. Hoa màu nhạt đi lên, hoa đỏ đi phải. Mỗi cánh là 30 bước. Bấm hoa để Ong đọc mã rồi đi thật, lưu mã và vị trí. Ong phải giữ trong vùng x=-90..90, y=-100..80; lệnh vượt biên không ghi. Bấm Bướm khi muốn đọc kết quả, cờ xanh xóa đường.',
scripts:[
[0,['flag'],S('X',-90),S('Y',-100),S('Lượt',0),S('Bận',0),S('Báo','Chọn hoa'),['wipe','Dãy'],['clear'],['up'],['go',-90,-100]],
[4,['flag'],['go',-125,85],['wear','Một'],['show'],['clone','_myself_'],['go',0,85],['wear','Hai'],['clone','_myself_'],['go',125,85],['wear','Một'],['say','3 cánh']],
[4,['start'],['say',J(A(2,['round',['/',['pos'],125]]),' cánh')]],
[4,['click'],['if',E(V('Bận'),0),[S('Cánh',A(2,['round',['/',['pos'],125]])),S('Hướng',X(90,['mod',A(V('Cánh'),1),2])),['send','Giải mã']]]],
[0,['receive','Giải mã'],S('Bận',1),['either',E(V('Hướng'),90),[S('i',A(V('X'),X(30,V('Cánh'))))],[S('i',A(V('Y'),X(30,V('Cánh'))))]],['either',G(V('i'),90),[S('Báo','Vượt vùng'),['say','Vượt vùng']],[['down'],['dir',V('Hướng')],['move',X(30,V('Cánh'))],['up'],S('X',['pos']),S('Y',['height']),C('Lượt',1),['push',J(J(V('Cánh'),' / '),V('Hướng')),'Dãy'],S('Báo','Đã ghi'),['say',''],['send','Đã ghi']]],S('Bận',0)],
[1,['click'],['say',J(J('Kho: ',V('X')),J(' / ',V('Y')))]],
[2,['receive','Giải mã'],['say',J('Cánh ',V('Cánh'))]],
[3,['receive','Đã ghi'],['say',J('Lượt ',V('Lượt'))]]
],
gestures:[T([P(-125,85,'Hoa'),P(0,85,'Hoa'),P(125,85,'Hoa'),H(1)],{Lượt:3,X:-30,Y:20,x:-30,y:20,list:'1 / 0,2 / 90,3 / 0',lines:3,say:'Kho: -30 / 20'}),T([P(0,85,'Hoa'),P(0,85,'Hoa'),P(0,85,'Hoa'),P(0,85,'Hoa')],{Lượt:3,X:90,Y:-100,Báo:'Vượt vùng',lines:3}),T([P(125,85,'Hoa'),P(125,85,'Hoa'),P(125,85,'Hoa')],{Lượt:2,X:-90,Y:80,Báo:'Vượt vùng',lines:2})],
bug:s=>bad(s,r=>r[0]==='move',['move',V('Cánh')]),
criteria:['Ba hoa có mã khác nhau thực sự nhận bấm','Giải mã số cánh và màu thành bước/hướng; không ra ngoài vùng','Ong vẽ đường và lưu đúng từng lệnh, báo vị trí cuối','Bản đồ mật · sai đơn vị bước','Bỏ nhân 30 sẽ không tới đúng kho mật.'],hint:'Mã dài hơn:Thử một lệnh 4 cánh nhưng vẫn kiểm biên.'
},
{
id:'S063',bg:'san-khau-nhac',positions:[[-45,-15],[45,-15],[0,0]],sizes:[25,25,100],layers:[1,2,3],vars:[],
guide:'Thỏ và Cáo đứng sau rèm. Giữ và kéo Rèm ngang khoảng 60 để hé một phần, kéo xa hơn để nhìn rõ. Kéo ngược lại để che, thử đoán bạn nào hiện trước.',
scripts:[
[2,['flag'],['go',0,0],['loop',[['if',['pressed'],[['if',L(['distance','_mouse_'],85),[['x',['mx']]]]]]]]],
[0,['click'],['say','Thỏ đây!']],
[1,['click'],['say','Cáo đây!']]
],
gestures:[T([{drag:[[0,0],[30,0],[65,0]]}],{thirdX:65,thirdY:0,x:-45,other:45}),T([{drag:[[0,0],[-50,0],[-100,0],[-150,0]]}],{thirdX:-150,thirdY:0}),T([{drag:[[0,0],[50,0],[100,0],[150,0]]},H(0)],{thirdX:150,say:'Thỏ đây!'})],
bug:s=>bad(s,r=>r[0]==='x'&&Array.isArray(r[1]),['x',0]),
criteria:['Rèm nằm trước hai bạn và che khuất lúc bắt đầu','Kéo rèm ngang thật, hé bên tùy hướng kéo','Kéo hết nhìn được Thỏ/Cáo; bấm bạn để xác nhận','Ai sau rèm · không theo chuột','Đặt x bằng 0 thì rèm không mở.'],hint:'Hé ít hơn:Thử kéo 40 pixel thay vì 65.'
},
{
id:'S069',bg:'khu-vuon',positions:[[0,0],[-140,-80],[125,85]],sizes:[42,24,65],layers:[3,2,1],vars:['Gần'],hiddenVars:[],
guide:'Di chuyển chuột (không cần bấm). Bạn nhỏ đi theo tay; nếu tay cách mầm dưới 60, mầm thu nhỏ, hoa khép. Rời tay ít nhất 60 thì mầm vươn, hoa nở.',
scripts:[
[0,['flag'],['go',0,0],['loop',[['either',L(['distance','_mouse_'],60),[S('Gần',1),['size',22],['send','Khép']],[S('Gần',0),['size',42],['send','Nở']]],['wait',0.1]]]],
[1,['flag'],['loop',[['go',['mx'],['my']],['wait',0.05]]]],
[2,['receive','Khép'],['wear','Một']],
[2,['receive','Nở'],['wear','Hai']]
],
gestures:[T([{mouse:[10,5]},D(0.5)],{Gần:1,size:22,thirdWear:1}),T([{mouse:[120,0]},D(0.5)],{Gần:0,size:42,thirdWear:2}),T([{mouse:[0,0]},D(0.3),{mouse:[100,0]},D(0.5)],{Gần:0,size:42,other:100,thirdWear:2})],
bug:s=>bad(s,r=>r[0]==='<'&&r[2]===60,G(['distance','_mouse_'],60),'condition'),
criteria:['Tay chuột thay đổi vị trí bạn nhỏ theo thời gian','Mầm đổi kích thước theo khoảng cách thật','Hoa khép/nở đồng bộ, cả khi rời tay','Mầm xấu hổ · cảm biến ngược','Đảo nhỏ hơn thành lớn hơn.'],hint:'Vùng nhạy hơn:Thay ngưỡng 60 bằng 80 và so hai vị trí.'
},
{
id:'S076',bg:'lop-hoc',positions:[[-125,-60],[115,-60],[0,95]],sizes:[32,32,75],vars:['Chọn','Câu','i','Từ','Đáp'],hiddenVars:['Câu','Đáp','i'],lists:{CâuHỏi:['Bạn thích đọc sách','Bạn có thích toán','Bạn chơi cùng ai']},
guide:'Bấm Lá thư để đổi câu hỏi; bấm Bạn nhỏ đọc câu. Bạn đồng hành dò từ cuối bằng cách đi lùi từ ký tự cuối đến dấu cách, rồi mở lời đáp bằng từ đó. Thử ba câu, không gõ sẵn từ cuối.',
scripts:[
[0,['flag'],S('Chọn',1),S('Câu',I(1,'CâuHỏi')),S('Từ',''),S('Đáp','')],
[2,['click'],S('Chọn',A(['mod',V('Chọn'),3],1)),S('Câu',I(V('Chọn'),'CâuHỏi')),['say',V('Câu')]],
[0,['click'],['say',V('Câu')],['wait',0.8],['say',''],['send','Đáp']],
[2,['receive','Đáp'],['say','']],
[1,['receive','Đáp'],S('Từ',''),S('i',['strLen',V('Câu')]),['until',['hoặc',E(V('i'),0),E(['letter',V('i'),V('Câu')],' ')],[S('Từ',J(['letter',V('i'),V('Câu')],V('Từ'))),C('i',-1)]],S('Đáp',J(V('Từ'),' - mình sẽ kể cho bạn!')),['say',V('Đáp')]]
],
gestures:[T([H(0),D(1.4)],{Chọn:1,Từ:'sách',Đáp:'sách - mình sẽ kể cho bạn!',say:'sách - mình sẽ kể cho bạn!'}),T([H(2),H(0),D(1.4)],{Chọn:2,Từ:'toán',Đáp:'toán - mình sẽ kể cho bạn!'}),T([H(2),H(2),H(0),D(1.4)],{Chọn:3,Từ:'ai',Đáp:'ai - mình sẽ kể cho bạn!'})],
bug:s=>bad(s,r=>r[0]==='set'&&r[1]==='Từ'&&Array.isArray(r[2]),S('Từ',J(V('Từ'),['letter',V('i'),V('Câu')]))),
criteria:['Lá thư đổi được câu hỏi thật, không mã hóa cứng từ cuối','Dò từng ký tự từ cuối đến dấu cách, ghép đúng thứ tự','Lời đáp bắt đầu bằng từ cuối tương ứng cả ba câu','Bạn trả lời · ghép ngược','Đảo vị trí hai phần kết hợp khiến từ bị đảo.'],hint:'Câu mới:Thay một câu hỏi trong danh sách và kiểm từ cuối.',printCompact:true
},
{
id:'S085',bg:'khu-vuon',positions:[[-100,-65],[150,90],[0,100],[85,-65]],sizes:[34,27,70,45],vars:['Còn','Mầm','HoaN','Khát','Báo','Bận'],hiddenVars:['Bận'],
guide:'Vườn có 6 giọt. Bấm Mầm cây hoặc Hoa để phân một giọt vào luống tương ứng. Mỗi giọt chỉ tính một lần, Mầm cần 3, Hoa cần 2. Ong kiểm đếm: khi hết nước, báo số luống còn khát. Bấm thêm không được trừ âm. Cờ xanh cấp lại.',
scripts:[
[0,['flag'],S('Còn',6),S('Mầm',0),S('HoaN',0),S('Khát',2),S('Báo','Chia nước'),S('Bận',0),['size',30],['wear','Một'],['send','Đặt lại']],
[0,['click'],['if',G(V('Còn'),0),[C('Mầm',1),C('Còn',-1),['send','Mầm']]]],
[3,['click'],['if',G(V('Còn'),0),[C('HoaN',1),C('Còn',-1),['send','Hoa']]]],
[0,['receive','Mầm'],['either',L(V('Mầm'),3),[['size',30]],[['size',58],['wear','Hai']]],['send','Kiểm']],
[3,['receive','Hoa'],['either',L(V('HoaN'),2),[['wear','Một']],[['wear','Hai'],['size',65]]],['send','Kiểm']],
[1,['receive','Kiểm'],S('Khát',0),['if',L(V('Mầm'),3),[C('Khát',1)]],['if',L(V('HoaN'),2),[C('Khát',1)]],['either',E(V('Còn'),0),[S('Báo',J('Luống khát: ',V('Khát'))),['say',V('Báo')]],[S('Báo',J('Còn ',V('Còn')))]],['send','Giọt']],
[2,['receive','Giọt'],['size',A(20,X(8,V('Còn')))],['either',E(V('Còn'),0),[['hide']],[['show']]]],
[2,['receive','Đặt lại'],['show'],['size',70]],
[3,['receive','Đặt lại'],['wear','Một'],['size',45]]
],
gestures:[T([H(0),H(0),H(0),H(3),H(3),H(3)],{Còn:0,Mầm:3,HoaN:3,Khát:0,size:58,fourthWear:2,Báo:'Luống khát: 0',thirdVisible:0}),T([H(0),H(0),H(0),H(0),H(0),H(0),H(3)],{Còn:0,Mầm:6,HoaN:0,Khát:1,Báo:'Luống khát: 1',fourthWear:1}),T([H(3),H(3),H(3),H(3),H(3),H(3)],{Còn:0,Mầm:0,HoaN:6,Khát:1,Báo:'Luống khát: 1',size:30}),T([H(0),H(3)],{Còn:4,Mầm:1,HoaN:1,Khát:2,thirdVisible:1})],
bug:s=>bad(s,r=>r[0]==='<'&&Array.isArray(r[1])&&r[1][1]==='Mầm'&&r[2]===3,G(V('Mầm'),2),'condition'),
criteria:['Chia nước bằng bấm từng luống, không âm','So ngưỡng 3 và 2 riêng, đổi hình theo phần nhận','Ong đếm đúng luống khát khi hết 6 giọt','Vườn khát · ngưỡng ngược','Đảo điều kiện Mầm, cây đủ nước vẫn héo.'],hint:'Tối ưu nước:Chia 5 giọt để cả hai luống hết khát.',printCompact:true
},
{
id:'S095',bg:'san-khau-nhac',positions:[[-125,-65],[125,-65],[-60,100],[0,115],[180,-125]],sizes:[30,30,32,35,36],vars:['Giây','Soạn','Đang','Cảnh','Tổng','Vai','i','Chờ'],hiddenVars:['Vai','i','Chờ'],lists:{VaiL:[],TG:[],Dãy:[]},visibleLists:{Dãy:[330,5,146,150]},printCompact:true,
guide:'Bấm Bạn nhỏ hoặc Rô-bốt để xếp 3 cảnh (vai A/B). Trước mỗi cảnh bấm Thẻ số đổi thời lượng 1,2,3 giây. Khi đủ 3 mục, bấm Đồng hồ để diễn theo thứ tự đã chọn. Mỗi vai vào giữa sân đúng lúc, vai kia chờ; Tổng cộng thời lượng. Cờ xanh lập lịch mới.',
scripts:[
[0,['flag'],S('Giây',1),S('Soạn',0),S('Đang',0),S('Cảnh',0),S('Tổng',0),['wipe','VaiL'],['wipe','TG'],['wipe','Dãy'],['go',-125,-65],['wear','Một']],
[1,['flag'],['go',125,-65],['wear','Một']],
[4,['flag'],['wear','Một']],
[0,['click'],['if',L(V('Soạn'),3),[S('Vai','A'),['send','Xếp']]]],
[1,['click'],['if',L(V('Soạn'),3),[S('Vai','B'),['send','Xếp']]]],
[2,['click'],['if',L(V('Soạn'),3),[S('Giây',A(['mod',V('Giây'),3],1))]]],
[3,['click'],['if',E(V('Soạn'),3),[['if',E(V('Đang'),0),[['send','Xếp']]]]]],
[4,['receive','Xếp'],['either',L(V('Soạn'),3),[['push',V('Vai'),'VaiL'],['push',V('Giây'),'TG'],['push',J(J(V('Vai'),' / '),V('Giây')),'Dãy'],C('Soạn',1)],[S('Đang',1),['wear','Hai'],S('i',0),S('Tổng',0),['wipe','Dãy'],['repeat',3,[C('i',1),S('Cảnh',V('i')),S('Vai',I(V('i'),'VaiL')),S('Chờ',I(V('i'),'TG')),['either',E(V('Vai'),'A'),[['send','A']],[['send','B']]],C('Tổng',V('Chờ')),['push',J(J(V('Vai'),' xong '),V('Tổng')),'Dãy']]],S('Đang',0),['wear','Một'],['say',J('Hết vở: ',V('Tổng'))]]]],
[0,['receive','A'],['go',0,-20],['wear','Hai'],['wait',V('Chờ')],['wear','Một'],['go',-125,-65]],
[1,['receive','B'],['go',0,-20],['wear','Hai'],['wait',V('Chờ')],['wear','Một'],['go',125,-65]]
],
gestures:[T([H(0),H(2),H(1),H(0),H(3),D(5.8)],{Soạn:3,Cảnh:3,Tổng:5,Đang:0,list:'A xong 1,B xong 3,A xong 5',x:-125,other:125,say:'Hết vở: 5'}),T([H(1),H(1),H(0),H(3),D(3.8)],{Soạn:3,Tổng:3,Cảnh:3,list:'B xong 1,B xong 2,A xong 3',Đang:0}),T([H(2),H(2),H(1),H(0),H(2),H(1),H(3),D(7.8)],{Soạn:3,Tổng:7,Cảnh:3,list:'B xong 3,A xong 6,B xong 7',Đang:0}),T([H(0),H(2)],{Soạn:1,Giây:2,Đang:0,Cảnh:0,list:'A / 1'})],
bug:s=>bad(s,r=>r[0]==='set'&&r[1]==='Chờ',S('Chờ',1)),
criteria:['Lập được lịch 3 vai và thời lượng độc lập','Duyệt đúng thứ tự, chỉ vai đúng vào sân và chờ đủ giây','Lịch đã diễn ghi tên vai cùng tổng giây tích lũy','Đạo diễn nhí · bỏ thời lượng','Luôn đặt Chờ=1 nên lịch sai.'],hint:'Đổi thứ tự:Thử B-A-B với thời lượng 2-1-3.'
}
,
{
id:'S113',bg:'khu-vuon',positions:[[-100,-50],[100,80],[100,-65]],sizes:[30,35,60],vars:['Mức'],
guide:'Giữ chuột tại Ong ở gốc trái: Ong bay lên theo từng mức, biến Mức hiện cao dần (không cần loa). Thả chuột, Ong dừng; bấm cờ xanh để hạ xuống và bắt đầu lại.',
scripts:[
[0,['flag'],S('Mức',0),['go',-100,-50],['loop',[['if',['pressed'],[['if',L(['mx'],0),[['if',L(V('Mức'),3),[C('Mức',1),['dy',30],['wait',0.4]]]]]]]]]]
],
gestures:[T([{hold:{x:-100,y:-50,until:{Mức:3}}}],{Mức:3,y:40}),T([D(1)],{Mức:0,y:-50}),T([{hold:{x:-100,y:-50,until:{Mức:1}}},D(1)],{Mức:1,y:-20}),T([{drag:[[100,-50],[110,0],[120,50]]}],{Mức:0,y:-50}),T([{hold:{x:-100,y:-50,until:{Mức:3}}},D(1)],{Mức:3,y:40})],
bug:s=>bad(s,r=>r[0]==='dy',['dy',-30]),
criteria:['Giữ chuột để Ong lên từng mức','Thả chuột thì dừng; giới hạn tối đa 3 mức','Biến Mức hiển thị tín hiệu trực quan, cờ xanh đặt lại','Cao độ · hướng ngược','Đổi tăng y thành giảm y.'],hint:'Mức thấp:Thử giảm bước 30 còn 20.'
},
{
id:'S119',bg:'ao-sen',positions:[[-120,-80],[120,40],[0,100],[0,140]],sizes:[30,30,38,45],vars:['Rơi','Chạm'],
guide:'Bấm Mây: giọt nước rơi xuống mặt ao y=-65. Nốt nhạc chỉ đổi thành tín hiệu Gợn nước và Cá báo khi giọt đã tới mặt ao. Không cần âm thanh. Bấm khi giọt đang rơi không sinh thêm lượt.',
scripts:[
[0,['flag'],S('Rơi',0),S('Chạm',0),['say','Chờ']],
[2,['flag'],['go',0,100],['hide']],
[3,['click'],['if',E(V('Rơi'),0),[['send','Mưa']]]],
[2,['receive','Mưa'],S('Rơi',1),['show'],['go',0,100],['glide',1,0,-65],C('Chạm',1),['send','Gợn'],['hide'],S('Rơi',0)],
[1,['flag'],['wear','Một']],
[1,['receive','Gợn'],['wear','Hai'],['say','Gợn nước']],
[0,['receive','Gợn'],['say',J('Đã chạm ',V('Chạm'))]]
],
gestures:[T([H(3),D(1.4)],{Chạm:1,Rơi:0,thirdY:-65,thirdVisible:0,otherWear:2}),T([D(1)],{Chạm:0,Rơi:0,thirdVisible:0,otherWear:1}),T([H(3),D(0.2)],{Chạm:0,Rơi:1,thirdVisible:1}),T([H(3),D(1.4),H(3),D(1.4)],{Chạm:2,Rơi:0,thirdY:-65})],
bug:s=>bad(s,r=>r[0]==='glide',['glide',1,0,-25]),
criteria:['Mây khởi động giọt thật, không tự chạy','Giọt rơi tới y=-65 mới ghi một lượt','Cá và Nốt nhạc báo tín hiệu hình sau va chạm','Mưa · chạm non','Đổi điểm cuối thành -25.'],hint:'Giọt chậm:Đổi 1 giây thành 1,5 giây.'
},
{
id:'S126',bg:'ao-sen',positions:[[-125,-70],[-100,90],[105,90]],sizes:[45,38,45],vars:['Mã','Số','Đúng'],hiddenVars:['Số'],
guide:'Gõ mã bằng hai nút hình: Chuông là ngắn (N), Phao là dài (D). Mẫu cần N-D-N. Mỗi bấm nối đúng ký tự vào Mã. Đủ ba ký tự, thuyền đi nếu trùng mẫu; sai thì ở bến. Bấm thuyền để thử lại. Không cần loa.',
scripts:[
[0,['flag'],S('Mã',''),S('Số',0),S('Đúng',0),['go',-125,-70]],
[0,['click'],S('Mã',''),S('Số',0),S('Đúng',0),['go',-125,-70],['send','Làm lại']],
[2,['flag'],['wear','Một']],
[2,['receive','Làm lại'],['wear','Một']],
[1,['click'],['if',L(V('Số'),3),[S('Mã',J(V('Mã'),'N')),['send','Đọc']]]],
[2,['click'],['if',L(V('Số'),3),[S('Mã',J(V('Mã'),'D')),['wear','Hai'],['send','Đọc']]]],
[0,['receive','Đọc'],C('Số',1),['if',E(V('Số'),3),[['either',E(V('Mã'),'NDN'),[S('Đúng',1),['glide',0.6,125,-70],['say','Đúng mã']],[['say','Sai mã']]]]]]
],
gestures:[T([H(1),H(2),H(1),D(0.9)],{Mã:'NDN',Đúng:1,x:125}),T([H(2),H(1),H(1),D(1)],{Mã:'DNN',Đúng:0,x:-125}),T([H(1),H(2)],{Mã:'ND',Đúng:0,x:-125}),T([H(1),H(2),H(1),D(0.9),H(0)],{Mã:'',Đúng:0,x:-125})],
bug:s=>bad(s,r=>r[0]==='='&&r[2]==='NDN',E(V('Mã'),'DNN'),'condition'),
criteria:['Hai nút tạo chuỗi tín hiệu thật','Thêm từng ký tự, dừng đúng ba','So đúng NDN thì thuyền mới đi, sai hoặc thiếu không đi','Mã · đối chiếu nhầm','Đổi mã chuẩn thành DNN.'],hint:'Mã mới:Thử D-N-D và sửa điều kiện.'
},
{
id:'S135',bg:'nui-rung',positions:[[-135,-50],[125,-50],[-110,125],[80,125],[0,30]],sizes:[38,32,30,30,42],vars:['Xa','Trễ','Mức','Đáp','Bận','i'],hiddenVars:['i','Bận'],
guide:'Bấm Thẻ số chọn xa 1,2,3; Mốc vàng dịch tới vị trí tương ứng. Bấm Nốt nhạc phát tín hiệu hình, Cú đáp sau Xa×0,5 giây, mức đáp nhỏ đi khi xa. Đồng hồ ghi các nửa giây đang chờ. Không cần loa.',
scripts:[
[0,['flag'],S('Xa',1),S('Trễ',0),S('Mức',0),S('Đáp',0),S('Bận',0),['wear','Một'],['send','Mốc'],['send','Chờ']],
[2,['click'],['if',E(V('Bận'),0),[S('Xa',A(['mod',V('Xa'),3],1)),['send','Mốc']]]],
[4,['receive','Mốc'],['x',M(X(V('Xa'),60),120)]],
[0,['click'],['if',E(V('Bận'),0),[S('Bận',1),S('Đáp',0),S('Trễ',0),S('Mức',0),['send','Chờ'],['wear','Hai'],['say','Tín hiệu gốc'],['send','Đếm'],['send','Vọng'],['wear','Một'],['say',''],S('Bận',0)]]],
[1,['receive','Chờ'],['wear','Một'],['say','']],
[3,['receive','Đếm'],['repeat',V('Xa'),[['wait',0.5],C('Trễ',0.5),['say',J('Trễ ',V('Trễ'))]]]],
[1,['receive','Vọng'],S('Mức',M(100,X(V('Xa'),25))),S('Đáp',1),['wear','Hai'],['say',J('Đáp mức ',V('Mức'))]]
],
gestures:[T([H(0),D(1.2)],{Xa:1,Trễ:0.5,Mức:75,Đáp:1,fifthX:-60}),T([H(2),H(0),D(1.6)],{Xa:2,Trễ:1,Mức:50,Đáp:1,fifthX:0}),T([H(2),H(2),H(0),D(0.3)],{Xa:3,Đáp:0}),T([H(2),H(2),H(0),D(2.1)],{Xa:3,Trễ:1.5,Mức:25,Đáp:1,fifthX:60}),T([H(0),D(1.2),H(2),H(2),H(0),D(0.3)],{Xa:3,Mức:0,Đáp:0,otherWear:1})],
bug:s=>bad(s,r=>r[0]==='set'&&r[1]==='Mức'&&Array.isArray(r[2]),S('Mức',100)),
criteria:['Ba mức khoảng cách điều khiển mốc thật','Tín hiệu đáp chỉ sau đủ số nửa giây','Mức đáp 75/50/25 theo khoảng cách, báo trực quan','Tiếng vọng · không giảm mức','Luôn đặt mức đáp bằng 100.'],hint:'Đổi tỉ lệ:Thử giảm 20 mỗi mức xa.',printCompact:true
},
{
id:'S145',bg:'san-khau-nhac',positions:[[-148,-35],[150,5],[150,125],[170,-115],[-65,140]],sizes:[31,29,26,25,25],vars:['Vị trí','Chọn','Lượt','i','Sai khác','Báo'],hiddenVars:['i','Vị trí','Sai khác','Báo'],lists:{Gốc:['A','B','A','C'],Đổi:[],Dãy:[]},visibleLists:{Dãy:[190,65,100,280]},
guide:'Đồng hồ đổi chỗ sai 1..4. Bấm Nốt nhạc xem hai dãy 4 ký hiệu, lần lượt hiện từng ký hiệu. Dãy hai có đúng một chữ D thay thế. Thẻ số chọn vị trí khác, Cú xác nhận, Bạn nhỏ báo đúng/sai. Không cần loa.',
scripts:[
[0,['flag'],S('Vị trí',1),S('Chọn',1),S('Lượt',0),S('Sai khác',0),S('Báo','Xem hai lượt'),['wipe','Đổi'],['wipe','Dãy']],
[4,['click'],['if',['not',E(V('Lượt'),1)],[S('Vị trí',A(['mod',V('Vị trí'),4],1)),S('Lượt',0),['wipe','Dãy']]]],
[2,['click'],['if',['not',E(V('Lượt'),1)],[S('Chọn',A(['mod',V('Chọn'),4],1))]]],
[0,['click'],['if',['not',E(V('Lượt'),1)],[S('Lượt',1),S('i',0),['wipe','Đổi'],['wipe','Dãy'],['repeat',4,[C('i',1),['say',I(V('i'),'Gốc')],['push',I(V('i'),'Gốc'),'Dãy'],['wait',0.25],['either',E(V('i'),V('Vị trí')),[['push','D','Đổi']],[['push',I(V('i'),'Gốc'),'Đổi']]]]],S('i',0),['push','---','Dãy'],['repeat',4,[C('i',1),['say',I(V('i'),'Đổi')],['push',I(V('i'),'Đổi'),'Dãy'],['wait',0.25]]],['say',''],S('Lượt',2)]]],
[1,['click'],['if',E(V('Lượt'),2),[S('Sai khác',0),S('i',0),['repeat',4,[C('i',1),['if',['not',E(I(V('i'),'Gốc'),I(V('i'),'Đổi'))],[S('Sai khác',V('i'))]]]],['either',E(V('Chọn'),V('Sai khác')),[S('Báo','Đúng')],[S('Báo','Sai')]],['send','Kết quả']]]],
[3,['receive','Kết quả'],['say',J(J(V('Báo'),': '),V('Sai khác'))]]
],
gestures:[T([H(4),H(2),H(0),D(2.8),H(1)],{Lượt:2,Chọn:2,'Sai khác':2,Báo:'Đúng',list:'A,B,A,C,---,A,D,A,C'}),T([H(4),H(0),D(2.8),H(1)],{Lượt:2,Chọn:1,'Sai khác':2,Báo:'Sai',list:'A,B,A,C,---,A,D,A,C'}),T([H(4),H(4),H(2),H(2),H(0),D(2.8),H(1)],{'Sai khác':3,Báo:'Đúng',Chọn:3,list:'A,B,A,C,---,A,B,D,C'}),T([H(1)],{Lượt:0,'Sai khác':0,Báo:'Xem hai lượt'})],
bug:s=>bad(s,r=>r[0]==='='&&Array.isArray(r[1])&&r[1][1]==='Chọn',E(V('Chọn'),1),'condition'),
criteria:['Tạo hai dãy theo vị trí đổi, trình chiếu từng ký hiệu','So từng phần tử để tìm duy nhất vị trí khác','Chọn rồi đối chiếu đúng/sai, có bằng chứng hai dãy','Tìm khác · luôn chọn vị trí 1','Thay điều kiện bằng chọn=1, thử đổi vị trí.'],hint:'Dãy dài hơn:Thêm phần tử thứ 5 và cập nhật số vòng lặp.',printCompact:true
}
,
{
id:'S163',bg:'dong-co',positions:[[0,-95],[-170,-80],[14,127.2]],sizes:[15,27,70],layers:[1,2,3],vars:[],pen:true,
guide:'Chân cột nằm ngay dưới cờ tại x=0. Đặt chuột ở chân cột, giữ và kéo thẳng lên tới gốc cờ. Bút chỉ đổi y nên nét đứng kể cả khi tay hơi lệch ngang; thả chuột thì nhấc bút. Cờ xanh xóa.',
scripts:[
[0,['flag'],['up'],['go',0,-95],['clear'],['loop',[['either',['pressed'],[['down'],['go',['pos'],['my']]],[['up']]]]]],
[1,['flag'],['say','Kéo lên!']]
],
gestures:[T([{drag:[[0,-95],[10,0],[25,55],[25,95]]}],{x:0,y:95,penLength:190,minY:-95,maxX:0}),T([{drag:[[0,-95],[0,-40],[0,20]]}],{x:0,y:20,penLength:115,minY:-95,maxX:0}),T([D(1)],{x:0,y:-95,lines:0})],
bug:s=>bad(s,r=>r[0]==='go'&&Array.isArray(r[1]),['go',['mx'],['my']]),
criteria:['Bắt đầu ở chân cột, cờ xanh xóa','Giữ chuột vẽ nét đứng, thả nhấc bút','Tay lệch x vẫn đi cùng cột tới cờ','Nét đứng · lệch x','Dùng tọa độ x chuột sẽ tạo nét xiên.'],hint:'Cột thấp hơn:Kéo dừng ở y=40.'
},
{
id:'S170',bg:'san-khau-nhac',positions:[[-70,-80],[-160,110],[45,-115]],sizes:[28,30,25],vars:['Góc'],pen:true,
guide:'Kéo Rèm (tay quạt) ngang bên phải; số Góc bằng nửa x của tay. Bấm Bạn nhỏ để vẽ 4 nan từ gốc (-70,-80), từ hướng 0 đến đúng góc tay chia đều 3 khoảng. Cờ xanh xóa.',
scripts:[
[0,['flag'],S('Góc',30),['clear']],
[2,['flag'],['go',60,-115],['loop',[['if',['pressed'],[['if',G(['mx'],0),[['x',['mx']],S('Góc',['/', ['pos'],2])]]]]]]],
[1,['click'],['send','Mở']],
[0,['receive','Mở'],['clear'],['dir',0],['repeat',4,[['go',-70,-80],['down'],['move',85],['up'],['turn',['/',V('Góc'),3]]]]]
],
gestures:[T([{drag:[[60,-115],[90,-115],[120,-115]]},H(1)],{Góc:60,thirdX:120,lines:4,dir:80}),T([{drag:[[60,-115],[40,-115],[30,-115]]},H(1)],{Góc:15,lines:4,dir:20}),T([H(1)],{Góc:30,lines:4,dir:40})],
bug:s=>bad(s,r=>r[0]==='turn',['turn',V('Góc')]),
criteria:['Kéo được tay quạt để điều khiển góc','Bốn nan chung đúng một gốc','Góc tăng đều theo số đo thực; nan cuối đúng hướng tay','Quạt · không chia góc','Quay cả Góc sau mỗi nan thay vì chia 3.'],hint:'Sáu nan:Chia Góc thành 5 khoảng.'
},
{
id:'S176',bg:'san-truong',positions:[[-100,55],[-150,-100],[125,110]],sizes:[24,30,32],vars:['Rộng','Giữa'],pen:true,
guide:'Bấm Thẻ số để đổi chiều rộng 80,120,160. Bấm Bạn nhỏ: Bút vẽ ngang từ x=-100, quay về đúng trung điểm bằng Rộng/2, rồi vẽ thân xuống. Cờ xanh xóa.',
scripts:[
[0,['flag'],S('Rộng',80),S('Giữa',-60),['up'],['clear'],['go',-100,55]],
[2,['click'],S('Rộng',A(80,['mod',M(A(V('Rộng'),40),80),120]))],
[1,['click'],['send','Vẽ']],
[0,['receive','Vẽ'],['up'],['clear'],['go',-100,55],['dir',90],['width',4],['down'],['move',V('Rộng')],['up'],['turn',180],['move',['/',V('Rộng'),2]],S('Giữa',['pos']),['dir',180],['down'],['move',100],['up'],['say',J('Giữa x=',V('Giữa'))]]
],
gestures:[T([H(1)],{Rộng:80,Giữa:-60,x:-60,y:-45,lines:2}),T([H(2),H(1)],{Rộng:120,Giữa:-40,x:-40,y:-45,lines:2}),T([H(2),H(2),H(1)],{Rộng:160,Giữa:-20,x:-20,y:-45,lines:2})],
bug:s=>bad(s,r=>r[0]==='move'&&Array.isArray(r[1])&&r[1][0]==='/', ['move',V('Rộng')]),
criteria:['Chọn được ba độ rộng thực','Vẽ ngang, tính Rộng/2 và quay lại giữa','Thân T thẳng xuống từ đúng trung điểm','Chữ T · sai trung điểm','Quay về hết chiều rộng thay vì một nửa.'],hint:'Cỡ mới:Thay bước đổi 40 bằng 20.'
},
{
id:'S185',bg:'khu-vuon',positions:[[-30,-45],[155,-100],[155,95],[-30,-45]],sizes:[12,28,28,23],layers:[1,2,2,4],vars:['Cạnh','i','X','Y','Góc','Báo'],hiddenVars:['i','X','Y','Góc'],pen:true,
guide:'Cờ xanh vẽ lục giác đầu cạnh 45. Chạm trực tiếp một trong sáu Hoa ở giữa cạnh. Bút ghi điểm và hướng cạnh đó, quay lại cạnh, đảo hướng để vẽ lục giác phía ngoài. Ong cho vẽ lại cạnh đã chọn; Đồng hồ báo cạnh chung.',
scripts:[
[0,['flag'],S('Cạnh',0),S('Báo','Chọn cạnh'),['send','Vẽ']],
[3,['flag'],['go',-30,-45],['dir',90],['show'],['repeat',6,[['move',22.5],['clone','_myself_'],['move',22.5],['turn',-60]]],['hide']],
[3,['click'],S('Cạnh',A(['/', ['mod',M(90,['heading']),360],60],1)),['send','Vẽ']],
[1,['click'],['send','Vẽ']],
[0,['receive','Vẽ'],['clear'],['up'],['go',-30,-45],['dir',90],S('i',0),['width',3],['down'],['repeat',6,[C('i',1),['if',E(V('i'),V('Cạnh')),[S('X',['pos']),S('Y',['height']),S('Góc',['-',90,X(60,M(V('i'),1))])]],['move',45],['turn',-60]]],['up'],['if',G(V('Cạnh'),0),[['go',V('X'),V('Y')],['dir',V('Góc')],['move',45],['turn',180],['down'],['repeat',6,[['move',45],['turn',-60]]],['up'],S('Báo',J('Chung cạnh ',V('Cạnh'))),['send','Xong']]]],
[2,['receive','Xong'],['say',V('Báo')]]
],
gestures:[T([D(1.5),P(-7.5,-45,'Hoa'),D(2)],{Cạnh:1,Báo:'Chung cạnh 1',x:15,y:-45,lines:12,penLength:540,minY:-122.94,maxX:37.5}),T([D(1.5),P(26.25,-25.51,'Hoa'),D(2)],{Cạnh:2,Báo:'Chung cạnh 2',x:37.5,y:-6.03,lines:12,penLength:540,minY:-83.97,maxX:105}),T([D(1.5),P(26.25,13.46,'Hoa'),D(2)],{Cạnh:3,Báo:'Chung cạnh 3',x:15,y:32.94,lines:12,penLength:540,minY:-45,maxY:71.91}),T([D(2)],{Cạnh:0,Báo:'Chọn cạnh',lines:6,penLength:270,flowerCount:6})],
bug:s=>bad(s,r=>r[0]==='move'&&r[1]===45,['move',40]),
criteria:['Chạm một trong sáu dấu Hoa giữa cạnh thực','Ghi điểm và hướng đầu cạnh trong vòng lặp','Vẽ lục giác bên kia cùng cạnh, đúng hình và đúng điểm cuối','Lục giác · khác chiều dài','Đổi chiều dài cạnh lục giác đầu thành 40, hai ô không cùng cạnh.'],hint:'Cạnh mới:Đổi cạnh dài 45 thành 40.',printCompact:true
},
{
id:'S195',bg:'dong-co',positions:[[-120,-80],[-170,-132],[155,125],[170,-125],[-10,145]],sizes:[14,25,25,27,42],vars:['Bước','Cạnh','Đoạn','Dư','Tổng','i','Báo','Mẫu'],hiddenVars:['i','Mẫu','Cạnh','Đoạn','Tổng','Báo'],pen:true,lists:{Dãy:[]},visibleLists:{Dãy:[340,110,125,145]},
guide:'Bấm Thẻ số để chọn bước mẫu 30,40,50. Bấm Đồng hồ đổi mẫu vuông/nhô. Bấm Bạn nhỏ: Bút đi bốn cạnh hình vuông dài 160. Mỗi cạnh lặp mẫu theo số đoạn nguyên vừa đủ; vẽ phần dư bằng nét thẳng, quay 90° chính xác. Cờ báo tổng phần dư, cờ xanh xóa.',
scripts:[
[0,['flag'],S('Bước',30),S('Mẫu',0),S('Cạnh',0),S('Tổng',0),S('Dư',0),S('Báo','Chọn mẫu'),['wipe','Dãy'],['up'],['clear'],['go',-120,-80]],
[2,['click'],S('Bước',A(30,['mod',M(A(V('Bước'),10),30),30]))],
[3,['click'],S('Mẫu',M(1,V('Mẫu'))),['say',J('Mẫu ',V('Mẫu'))]],
[1,['click'],['send','Viền']],
[0,['receive','Viền'],['clear'],['wipe','Dãy'],['up'],['go',-120,-80],['dir',90],S('Cạnh',0),S('Tổng',0),S('Dư',['mod',160,V('Bước')]),S('Đoạn',['/',M(160,V('Dư')),V('Bước')]),['width',3],['down'],['repeat',4,[C('Cạnh',1),['repeat',V('Đoạn'),[['turn',-90],['move',A(8,X(5,V('Mẫu')))],['turn',90],['move',V('Bước')],['turn',90],['move',A(8,X(5,V('Mẫu')))],['turn',-90]]],['if',G(V('Dư'),0),[['move',V('Dư')]]],C('Tổng',V('Dư')),['push',J(J('Cạnh ',V('Cạnh')),J(' dư ',V('Dư'))),'Dãy'],['turn',-90]]],['up'],S('Báo',J('Dư cuối ',V('Dư'))),['send','Xong']],
[4,['receive','Xong'],['say',V('Báo')]]
],
gestures:[T([H(1),D(5)],{Bước:30,Cạnh:4,Dư:10,Tổng:40,x:-120,y:-80,lines:64,penLength:960,list:'Cạnh 1 dư 10,Cạnh 2 dư 10,Cạnh 3 dư 10,Cạnh 4 dư 10'}),T([H(2),H(1),D(5)],{Bước:40,Cạnh:4,Dư:0,Tổng:0,x:-120,y:-80,lines:48,penLength:896}),T([H(2),H(2),H(3),H(1),D(5)],{Bước:50,Cạnh:4,Dư:10,Tổng:40,x:-120,y:-80,lines:40,penLength:952})],
bug:s=>bad(s,r=>r[0]==='set'&&r[1]==='Dư'&&Array.isArray(r[2]),S('Dư',0)),
criteria:['Chọn bước và mẫu viền độc lập','Tính số đoạn nguyên và dư, lặp đúng bốn cạnh','Quay góc đúng, khép kín, ghi dư từng cạnh','Viền · bỏ phần dư','Bỏ phần dư khiến đường không khép chính xác.'],hint:'Khung khác:Đổi cạnh 160 thành 180.',printCompact:true
}
,{
id:'S213',bg:'lop-hoc',positions:[[-145,-75],[145,-75],[0,45],[0,45]],sizes:[36,35,100,100],layers:[2,2,4,1],upright:false,vars:['Giờ'],
guide:'Bấm Đồng hồ để chỉnh giờ thêm 3 (quay vòng 12). Bấm Bạn nhỏ để tiến đúng một giờ. Kim giờ ở giữa chỉ góc tương ứng; sau 12 là 1. Cờ xanh về giờ 12.',
scripts:[
[0,['flag'],S('Giờ',12)],
[0,['click'],S('Giờ',A(['mod',A(V('Giờ'),2),12],1))],
[1,['click'],S('Giờ',A(['mod',V('Giờ'),12],1))],
[2,['flag'],['loop',[['dir',X(30,V('Giờ'))]]]]
],
gestures:[T([H(1)],{Giờ:1,thirdDir:30}),T([H(0),H(1)],{Giờ:4,thirdDir:120}),T([H(0),H(0),H(0),H(1)],{Giờ:10,thirdDir:-60})],
bug:s=>bad(s,r=>r[0]==='set'&&r[1]==='Giờ'&&JSON.stringify(r[2])===JSON.stringify(A(['mod',V('Giờ'),12],1)),S('Giờ',A(V('Giờ'),1))),
criteria:['Chỉnh giờ bằng nút Đồng hồ','Tiến đúng một giờ kể cả qua 12','Kim chỉ góc tương ứng với giờ','Kim giờ · không quay vòng','Bỏ lấy dư 12 làm giờ thành 13.'],hint:'Lùi một giờ:Thử phép chia dư cho giờ trước.'
},
{
id:'S220',bg:'khu-vuon',positions:[[-100,-65],[130,-65],[0,80]],sizes:[45,32,75],vars:['Quả','Giỏ đầy','Rời'],
guide:'Bấm Quả để chọn số quả 7, 8, 9. Bấm Bạn nhỏ: xếp 3 quả mỗi giỏ, mỗi khi đủ 3 thì thêm một giỏ đầy; hiện số quả còn rời. Đổi số quả và tính lại.',
scripts:[
[0,['flag'],S('Quả',7),S('Giỏ đầy',0),S('Rời',0)],
[2,['click'],S('Quả',A(7,['mod',M(A(V('Quả'),1),7),3]))],
[1,['click'],S('Giỏ đầy',0),S('Rời',V('Quả')),['until',L(V('Rời'),3),[C('Rời',-3),C('Giỏ đầy',1)]],['send','Đầy']],
[0,['receive','Đầy'],['wear','Hai'],['say',J(J(V('Giỏ đầy'),' giỏ, rời '),V('Rời'))]]
],
gestures:[T([H(2),H(2),H(1)],{Quả:9,'Giỏ đầy':3,Rời:0,wear:2}),T([H(1)],{Quả:7,'Giỏ đầy':2,Rời:1}),T([H(2),H(1)],{Quả:8,'Giỏ đầy':2,Rời:2})],
bug:s=>bad(s,r=>r[0]==='add'&&r[1]==='Rời',C('Rời',-2)),
criteria:['Chọn được số quả thực','Lặp lấy đúng 3 quả trên mỗi giỏ','Báo đúng giỏ đầy và phần rời kể cả chia hết','Xếp giỏ · trừ nhầm','Trừ 2 thay vì 3.'],hint:'Giỏ 4 quả:Đổi ngưỡng và số quả trừ mỗi lượt.'
},
{
id:'S226',bg:'dong-co',positions:[[20,125],[150,120],[-150,-25],[-120,-105],[120,-105]],sizes:[27,30,18,65,65],vars:['Phần','Trái','Phải','Bước','i'],hiddenVars:['i'],pen:true,
guide:'Kéo mốc trái và mốc phải theo hàng dưới (kéo từng mốc, giữ mốc trái trước mốc phải). Bấm Thẻ số đổi 2 hoặc 4 phần. Bấm Bút vẽ: Bút tính khoảng cách mỗi phần rồi kẻ vạch ở cả hai đầu và các điểm chia đều.',
scripts:[
[0,['flag'],S('Phần',2),S('Trái',-120),S('Phải',120)],
[0,['click'],S('Phần',M(6,V('Phần')))],
[3,['flag'],['x',-120],['loop',[['if',['pressed'],[['if',L(['distance','_mouse_'],70),[['x',['mx']],S('Trái',['pos'])]]]]]]],
[4,['flag'],['x',120],['loop',[['if',['pressed'],[['if',L(['distance','_mouse_'],70),[['x',['mx']],S('Phải',['pos'])]]]]]]],
[2,['click'],['clear'],S('Bước',['/',M(V('Phải'),V('Trái')),V('Phần')]),['go',V('Trái'),-65],['repeat',A(V('Phần'),1),[['down'],['dy',35],['up'],['dy',-35],['dx',V('Bước')]]],['go',-150,-25]]
],
gestures:[T([{drag:[[-120,-105],[-100,-105],[-90,-105]]},H(2),D(1)],{Trái:-90,Phải:120,Bước:105,thirdX:-150,lines:3,penLength:105}),T([{drag:[[120,-105],[90,-105],[60,-105]]},H(0),H(2),D(1)],{Trái:-120,Phải:60,Bước:45,thirdX:-150,lines:5}),T([{drag:[[-120,-105],[-90,-105],[-60,-105]]},{drag:[[120,-105],[135,-105],[150,-105]]},H(2),D(1)],{Phần:2,Trái:-60,Phải:150,Bước:105,lines:3,thirdX:-150})],
bug:s=>bad(s,r=>r[0]==='set'&&r[1]==='Bước',S('Bước',['/',M(V('Phải'),V('Trái')),A(V('Phần'),1)])),
criteria:['Hai mốc kéo được độc lập','Tính khoảng giữa chia số phần đã chọn','Kẻ đủ phần+1 vạch ở đúng hai đầu','Chia khoảng · sai số phần','Chia cho số vạch thay vì số phần.'],hint:'Chia 3 phần:Đổi quy tắc nút chọn.',printCompact:true
},
{
id:'S235',bg:'lop-hoc',positions:[[-130,70],[130,-90],[0,70],[130,70]],sizes:[32,28,30,30],vars:['A','B','C','i','j','k','N','Lớn'],hiddenVars:['i','j','k','N','Lớn'],lists:{Số:[],Dãy:[]},visibleLists:{Dãy:[5,152,140,202]},
guide:'Thẻ số chọn A=0 hoặc 1; Bạn nhỏ chọn B=2 hoặc 4; Rô-bốt chọn C=7 hoặc 9. Bấm Cáo thử mọi cách xếp đủ ba thẻ: không cho 0 đứng đầu. Xem danh sách số đã thử và số lớn nhất.',
scripts:[
[0,['flag'],S('A',0),S('B',2),S('C',7),S('Lớn',0),['wipe','Dãy']],
[0,['click'],S('A',M(1,V('A')))],
[2,['click'],S('B',M(6,V('B')))],
[3,['click'],S('C',M(16,V('C')))],
[1,['click'],['wipe','Số'],['wipe','Dãy'],['push',V('A'),'Số'],['push',V('B'),'Số'],['push',V('C'),'Số'],S('Lớn',0),S('i',0),['repeat',3,[C('i',1),['if',G(I(V('i'),'Số'),0),[S('j',0),['repeat',3,[C('j',1),['if',['not',E(V('i'),V('j'))],[S('k',M(M(6,V('i')),V('j'))),S('N',A(A(X(100,I(V('i'),'Số')),X(10,I(V('j'),'Số'))),I(V('k'),'Số'))),['push',V('N'),'Dãy'],['if',G(V('N'),V('Lớn')),[S('Lớn',V('N'))]]]]]]]]]],['say',J('Lớn nhất ',V('Lớn'))]]
],
gestures:[T([H(1),D(2)],{A:0,B:2,C:7,Lớn:720,list:'207,270,702,720'}),T([H(0),H(2),H(3),H(1),D(2)],{A:1,B:4,C:9,Lớn:941,list:'149,194,419,491,914,941'}),T([H(2),H(1),D(2)],{Lớn:740,list:'407,470,704,740'})],
bug:s=>bad(s,r=>r[0]==='>'&&JSON.stringify(r[1])===JSON.stringify(I(V('i'),'Số')),G(I(V('i'),'Số'),-1),'condition'),
criteria:['Ba thẻ chọn được giá trị độc lập','Thử đủ các hoán vị khác vị trí, bỏ số 0 đứng đầu','Danh sách thử và giá trị lớn nhất được cập nhật','Ghép số · cho 0 đứng đầu','Đổi điều kiện trên chữ số đầu thành lớn hơn -1.'],hint:'Bốn thẻ:Thử lập cách duyệt bốn vị trí.',printCompact:true
},
{
id:'S245',bg:'lop-hoc',positions:[[135,-110],[-15,125],[0,-105],[165,10],[120,125]],sizes:[30,27,27,26,65],vars:['Hạn','Trang','Ngày rảnh','Mỗi','Dư','Ngày','N','Tổng'],hiddenVars:['Ngày','N','Tổng'],lists:{Rảnh:[1,3,4,6,7],Dãy:[]},visibleLists:{Dãy:[5,175,145,177]},
guide:'Bấm Đồng hồ chọn hạn 3,5,7 ngày; bấm Sách chọn 11,14,17 trang. Lịch rảnh ngày 1,3,4,6,7. Bấm Cú: lập lịch đọc đều trên những ngày rảnh không sau hạn, trang dư dồn ngày rảnh đầu. Bạn nhỏ và Rô-bốt báo tổng và hạn.',
scripts:[
[0,['flag'],S('Hạn',3),S('Trang',11),S('Ngày rảnh',0),S('Mỗi',0),S('Dư',0),S('Tổng',0),['wipe','Dãy']],
[1,['click'],S('Hạn',A(3,['mod',M(A(V('Hạn'),2),3),6]))],
[4,['click'],S('Trang',A(11,['mod',M(A(V('Trang'),3),11),9]))],
[0,['click'],S('Ngày rảnh',0),['wipe','Dãy'],S('Ngày',0),['repeat',5,[C('Ngày',1),['if',L(I(V('Ngày'),'Rảnh'),A(V('Hạn'),1)),[C('Ngày rảnh',1)]]]],S('Dư',['mod',V('Trang'),V('Ngày rảnh')]),S('Mỗi',['/',M(V('Trang'),V('Dư')),V('Ngày rảnh')]),S('Ngày',0),S('Tổng',0),['repeat',V('Ngày rảnh'),[C('Ngày',1),S('N',V('Mỗi')),['if',E(V('Ngày'),1),[C('N',V('Dư'))]],['push',J(J(I(V('Ngày'),'Rảnh'),': '),V('N')),'Dãy'],C('Tổng',V('N'))]],['send','Báo']],
[2,['receive','Báo'],['either',E(V('Tổng'),V('Trang')),[['say',J('Đủ ',V('Tổng'))],['wear','Hai']],[['say','Thiếu trang'],['wear','Một']]]],
[3,['receive','Báo'],['say',J('Hạn ',V('Hạn'))]]
],
gestures:[T([H(0),D(2)],{Hạn:3,Trang:11,'Ngày rảnh':2,Mỗi:5,Dư:1,Tổng:11,list:'1: 6,3: 5'}),T([H(1),H(4),H(0),D(2)],{Hạn:5,Trang:14,'Ngày rảnh':3,Mỗi:4,Dư:2,Tổng:14,list:'1: 6,3: 4,4: 4'}),T([H(1),H(1),H(4),H(4),H(0),D(2)],{Hạn:7,Trang:17,'Ngày rảnh':5,Mỗi:3,Dư:2,Tổng:17,list:'1: 5,3: 3,4: 3,6: 3,7: 3'})],
bug:s=>bad(s,r=>r[0]==='add'&&r[1]==='N',C('N',0)),
criteria:['Đổi hạn và số trang riêng','Đếm ngày rảnh không vượt hạn và chia trang nguyên','Dồn dư vào ngày đầu, tổng đúng số trang','Lịch đọc · mất trang lẻ','Bỏ cộng phần dư.'],hint:'Tuần mới:Thay ngày rảnh trong danh sách.',printCompact:true
},
{
id:'S263',bg:'khu-vuon',positions:[[0,-20],[100,-20],[30,-20]],sizes:[30,28,28],layers:[1,2,3],vars:[],
guide:'Di chuyển chuột: Bướm theo chuột. Khi tâm Bướm sát điểm cánh phải Ong dưới 22 bước, Hoa đổi màu và hiện ở vị trí cánh Ong. Rời ra, dấu màu biến mất.',
scripts:[
[1,['flag'],['loop',[['go',['mx'],['my']]]]],
[2,['flag'],['loop',[['either',L(['distance','Bướm'],22),[['wear','Hai'],['show']],[['wear','Một'],['hide']]]]]]
],
gestures:[T([{mouse:[35,-20]},D(0.5)],{thirdVisible:1,thirdWear:2,other:35,otherY:-20}),T([{mouse:[100,-20]},D(0.5)],{thirdVisible:0,other:100}),T([{mouse:[35,-20]},D(0.5),{mouse:[100,80]},D(0.5)],{thirdVisible:0,other:100,otherY:80})],
bug:s=>bad(s,r=>r[0]==='<'&&r[2]===22,G(['distance','Bướm'],22),'condition'),
criteria:['Bướm theo chuột thật','Dấu Hoa chỉ hiện khi cánh sát nhau','Rời cánh thì mất dấu, không cần bấm','Chạm · đảo ngưỡng','Đảo nhỏ hơn thành lớn hơn.'],hint:'Đổi độ nhạy:Thử ngưỡng 16.'
},
{
id:'S270',bg:'lop-hoc',positions:[[-110,-45],[145,-65],[105,65]],sizes:[30,35,75],vars:['Số'],hiddenVars:[],lists:{Dãy:[]},visibleLists:{Dãy:[175,70,110,125]},
guide:'Bấm Thẻ số đổi 2,3,4,5. Bấm Ổ khóa để thử thẻ: chỉ chẵn và chưa có trong Dãy thì cửa mở, lưu số đã dùng; thẻ biến mất cho tới khi bấm cửa chọn thẻ mới.',
scripts:[
[0,['flag'],S('Số',2),['wipe','Dãy'],['show']],
[0,['click'],['send','Thẻ']],
[2,['click'],['send','Thẻ']],
[0,['receive','Thẻ'],['show'],S('Số',A(2,['mod',M(A(V('Số'),1),2),4]))],
[1,['click'],['if',E(['mod',V('Số'),2],0),[['if',['not',['contains',V('Số'),'Dãy']],[['push',V('Số'),'Dãy'],['send','Qua']]]]]],
[0,['receive','Qua'],['hide']]
],
gestures:[T([H(1)],{Số:2,visible:0,list:'2'}),T([H(0),H(1)],{Số:3,visible:1,list:''}),T([H(1),H(2),H(0),H(1)],{Số:4,list:'2,4',visible:0}),T([H(1),H(2),H(0),H(0),H(0),H(1)],{Số:2,visible:1,list:'2'})],
bug:s=>bad(s,r=>r[0]==='='&&JSON.stringify(r[1])===JSON.stringify(['mod',V('Số'),2]),E(['mod',V('Số'),2],1),'condition'),
criteria:['Đổi thẻ bằng bấm thật','Kiểm chẵn và số chưa dùng trong danh sách','Thẻ qua mới biến mất; chọn thẻ khác bằng cửa','Cửa chẵn · nhận lẻ','Đổi phần dư 0 thành 1.'],hint:'Cửa chia hết 3:Thay phép chia dư.'
},
{
id:'S276',bg:'duong-pho',positions:[[-120,-65],[150,95],[0,-65]],sizes:[35,30,70],layers:[3,2,1],vars:['Đếm','Trước','Kéo'],hiddenVars:['Trước','Kéo'],
guide:'Giữ kéo xe qua vạch x=0. Chỉ đếm khi tâm xe từ x âm sang x không âm, đi lùi không đếm; giữ bên phải không cộng thêm. Rô-bốt đọc số lượt.',
scripts:[
[0,['flag'],S('Đếm',0),S('Trước',-120),S('Kéo',0),['go',-120,-65],['loop',[['either',['pressed'],[['if',L(['distance','_mouse_'],50),[S('Kéo',1)]],['if',E(V('Kéo'),1),[['x',['mx']],['if',L(V('Trước'),0),[['if',['not',L(['pos'],0)],[C('Đếm',1),['send','Báo']]]]],S('Trước',['pos'])]]],[S('Kéo',0)]]]]],
[1,['receive','Báo'],['say',J('Qua ',V('Đếm'))]]
],
gestures:[T([{drag:[[-120,-65],[-60,-65],[20,-65],[90,-65]]}],{Đếm:1,x:90}),T([{drag:[[-120,-65],[-80,-65],[-40,-65]]}],{Đếm:0,x:-40}),T([{drag:[[-120,-65],[-60,-65],[40,-65],[-40,-65],[55,-65]]}],{Đếm:2,x:55}),T([{drag:[[-120,-65],[10,-65],[100,-65],[-90,-65]]}],{Đếm:1,x:-90})],
bug:s=>bad(s,r=>r[0]==='<'&&JSON.stringify(r[1])===JSON.stringify(V('Trước')),G(V('Trước'),0),'condition'),
criteria:['Xe nhận kéo thật, thả thì dừng','So tọa độ tâm trước và sau qua biên','Chỉ đếm từ trái sang phải, quay lại không đếm','Qua vạch · chiều ngược','Đảo điều kiện vị trí trước.'],hint:'Vạch ở x=30:Đổi cả hai phép so sánh.',printCompact:true
},
{
id:'S285',bg:'ao-sen',positions:[[-155,-65],[155,80],[0,0],[0,0],[0,0]],sizes:[32,30,80,160,100],layers:[3,3,4,1,5],vars:['Mực','Bơm','Lượt','Kéo'],hiddenVars:['Kéo'],
guide:'Kéo giọt nước theo chiều dọc bình. Dưới -50 mở bơm, đạt 50 trở lên ngắt; khoảng -50 đến dưới 50 giữ trạng thái trước. Ếch và Cá báo trạng thái cùng số lượt bật.',
scripts:[
[0,['flag'],S('Mực',0),S('Bơm',0),S('Lượt',0),S('Kéo',0),['wear','Một'],['say','Bơm tắt']],
[2,['flag'],['go',0,0],['loop',[['either',['pressed'],[['if',L(['distance','_mouse_'],45),[S('Kéo',1)]],['if',E(V('Kéo'),1),[['go',0,['my']],S('Mực',['height']),['if',L(V('Mực'),-50),[['if',E(V('Bơm'),0),[S('Bơm',1),C('Lượt',1),['send','Bật']]]]],['if',['not',L(V('Mực'),50)],[['if',E(V('Bơm'),1),[S('Bơm',0),['send','Tắt']]]]]]]],[S('Kéo',0)]]]]],
[0,['receive','Bật'],['wear','Hai'],['say','Bơm bật']],
[0,['receive','Tắt'],['wear','Một'],['say','Bơm tắt']],
[1,['receive','Bật'],['say',J('Lượt bật ',V('Lượt'))]],
[1,['receive','Tắt'],['say','Đã đủ nước']]
],
gestures:[T([{drag:[[0,0],[0,-30],[0,-80],[0,25]]}],{Mực:25,Bơm:1,Lượt:1,wear:2}),T([{drag:[[0,0],[0,-80],[0,25],[0,65]]}],{Mực:65,Bơm:0,Lượt:1,wear:1}),T([{drag:[[0,0],[0,25],[0,-10]]}],{Mực:-10,Bơm:0,Lượt:0,wear:1}),T([{drag:[[0,0],[0,-80],[0,80],[0,-80]]}],{Bơm:1,Lượt:2,wear:2})],
bug:s=>bad(s,r=>r[0]==='<'&&r[2]===50,L(V('Mực'),0),'condition'),
criteria:['Kéo mực thật trong bình','Mở dưới -50, ngắt từ 50, đếm lượt mở','Trạng thái giữ nguyên giữa hai ngưỡng','Bơm · ngắt sớm','Đổi ngưỡng ngắt từ 50 thành 0.'],hint:'Hai ngưỡng khác:Thử -60 và 60.',printCompact:true
},
{
id:'S295',bg:'khu-vuon',positions:[[-145,-90],[165,-105],[-20,130],[155,130],[-110,65]],sizes:[30,30,27,27,58],vars:['i','Chọn','T','Mật','Còn','Báo','N'],hiddenVars:['i','T','N'],lists:{Ghé:[-10,-10,-10],Dãy:[]},visibleLists:{Dãy:[158,225,132,130]},
guide:'Ba hoa trái-giữa-phải là ba bông riêng. Bấm hoa lấy một mật; bông đó cần 3 giây để tạo lại mật. Đồng hồ cập nhật bản đồ Hoa sẵn sàng theo thời gian thật. Ong bay tới bông đã chọn, Bướm báo còn chờ. Cờ xanh đặt lại.',
scripts:[
[0,['flag'],S('Mật',0),S('Chọn',0),S('Còn',3),S('Báo','Chọn hoa'),['reset'],['wipe','Ghé'],['repeat',3,[['push',-10,'Ghé']]],['wipe','Dãy'],['repeat',3,[['push','sẵn','Dãy']]]],
[4,['flag'],['go',-110,65],['show'],['clone','_myself_'],['go',0,65],['clone','_myself_'],['go',110,65]],
[4,['click'],S('Chọn',A(2,['round',['/',['pos'],110]])),['send','Ghé']],
[0,['receive','Ghé'],S('T',M(['timer'],I(V('Chọn'),'Ghé'))),['either',L(V('T'),3),[S('Báo','Chờ')],[['replace',V('Chọn'),['timer'],'Ghé'],C('Mật',1),S('Báo','Đã lấy'),['go',X(M(V('Chọn'),2),110),10]]],['send','Báo']],
[1,['receive','Báo'],['say',V('Báo')]],
[2,['flag'],['loop',[S('i',0),S('N',0),['repeat',3,[C('i',1),['either',L(M(['timer'],I(V('i'),'Ghé')),3),[['replace',V('i'),J(V('i'),' chờ'),'Dãy']],[['replace',V('i'),J(V('i'),' sẵn'),'Dãy'],C('N',1)]]]],S('Còn',V('N')),['wait',0.15]]]],
[3,['click'],['say',J('Sẵn: ',V('Còn'))]]
],
gestures:[T([P(-110,65,'Hoa'),P(0,65,'Hoa'),D(0.3)],{Mật:2,Chọn:2,Còn:1,Báo:'Đã lấy',x:0}),T([P(-110,65,'Hoa'),P(-110,65,'Hoa')],{Mật:1,Chọn:1,Báo:'Chờ',x:-110}),T([P(-110,65,'Hoa'),D(3.5),P(-110,65,'Hoa'),D(0.3)],{Mật:2,Chọn:1,Còn:2,Báo:'Đã lấy',x:-110}),T([P(110,65,'Hoa'),D(0.3)],{Mật:1,Chọn:3,Còn:2,x:110,list:'1 sẵn,2 sẵn,3 chờ'})],
bug:s=>bad(s,r=>r[0]==='<'&&r[2]===3,L(V('T'),30),'condition'),
criteria:['Chọn trực tiếp từng bông, theo dõi thời điểm riêng','Chờ đủ 3 giây trước khi cùng bông cho mật lại','Bản đồ cập nhật từng hoa thật; hoa khác vẫn được chọn','Ghé hoa · chờ quá dài','Đổi ngưỡng chờ thành 30 giây.'],hint:'Hoa chậm hơn:Đổi thời gian chờ thành 5 giây.',printCompact:true
}
,{
id:'S313',bg:'san-truong',positions:[[-135,-65],[135,80],[0,-25],[0,-25]],sizes:[30,28,65,100],layers:[2,2,4,1],vars:['Điểm'],
guide:'Giữ chuột trực tiếp trên Bóng; bóng lớn dần trong vòng báo. Mỗi nấc giữ là 1 điểm, cách nhau 0,25 giây. Thả khi Điểm từ 1 đến 5 để giữ điểm; quá 5 thì mất điểm. Vòng báo và biến Điểm báo thời gian. Cờ xanh bắt đầu lại.',
scripts:[
[2,['flag'],S('Điểm',0),['size',65]],
[2,['click'],S('Điểm',0),['size',65],['until',['not',['pressed']],[C('Điểm',1),['grow',5],['wait',0.25]]],['if',G(V('Điểm'),5),[S('Điểm',0)]]]
],
gestures:[T([{hold:{x:0,y:-25,actor:2,until:{Điểm:3}}},D(0.35)],{Điểm:3,thirdSize:80}),T([{hold:{x:0,y:-25,actor:2,until:{Điểm:1}}},D(0.35)],{Điểm:1,thirdSize:70}),T([{hold:{x:0,y:-25,actor:2,until:{Điểm:6}}},D(0.35)],{Điểm:0,thirdSize:95}),T([D(1)],{Điểm:0,thirdSize:65}),T([{drag:[[130,-75],[145,-75],[155,-75]]}],{Điểm:0})],
bug:s=>bad(s,r=>r[0]==='>'&&r[2]===5,L(V('Điểm'),5),'condition'),
criteria:['Giữ thật, điểm tăng từng nấc','Thả đúng lúc giữ điểm, quá 5 nấc mất điểm','Không nhấn không tăng, cờ xanh đặt lại','Giữ bóng · ngược giới hạn','Đảo lớn hơn 5 thành nhỏ hơn 5.'],hint:'Ngưỡng khác:Đổi số nấc tối đa thành 4.'
},
{
id:'S323',bg:'lop-hoc',positions:[[-100,50],[140,-100],[80,50]],sizes:[35,30,30],vars:['A','B','Cặp'],lists:{Dãy:[]},visibleLists:{Dãy:[155,180,142,150]},
guide:'Thẻ số chọn A giữa 2 và 3; Bạn nhỏ chọn B giữa 7 và 8. Bấm Cáo ghép: tổng đúng 10 thì xóa cả hai ô thẻ và thêm một cặp vào danh sách đã dọn. Bấm hai nút để chọn hai thẻ mới. Sai thì hai ô vẫn giữ số.',
scripts:[
[0,['flag'],S('A',2),S('B',7),S('Cặp',0),['wipe','Dãy']],
[0,['click'],S('A',A(2,['mod',A(V('A'),1),2]))],
[2,['click'],S('B',A(7,['mod',V('B'),2]))],
[1,['click'],['if',E(A(V('A'),V('B')),10),[C('Cặp',1),['push',J(V('A'),J('+',V('B'))),'Dãy'],S('A',''),S('B','')]]]
],
gestures:[T([H(2),H(1)],{A:'',B:'',Cặp:1,list:'2+8'}),T([H(1)],{A:2,B:7,Cặp:0,list:''}),T([H(2),H(1),H(0),H(2),H(1)],{A:'',B:'',Cặp:2,list:'2+8,3+7'}),T([H(2),H(1),H(1)],{Cặp:1,list:'2+8'})],
bug:s=>bad(s,r=>r[0]==='='&&r[2]===10,E(A(V('A'),V('B')),9),'condition'),
criteria:['Hai lựa chọn độc lập','Chỉ tổng 10 dọn cả hai ô giá trị','Sai giữ lại, hai thẻ trống không cộng thêm','Ghép mười · tổng sai','Thay 10 bằng 9.'],hint:'Tổng khác:Thử 9 và đổi một số thẻ.'
},
{
id:'S330',bg:'khu-vuon',positions:[[-165,-115],[-50,-135],[-90,60]],sizes:[26,26,65],vars:['Loại','Hàng','Chọn','Cặp'],hiddenVars:['Loại','Hàng'],
guide:'Bốn hoa xếp hai hàng. Hai hoa bên trái màu nhạt, hai bên phải màu đỏ. Bấm hoa thứ nhất, rồi hoa thứ hai. Chỉ khi cùng loại màu và khác hàng thì dọn đôi, Ong tăng một cặp mật. Nếu sai, chọn lại từ đầu.',
scripts:[
[0,['flag'],S('Chọn',0),S('Cặp',0)],
[2,['flag'],['go',-90,60],['wear','Một'],['show'],['clone','_myself_'],['go',-90,-35],['clone','_myself_'],['go',90,60],['wear','Hai'],['clone','_myself_'],['go',90,-35]],
[2,['click'],['either',E(V('Chọn'),0),[S('Chọn',1),S('Loại',['pos']),S('Hàng',['height'])],[['if',E(V('Loại'),['pos']),[['if',['not',E(V('Hàng'),['height'])],[C('Cặp',1),['send','Dọn']]]]],S('Chọn',0)]]],
[2,['receive','Dọn'],['if',E(['pos'],V('Loại')),[['hide']]]],
[1,['receive','Dọn'],['say',J('Đôi mật ',V('Cặp'))]]
],
gestures:[T([P(-90,60,'Hoa'),P(-90,-35,'Hoa')],{Cặp:1,Chọn:0,flowerCount:2}),T([P(-90,60,'Hoa'),P(90,60,'Hoa')],{Cặp:0,Chọn:0,flowerCount:4}),T([P(-90,-35,'Hoa'),P(-90,-35,'Hoa')],{Cặp:0,flowerCount:4}),T([P(-90,60,'Hoa'),P(-90,-35,'Hoa'),P(90,60,'Hoa'),P(90,-35,'Hoa')],{Cặp:2,flowerCount:0})],
bug:s=>bad(s,r=>r[0]==='not'&&Array.isArray(r[1])&&r[1][0]==='=',E(V('Hàng'),['height']),'condition'),
criteria:['Bốn hoa có hai màu, hai hàng tương ứng','Bấm hai bông cùng màu khác hàng mới dọn','Bấm cùng bông hoặc khác màu không cộng','Mật đôi · cùng hàng','Đổi điều kiện khác hàng thành cùng hàng.'],hint:'Hàng mới:Thử xếp thêm một cặp màu khác.',printCompact:true
},
{
id:'S339',bg:'lop-hoc',positions:[[-30,-110],[140,-100],[-5,125],[155,125]],sizes:[32,30,28,26],vars:['N','Cuối','Dài','Kéo','Báo'],hiddenVars:['Kéo','Cuối','Báo'],lists:{Dãy:[]},visibleLists:{Dãy:[6,110,135,200]},
guide:'Bấm Bạn nhỏ đổi số N từ 1 đến 9. Kéo Thẻ từ khay (-30,-110) lên vùng y>30, thả. Dãy cần 4 số tăng dần trong 1..9. Thẻ hợp lệ phải lớn hơn số cuối và còn đủ số lớn hơn để điền những ô sau. Cáo báo kết quả, Đồng hồ đọc độ dài.',
scripts:[
[0,['flag'],S('N',1),S('Cuối',0),S('Dài',0),S('Kéo',0),S('Báo','Chọn số'),['wipe','Dãy'],['go',-30,-110],['loop',[['if',['pressed'],[['if',L(['distance','_mouse_'],40),[S('Kéo',1)]],['if',E(V('Kéo'),1),[['go',['mx'],['my']]]]]],['if',['not',['pressed']],[['if',E(V('Kéo'),1),[['if',G(['height'],30),[['send','Xếp']]],['go',-30,-110],S('Kéo',0)]]]]]]],
[2,['click'],S('N',A(['mod',V('N'),9],1))],
[1,['receive','Xếp'],['either',G(V('N'),V('Cuối')),[['either',L(V('N'),A(7,V('Dài'))),[['either',L(V('Dài'),4),[['push',V('N'),'Dãy'],S('Cuối',V('N')),C('Dài',1),S('Báo','Đã ghép')],[S('Báo','Đủ 4 ô')]]],[S('Báo','Không đủ ô')]]],[S('Báo','Không tăng')]],['say',V('Báo')]],
[3,['click'],['say',J('Dài ',V('Dài'))]]
],
gestures:[T([H(2),H(2),H(2),H(2),H(2),H(2),{drag:[[-30,-110],[-30,-20],[-30,70]]}],{N:7,Dài:0,Báo:'Không đủ ô',list:''}),T([{drag:[[-30,-110],[-30,0],[-30,70]]},H(2),{drag:[[-30,-110],[-30,0],[-30,70]]}],{Dài:2,Cuối:2,list:'1,2'}),T([{drag:[[-30,-110],[-30,0],[-30,70]]},{drag:[[-30,-110],[-30,0],[-30,70]]}],{Dài:1,Cuối:1,Báo:'Không tăng',list:'1'}),T([{drag:[[-30,-110],[-30,-60],[-30,-10]]}],{Dài:0,list:''}),T([{drag:[[-30,-110],[-30,0],[-30,70]]},H(2),{drag:[[-30,-110],[-30,0],[-30,70]]},H(2),{drag:[[-30,-110],[-30,0],[-30,70]]},H(2),{drag:[[-30,-110],[-30,0],[-30,70]]},H(2),{drag:[[-30,-110],[-30,0],[-30,70]]}],{Dài:4,Cuối:4,list:'1,2,3,4',Báo:'Đủ 4 ô'})],
bug:s=>bad(s,r=>r[0]==='<'&&JSON.stringify(r[2])===JSON.stringify(A(7,V('Dài'))),L(V('N'),10),'condition'),
criteria:['N được chọn và thẻ kéo thả thật','Kiểm tăng và đủ số cho các ô còn lại','Danh sách giữ đúng các số đã ghép, từ chối không đổi','Hàng tăng · thiếu điều kiện chừa ô','Cho phép đến 9 ngay ô đầu.'],hint:'Hàng năm ô:Đổi số ô và ngưỡng chừa.',printCompact:true
},
{
id:'S345',bg:'san-truong',positions:[[0,130],[155,120],[-135,-45],[150,0],[-135,45],[150,0]],sizes:[27,27,65,55,100,100],layers:[3,3,4,1,4,5],vars:['Thanh','Bận','Về','Lượt','A','B'],hiddenVars:['Bận','Thanh','A','B'],
guide:'Kéo thanh chắn xanh dọc cạnh phải. Bấm Bạn nhỏ bắt đầu lượt. Hai bóng lướt từ trái sang phải ở hai hàng y=-45/+45, bóng vàng nhanh hơn; tới x=150, mỗi bóng chỉ trở lại nếu thanh đang cách hàng đó không quá 55. Thỏ báo số bóng trở về; cả hai mới cộng một lượt. Thử kéo thanh lên/xuống trước lượt; có thể đổi vị trí sau khi bóng nhanh đã về để đón bóng chậm.',
scripts:[
[0,['flag'],S('Thanh',0),S('Bận',0),S('Về',0),S('Lượt',0),S('A',0),S('B',0)],
[5,['flag'],['go',150,0],['loop',[['if',['pressed'],[['if',G(['mx'],90),[['go',150,['my']],S('Thanh',['height'])]]]]]]],
[0,['click'],['if',E(V('Bận'),0),[S('Bận',1),S('Về',0),S('A',0),S('B',0),['send','Chạy'],['if',E(V('Về'),2),[C('Lượt',1)]],S('Bận',0),['send','Báo']]]],
[2,['receive','Chạy'],['show'],['go',-135,-45],['glide',2.5,150,-45],['either',L(abs(M(V('Thanh'),-45)),56),[['glide',1.2,-135,-45],S('A',1),C('Về',1)],[['hide'],S('A',0)]]],
[4,['receive','Chạy'],['show'],['go',-135,45],['glide',0.8,150,45],['either',L(abs(M(V('Thanh'),45)),56),[['glide',0.65,-135,45],S('B',1),C('Về',1)],[['hide'],S('B',0)]]],
[1,['receive','Báo'],['say',J(J('Về ',V('Về')),J(' ; lượt ',V('Lượt')))]]
],
gestures:[T([H(0),D(4.1)],{Về:2,Lượt:1,A:1,B:1,thirdX:-135,fifthX:-135}),T([{drag:[[150,0],[150,45],[150,90]]},H(0),D(4.1)],{Về:1,Lượt:0,A:0,B:1,thirdVisible:0,fifthVisible:1}),T([{drag:[[150,0],[150,-45],[150,-90]]},H(0),D(4.1)],{Về:1,Lượt:0,A:1,B:0,thirdVisible:1,fifthVisible:0}),T([H(0),D(4.1),H(0),D(4.1)],{Về:2,Lượt:2}),T([{drag:[[150,0],[150,45],[150,90]]},H(0),D(1.0),{waitX:{actor:4,x:-135}},{drag:[[150,90],[150,45],[150,0],[150,-45],[150,-90]]},D(2.8)],{Về:2,Lượt:1,A:1,B:1,Thanh:-90})],
bug:s=>bad(s,r=>r[0]==='<'&&JSON.stringify(r[1])===JSON.stringify(abs(M(V('Thanh'),-45))),L(abs(M(V('Thanh'),-45)),10),'condition'),
criteria:['Hai bóng chạy độc lập khác tốc độ thực','Thanh kéo được, mỗi bóng kiểm vị trí thanh khi đến','Cả hai về mới cộng lượt, một bóng không tính','Hai bóng · ngưỡng quá hẹp','Đổi ngưỡng bóng dưới thành 10.'],hint:'Hai hàng xa hơn:Thử y=-50 và 50.',printCompact:true
},
{
id:'S363',bg:'ao-sen',positions:[[-110,-65],[0,90],[135,-65]],sizes:[30,28,75],vars:['Số'],lists:{Dãy:[]},visibleLists:{Dãy:[280,95,130,120]},
guide:'Bấm Ngọc đổi số từ 1 đến 4. Bấm Ếch để thử viên ngọc; chỉ số lẻ ghi vào bộ sưu tập và Ếch nhảy thêm một bước về lá sen. Số chẵn giữ nguyên.',
scripts:[
[0,['flag'],S('Số',1),['wipe','Dãy'],['go',-110,-65]],
[1,['click'],S('Số',A(['mod',V('Số'),4],1))],
[0,['click'],['if',E(['mod',V('Số'),2],1),[['push',V('Số'),'Dãy'],['dx',35]]]]
],
gestures:[T([H(0)],{Số:1,x:-75,list:'1'}),T([H(1),H(0)],{Số:2,x:-110,list:''}),T([H(1),H(1),H(0)],{Số:3,x:-75,list:'3'})],
bug:s=>bad(s,r=>r[0]==='='&&r[2]===1,E(['mod',V('Số'),2],0),'condition'),
criteria:['Đổi số ngọc được','Lọc số lẻ bằng chia lấy dư','Chỉ ngọc lẻ ghi và Ếch tiến','Ngọc lẻ · nhầm phần dư','Đổi dư 1 thành 0.'],hint:'Số 1..6:Đổi số lượng viên.'
},
{
id:'S373',bg:'ao-sen',positions:[[-130,0],[130,0],[0,-100]],sizes:[32,32,65],vars:['Trái','Phải','Cân'],
guide:'Hai hồ có 6 và 2 giọt. Bấm Ếch chuyển 1 giọt từ trái sang phải, bấm Cá chuyển ngược lại. Không rút khi hồ rỗng. Khi hai hồ có cùng số giọt, biến Cân bằng 1 và biểu tượng Giọt nước nở; lệch thì khép.',
scripts:[
[2,['flag'],S('Trái',6),S('Phải',2),S('Cân',0),['wear','Một']],
[0,['click'],['if',G(V('Trái'),0),[C('Trái',-1),C('Phải',1),['send','Kiểm']]]],
[1,['click'],['if',G(V('Phải'),0),[C('Phải',-1),C('Trái',1),['send','Kiểm']]]],
[2,['receive','Kiểm'],['either',E(V('Trái'),V('Phải')),[S('Cân',1),['wear','Hai']],[S('Cân',0),['wear','Một']]]]
],
gestures:[T([H(0),H(0)],{Trái:4,Phải:4,Cân:1,thirdWear:2}),T([H(0),H(0),H(1)],{Trái:5,Phải:3,Cân:0,thirdWear:1}),T([H(1),H(1),H(1)],{Trái:8,Phải:0,Cân:0,thirdWear:1})],
bug:s=>bad(s,r=>r[0]==='add'&&r[1]==='Phải'&&r[2]===1,C('Phải',2)),
criteria:['Chuyển giọt theo hai hướng','Tổng hai hồ luôn bằng 8, không âm','Chỉ bằng nhau mới đổi biểu tượng','Hai hồ · tăng nhầm','Tăng phải 2 thay vì 1.'],hint:'Tổng 10:Đổi số ban đầu.'
},
{
id:'S381',bg:'dong-co',positions:[[-145,-90],[145,-90],[0,70]],sizes:[28,28,95],vars:['Tách','Còn','Trời'],
guide:'Bấm Mây lớn để tách thành hai mây nhỏ ở hai bên. Bấm từng mây nhỏ để dọn; chỉ khi hết cả hai, Bướm báo nắng. Cờ xanh chỉ có một mây lớn.',
scripts:[
[0,['flag'],S('Tách',0),S('Còn',1),S('Trời',0)],
[2,['flag'],['go',0,70],['size',95],['wear','Một'],['show']],
[2,['click'],['either',E(V('Tách'),0),[S('Tách',1),S('Còn',2),['go',-80,70],['clone','_myself_'],['go',80,70],['clone','_myself_'],['hide']],[C('Còn',-1),['if',E(V('Còn'),0),[S('Trời',1),['send','Nắng']]],['remove']]]],
[2,['start'],['size',52],['wear','Hai'],['show']],
[1,['receive','Nắng'],['say','Trời nắng'],['wear','Hai']]
],
gestures:[T([H(2)],{Tách:1,Còn:2,Trời:0,cloudCount:2,cloudSmall:2,thirdVisible:0}),T([H(2),P(-80,70,'Mây')],{Tách:1,Còn:1,Trời:0,cloudCount:1,cloudSmall:1}),T([H(2),P(-80,70,'Mây'),P(80,70,'Mây')],{Tách:1,Còn:0,Trời:1,cloudCount:0,otherWear:2})],
bug:s=>bad(s,r=>r[0]==='size'&&r[1]===52,['size',95]),
criteria:['Mây lớn nhận bấm rồi sinh hai bản sao nhỏ thật','Dọn từng mây nhỏ riêng, giảm đúng số còn','Hết hai mới báo nắng','Tách mây · không thu nhỏ','Đổi cỡ bản sao thành 95.'],hint:'Ba mây nhỏ:Thử vị trí giữa và hai phía.',printCompact:true
},
{
id:'S389',bg:'khu-vuon',positions:[[-60,-75],[145,115],[0,110],[95,-60]],sizes:[34,28,70,65],vars:['Ngày','Kho','Nước A','Nước B','Sống A','Sống B','Còn sống'],hiddenVars:['Sống A','Sống B'],
guide:'Có 6 giọt dự trữ và 2 cây. Trước khi sang ngày mới, bấm Mầm hoặc Hoa để chia 1 giọt vào cây còn sống. Bấm Mặt Trời sang ngày, mỗi cây cần 1 giọt; thiếu thì héo và không hồi sinh. Sau 3 ngày, đếm cây sống; không cho dùng giọt thứ 7.',
scripts:[
[0,['flag'],S('Ngày',0),S('Kho',6),S('Nước A',0),S('Nước B',0),S('Sống A',1),S('Sống B',1),S('Còn sống',2),['wear','Hai']],
[3,['flag'],['wear','Hai']],
[0,['click'],['if',G(V('Kho'),0),[['if',E(V('Sống A'),1),[['if',L(V('Ngày'),3),[C('Kho',-1),C('Nước A',1)]]]]]]],
[3,['click'],['if',G(V('Kho'),0),[['if',E(V('Sống B'),1),[['if',L(V('Ngày'),3),[C('Kho',-1),C('Nước B',1)]]]]]]],
[1,['click'],['if',L(V('Ngày'),3),[C('Ngày',1),['send','Tiêu'],S('Còn sống',A(V('Sống A'),V('Sống B'))),['say',J('Còn sống ',V('Còn sống'))]]]],
[0,['receive','Tiêu'],['if',E(V('Sống A'),1),[['either',G(V('Nước A'),0),[C('Nước A',-1)],[S('Sống A',0),['wear','Một']]]]]],
[3,['receive','Tiêu'],['if',E(V('Sống B'),1),[['either',G(V('Nước B'),0),[C('Nước B',-1)],[S('Sống B',0),['wear','Một']]]]]]
],
gestures:[T([H(0),H(0),H(0),H(1),H(1),H(1)],{Ngày:3,Kho:3,'Nước A':0,'Sống A':1,'Sống B':0,'Còn sống':1,wear:2,fourthWear:1}),T([H(0),H(3),H(1),H(0),H(3),H(1),H(0),H(3),H(1)],{Ngày:3,Kho:0,'Còn sống':2,'Nước A':0,'Nước B':0,wear:2,fourthWear:2}),T([H(1),H(0),H(3),H(1),H(1)],{Ngày:3,Kho:6,'Còn sống':0,wear:1,fourthWear:1})],
bug:s=>bad(s,r=>r[0]==='<'&&Array.isArray(r[1])&&r[1][1]==='Ngày',L(V('Ngày'),0),'condition'),
criteria:['Chia nước dự trữ có hạn cho từng cây thật','Mỗi ngày trừ đúng một giọt; cây thiếu héo không hồi sinh','Sau ba ngày đếm đúng cây sống, không phát thêm','Mùa khô · giới hạn ngày sai','Đặt ngưỡng ngày bằng 0.'],hint:'Mùa dài hơn:Bốn ngày, dự trữ 8 giọt.',printCompact:true
},
{
id:'S395',bg:'dong-co',positions:[[165,10],[0,125],[-20,-110],[155,125],[145,-90]],sizes:[28,35,30,27,70],vars:['Kiếm','Tiêu','Còn','Giây','Thêm','Tầng','Báo'],hiddenVars:['Báo'],lists:{Dãy:[]},visibleLists:{Dãy:[5,180,140,160]},
guide:'Bấm Ngọc kiếm từng viên, tối đa 6. Đồng hồ đổi 2 ngọc lấy thêm 5 giây; Vé A cần 4 ngọc để sang tầng 2 khi thời gian còn. Rô-bốt báo sổ, nghe bằng chữ. Cân nhắc tiêu hay giữ: bảng tách Kiếm, Tiêu, Còn và Thêm.',
scripts:[
[0,['flag'],S('Kiếm',0),S('Tiêu',0),S('Còn',0),S('Giây',30),S('Thêm',0),S('Tầng',1),S('Báo','Kiếm ngọc'),['wipe','Dãy']],
[2,['flag'],['loop',[['wait',1],['if',G(V('Giây'),0),[['if',E(V('Tầng'),1),[C('Giây',-1)]]]]]]],
[1,['click'],['if',L(V('Kiếm'),6),[['if',E(V('Tầng'),1),[['if',G(V('Giây'),0),[C('Kiếm',1),C('Còn',1),['send','Sổ']]]]]]]],
[2,['click'],['either',G(V('Còn'),1),[['if',E(V('Tầng'),1),[['if',G(V('Giây'),0),[C('Còn',-2),C('Tiêu',2),C('Giây',5),C('Thêm',5),S('Báo','Thêm giờ'),['send','Sổ']]]]]],[S('Báo','Thiếu ngọc'),['say',V('Báo')]]]],
[4,['click'],['either',G(V('Còn'),3),[['if',E(V('Tầng'),1),[['if',G(V('Giây'),0),[C('Còn',-4),C('Tiêu',4),S('Tầng',2),S('Báo','Sang tầng'),['say','Sang tầng'],['send','Sổ']]]]]],[S('Báo','Thiếu phí'),['say',V('Báo')]]]],
[3,['receive','Sổ'],['wipe','Dãy'],['push',J('Kiếm: ',V('Kiếm')),'Dãy'],['push',J('Tiêu: ',V('Tiêu')),'Dãy'],['push',J('Còn: ',V('Còn')),'Dãy'],['push',J('Thêm: ',V('Thêm')),'Dãy']],
[0,['click'],['say',J('Tầng ',V('Tầng'))]]
],
gestures:[T([H(1),H(1),H(1),H(1),H(1),H(1),H(2),H(4)],{Kiếm:6,Tiêu:6,Còn:0,Thêm:5,Tầng:2,list:'Kiếm: 6,Tiêu: 6,Còn: 0,Thêm: 5'}),T([H(1),H(1),H(4)],{Kiếm:2,Tiêu:0,Còn:2,Thêm:0,Tầng:1,Báo:'Thiếu phí'}),T([H(1),H(1),H(1),H(1),H(1),H(1),H(2),H(2),H(4)],{Kiếm:6,Tiêu:4,Còn:2,Thêm:10,Tầng:1,Báo:'Thiếu phí'}),T([H(1),H(1),H(1),H(1),H(4),H(1),H(4)],{Kiếm:4,Tiêu:4,Còn:0,Tầng:2}),T([{waitVar:{Giây:29}}],{Giây:29,Tầng:1,Kiếm:0})],
bug:s=>bad(s,r=>r[0]==='add'&&r[1]==='Tiêu'&&r[2]===2,C('Tiêu',0)),
criteria:['Kiếm tối đa 6 và đếm giây thực','Đổi 2 lấy 5 giây, trả 4 để qua tầng, không tiêu âm','Bảng kiếm/tiêu/còn/thêm riêng và đúng tổng','Đổi thưởng · quên ghi tiêu','Bỏ cộng tiêu khi mua giờ.'],hint:'Cửa khó hơn:Thử phí 5 ngọc và chọn chiến lược.',printCompact:true
},
{
id:'S413',bg:'lop-hoc',positions:[[-140,-90],[145,-90],[0,55],[0,55]],sizes:[32,32,75,100],layers:[2,2,4,1],upright:false,vars:['Giờ'],
guide:'Bấm vào kim ngắn màu xanh để xoay thêm một giờ. Kim dài cam luôn chỉ 12. Bấm Bạn nhỏ để đọc giờ tròn vừa đặt. Từ 12 xoay tiếp về 1.',
scripts:[
[0,['flag'],S('Giờ',12)],
[2,['flag'],['dir',0]],
[2,['click'],['turn',30],S('Giờ',A(['mod',V('Giờ'),12],1))],
[1,['click'],['say',J(V('Giờ'),' giờ tròn')]]
],
gestures:[T([H(2),H(1)],{Giờ:1,thirdDir:30,say:'1 giờ tròn'}),T([H(2),H(2),H(2),H(1)],{Giờ:3,thirdDir:90,say:'3 giờ tròn'}),T([H(2),H(2),H(2),H(2),H(2),H(2),H(2),H(2),H(2),H(2),H(2),H(2),H(1)],{Giờ:12,thirdDir:0,say:'12 giờ tròn'})],
bug:s=>bad(s,r=>r[0]==='turn',['turn',-30]),
criteria:['Kim ngắn xoay đúng 30 độ khi bấm','Kim dài giữ số 12 và giờ quay vòng','Bạn đọc đúng giờ theo kim','Giờ tròn · xoay trái','Đổi 30 thành -30.'],hint:'Quay lùi:Đổi hướng xoay và công thức giờ.'
},
{
id:'S420',bg:'lop-hoc',positions:[[-145,0],[145,85],[-160,-65]],sizes:[30,32,72],vars:['Cm','Mét','Lẻ'],
guide:'Thước bắt đầu tại vạch x=-160 (0 cm). Kéo sang phải dọc hàng y=-65; mỗi bước ngang là 1 cm. Rô-bốt đổi từng 100 cm thành 1 mét, phần còn lại tính bằng cm. Kéo lùi để kiểm lại.',
scripts:[
[0,['flag'],S('Cm',0),S('Mét',0),S('Lẻ',0)],
[2,['flag'],['go',-160,-65],['loop',[['if',['pressed'],[['if',L(['distance','_mouse_'],46),[['if',G(['mx'],-161),[['x',['mx']],S('Cm',A(160,['pos'])),S('Lẻ',['mod',V('Cm'),100]),S('Mét',['/',M(V('Cm'),V('Lẻ')),100])]]]]]]]]],
[1,['click'],['say',J(V('Mét'),' m')]]
],
gestures:[T([{drag:[[-160,-65],[-130,-65],[-100,-65],[-70,-65],[-40,-65],[-10,-65]]},H(1)],{Cm:150,Mét:1,Lẻ:50,thirdX:-10,say:'1 m'}),T([{drag:[[-160,-65],[-125,-65],[-90,-65],[-60,-65]]}],{Cm:100,Mét:1,Lẻ:0,thirdX:-60}),T([{drag:[[-160,-65],[-125,-65],[-90,-65],[-55,-65],[-20,-65],[15,-65],[50,-65],[90,-65]]},{drag:[[90,-65],[50,-65],[10,-65],[-30,-65],[-70,-65],[-105,-65],[-130,-65]]}],{Cm:30,Mét:0,Lẻ:30,thirdX:-130}),T([{drag:[[100,-110],[150,-110],[175,-110]]}],{Cm:0,Mét:0,Lẻ:0,thirdX:-160})],
bug:s=>bad(s,r=>r[0]==='set'&&r[1]==='Lẻ'&&Array.isArray(r[2]),S('Lẻ',['mod',V('Cm'),10])),
criteria:['Kéo vị trí thước thực','Mỗi 100 cm ra đúng một mét, giữ phần lẻ','Kéo lùi tính lại, không cộng dồn','Đổi đơn vị · chia dư 10','Nhầm 10 cm thành phần lẻ.'],hint:'Đổi đề:Thử kéo đúng 200 cm.'
},
{
id:'S427',bg:'khu-vuon',positions:[[145,-100],[150,115],[-75,55],[0,8]],sizes:[30,30,55,100],layers:[3,3,4,1],vars:['Mùa','Lá','Trơ'],lists:{Mùa:['Xuân','Hạ','Thu','Đông'],'Số lá':[4,4,2,0],Dãy:[]},visibleLists:{Dãy:[6,125,130,145]},
guide:'Cờ xanh là Xuân, bốn lá. Bấm Mặt Trời lần lượt sang Hạ, Thu, Đông; lá chuyển màu, Thu còn hai và Đông rụng hết. Ghi tên mùa đầu tiên cây trơ lá, sang Xuân mọc lại nhưng giữ mốc đầu tiên.',
scripts:[
[0,['flag'],S('Mùa',1),S('Lá',4),S('Trơ','Chưa'),['wipe','Dãy']],
[1,['click'],S('Mùa',A(['mod',V('Mùa'),4],1)),S('Lá',I(V('Mùa'),'Số lá')),['if',E(V('Lá'),0),[['if',E(V('Trơ'),'Chưa'),[S('Trơ',I(V('Mùa'),'Mùa'))]]]],['push',I(V('Mùa'),'Mùa'),'Dãy'],['send','Đổi lá']],
[2,['flag'],['go',-75,55],['show'],['wear','Một'],['repeat',3,[['clone','_myself_'],['dx',50]]]],
[2,['receive','Đổi lá'],['either',E(V('Lá'),0),[['hide']],[['either',E(V('Mùa'),3),[['wear','Hai'],['effect','COLOR',25],['either',G(['pos'],0),[['hide']],[['show']]]],[['wear','Một'],['effect','COLOR',X(30,M(V('Mùa'),1))],['show']]]]]]
],
gestures:[T([H(1),H(1),H(1)],{Mùa:4,Lá:0,Trơ:'Đông',leafCount:0,list:'Hạ,Thu,Đông'}),T([H(1)],{Mùa:2,Lá:4,Trơ:'Chưa',leafCount:4,list:'Hạ'}),T([H(1),H(1)],{Mùa:3,Lá:2,leafCount:2,list:'Hạ,Thu'}),T([H(1),H(1),H(1),H(1)],{Mùa:1,Lá:4,Trơ:'Đông',leafCount:4})],
bug:s=>bad(s,r=>r[0]==='set'&&r[1]==='Lá'&&Array.isArray(r[2]),S('Lá',4)),
criteria:['Bốn lá thật đổi trạng thái theo chu kỳ mùa','Lá rụng còn hai vào Thu, hết ở Đông','Ghi mùa trơ lá lần đầu và giữ khi Xuân trở lại','Lá theo mùa · giữ bốn','Đặt Lá luôn 4.'],hint:'Thay mùa:Thử Thu còn một lá.'
},
{
id:'S435',bg:'san-truong',positions:[[-160,50],[150,-100],[0,135],[0,-45]],sizes:[27,30,45,100],layers:[4,3,2,1],vars:['Bóng','Ngắn','Lúc','Nắng','Kéo','Độ cao'],hiddenVars:['Nắng','Kéo','Độ cao'],pen:true,
guide:'Kéo Mặt Trời ngang: x=-160..160. Nắng đi cao dần đến đỉnh x=0 rồi xuống; cột đứng cố định ở x=0. Bóng dưới chân cột vẽ sang bên đối diện với nắng, độ dài bằng |x|/2; lúc nắng thẳng đỉnh bóng dài 0. Bạn nhỏ đọc lúc bóng ngắn nhất đã đi qua.',
scripts:[
[0,['flag'],S('Nắng',-160),S('Bóng',80),S('Ngắn',80),S('Lúc',8),S('Kéo',0),S('Độ cao',50),['go',-160,50],['loop',[['if',['pressed'],[['if',L(['distance','_mouse_'],40),[S('Kéo',1)]],['if',E(V('Kéo'),1),[['x',['mx']],S('Nắng',['pos']),S('Độ cao',M(130,['/',abs(V('Nắng')),2])),['go',V('Nắng'),V('Độ cao')],S('Bóng',['/',abs(V('Nắng')),2]),['if',L(V('Bóng'),V('Ngắn')),[S('Ngắn',V('Bóng')),S('Lúc',A(12,['/',V('Nắng'),40]))]],['send','Vẽ']]]]],['if',['not',['pressed']],[S('Kéo',0)]]]]],
[3,['flag'],['send','Vẽ']],
[3,['receive','Vẽ'],['up'],['clear'],['go',0,-105],['width',5],['down'],['go',X(-0.5,V('Nắng')),-105],['up'],['go',0,-45]],
[1,['click'],['say',J(J('Ngắn ',V('Ngắn')),J(' lúc ',V('Lúc')))]]
],
gestures:[T([{drag:[[-160,50],[-100,80],[-40,110],[0,130],[80,90],[160,50]]},H(1)],{Nắng:160,Bóng:80,Ngắn:0,Lúc:12,'Độ cao':50,minY:-105,maxY:-105,maxX:0,say:'Ngắn 0 lúc 12'}),T([{drag:[[-160,50],[-120,70],[-80,90]]}],{Nắng:-80,Bóng:40,Ngắn:40,Lúc:10,maxX:40}),T([{drag:[[-160,50],[-80,90],[0,130],[80,90]]}],{Nắng:80,Bóng:40,Ngắn:0,Lúc:12,maxX:0})],
bug:s=>bad(s,r=>r[0]==='go'&&Array.isArray(r[1])&&JSON.stringify(r[1])===JSON.stringify(X(-0.5,V('Nắng'))),['go',X(0.5,V('Nắng')),-105]),
criteria:['Kéo nắng trên vòm cao giữa hai bên','Vẽ bóng ngược phía nắng và ngắn dần ở đỉnh','Giữ đúng thời điểm bóng ngắn nhất','Góc nắng · vẽ cùng phía','Đổi hệ số -0.5 thành 0.5.'],hint:'Ngày khác:Thay chiều cao cột và tỉ lệ bóng.',printCompact:true
},
{
id:'S445',bg:'lop-hoc',positions:[[145,-90],[-20,120],[140,110],[100,-25],[-5,-95]],sizes:[30,30,30,26,64],vars:['Việc','Bắt đầu','Cuối','Bận','Nghỉ','Đã qua','Chỗ','Chuyển','Mới','Dài','Báo'],hiddenVars:['Chỗ','Mới','Dài','Chuyển','Báo'],lists:{Tên:['Đọc','Vẽ','Tập'],Thời:[30,45,60],Nơi:[1,2,1],Dãy:[]},visibleLists:{Dãy:[6,175,205,157]},
guide:'Phút tính từ 8:00. Bấm Sách chọn Đọc (30 phút, chỗ 1), Vẽ (45, chỗ 2), Tập (60, chỗ 1). Bấm Đồng hồ chỉnh phút bắt đầu theo bước 30. Bấm Bạn nhỏ thêm việc; phải đủ 15 phút để chuyển chỗ nếu khác nơi. Rô-bốt báo bận gồm làm và chuyển chỗ, Thẻ báo nghỉ thực. Bấm cờ xanh xóa lịch.',
scripts:[
[0,['flag'],S('Việc',1),S('Bắt đầu',0),S('Cuối',0),S('Bận',0),S('Nghỉ',0),S('Chỗ',0),S('Đã qua',0),S('Báo','Chọn việc'),['wipe','Dãy']],
[4,['click'],S('Việc',A(['mod',V('Việc'),3],1)),['say',I(V('Việc'),'Tên')]],
[1,['click'],S('Bắt đầu',['mod',A(V('Bắt đầu'),30),240])],
[0,['click'],['send','Thôi chọn'],S('Mới',I(V('Việc'),'Nơi')),S('Dài',I(V('Việc'),'Thời')),S('Chuyển',0),['if',G(V('Chỗ'),0),[['if',['not',E(V('Chỗ'),V('Mới'))],[S('Chuyển',15)]]]],['either',L(V('Bắt đầu'),A(V('Cuối'),V('Chuyển'))),[S('Báo','Không đủ giờ'),['say',V('Báo')]],[
C('Nghỉ',M(M(V('Bắt đầu'),V('Cuối')),V('Chuyển'))),C('Bận',A(V('Dài'),V('Chuyển'))),S('Cuối',A(V('Bắt đầu'),V('Dài'))),S('Đã qua',A(V('Bận'),V('Nghỉ'))),S('Chỗ',V('Mới')),['push',J(J(I(V('Việc'),'Tên'),' @ '),V('Bắt đầu')),'Dãy'],S('Báo','Đã thêm'),['say',V('Báo')],['send','Sổ']]]],
[4,['receive','Thôi chọn'],['say','']],
[2,['receive','Sổ'],['say',J('Bận ',V('Bận'))]],
[3,['receive','Sổ'],['say',J('Nghỉ ',V('Nghỉ'))]]
],
gestures:[T([H(0),H(4),H(1),H(0)],{Việc:2,'Bắt đầu':30,Cuối:30,Bận:30,Nghỉ:0,Báo:'Không đủ giờ',list:'Đọc @ 0'}),T([H(0),H(4),H(1),H(1),H(0)],{Cuối:105,Bận:90,Nghỉ:15,Báo:'Đã thêm',list:'Đọc @ 0,Vẽ @ 60'}),T([H(0),H(1),H(0)],{Cuối:60,Bận:60,Nghỉ:0,list:'Đọc @ 0,Đọc @ 30'}),T([H(1),H(1),H(0)],{Cuối:90,Bận:30,Nghỉ:60})],
bug:s=>bad(s,r=>r[0]==='set'&&r[1]==='Chuyển'&&r[2]===15,S('Chuyển',0)),
criteria:['Chọn việc và giờ bắt đầu riêng, đúng thời lượng/nơi','Từ chối khi không đủ 15 phút chuyển chỗ; cùng nơi không mất chuyển','Cộng giờ bận và thời gian nghỉ thật, lịch không bị đổi nếu từ chối','Tuần bận · quên chuyển chỗ','Đặt Chuyển bằng 0.'],hint:'Đổi tuần:Thử chuyển chỗ mất 20 phút.',printCompact:true
},
{
id:'S463',bg:'lop-hoc',positions:[[-140,75],[145,85],[-80,-65]],sizes:[34,32,70],vars:['Kệ'],
guide:'Cuốn Bút cần về kệ B. Bấm Cú đổi kệ 1=A, 2=B, 3=C. Bấm Sách để kiểm chữ đầu tựa sách. Chỉ kệ phù hợp, cuốn sách mới chuyển sang bên phải.',
scripts:[
[0,['flag'],S('Kệ',1)],
[0,['click'],S('Kệ',A(['mod',V('Kệ'),3],1))],
[2,['flag'],['go',-80,-65],['say','Bút']],
[2,['click'],['if',E(['letter',1,'Bút'],['letter',V('Kệ'),'ABC']),[['x',100]]]]
],
gestures:[T([H(0),H(2)],{Kệ:2,thirdX:100}),T([H(2)],{Kệ:1,thirdX:-80}),T([H(0),H(0),H(2)],{Kệ:3,thirdX:-80})],
bug:s=>bad(s,r=>r[0]==='='&&Array.isArray(r[1]),E(['letter',1,'Bút'],['letter',1,'ABC']),'condition'),
criteria:['Cú chọn kệ A/B/C','So ký tự đầu tựa sách với nhãn kệ','Sách chỉ chuyển nếu đúng kệ B','Sách đúng kệ · luôn so A','Đổi chỉ số kệ thành 1.'],hint:'Cuốn Cá:Đổi tựa sách và kiểm kệ C.'
},
{
id:'S473',bg:'lop-hoc',positions:[[-135,-100],[145,-100],[155,110],[0,35],[0,35]],sizes:[32,32,54,100,100],layers:[3,3,3,4,1],upright:false,vars:['Giờ','Phút','Chặng','Bận'],hiddenVars:['Bận'],lists:{Thời:[35,5,35]},
guide:'Bấm Đồng hồ nhỏ chọn 7, 8 hoặc 9 giờ. Bấm Bạn nhỏ bắt đầu, hai tiết 35 phút và nghỉ 5 phút. Kim trên mặt số tiến lần lượt sau từng chặng (mỗi chặng mất nửa giây mô phỏng), đồng hồ phút giữ tổng phút từ 0 giờ. Kim dừng khi tan tiết thứ hai.',
scripts:[
[0,['flag'],S('Giờ',7),S('Chặng',0),S('Bận',0),S('Phút',420)],
[0,['click'],['if',E(V('Bận'),0),[S('Giờ',A(7,['mod',M(V('Giờ'),6),3])),S('Phút',X(60,V('Giờ')))]]],
[1,['click'],S('Bận',1),S('Chặng',0),['repeat',3,[['wait',0.5],C('Chặng',1),C('Phút',I(V('Chặng'),'Thời'))]],S('Bận',0)],
[3,['flag'],['loop',[['dir',X(0.5,V('Phút'))]]]]
],
gestures:[T([H(1),D(2)],{Giờ:7,Phút:495,Chặng:3,thirdX:155,fourthDir:-112.5}),T([H(0),H(1),D(2)],{Giờ:8,Phút:555,Chặng:3,fourthDir:-82.5}),T([H(0),H(0),H(1),D(2)],{Giờ:9,Phút:615,Chặng:3,fourthDir:-52.5})],
bug:s=>bad(s,r=>r[0]==='add'&&r[1]==='Phút',C('Phút',35)),
criteria:['Chọn giờ xuất phát','Cộng tiết 35, nghỉ 5, tiết 35 theo thứ tự thực','Kim giờ dừng đúng sau 75 phút','Hai tiết · bỏ thời gian nghỉ','Luôn cộng 35 phút cho mỗi chặng.'],hint:'Tiết khác:Thay thời lượng trong danh sách.'
},
{
id:'S483',bg:'bien-dao',positions:[[-10,-125],[145,-90],[0,-35]],sizes:[30,30,75],vars:['Giây','Đỉnh','Trước','Khoảng','Dài nhất','Số','Chạy'],hiddenVars:['Trước','Chạy'],lists:{Mốc:[2,6,11,15],Dãy:[]},visibleLists:{Dãy:[315,12,150,145]},
guide:'Bấm Thuyền một lần để bắt đầu. Phao nhô lên ở các đỉnh sóng vào giây 2, 6, 11, 15, ở trên đỉnh khoảng hai giây. Bấm lúc phao cao; ghi thời điểm bắt đầu đỉnh, không phải lúc bấm. Không tính bấm thấp hoặc bấm hai lần cùng đỉnh. Cá báo khoảng giữa hai đỉnh liên tiếp đã bấm, giữ khoảng dài nhất.',
scripts:[
[0,['flag'],S('Trước',0),S('Khoảng',0),S('Dài nhất',0),S('Số',0),S('Giây',0),S('Đỉnh',0),S('Chạy',0),['wipe','Dãy']],
[0,['click'],['if',E(V('Chạy'),0),[['reset'],S('Chạy',1)]]],
[2,['flag'],['loop',[['if',E(V('Chạy'),1),[S('Giây',['math','floor',['timer']]),['if',['contains',V('Giây'),'Mốc'],[S('Đỉnh',V('Giây')),['go',0,65]]],['if',G(V('Giây'),A(V('Đỉnh'),1)),[S('Đỉnh',0),['go',0,-35]]]]]]]],
[2,['click'],['if',G(V('Đỉnh'),0),[['if',G(V('Đỉnh'),V('Trước')),[['if',G(V('Trước'),0),[S('Khoảng',M(V('Đỉnh'),V('Trước'))),['push',V('Khoảng'),'Dãy'],['if',G(V('Khoảng'),V('Dài nhất')),[S('Dài nhất',V('Khoảng'))]]]],S('Trước',V('Đỉnh')),C('Số',1)]]]]]
],
gestures:[T([H(0),{waitVar:{Đỉnh:2}},P(0,65,'Phao'),{waitVar:{Đỉnh:6}},P(0,65,'Phao'),{waitVar:{Đỉnh:11}},P(0,65,'Phao')],{Số:3,Khoảng:5,'Dài nhất':5,list:'4,5'}),T([H(0),{waitVar:{Đỉnh:2}},P(0,65,'Phao'),P(0,65,'Phao'),{waitVar:{Đỉnh:6}},P(0,65,'Phao')],{Số:2,'Dài nhất':4,list:'4'}),T([H(0),{waitVar:{Giây:4}},P(0,-35,'Phao'),{waitVar:{Đỉnh:6}},P(0,65,'Phao'),{waitVar:{Đỉnh:11}},P(0,65,'Phao')],{Số:2,'Dài nhất':5,list:'5'})],
bug:s=>bad(s,r=>r[0]==='set'&&r[1]==='Khoảng'&&Array.isArray(r[2]),S('Khoảng',1)),
criteria:['Phao nhô theo đồng hồ thật, người chơi bấm đúng đỉnh','Mỗi đỉnh chỉ tính một lần, bấm lúc thấp bị bỏ qua','Tính khoảng giữa đỉnh đã bấm và cực đại','Đợt sóng · khoảng cố định','Đặt Khoảng luôn 1.'],hint:'Đổi sóng:Thay các mốc trong danh sách.',printCompact:true
},
{
id:'S492',bg:'lop-hoc',positions:[[-10,-105],[0,0],[150,110],[-15,110]],sizes:[30,32,30,30],vars:['Màu','Dài','Thử','i','Khớp','Báo'],hiddenVars:['i','Thử','Khớp','Báo'],lists:{Dãy:[],Mẫu:[]},visibleLists:{Dãy:[6,95,135,204],Mẫu:[300,165,130,132]},
guide:'Bấm Ngọc đổi màu số 1,2,3. Bấm Thẻ số để nối màu vào dãy (tối đa 8), Bạn nhỏ xóa dãy. Bấm Rô-bốt tìm chu kỳ ngắn nhất. Thử độ dài từ 1 lên, so mọi phần tử với vị trí (i-1) chia dư độ dài +1. Phần cuối thiếu vẫn phải đúng. Mẫu là dãy con đầu tiên ngắn nhất tái tạo được toàn dãy.',
scripts:[
[0,['flag'],S('Màu',1),S('Dài',0),['wipe','Dãy'],['wipe','Mẫu']],
[3,['flag'],['effect','COLOR',40]],[3,['click'],S('Màu',A(['mod',V('Màu'),3],1)),['effect','COLOR',X(40,V('Màu'))],['say',J('Màu ',V('Màu'))]],
[0,['click'],['if',L(['length','Dãy'],8),[['push',V('Màu'),'Dãy'],S('Dài',0),['wipe','Mẫu']]]],
[2,['click'],['wipe','Dãy'],['wipe','Mẫu'],S('Dài',0)],
[1,['click'],['if',G(['length','Dãy'],0),[S('Dài',0),S('Thử',0),['wipe','Mẫu'],['until',G(V('Dài'),0),[C('Thử',1),S('i',0),S('Khớp',1),['repeat',['length','Dãy'],[C('i',1),['if',['not',E(I(V('i'),'Dãy'),I(A(['mod',M(V('i'),1),V('Thử')],1),'Dãy'))],[S('Khớp',0)]]]],['if',E(V('Khớp'),1),[S('Dài',V('Thử'))]]]],S('i',0),['repeat',V('Dài'),[C('i',1),['push',I(V('i'),'Dãy'),'Mẫu']]],['say',J('Mẫu dài ',V('Dài'))]]]]
],
gestures:[T([H(0),H(3),H(0),H(3),H(3),H(0),H(3),H(0),H(3),H(3),H(0),H(1)],{Dài:2,list:'1,2,1,2,1',mauList:'1,2'}),T([H(0),H(0),H(0),H(1)],{Dài:1,list:'1,1,1',mauList:'1'}),T([H(0),H(3),H(0),H(3),H(0),H(1)],{Dài:3,list:'1,2,3',mauList:'1,2,3'}),T([H(0),H(3),H(0),H(2),H(1)],{Dài:0,list:'',mauList:''})],
bug:s=>bad(s,r=>r[0]==='repeat'&&JSON.stringify(r[1])===JSON.stringify(['length','Dãy']),['repeat',V('Thử'),[C('i',1),['if',['not',E(I(V('i'),'Dãy'),I(A(['mod',M(V('i'),1),V('Thử')],1),'Dãy'))],[S('Khớp',0)]]]]),
criteria:['Tạo dãy màu và xóa thử lại','Duyệt các độ dài tăng dần; so cả đuôi không đủ chu kỳ','Giữ mẫu đầu tiên tái tạo toàn dãy','Mẫu ngắn · chỉ so đoạn đầu','Đổi số lần so thành Thử.'],hint:'Thử mẫu 3:Nhập 1,2,3,1,2.',printCompact:true
},
{
id:'S499',bg:'bien-dao',positions:[[-10,-120],[155,-115],[155,120],[0,115],[100,-35]],sizes:[34,32,30,30,65],vars:['Trạm','Mức','Giờ','TB','Đầu','Hết','Lần','i','Cao','Cũ','Đang','Nền'],hiddenVars:['Lần','i','Cao','Cũ','Đang','Nền'],lists:{Ba:[0,0,0,0,0,0],Đếm:[0,0],Vượt:[0,0],Báo:[0,0],Dãy:[]},visibleLists:{Dãy:[6,180,160,160]},
guide:'Bấm Thuyền chọn trạm 1 hoặc 2. Bấm Ngọc đổi mức đo 4,8,12. Bấm Phao ghi mẫu mới vào đúng trạm và sang giờ kế tiếp. Mỗi trạm giữ ba lần đo mới nhất; đủ ba mới tính TB. Hai TB liên tiếp vượt 8 thì báo. Xem ô Đầu để biết trạm báo sớm nhất và ô Hết để biết giờ hết cảnh báo khi TB không vượt 8.',
scripts:[
[0,['flag'],S('Trạm',1),S('Mức',4),S('Giờ',0),S('TB','Chưa đủ'),S('Đầu',0),S('Hết',0),['wipe','Dãy'],['wipe','Ba'],['repeat',6,[['push',0,'Ba']]],['wipe','Đếm'],['wipe','Vượt'],['wipe','Báo'],['repeat',2,[['push',0,'Đếm'],['push',0,'Vượt'],['push',0,'Báo']]]],
[0,['click'],S('Trạm',M(3,V('Trạm'))),S('TB','Đo tiếp')],
[3,['click'],S('Mức',A(4,['mod',V('Mức'),12]))],
[4,['click'],C('Giờ',1),S('Nền',X(3,M(V('Trạm'),1))),S('Lần',A(I(V('Trạm'),'Đếm'),1)),['replace',V('Trạm'),V('Lần'),'Đếm'],['replace',A(V('Nền'),1),I(A(V('Nền'),2),'Ba'),'Ba'],['replace',A(V('Nền'),2),I(A(V('Nền'),3),'Ba'),'Ba'],['replace',A(V('Nền'),3),V('Mức'),'Ba'],S('Cao',I(V('Trạm'),'Vượt')),S('Cũ',I(V('Trạm'),'Báo')),S('TB','Chưa đủ'),['if',G(V('Lần'),2),[S('TB',['/',A(A(I(A(V('Nền'),1),'Ba'),I(A(V('Nền'),2),'Ba')),I(A(V('Nền'),3),'Ba')),3]),['either',G(V('TB'),8),[C('Cao',1),['if',G(V('Cao'),1),[['if',E(V('Cũ'),0),[['replace',V('Trạm'),1,'Báo'],['if',E(V('Đầu'),0),[S('Đầu',V('Trạm'))]],['push',J(J('Báo ',V('Trạm')),J(' @ ',V('Giờ'))),'Dãy']]]]]],[S('Cao',0),['if',E(V('Cũ'),1),[['replace',V('Trạm'),0,'Báo'],S('Hết',V('Giờ')),['push',J(J('Hết ',V('Trạm')),J(' @ ',V('Giờ'))),'Dãy']]]]],['replace',V('Trạm'),V('Cao'),'Vượt']]]]
],
gestures:[T([H(3),H(3),H(4),H(4),H(4),H(4),H(3),H(4),H(4)],{Giờ:6,Trạm:1,Đầu:1,Hết:6,TB:20/3,list:'Báo 1 @ 4,Hết 1 @ 6'}),T([H(3),H(3),H(4),H(4),H(4),H(0),H(4),H(4),H(4),H(4)],{Giờ:7,Trạm:2,Đầu:2,Hết:0,TB:12,list:'Báo 2 @ 7'}),T([H(3),H(3),H(4),H(4),H(4)],{Giờ:3,Đầu:0,Hết:0,TB:12,list:''}),T([H(4),H(4),H(4),H(4)],{Giờ:4,Đầu:0,Hết:0,TB:4,list:''})],
bug:s=>bad(s,r=>r[0]==='>'&&JSON.stringify(r[1])===JSON.stringify(V('Cao')),G(V('Cao'),0),'condition'),
criteria:['Hai trạm chọn và giữ ba số mới nhất riêng','Tính TB chỉ khi đủ ba, hai lần liên tiếp vượt thì báo','Ghi trạm báo đầu, giờ hết khi giảm dưới hoặc bằng 8','Cảnh báo · báo quá sớm','Chỉ một lần TB vượt đã báo.'],hint:'Đổi mức nguy hiểm:Thử ngưỡng TB 9.',printCompact:true
}

]};
