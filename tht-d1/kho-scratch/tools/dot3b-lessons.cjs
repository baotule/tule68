module.exports=({V,E,L,G,A,M,X,abs,J,S,C,I,H,T,D,P,findPath})=>{
const bad=(s,p,w,kind='variable')=>({path:findPath(s,p),kind,wrong:w});
const or=(a,b)=>['hoặc',a,b], not=a=>['not',a];
return [
{
id:'S014',bg:'duong-pho',positions:[[-160,-45],[-120,95],[120,-45],[0,-130]],sizes:[31,28,70,75],vars:['Còn'],guide:'Giữ nút Chạy: cứ mỗi nhịp xe tiến 20 bước. Thả là dừng ngay. Trạm tại x=120, xe từ x=-160; giữ tiếp từng đoạn, không vượt trạm. Biến Còn báo khoảng đường thiếu.',
scripts:[
[0,['flag'],['go',-160,-45],S('Còn',280)],
[3,['click'],['until',or(not(['pressed']),E(V('Còn'),0)),[C('Còn',-20),['send','Tiến'],['wait',0.3]]]],
[0,['receive','Tiến'],['dx',20]]
],
gestures:[T([{hold:{x:0,y:-130,actor:3,until:{Còn:220}}},D(.5)],{Còn:220,x:-100}),T([D(.8)],{Còn:280,x:-160}),T([{hold:{x:0,y:-130,actor:3,until:{Còn:240}}},D(.5),{hold:{x:0,y:-130,actor:3,until:{Còn:180}}},D(.5)],{Còn:180,x:-60}),T([{hold:{x:0,y:-130,actor:3,until:{Còn:0}}},D(.5)],{Còn:0,x:120})],
bug:s=>bad(s,r=>r[0]==='dx',['dx',10]),criteria:['Xe đi từng bước khi giữ nút','Thả chuột không tiến thêm; giữ lại tiếp tục','Biến Còn giảm đúng, dừng trước khi vượt trạm','Đỗ sát trạm · sai bước','Thay 20 bằng 10 ở xe. Đối chiếu Còn và vị trí thật.'],hint:'Đổi cự ly: Dùng bước 10 và đổi số giảm tương ứng.'
},
{
id:'S015',bg:'bien-dao',positions:[[-135,-75],[150,105],[10,0]],sizes:[29,25,85],vars:[],
guide:'Giữ và kéo Phao đến chỗ mới. Thả chuột, Thuyền đi ngang đến cùng cột rồi lướt dọc đến phao. Không kéo cá. Cờ xanh thử lại.',
scripts:[
[0,['flag'],['go',-135,-75]],
[2,['flag'],['go',10,0]],
[2,['click'],['until',not(['pressed']),[['goMouse','_mouse_']]],['send','Cập']],
[0,['receive','Cập'],['x',['ofX','x position','Phao']],['glideTo',0.4,'Phao']]
],
gestures:[T([{drag:[[10,0],[35,20],[60,40],[90,65]],startActor:2},D(.8)],{x:90,y:65,thirdX:90,thirdY:65}),T([{drag:[[10,0],[-20,-10],[-65,-35],[-100,-60]],startActor:2},D(.8)],{x:-100,y:-60,thirdX:-100,thirdY:-60}),T([{drag:[[10,0],[10,30],[10,70]],startActor:2},D(.8)],{x:10,y:70,thirdX:10,thirdY:70})],
bug:s=>bad(s,r=>r[0]==='glideTo',['glide',0.4,['ofX','x position','Phao'],-75]),criteria:['Phao nhận thao tác giữ kéo thật','Thuyền đi ngang đến cột phao trước','Thuyền lướt dọc và cập đúng phao ba vị trí','Đến phao · bỏ đoạn dọc','Chỉ lướt đến cột, giữ hàng y cũ.'],hint:'Đổi tốc độ:Tăng lướt dọc lên 0,8 giây.'
},
{
id:'S016',bg:'ao-sen',positions:[[-170,-100],[-150,100],[-50,0],[100,-30]],sizes:[25,22,90,90],layers:[4,3,1,2],vars:['Cao'],guide:'Lá nhỏ ở y=-30; bấm Lá sen để đổi độ cao giữa 0 và -60. Bấm Ếch ở bờ: nó chọn lá thấp hơn để nhảy lên, tâm ếch cao hơn mặt lá 16 bước. Cờ xanh đặt lại cả hai.',
scripts:[
[2,['flag'],S('Cao',0),['go',-50,0]],
[2,['click'],S('Cao',M(-60,V('Cao'))),['go',-50,V('Cao')]],
[0,['flag'],['go',-170,-100]],
[0,['click'],['either',L(V('Cao'),-30),[['go',-50,A(V('Cao'),16)]], [['go',100,-14]]]]
],
gestures:[T([H(0)],{Cao:0,x:100,y:-14}),T([H(2),H(0)],{Cao:-60,x:-50,y:-44,thirdY:-60}),T([H(2),H(2),H(0)],{Cao:0,x:100,y:-14})],
bug:s=>bad(s,r=>r[0]==='<'&&r[2]===-30,G(V('Cao'),-30),'condition'),criteria:['Lá sen đổi độ cao thật theo bấm','Ếch so sánh y hai lá rồi chọn thấp hơn','Thử cả hai vị trí và trở về bờ bằng cờ xanh','Lá gần bờ · so ngược','Đổi dấu nhỏ hơn thành lớn hơn.'],hint:'Bờ khác:Đổi y Lá nhỏ thành -20 và sửa điều kiện.'
},
{
id:'S020',bg:'dong-co',positions:[[120,0],[-120,0],[0,-115]],sizes:[32,30,65],vars:['Lượt'],upright:false,rotationStyle:'left-right',
guide:'Bấm Cờ đỉnh cho Bướm và Chim sẻ bay lùi về giữa; Bướm vẫn hướng phải, Chim sẻ vẫn hướng trái, không quay đầu. Cờ xanh đặt lại. Bấm cờ lần nữa sau khi gặp thì không chạy tiếp.',
scripts:[
[0,['flag'],['go',120,0],['dir',90],S('Lượt',0)],
[1,['flag'],['go',-120,0],['dir',-90]],
[2,['click'],['if',E(V('Lượt'),0),[S('Lượt',1),['send','Lùi']]]],
[0,['receive','Lùi'],['repeat',4,[['move',-20],['wait',.15]]]],
[1,['receive','Lùi'],['repeat',4,[['move',-20],['wait',.15]]]]
],
gestures:[T([H(2),D(1.2)],{Lượt:1,x:40,other:-40,dir:90}),T([D(.5)],{Lượt:0,x:120,other:-120,dir:90}),T([H(2),D(1.2),H(2),D(.5)],{Lượt:1,x:40,other:-40})],
bug:s=>bad(s,r=>r[0]==='move'&&r[1]===-20,['move',20]),criteria:['Hai bạn quay sẵn hai hướng đối nhau','Cùng lùi về gần giữa với bước âm, không đổi hướng','Không lùi tiếp sau khi gặp đuôi','Cánh ngược · chọn bước dương','Bướm đi về mép ngoài nếu dùng 20.'],hint:'Đổi nhịp:Thử 5 lần lùi 16 bước.'
},
{
id:'S036',bg:'bang-lop-hoc',positions:[[-100,40],[40,-100],[-185,-115],[180,-120]],sizes:[25,25,28,80],vars:['X','Y','Trục','Kéo'],hiddenVars:['Kéo'],pen:true,
guide:'Kéo Chim sẻ đến điểm bất kỳ (tránh tâm). Bướm là ảnh qua đường y=x: đổi x và y. Bấm Mốc vàng để xoay trục sang y=-x: ảnh (-y,-x). Bút vẽ đường chéo thật. Thả chuột, bấm mốc lại và kiểm hai tọa độ.',
scripts:[
[0,['flag'],S('X',-100),S('Y',40),S('Trục',1),S('Kéo',0),['go',-100,40],['send','Vẽ'],['send','Ảnh'],['loop',[['if',['pressed'],[['if',L(['distance','_mouse_'],42),[S('Kéo',1)]],['if',E(V('Kéo'),1),[['go',['mx'],['my']],S('X',['pos']),S('Y',['height']),['send','Ảnh']]]]],['if',not(['pressed']),[S('Kéo',0)]]]]],
[3,['click'],S('Trục',X(-1,V('Trục'))),['send','Vẽ'],['send','Ảnh']],
[1,['receive','Ảnh'],['go',X(V('Trục'),V('Y')),X(V('Trục'),V('X'))]],
[2,['receive','Vẽ'],['up'],['clear'],['go',-165,X(-165,V('Trục'))],['width',3],['down'],['go',165,X(165,V('Trục'))],['up'],['go',-185,-115]]
],
gestures:[T([{drag:[[-100,40],[-70,50],[-50,80]]}],{X:-50,Y:80,Trục:1,x:-50,y:80,other:80,otherY:-50,lines:1}),T([H(3)],{Trục:-1,other:-40,otherY:100,lines:1}),T([{drag:[[-100,40],[-70,10],[-50,-20]]},H(3)],{X:-50,Y:-20,Trục:-1,other:20,otherY:50,lines:1}),T([H(3),H(3)],{Trục:1,other:40,otherY:-100})],
bug:s=>bad(s,r=>r[0]==='go'&&Array.isArray(r[1])&&r[1][0]==='×'&&r[1][2]?.[1]==='Y',['go',X(V('Trục'),V('X')),X(V('Trục'),V('Y'))]),criteria:['Chim sẻ cập nhật tọa độ bằng kéo thật','Mốc đổi hệ số trục, Bút vẽ đường chéo tương ứng','Bướm đổi chỗ x/y đúng với cả hai trục','Gương nghiêng · giữ tọa độ','Không đổi x và y khiến ảnh sai.'],hint:'Thử điểm đặc biệt: Kéo chim lên đúng đường chéo; hai bạn trùng nhau.',printCompact:true
},
{
id:'S086',bg:'lop-hoc',positions:[[-140,30],[30,30],[150,-120],[0,-90]],sizes:[30,32,25,72],vars:['Trang','Đường','Kết','Báo'],lists:{Dãy:[]},visibleLists:{Dãy:[330,10,145,102]},hiddenVars:['Kết'],
guide:'Ngã 1: bấm Cú chọn Rừng, bấm Bạn nhỏ chọn Sông. Ngã 2: nếu Rừng chỉ được chọn Lá (Cú), nếu Sông chỉ được chọn Thuyền (Bạn nhỏ); hoặc bấm Sách chọn Về. Chọn sai sẽ không lật trang. Rô-bốt đọc tóm tắt cả hai quyết định.',
scripts:[
[3,['flag'],S('Trang',1),S('Đường',''),S('Kết',''),S('Báo','Ngã 1'),['wipe','Dãy'],['wear','Một']],
[0,['click'],['either',E(V('Trang'),1),[S('Đường','Rừng'),['send','Ngã 2']],[['if',E(V('Trang'),2),[['either',E(V('Đường'),'Rừng'),[S('Kết','Lá'),['send','Hết']],[S('Báo','Không thấy lá')]]]]]]],
[1,['click'],['either',E(V('Trang'),1),[S('Đường','Sông'),['send','Ngã 2']],[['if',E(V('Trang'),2),[['either',E(V('Đường'),'Sông'),[S('Kết','Thuyền'),['send','Hết']],[S('Báo','Không có thuyền')]]]]]]],
[3,['receive','Ngã 2'],S('Trang',2),['push',V('Đường'),'Dãy'],S('Báo','Ngã 2'),['wear','Hai']],
[3,['click'],['if',E(V('Trang'),2),[S('Kết','Về'),['send','Hết']]]],
[3,['receive','Hết'],S('Trang',3),['push',V('Kết'),'Dãy'],S('Báo','Trang cuối'),['send','Đọc']],
[2,['receive','Đọc'],['say',J(J(V('Đường'),' → '),V('Kết'))]]
],
gestures:[T([H(0),H(1)],{Trang:2,Đường:'Rừng',Báo:'Không có thuyền',list:'Rừng'}),T([H(1),H(0),H(1)],{Trang:3,Đường:'Sông',list:'Sông,Thuyền',say:'Sông → Thuyền'}),T([H(0),H(0)],{Trang:3,list:'Rừng,Lá',say:'Rừng → Lá'}),T([H(1),H(3)],{Trang:3,list:'Sông,Về',say:'Sông → Về'})],
bug:s=>bad(s,r=>r[0]==='='&&r[1]?.[1]==='Đường'&&r[2]==='Sông',E(V('Đường'),'Rừng'),'condition'),criteria:['Ngã đầu lưu Rừng hoặc Sông thật','Ngã sau giới hạn Lá/Thuyền theo đường đã lưu, có lối Về','Trang cuối chứa đúng hai quyết định, không lật thêm','Bạn đọc chọn kết · cho chọn sai','Thuyền xuất hiện cả khi chọn Rừng.'],hint:'Thêm ngã:Cho lựa chọn Về dẫn đến lời kết riêng.',printCompact:true
},
{
id:'S087',bg:'san-khau-nhac',positions:[[-140,-40],[120,-40],[0,100],[0,-110]],sizes:[31,30,28,72],vars:['Dẫn','Tên','Đúng','Sai','Báo'],hiddenVars:['Tên'],lists:{Dãy:[]},visibleLists:{Dãy:[320,12,148,110]},
guide:'Bấm Mặt nạ đổi người dẫn: lúc Thỏ thì tên bí mật Thỏ=Trăng, Cáo=Sao; lúc Cáo dẫn thì đảo tên. Bấm Bạn nhỏ để gọi lần lượt Trăng/Sao (tên hiện trong Báo). Bấm nhân vật em đoán đúng vai; chỉ vai có tên khớp được nói. Đổi người dẫn và thử lại.',
scripts:[
[3,['flag'],S('Dẫn',1),S('Tên','Trăng'),S('Đúng',0),S('Sai',0),['wipe','Dãy'],S('Báo','Trăng'),['wear','Một']],
[3,['click'],S('Dẫn',M(3,V('Dẫn'))),['wear',I(V('Dẫn'),'Áo')],S('Báo',J('Gọi ',V('Tên')))],
[2,['click'],['either',E(V('Tên'),'Trăng'),[S('Tên','Sao')],[S('Tên','Trăng')]],S('Báo',J('Gọi ',V('Tên')))],
[0,['click'],['either',or(['not',or(not(E(V('Dẫn'),1)),not(E(V('Tên'),'Trăng')))],['not',or(not(E(V('Dẫn'),2)),not(E(V('Tên'),'Sao')))]),[C('Đúng',1),['push',J('Thỏ: ',V('Tên')),'Dãy'],['say',J('Thỏ là ',V('Tên'))]],[C('Sai',1),S('Báo','Chưa đúng vai')]]],
[1,['click'],['either',or(['not',or(not(E(V('Dẫn'),1)),not(E(V('Tên'),'Sao')))],['not',or(not(E(V('Dẫn'),2)),not(E(V('Tên'),'Trăng')))]),[C('Đúng',1),['push',J('Cáo: ',V('Tên')),'Dãy'],['say',J('Cáo là ',V('Tên'))]],[C('Sai',1),S('Báo','Chưa đúng vai')]]]
],lists:{Dãy:[],Áo:['Một','Hai']},
gestures:[T([H(0),H(1)],{Dẫn:1,Tên:'Trăng',Đúng:1,Sai:1,list:'Thỏ: Trăng',say:'Thỏ là Trăng'}),T([H(3),H(1)],{Dẫn:2,Tên:'Trăng',Đúng:1,list:'Cáo: Trăng'}),T([H(2),H(1),H(3),H(0)],{Dẫn:2,Tên:'Sao',Đúng:2,list:'Cáo: Sao,Thỏ: Sao'})],
bug:s=>bad(s,r=>r[0]==='='&&r[1]?.[1]==='Dẫn'&&r[2]===1,E(V('Dẫn'),2),'condition'),criteria:['Mặt nạ thực sự đổi người dẫn và bảng tên','Chọn tên rồi nhân vật kiểm khớp vai mới nói','Lịch sử chỉ ghi lời đúng và đếm lượt sai','Vai diễn · gọi lẫn tên','Thay người dẫn 1 thành 2 ở điều kiện Thỏ.'],hint:'Đổi vai:Thêm tên bí mật thứ ba.',printCompact:true
},
{
id:'S088',bg:'duoi-bien',positions:[[-155,-70],[155,-70],[0,110],[-125,10],[0,-95]],sizes:[27,28,70,85,75],vars:['Lớp','Màu','Chọn','Sai','Báo'],hiddenVars:['Chọn'],lists:{Dãy:[]},visibleLists:{Dãy:[330,8,140,96]},
guide:'Ba lớp đá xanh, cam, tím từ trái sang phải. Phao báo màu cần tìm. Chạm đúng lớp thì lớp biến mất và hiện manh mối màu kế tiếp; chạm nhầm không mở. Khi đủ ba, kỷ vật hiện và Rùa giải thích. Cờ xanh dựng lại.',
scripts:[
[2,['flag'],S('Lớp',0),S('Màu',2),S('Sai',0),S('Báo','Cam'),['wipe','Dãy']],
[3,['flag'],['go',-125,10],['wear','Một'],['show'],['clone','_myself_'],['go',0,10],['wear','Hai'],['clone','_myself_'],['go',125,10],['wear','Ba']],
[3,['click'],S('Chọn',A(2,['round',['/',['pos'],125]])),['either',E(V('Chọn'),V('Màu')), [['hide'],C('Lớp',1),['push',V('Chọn'),'Dãy'],['either',E(V('Lớp'),1),[S('Màu',3),S('Báo','Tím')],[['either',E(V('Lớp'),2),[S('Màu',1),S('Báo','Xanh')],[S('Màu',0),S('Báo','Đã mở'),['send','Kho']]]]]],[C('Sai',1)]]],
[4,['flag'],['hide']],
[4,['receive','Kho'],['show']],
[1,['receive','Kho'],['say','Cam → tím → xanh: đủ manh mối']]
],
gestures:[T([P(0,10,'Lớp đá'),P(125,10,'Lớp đá'),P(-125,10,'Lớp đá')],{Lớp:3,Sai:0,Màu:0,list:'2,3,1',fifthVisible:1,say:'Cam → tím → xanh: đủ manh mối'}),T([P(-125,10,'Lớp đá')],{Lớp:0,Sai:1,Màu:2,fifthVisible:0}),T([P(0,10,'Lớp đá'),P(-125,10,'Lớp đá')],{Lớp:1,Sai:1,Màu:3,list:'2',fifthVisible:0})],
bug:s=>bad(s,r=>r[0]==='='&&r[1]?.[1]==='Chọn',not(E(V('Chọn'),V('Màu'))),'condition'),criteria:['Ba lớp đá hiện khác màu và bấm riêng','Chỉ mở khi đúng manh mối; cập nhật thứ tự sau mỗi lớp','Hiện kỷ vật khi đủ 3, lưu thứ tự đúng','Bí mật đáy biển · chạm sai cũng mở','Đảo điều kiện so sánh màu.'],hint:'Đổi thứ tự: Thử tím → xanh → cam, sửa manh mối.',printCompact:true
},
{
id:'S096',bg:'duoi-bien',positions:[[-145,35],[0,90],[145,-5],[-130,-110],[175,-110]],sizes:[26,28,25,42,70],layers:[3,2,1,5,4],vars:['Kéo','Ghé','Trước','Mới','Lượt','Báo','i','Lời'],hiddenVars:['Kéo','Ghé','Trước','Mới','Lượt','Báo','i','Lời'],lists:{Dãy:[]},visibleLists:{Dãy:[330,5,145,120]},pen:true,printCompact:true,
guide:'Giữ Phao để vẽ tuyến tham quan (dùng bút). Kéo tới gần Cá, Rùa, Ếch trong cửa sổ 40 bước. Mỗi loài giới thiệu đầy đủ lần đầu, lần sau nói ngắn; đứng yên không được tính lại. Bấm Vé A in danh sách các loài từng thấy.',
scripts:[
[3,['flag'],S('Kéo',0),S('Ghé',0),S('Trước',0),S('Mới',0),S('Lượt',0),['wipe','Dãy'],['clear'],['up'],['go',-130,-110],['loop',[['either',['pressed'],[['if',L(['distance','_mouse_'],42),[S('Kéo',1)]],['if',E(V('Kéo'),1),[['down'],['go',['mx'],['my']],S('Ghé',0),['if',L(['distance','Cá'],40),[S('Ghé',1)]],['if',L(['distance','Rùa'],40),[S('Ghé',2)]],['if',L(['distance','Ếch'],40),[S('Ghé',3)]],['if',not(E(V('Ghé'),V('Trước'))),[['if',G(V('Ghé'),0),[['send','Kể']]],S('Trước',V('Ghé'))]]]]],[S('Kéo',0),['up']]]]]],
[3,['receive','Kể'],C('Lượt',1),S('Báo',I(V('Ghé'),'Loài')),['either',['contains',V('Báo'),'Dãy'],[S('Lời',J('Lại gặp ',V('Báo')))],[['push',V('Báo'),'Dãy'],C('Mới',1),S('Lời',I(V('Ghé'),'Chuyện'))]],['send','Nói']],
[0,['receive','Nói'],['either',E(V('Ghé'),1),[['say',V('Lời')]], [['say','']]]],
[1,['receive','Nói'],['either',E(V('Ghé'),2),[['say',V('Lời')]], [['say','']]]],
[2,['receive','Nói'],['either',E(V('Ghé'),3),[['say',V('Lời')]], [['say','']]]],
[4,['click'],['say',J('Vé: ',V('Mới'))]]
],lists:{Dãy:[],Loài:['Cá','Rùa','Ếch'],Chuyện:['Cá thở bằng mang','Rùa có mai cứng','Ếch sống gần nước']},
gestures:[T([{drag:[[-130,-110],[-145,-60],[-145,0],[-145,35],[-145,35]]},H(4)],{Lượt:1,Mới:1,list:'Cá',say:'Vé: 1'}),T([{drag:[[-130,-110],[-145,-50],[-145,0],[-145,35],[-95,45],[-45,80],[0,90],[50,80],[110,45],[145,-5]]},H(4)],{Lượt:3,Mới:3,list:'Cá,Rùa,Ếch',say:'Vé: 3'}),T([{drag:[[-130,-110],[-145,-50],[-145,0],[-145,35],[-145,-20],[-145,0],[-145,35]]}],{Lượt:2,Mới:1,list:'Cá',say:'Lại gặp Cá'})],
bug:s=>bad(s,r=>r[0]==='contains',not(['contains',V('Báo'),'Dãy']),'condition'),criteria:['Vẽ đường thực và nhận ra loài khi đi vào vùng','Lần đầu lưu loài, quay lại nói ngắn, không tính đứng yên','Vé in số và danh sách duy nhất theo thứ tự gặp','Thủy cung · đảo lần đầu','Đảo điều kiện danh sách chứa loài.'],hint:'Thêm loài: Thêm một điểm đến thứ tư và lời giới thiệu.'
},
{
id:'S097',bg:'nha-ga',positions:[[-145,-40],[-100,-110],[0,100],[170,-105],[0,-15]],sizes:[32,25,30,26,70],vars:['Tháng','Đến','Mùa','Chặng','Bận'],hiddenVars:['Bận'],lists:{Dãy:[]},visibleLists:{Dãy:[325,12,145,152]},guide:'Bấm Thẻ số chọn tháng xuất phát 1–12 (cờ xanh ở 1). Bấm Trạm nghỉ: thực hiện 4 chặng, mỗi chặng đến sau 3 tháng, vượt tháng 12 quay đầu năm. Xe tiến mỗi chặng; Bạn nhỏ đổi trang phục theo mùa và album lưu tháng/mùa đúng thứ tự. Rô-bốt báo tổng.',
scripts:[
[2,['flag'],S('Tháng',1),S('Đến',1),S('Chặng',0),S('Bận',0),S('Mùa',''),['wipe','Dãy']],
[2,['click'],['if',E(V('Bận'),0),[S('Tháng',A(1,['mod',V('Tháng'),12]))]]],
[1,['flag'],['go',-100,-110]],
[4,['click'],['if',E(V('Bận'),0),[S('Bận',1),S('Đến',V('Tháng')),S('Chặng',0),['wipe','Dãy'],['send','Xuất phát'],['repeat',4,[S('Đến',A(1,['mod',A(V('Đến'),2),12])),S('Mùa',I(A(1,['math','floor',['/',M(V('Đến'),1),3]]),'MùaL')),C('Chặng',1),['push',J(J(V('Đến'),' - '),V('Mùa')),'Dãy'],['send','Tới'],['wait',.35]]],S('Bận',0),['send','Hết']]]],
[1,['receive','Xuất phát'],['go',-100,-110]],
[1,['receive','Tới'],['dx',45]],
[0,['receive','Tới'],['wear',I(A(1,['mod', ['math','floor',['/',M(V('Đến'),1),3]],2]),'Áo')],['effect','color',X(60,['math','floor',['/',M(V('Đến'),1),3]])],['say',V('Mùa')]],
[3,['receive','Hết'],['say',J('Đủ ',J(V('Chặng'),' chặng'))]]
],lists:{Dãy:[],MùaL:['Xuân','Hạ','Thu','Đông'],Áo:['Một','Hai']},
gestures:[T([H(4),D(2)],{Tháng:1,Đến:1,Chặng:4,other:80,list:'4 - Hạ,7 - Thu,10 - Đông,1 - Xuân',say:'Đủ 4 chặng'}),T([H(2),H(2),H(4),D(2)],{Tháng:3,Đến:3,Chặng:4,list:'6 - Hạ,9 - Thu,12 - Đông,3 - Xuân'}),T([H(2),H(2),H(2),H(4),D(2)],{Tháng:4,Đến:4,Chặng:4,list:'7 - Thu,10 - Đông,1 - Xuân,4 - Hạ'})],
bug:s=>bad(s,r=>r[0]==='set'&&r[1]==='Đến'&&Array.isArray(r[2])&&r[2][0]==='+',S('Đến',A(1,['mod',A(V('Đến'),1),12]))),criteria:['Thẻ đổi tháng thật, không thay giữa chặng','Bốn chặng cộng 3 tháng, quay vòng 12 và tính mùa','Xe đi và nhân vật đổi màu/áo, album đúng thứ tự','Ga bốn mùa · cộng nhầm tháng','Dùng cộng 2 tháng mỗi chặng.'],hint:'Đổi lịch:Thử mỗi chặng thêm 2 tháng, tăng số chặng.',printCompact:true
}
,
{
id:'S114',bg:'ao-sen',positions:[[145,-110],[155,120],[-105,-60]],sizes:[26,25,76],vars:['Mức'],guide:'Ba lá nằm ở độ cao -60, 0 và 60. Bấm một lá; Ếch đọc mức cao 1, 2 hoặc 3 tính từ vị trí lá. Không cần loa; không bấm Ếch để đổi mức.',
scripts:[
[2,['flag'],['go',-105,-60],['clone','_myself_'],['go',0,0],['clone','_myself_'],['go',105,60]],
[2,['click'],S('Mức',A(2,['/',['height'],60])),['send','Đọc']],
[0,['receive','Đọc'],['say',V('Mức')]]
],
gestures:[T([P(-105,-60,'Lá sen')],{Mức:1,say:'1',leafCount:3}),T([P(0,0,'Lá sen')],{Mức:2,say:'2',leafCount:3}),T([P(105,60,'Lá sen'),P(0,0,'Lá sen')],{Mức:2,say:'2',leafCount:3})],
bug:s=>bad(s,r=>r[0]==='/'&&r[2]===60,['/',['height'],30]),criteria:['Ba lá có ba độ cao và nhận bấm độc lập','Tính mức 1,2,3 từ y thật của lá','Ếch nói đúng mức vừa chọn bằng chữ số','Nốt trên lá · sai đơn vị','Chia 30 thay vì 60 làm sai mức.'],hint:'Độ cao khác:Đổi khoảng cách lá thành 50 và mẫu số 50.'
},
{
id:'S120',bg:'phong-nhac',positions:[[-135,-10],[135,-15]],sizes:[38,35],vars:['Ô im','Ô','Chọn'],hiddenVars:['Chọn'],lists:{Dãy:[]},visibleLists:{Dãy:[180,8,125,155]},
guide:'Bấm Nốt nhạc để đổi ô trống 1..4. Bấm Bạn nhỏ phát bốn tín hiệu hình đều nhau, mỗi ô dài 0,6 giây; ô im vẫn chờ đủ 0,6 giây, không hiện dấu sáng. Dãy ghi dấu ô theo thứ tự. Không cần loa.',
scripts:[
[0,['flag'],S('Ô im',1),S('Ô',0),['wipe','Dãy']],
[0,['click'],S('Ô im',A(1,['mod',V('Ô im'),4]))],
[1,['click'],S('Chọn',V('Ô im')),S('Ô',0),['wipe','Dãy'],['repeat',4,[C('Ô',1),['either',E(V('Ô'),V('Chọn')),[['push','—','Dãy'],['say','']],[['push','■','Dãy'],['say','Sáng']]],['wait',0.6]]],['say','Xong']]
],
gestures:[T([H(0),H(1),D(3)],{'Ô im':2,Ô:4,list:'■,—,■,■',say:'Xong'}),T([H(1),D(3)],{'Ô im':1,Ô:4,list:'—,■,■,■'}),T([H(0),H(0),H(0),H(1),D(3)],{'Ô im':4,Ô:4,list:'■,■,■,—'}),T([H(0),D(.3)],{'Ô im':2,Ô:0,list:''})],
bug:s=>bad(s,r=>r[0]==='='&&r[1]?.[1]==='Ô',E(V('Ô'),1),'condition'),criteria:['Chọn ô im 1..4, chụp lựa chọn lúc bắt đầu','Mỗi ô vẫn có thời gian chờ như nhau, cả ô im','Dãy bốn ô thể hiện chính xác khoảng trống','Khoảng lặng · cố định ô im','Luôn bỏ trống ô 1, thử chọn ô 2.'],hint:'Thêm ô:Đổi bốn ô thành năm, vẫn giữ thời lượng mỗi ô.'
},
{
id:'S127',bg:'lop-hoc',positions:[[-165,-95],[155,-100],[0,-115],[-125,10]],sizes:[28,25,27,85],vars:['Lượt','A','B','Chọn','Báo'],hiddenVars:['Chọn','A','B'],lists:{Mức:[2,2,3],Dài:[1,2,1],Dãy:[]},visibleLists:{Dãy:[183,0,117,96]},
guide:'Ba thẻ A, B, C: A mức 2 dài 1 ô, B mức 2 dài 2 ô, C mức 3 dài 1 ô. Bấm hai thẻ khác nhau, Bạn nhỏ chỉ ghép nếu cùng Mức, không xét độ dài. Bấm Thẻ số để làm lại; sau một cặp, bấm thêm thẻ sẽ bắt đầu cặp mới. Không cần loa.',
scripts:[
[2,['flag'],S('Lượt',0),S('Báo','Chọn 2'),['wipe','Dãy']],
[2,['click'],S('Lượt',0),S('Báo','Chọn lại'),['wipe','Dãy']],
[3,['flag'],['go' ,-125,10],['wear','Một'],['clone','_myself_'],['go',0,10],['wear','Hai'],['clone','_myself_'],['go',125,10],['wear','Ba']],
[3,['click'],S('Chọn',A(2,['round',['/',['pos'],125]])),['either',['not',E(V('Lượt'),1)],[['wipe','Dãy'],S('A',V('Chọn')),S('Lượt',1),['push',V('A'),'Dãy']],[['if',['not',E(V('Chọn'),V('A'))],[S('B',V('Chọn')),S('Lượt',2),['push',V('B'),'Dãy'],['either',E(I(V('A'),'Mức'),I(V('B'),'Mức')),[S('Báo','Cùng mức')],[S('Báo','Khác mức')]],['send','Báo']]]]]],
[1,['receive','Báo'],['say',V('Báo')]]
],
gestures:[T([P(-125,10,'Bộ thẻ mức'),P(0,10,'Bộ thẻ mức')],{A:1,B:2,Lượt:2,Báo:'Cùng mức',list:'1,2'}),T([P(-125,10,'Bộ thẻ mức'),P(125,10,'Bộ thẻ mức')],{A:1,B:3,Lượt:2,Báo:'Khác mức',list:'1,3'}),T([P(0,10,'Bộ thẻ mức'),P(0,10,'Bộ thẻ mức')],{A:2,Lượt:1,list:'2'}),T([P(0,10,'Bộ thẻ mức'),P(-125,10,'Bộ thẻ mức'),H(2)],{Lượt:0,Báo:'Chọn lại',list:''})],
bug:s=>bad(s,r=>r[0]==='='&&Array.isArray(r[1])&&r[1][0]==='item',E(I(V('A'),'Dài'),I(V('B'),'Dài')),'condition'),
criteria:['Ba thẻ có mức/độ dài khác nhau, bấm từng thẻ','Chọn hai thẻ khác nhau, so giá trị Mức từ danh sách','A-B cùng mức dù dài khác, A-C khác mức dù dài bằng','Cặp song sinh · so nhầm độ dài','So danh sách Dài thay vì Mức.'],hint:'Thêm cặp:Thêm thẻ D mức 3 dài 2 ô và thử C-D.',printCompact:true
},
{
id:'S128',bg:'san-truong',positions:[[-160,55],[-160,-60],[160,0]],sizes:[28,28,70],vars:['Trước','Sau'],lists:{Khoảng:[40,80,40]},
guide:'Bấm Bạn nhỏ dẫn đầu (hoặc Trống). Hàng trên đi theo ba khoảng 40, 80, 40; mỗi ô chờ 1,2 giây. Nốt nhạc hàng sau bắt đầu muộn đúng một ô, dùng cùng danh sách khoảng. Xem hai biến Trước và Sau. Không cần loa.',
scripts:[
[0,['flag'],['go',-160,55],S('Trước',0)],
[1,['flag'],['go',-160,-60],S('Sau',0)],
[0,['click'],['send','Đi']],
[2,['click'],['send','Đi']],
[0,['receive','Đi'],['go',-160,55],S('Trước',0),['repeat',3,[C('Trước',1),['dx',I(V('Trước'),'Khoảng')],['wait',1.2]]]],
[1,['receive','Đi'],['go',-160,-60],S('Sau',0),['wait',1.2],['repeat',3,[C('Sau',1),['dx',I(V('Sau'),'Khoảng')],['wait',1.2]]]]
],
gestures:[T([H(0),D(.25)],{Trước:1,Sau:0,x:-120,other:-160}),T([H(2),D(1.45)],{Trước:2,Sau:1,x:-40,other:-120}),T([H(0),D(4.8)],{Trước:3,Sau:3,x:0,other:0}),T([D(.4)],{Trước:0,Sau:0,x:-160,other:-160})],
bug:s=>({path:[5,4],kind:'variable',wrong:['wait',0]}),criteria:['Hai hàng dùng chung dãy bước, bắt đầu theo tín hiệu','Hàng sau trễ một ô thật, không chạy đồng loạt','Hai hàng tới cùng cột sau ba nhịp, khác thời điểm','Nhịp diễu hành · mất độ trễ','Bỏ đợi 1,2 giây đầu ở hàng sau.'],hint:'Dãy khác:Thay 40,80,40 bằng 50,60,50.',printCompact:true
},
{
id:'S129',bg:'khu-vuon',positions:[[-145,60],[-145,-60],[135,0]],sizes:[28,27,80],vars:['Ong vào','Bướm vào','Lớp'],hiddenVars:['Ong vào','Bướm vào'],pen:true,
guide:'Giữ và kéo Ong, Bướm từ bên trái sang vườn hoa phía phải đường dọc (x>0). Mỗi bạn ở vườn thêm một lớp tín hiệu hình; kéo một bạn ra thì bỏ lớp của bạn ấy. Thả ở đúng vị trí, không đếm hai lần. Khi cả hai rời, Lớp=0. Không cần loa.',
scripts:[
[0,['flag'],['go',-145,60],S('Ong vào',0),S('Lớp',0)],
[1,['flag'],['go',-145,-60],S('Bướm vào',0)],
[0,['click'],['until',['not',['pressed']],[['goMouse','_mouse_']]],['either',G(['pos'],0),[S('Ong vào',1)],[S('Ong vào',0)]],['send','Đếm']],
[1,['click'],['until',['not',['pressed']],[['goMouse','_mouse_']]],['either',G(['pos'],0),[S('Bướm vào',1)],[S('Bướm vào',0)]],['send','Đếm']],
[2,['receive','Đếm'],S('Lớp',A(V('Ong vào'),V('Bướm vào'))),['either',G(V('Lớp'),0),[['wear','Hai']],[['wear','Một']]]],
[2,['flag'],['clear'],['go',0,-150],['down'],['go',0,150],['up'],['go',135,0],['wear','Một']]
],
gestures:[T([{drag:[[-145,60],[-70,60],[60,60],[120,60]],startActor:0}],{'Ong vào':1,'Bướm vào':0,Lớp:1,x:120,thirdWear:2}),T([{drag:[[-145,60],[-70,60],[120,60]],startActor:0},{drag:[[-145,-60],[-60,-60],[120,-60]],startActor:1}],{'Ong vào':1,'Bướm vào':1,Lớp:2,other:120,thirdWear:2}),T([{drag:[[-145,60],[-50,60],[120,60]],startActor:0},{drag:[[120,60],[0,60],[-145,60]],startActor:0}],{Lớp:0,x:-145,thirdWear:1}),T([{drag:[[-145,-60],[-80,-60],[100,-60]],startActor:1}],{Lớp:1,'Bướm vào':1,other:100})],
bug:s=>bad(s,r=>r[0]==='>'&&Array.isArray(r[1])&&r[1][0]==='pos',L(['pos'],0),'condition'),
criteria:['Kéo hai bạn độc lập, đếm theo vị trí thả thật','Mỗi bạn chỉ đóng góp một lớp, kéo ra giảm đúng','Hoa đổi dáng khi có bạn; Lớp=0 lúc cả hai rời','Bầy ong · xét sai phía','Đảo >0 thành <0 ở Ong.'],hint:'Vườn hẹp:Đổi ngưỡng x>0 thành x>50.'
},
{
id:'S164',bg:'duong-pho',positions:[[-55,-100],[-165,-115],[155,0]],sizes:[15,28,28],vars:[],pen:true,
guide:'Bấm Xe: Bút kẻ làn đứng đầu từ x=-55,y=-100 đến y=100. Nhấc bút, dịch ngang về x=55 và kẻ làn thứ hai từ trên xuống. Không có nét nối ngang. Bấm lại để vẽ lại, cờ xanh xóa.',
scripts:[
[0,['flag'],['clear']],
[1,['click'],['send','Kẻ']],
[0,['receive','Kẻ'],['clear'],['up'],['go',-55,-100],['down'],['go',-55,100],['up'],['go',55,100],['down'],['go',55,-100],['up']]
],
gestures:[T([H(1)],{x:55,y:-100,lines:2,penLength:400,minY:-100,maxY:100,maxX:55}),T([D(.5)],{lines:0}),T([H(1),H(1)],{x:55,y:-100,lines:2,penLength:400})],
bug:s=>({path:[2,7],kind:'variable',wrong:['down']}),criteria:['Bấm Xe bắt đầu vẽ; cờ xanh xóa','Nhấc bút trước khi chuyển ngang','Hai làn thẳng dài 200, không có nét nối','Hai làn · quên nhấc bút','Đặt bút khi chuyển ngang, phát sinh nét nối.'],hint:'Làn rộng:Đổi hai x thành -70 và 70.'
},
{
id:'S177',bg:'bang-lop-hoc',positions:[[-80,80],[-170,-115],[165,-110]],sizes:[14,30,48],vars:['Số ô','Bước','i'],hiddenVars:['i'],pen:true,
guide:'Bấm Rô-bốt chọn 2, 3 hoặc 4 ô mỗi cạnh. Bấm Trường học để Bút vẽ khung vuông 160, sau đó chia đều theo cả ngang và dọc bằng Bước=160/Số ô. Cờ xanh xóa nét.',
scripts:[
[0,['flag'],S('Số ô',2),S('Bước',80),['up'],['clear']],
[1,['click'],S('Số ô',A(2,['mod',M(V('Số ô'),1),3]))],
[2,['click'],['send','Vẽ']],
[0,['receive','Vẽ'],['clear'],['up'],['go',-80,80],['dir',90],['width',3],['down'],['repeat',4,[['move',160],['turn',90]]],['up'],S('Bước',['/',160,V('Số ô')]),S('i',0),['repeat',M(V('Số ô'),1),[C('i',1),['go',A(-80,X(V('i'),V('Bước'))),80],['down'],['go',['pos'],-80],['up'],['go',-80,M(80,X(V('i'),V('Bước')))],['down'],['go',80,['height']],['up']]]]
],
gestures:[T([H(1),H(2),D(1)],{'Số ô':3,Bước:53.333333,lines:8,penLength:1280,x:80,y:-26.66667}),T([H(2),D(1)],{'Số ô':2,Bước:80,lines:6,penLength:960,x:80,y:0}),T([H(1),H(1),H(2),D(1)],{'Số ô':4,Bước:40,lines:10,penLength:1600,x:80,y:-40})],
bug:s=>bad(s,r=>r[0]==='set'&&r[1]==='Bước'&&Array.isArray(r[2]),S('Bước',80)),criteria:['Chọn 2/3/4 ô mỗi cạnh','Vẽ khung vuông, tính bước theo số ô','Đường ngang dọc chia đều, không nối thừa','Cửa sổ · cố định bước 80','Dùng bước 80 với 3/4 ô sẽ không chia đều.'],hint:'Khung lớn:Thử cạnh 200 và điều chỉnh tọa độ.',printCompact:true
},
{
id:'S178',bg:'khu-vuon',positions:[[0,0],[-168,-105],[0,0]],sizes:[12,28,25],layers:[1,3,4],vars:['Cạnh','Dài','Đã vẽ'],pen:true,
guide:'Bấm Ong chọn 4, 6 hoặc 8 đoạn. Bấm nhụy Hoa tại tâm (0,0): Bút bắt đầu đúng nhụy, đi 10 bước, quay 90°, tăng độ dài thêm 10 ở mỗi đoạn. Cờ xanh xóa đường xoáy.',
scripts:[
[0,['flag'],S('Cạnh',4),S('Dài',10),S('Đã vẽ',0),['up'],['clear']],
[1,['click'],S('Cạnh',A(4,['mod',M(V('Cạnh'),2),6]))],
[2,['click'],['send','Xoáy']],
[0,['receive','Xoáy'],['clear'],['up'],['go',0,0],['dir',90],S('Dài',10),S('Đã vẽ',0),['width',3],['down'],['repeat',V('Cạnh'),[['move',V('Dài')],['turn',90],C('Dài',10),C('Đã vẽ',1)]],['up']]
],
gestures:[T([H(2),D(1)],{Cạnh:4,'Đã vẽ':4,Dài:50,lines:4,penLength:100,x:-20,y:20}),T([H(1),H(2),D(1)],{Cạnh:6,'Đã vẽ':6,Dài:70,lines:6,penLength:210,x:30,y:-40}),T([H(1),H(1),H(2),D(1)],{Cạnh:8,'Đã vẽ':8,Dài:90,lines:8,penLength:360,x:-40,y:40})],
bug:s=>bad(s,r=>r[0]==='add'&&r[1]==='Dài',C('Dài',0)),criteria:['Chọn số đoạn xoáy 4/6/8','Độ dài mỗi đoạn thực tăng 10, góc cố định 90','Nét tỏa dần, số đoạn và tổng độ dài đúng','Hoa xoáy · không tăng cạnh','Đổi tăng Dài 10 thành 0; đường khép chồng.'],hint:'Góc mới:Thử quay 60° để so hình xoáy.',printCompact:true
},
{
id:'S186',bg:'khu-vuon',positions:[[0,0],[-165,-110],[0,125],[165,-110]],sizes:[12,28,25,58],vars:['Bông','Góc','Tâm','X','Y'],hiddenVars:['Góc','X','Y'],pen:true,
guide:'Bấm Thẻ số chọn 3,4,5 hoặc 6 bông. Bấm Hoa vẽ vòng hoa: tính góc mỗi tâm, đặt tâm trên đường tròn bán kính 70, vẽ 4 cánh hình thoi cạnh 14, góc 60°/120° quanh mỗi tâm; nhấc bút trước khi dời tâm. Bướm báo số bông. Cờ xanh xóa.',
scripts:[
[0,['flag'],S('Bông',3),S('Tâm',0),['up'],['clear']],
[2,['click'],S('Bông',A(3,['mod',M(V('Bông'),2),4]))],
[3,['click'],['send','Vòng hoa']],
[0,['receive','Vòng hoa'],['clear'],['up'],S('Góc',0),S('Tâm',0),['width',3],['repeat',V('Bông'),[S('X',X(70,['math','sin',V('Góc')])),S('Y',X(70,['math','cos',V('Góc')])),['go',V('X'),V('Y')],['dir',90],['down'],['repeat',4,[['repeat',2,[['move',14],['turn',60],['move',14],['turn',120]]],['turn',90]]],['up'],C('Tâm',1),C('Góc',['/',360,V('Bông')])]],['send','Xong']],
[1,['receive','Xong'],['say',J('Bông: ',V('Tâm'))]]
],
gestures:[T([H(3),D(4.5)],{Bông:3,Tâm:3,lines:48,penLength:672,x:-60.62178,y:-35,say:'Bông: 3'}),T([H(2),H(3),D(4.5)],{Bông:4,Tâm:4,lines:64,penLength:896,x:-70,y:0,say:'Bông: 4'}),T([H(2),H(2),H(2),H(3),D(4.5)],{Bông:6,Tâm:6,lines:96,penLength:1344,x:-60.62178,y:35,say:'Bông: 6'})],
bug:s=>bad(s,r=>r[0]==='add'&&r[1]==='Góc',C('Góc',0)),criteria:['Chọn 3–6 bông, góc mỗi tâm = 360/Bông','Tính tâm bằng sin/cos bán kính 70, không nối tâm','Mỗi tâm vẽ 4 cánh, đủ 4×4 nét/bông; bông không trùng tâm','Vòng hoa · không tăng góc','Đặt bước Góc=0, các bông chồng một tâm.'],hint:'Vòng rộng:Thay bán kính 70 bằng 85.',printCompact:true
},
{
id:'S187',bg:'san-truong',positions:[[-140,-100],[-165,-130],[-190,95],[20,-125]],sizes:[12,26,30,75],vars:['Gió','i'],hiddenVars:['i'],pen:true,
guide:'Kéo Mốc vàng theo hàng dưới từ x=20 đến 180; Gió bằng (x-20)/2. Khi thả, Bút vẽ cột đứng y nguyên, hai mép cờ qua 5 mốc cách nhau 60; mỗi mốc uốn theo cùng giá trị sin. Hai mép cách nhau 60. Bấm Bạn nhỏ vẽ lại; cờ xanh đặt lại.',
scripts:[
[0,['flag'],S('Gió',0),['send','Vẽ']],
[3,['flag'],['go',20,-125]],
[3,['click'],['until',['not',['pressed']],[['x',['mx']]]],['if',L(['pos'],20),[['x',20]]],['if',G(['pos'],180),[['x',180]]],S('Gió',['/',M(['pos'],20),2]),['send','Vẽ']],
[1,['click'],['send','Vẽ']],
[0,['receive','Vẽ'],['clear'],['up'],['go',-140,-100],['width',3],['down'],['go',-140,70],S('i',0),['repeat',4,[C('i',1),['go',A(-140,X(60,V('i'))),A(70,X(V('Gió'),['math','sin',X(90,V('i'))]))]]],['go',100,10],['repeat',4,[C('i',-1),['go',A(-140,X(60,V('i'))),A(10,X(V('Gió'),['math','sin',X(90,V('i'))]))]]],['go',-140,70],['up']]
],
gestures:[T([D(1),{drag:[[20,-125],[60,-125],[100,-125]],startActor:3},D(1.2)],{Gió:40,lines:11,maxY:110,minY:-100,maxX:100,x:-140,y:70,penLength:290+8*Math.hypot(60,40)}),T([D(1),{drag:[[20,-125],[60,-125]],startActor:3},D(1.2)],{Gió:20,lines:11,maxY:90,minY:-100,penLength:290+8*Math.hypot(60,20)}),T([D(1),H(1),D(1.2)],{Gió:0,lines:11,maxY:70,minY:-100,penLength:770}),T([D(1),{drag:[[20,-125],[-20,-125]],startActor:3},D(1.2)],{Gió:0,lines:11,maxY:70})],
bug:s=>bad(s,r=>r[0]==='go'&&Array.isArray(r[2])&&r[2][0]==='+'&&r[2][1]===10,['go',A(-140,X(60,V('i'))),10]),criteria:['Kéo gió thật, tính biên độ và giới hạn 0..80','Cột không đổi, hai mép cùng uốn qua mốc cách 60','Viền khép, hai mép giữ khoảng cách; thử nhiều mức gió','Cờ trong gió · mép dưới không uốn','Bỏ biên độ ở mép dưới tạo hai mép không song song.'],hint:'Mốc dày hơn:Thử 8 đoạn cách 30 và góc sin 45°.',printCompact:true
}
,
{
id:'S227',bg:'lop-hoc',positions:[[-165,-105],[160,-105],[-125,20]],sizes:[29,28,92],vars:['Chọn','Nhỏ','Lớn','Giữa'],hiddenVars:['Chọn','Nhỏ','Lớn'],lists:{Giá:[2,4,7],Dãy:[]},visibleLists:{Dãy:[178,8,124,116]},
guide:'Bấm ba số bất kỳ trong bộ 2,4,7 (cho phép chọn lại cùng số). Dãy ghi từng số. Sau số thứ ba, tự bỏ đúng một lần số nhỏ nhất và một lần số lớn nhất; Cáo ghi thẻ còn giữa vào biến Giữa. Bấm Thẻ số ở góc trái để chọn bộ mới.',
scripts:[
[0,['flag'],['send','Mới']],
[0,['click'],['send','Mới']],
[1,['receive','Mới'],['wipe','Dãy'],S('Nhỏ',8),S('Lớn',1),S('Giữa','')],
[2,['flag'],['go',-125,20],['wear','Một'],['clone','_myself_'],['go',0,20],['wear','Hai'],['clone','_myself_'],['go',125,20],['wear','Ba']],
[2,['click'],['if',E(V('Giữa'),''),[S('Chọn',I(A(2,['round',['/',['pos'],125]]),'Giá')),['push',V('Chọn'),'Dãy'],['if',L(V('Chọn'),V('Nhỏ')),[S('Nhỏ',V('Chọn'))]],['if',G(V('Chọn'),V('Lớn')),[S('Lớn',V('Chọn'))]],['if',E(['length','Dãy'],3),[['send','Loại']]]]]],
[1,['receive','Loại'],['del',['itemnum',V('Nhỏ'),'Dãy'],'Dãy'],['del',['itemnum',V('Lớn'),'Dãy'],'Dãy'],S('Giữa',I(1,'Dãy'))]
],
gestures:[T([P(0,20,'Bộ số'),P(-125,20,'Bộ số'),P(125,20,'Bộ số')],{Giữa:4,list:'4',cards:'-125:1,0:2,125:3'}),T([P(0,20,'Bộ số'),P(0,20,'Bộ số'),P(125,20,'Bộ số')],{Giữa:4,list:'4'}),T([P(-125,20,'Bộ số'),P(-125,20,'Bộ số'),P(-125,20,'Bộ số')],{Giữa:2,list:'2'}),T([P(125,20,'Bộ số'),H(0),P(-125,20,'Bộ số')],{Giữa:'',list:'2'})],
bug:s=>bad(s,r=>r[0]==='del'&&r[1]?.[1]?.[1]==='Lớn',['del',1,'Dãy']),criteria:['Bấm số theo thứ tự tùy ý, Dãy nhận đúng số','Chỉ bỏ một phần tử nhỏ nhất và một lớn nhất','Còn đúng số giữa cả khi trùng; làm lại không dính lượt cũ','Thẻ giữa · xóa sai thẻ','Lần hai xóa vị trí 1 thay vì tìm số lớn nhất.'],hint:'Bộ khác:Thử thêm một giá trị mới.',printCompact:true
},
{
id:'S236',bg:'lop-hoc',positions:[[-135,5],[135,5],[0,-125],[0,95]],sizes:[36,36,32,65],vars:['Trái','Phải','Đã chuyển','Bận'],hiddenVars:['Bận'],
guide:'Bấm từng bạn chọn số bánh từ 0 đến 8 (ban đầu trái 6, phải 2). Bấm Thẻ số để chia lại: mỗi lần chỉ chuyển một bánh từ bên nhiều tới bên ít; Bánh lướt thật giữa hai bạn. Dừng khi lệch tối đa 1, không làm mất bánh.',
scripts:[
[2,['flag'],S('Trái',6),S('Phải',2),S('Đã chuyển',0),S('Bận',0)],
[0,['click'],['if',E(V('Bận'),0),[S('Trái',['mod',A(V('Trái'),1),9])]]],
[1,['click'],['if',E(V('Bận'),0),[S('Phải',['mod',A(V('Phải'),1),9])]]],
[2,['click'],['if',E(V('Bận'),0),[S('Bận',1),['together','Chạy lượt']]]],
[2,['receive','Chạy lượt'],S('Đã chuyển',0),['until',L(abs(M(V('Trái'),V('Phải'))),2),[['either',G(V('Trái'),V('Phải')),[['send','Sang phải'],C('Trái',-1),C('Phải',1)],[['send','Sang trái'],C('Phải',-1),C('Trái',1)]],C('Đã chuyển',1)]],S('Bận',0),['send','Đủ']],
[3,['receive','Sang phải'],['go',-135,70],['glide',.35,135,70],['go',0,95]],
[3,['receive','Sang trái'],['go',135,70],['glide',.35,-135,70],['go',0,95]],
[0,['receive','Đủ'],['say',J('Phần: ',V('Trái'))]],
[1,['receive','Đủ'],['say',J('Phần: ',V('Phải'))]]
],
gestures:[T([H(2),D(1.5)],{Trái:4,Phải:4,'Đã chuyển':2,Bận:0}),T([H(0),H(2),D(1.8)],{Trái:5,Phải:4,'Đã chuyển':2}),T([H(0),H(0),H(0),H(2),D(1.3)],{Trái:1,Phải:1,'Đã chuyển':1}),T([H(1),H(1),H(1),H(1),H(2),D(.5)],{Trái:6,Phải:6,'Đã chuyển':0})],
bug:s=>bad(s,r=>r[0]==='<'&&r[2]===2,L(abs(M(V('Trái'),V('Phải'))),4),'condition'),criteria:['Hai bạn tự chọn số phần, giữ tổng ban đầu','Mỗi lần chuyển đúng một bánh theo phía nhiều hơn','Đủ cân: chênh ≤1, Bánh lướt đúng phía và dừng','Chia công bằng · dừng quá sớm','Đổi ngưỡng lệch nhỏ hơn 2 thành nhỏ hơn 4.'],hint:'Thêm bạn:Thử chia tổng thành ba phần.',printCompact:true
},
{
id:'S237',bg:'lop-hoc',positions:[[-125,20],[125,20],[160,-110],[0,-105]],sizes:[36,32,26,62],vars:['Ngủ','Thức','Phút','Qua đêm','i','j','A','B','Giờ','Lẻ'],hiddenVars:['i','j','A','B','Giờ','Lẻ'],
lists:{GiờN:[1350,1425,360],GiờT:[375,450,1380],TênN:['22:30','23:45','06:00'],TênT:['06:15','07:30','23:00']},
guide:'Bấm Đồng hồ chọn giờ ngủ 22:30,23:45,06:00; bấm Bạn nhỏ chọn giờ thức 06:15,07:30,23:00. Bấm Cửa trăng để tính số phút ngủ. Nếu giờ thức sớm hơn giờ ngủ, thêm 1440 phút và đếm một lần qua đêm; nếu không thì lấy hiệu trực tiếp.',
scripts:[
[0,['flag'],S('i',1),S('j',1),S('Ngủ','22:30'),S('Thức','06:15'),S('Phút',0),S('Qua đêm',0)],
[0,['click'],S('i',A(1,['mod',V('i'),3])),S('Ngủ',I(V('i'),'TênN'))],
[1,['click'],S('j',A(1,['mod',V('j'),3])),S('Thức',I(V('j'),'TênT'))],
[3,['click'],S('A',I(V('i'),'GiờN')),S('B',I(V('j'),'GiờT')),S('Phút',M(V('B'),V('A'))),S('Qua đêm',0),['either',L(V('Phút'),0),[C('Phút',1440),S('Qua đêm',1),['wear','Hai']],[['wear','Một']]],['send','Kết']],
[2,['receive','Kết'],S('Giờ',['math','floor',['/',V('Phút'),60]]),S('Lẻ',['mod',V('Phút'),60]),['say',J(J(V('Giờ'),' giờ '),J(V('Lẻ'),' phút'))]]
],
gestures:[T([H(3)],{Ngủ:'22:30',Thức:'06:15',Phút:465,'Qua đêm':1,fourthWear:2}),T([H(0),H(1),H(3)],{Ngủ:'23:45',Thức:'07:30',Phút:465,'Qua đêm':1}),T([H(0),H(0),H(3)],{Ngủ:'06:00',Thức:'06:15',Phút:15,'Qua đêm':0,fourthWear:1}),T([H(1),H(1),H(3)],{Ngủ:'22:30',Thức:'23:00',Phút:30,'Qua đêm':0})],
bug:s=>bad(s,r=>r[0]==='add'&&r[1]==='Phút',C('Phút',60)),criteria:['Chọn giờ ngủ/thức thực từ hai bảng phút','Chỉ cộng 1440 khi qua mốc nửa đêm','Phút và số lần qua đêm đúng ở cả cùng ngày/qua ngày','Qua nửa đêm · cộng sai đơn vị','Cộng 60 thay cho 1440 phút.'],hint:'Đổi mốc:Thêm giờ ngủ 21:15 và giờ thức 05:45.',printCompact:true
},
{
id:'S238',bg:'khu-vuon',positions:[[-165,-120],[155,-120],[0,-120],[-150,25]],sizes:[27,27,29,84],vars:['Kỷ lục','Đã ghé','i','Mật','Tên'],hiddenVars:['i','Tên'],lists:{MậtL:[3,7,7,4],TênL:['A','B','C','D'],Ghé:[],Dãy:[]},visibleLists:{Dãy:[315,8,155,95]},
guide:'Bốn hoa A,B,C,D. Bấm từng hoa để đọc lượng mật; mỗi hoa chỉ tính một lần. Giữ kỷ lục lớn nhất và danh sách mọi hoa cùng kỷ lục. Hoa dẫn đầu đổi màu, nếu có hoa nhiều mật hơn thì bỏ dấu cũ. Thẻ số làm lại.',
scripts:[
[0,['flag'],['send','Mới']],
[2,['click'],['send','Mới']],
[0,['receive','Mới'],S('Kỷ lục',0),S('Đã ghé',0),S('Mật',0),['wipe','Ghé'],['wipe','Dãy']],
[3,['flag'],['go',-150,25],['wear','Một'],['clone','_myself_'],['go',-50,25],['wear','Hai'],['clone','_myself_'],['go',50,25],['wear','Ba'],['clone','_myself_'],['go',150,25],['wear','Bốn']],
[3,['click'],S('i',A(1,['round',['/',A(['pos'],150),100]])),S('Tên',I(V('i'),'TênL')),S('Mật',I(V('i'),'MậtL')),['if',not(['contains',V('Tên'),'Ghé']),[['push',V('Tên'),'Ghé'],C('Đã ghé',1),['if',G(V('Mật'),V('Kỷ lục')),[S('Kỷ lục',V('Mật')),['wipe','Dãy']]],['if',E(V('Mật'),V('Kỷ lục')),[['push',V('Tên'),'Dãy']]],['send','Dấu']]]],
[3,['receive','Dấu'],['either',['contains',I(A(1,['round',['/',A(['pos'],150),100]]),'TênL'),'Dãy'],[['effect','color',75],['size',100]],[['effect','color',0],['size',84]]]],
[3,['receive','Mới'],['effect','color',0],['size',84]],
[1,['receive','Dấu'],['say',J('Kỷ lục: ',V('Kỷ lục'))]]
],
gestures:[T([P(-150,25,'Hoa'),P(-50,25,'Hoa'),P(50,25,'Hoa'),P(150,25,'Hoa')],{'Kỷ lục':7,'Đã ghé':4,list:'B,C',flowerCount:4,markedFlowers:'-50,50'}),T([P(150,25,'Hoa'),P(-150,25,'Hoa')],{'Kỷ lục':4,'Đã ghé':2,list:'D',markedFlowers:'150'}),T([P(50,25,'Hoa'),P(-50,25,'Hoa'),P(50,25,'Hoa')],{'Kỷ lục':7,'Đã ghé':2,list:'C,B',markedFlowers:'-50,50'}),T([P(-50,25,'Hoa'),H(2),P(-150,25,'Hoa')],{'Kỷ lục':3,'Đã ghé':1,list:'A',markedFlowers:'-150'})],
bug:s=>bad(s,r=>r[0]==='='&&r[1]?.[1]==='Mật',L(V('Mật'),V('Kỷ lục')),'condition'),criteria:['Bốn hoa bấm độc lập; không đếm trùng','Kỷ lục thay khi gặp số lớn hơn, giữ mọi hoa bằng nhau','Danh sách và màu đánh dấu đúng sau mỗi lần chọn','Bông nhiều mật · bỏ đồng hạng','Chỉ lưu hoa có mật nhỏ hơn kỷ lục.'],hint:'Thêm hoa:Thử số mật khác và thêm một bông.',printCompact:true
},
{
id:'S246',bg:'khu-vuon',positions:[[-165,-80],[165,-80],[-105,-130],[100,-130],[0,25]],sizes:[29,29,30,27,74],vars:['Mục tiêu','Thu','Dùng','Mật','Ngày','Ròng','Báo','Bận'],hiddenVars:['Bận','Ròng'],lists:{Dãy:[]},visibleLists:{Dãy:[303,6,165,161]},
guide:'Thẻ số chọn mục tiêu 12,18,24. Ong chọn lượng thu mỗi ngày 3,5,7; Mầm cây chọn lượng dùng 1,3,5. Bấm Hoa, chạy từng ngày: cộng Thu rồi trừ Dùng, ghi số mật cuối ngày; dừng ngày đầu đủ mục tiêu. Nếu thu không vượt dùng, báo chưa khả thi; tránh lặp vô hạn.',
scripts:[
[2,['flag'],S('Mục tiêu',12),S('Thu',5),S('Dùng',1),S('Mật',0),S('Ngày',0),S('Báo','Chọn'),S('Bận',0),['wipe','Dãy']],
[0,['click'],['if',E(V('Bận'),0),[S('Thu',A(3,['mod',M(V('Thu'),1),6]))]]],
[1,['click'],['if',E(V('Bận'),0),[S('Dùng',A(1,['mod',A(V('Dùng'),1),6]))]]],
[2,['click'],['if',E(V('Bận'),0),[S('Mục tiêu',A(12,['mod',M(V('Mục tiêu'),6),18]))]]],
[4,['click'],['if',E(V('Bận'),0),[S('Bận',1),['together','Chạy lượt']]]],
[4,['receive','Chạy lượt'],S('Ròng',M(V('Thu'),V('Dùng'))),S('Mật',0),S('Ngày',0),['wipe','Dãy'],['either',G(V('Ròng'),0),[S('Báo','Đang thu'),['until',not(L(V('Mật'),V('Mục tiêu'))),[C('Ngày',1),C('Mật',V('Thu')),C('Mật',X(-1,V('Dùng'))),['push',J(J(V('Ngày'),': '),V('Mật')),'Dãy'],['wear','Hai'],['wait',.22]]],S('Báo','Đủ')],[S('Báo','Thu quá thấp'),['wear','Một']]],S('Bận',0),['send','Kết']],
[3,['receive','Kết'],['tell',J(V('Báo'),J(' · ngày ',V('Ngày'))),1]]
],
gestures:[T([H(4),D(1.3)],{'Mục tiêu':12,Thu:5,Dùng:1,Mật:12,Ngày:3,Báo:'Đủ',list:'1: 4,2: 8,3: 12'}),T([H(2),H(0),H(4),D(1.6)],{'Mục tiêu':18,Thu:7,Dùng:1,Mật:18,Ngày:3,list:'1: 6,2: 12,3: 18'}),T([H(2),H(4),D(2)],{'Mục tiêu':18,Thu:5,Dùng:1,Mật:20,Ngày:5,Báo:'Đủ',list:'1: 4,2: 8,3: 12,4: 16,5: 20'}),T([H(1),H(1),H(4),D(.5)],{Thu:5,Dùng:5,Mật:0,Ngày:0,Báo:'Thu quá thấp',list:''}),T([H(1),H(0),H(0),H(4),D(.5)],{Thu:3,Dùng:3,Mật:0,Ngày:0,Báo:'Thu quá thấp'})],
bug:s=>bad(s,r=>r[0]==='add'&&r[1]==='Mật'&&r[2]?.[0]==='×'&&r[2]?.[1]===-1,C('Mật',0)),criteria:['Chọn độc lập mục tiêu, thu và dùng mỗi ngày','Tính thu ròng, kiểm khả thi trước khi lặp','Ghi lượng cuối từng ngày, dừng ngày đầu đủ; không lặp nếu thu≤dùng','Ngày đủ mật · quên trừ phần dùng','Bỏ phép trừ Dùng khiến đạt quá sớm.'],hint:'Mục tiêu lẻ:Thử 18 khi thu ròng 4, xem ngày đủ đầu tiên.',printCompact:true
},
{
id:'S277',bg:'lop-hoc',positions:[[-155,-105],[-140,0],[-150,100],[125,0]],sizes:[28,40,50,80],vars:['Khoảng','Mức'],guide:'Giữ kéo Đèn theo hàng ngang, Sách ở x=125. Khi thả, tính khoảng cách thật đến Sách: dưới 55 là quá gần, từ 55 đến 120 là sáng dịu, xa hơn 120 là tối. Mốc vàng đặt lại đèn; xem Mức và độ sáng của Sách.',
scripts:[
[1,['flag'],['go',-140,0],['send','Đo']],
[1,['click'],['until',not(['pressed']),[['x',['mx']]]],['send','Đo']],
[2,['click'],['send','Đặt']],
[1,['receive','Đặt'],['go',-140,0],['send','Đo']],
[1,['receive','Đo'],S('Khoảng',['round',['distance','Sách']]),['either',L(V('Khoảng'),55),[S('Mức','Quá gần')],[['either',G(V('Khoảng'),120),[S('Mức','Tối')],[S('Mức','Dịu')]]]],['send','Sáng']],
[3,['receive','Sáng'],['either',E(V('Mức'),'Dịu'),[['effect','brightness',20]],[['either',E(V('Mức'),'Tối'),[['effect','brightness',-45]],[['effect','brightness',70]]]]]],
[0,['receive','Sáng'],['say',V('Mức')]]
],
gestures:[T([{drag:[[-140,0],[-30,0],[35,0]],startActor:1}],{Khoảng:90,Mức:'Dịu',other:35,say:'Dịu',bookBrightness:20}),T([{drag:[[-140,0],[20,0],[100,0]],startActor:1}],{Khoảng:25,Mức:'Quá gần',other:100,bookBrightness:70}),T([{drag:[[-140,0],[-80,0],[-20,0]],startActor:1}],{Khoảng:145,Mức:'Tối',other:-20,bookBrightness:-45}),T([{drag:[[-140,0],[35,0]],startActor:1},H(2)],{Khoảng:265,Mức:'Tối',other:-140})],
bug:s=>bad(s,r=>r[0]==='>'&&r[2]===120,G(V('Khoảng'),70),'condition'),criteria:['Đèn kéo thật và đo tới Sách, Mốc đặt lại','Ba vùng khoảng cách đúng cả gần/vừa/xa','Sách thay độ sáng theo mức và bạn đọc báo bằng chữ','Đèn theo khoảng cách · hẹp vùng sáng dịu','Đổi ngưỡng xa 120 thành 70.'],hint:'Hai ranh giới:Thử ngay x=5 và x=70.',printCompact:true
},
{
id:'S278',bg:'san-truong',positions:[[-130,20],[130,20],[0,-70]],sizes:[36,36,75],vars:['Trái','Phải','Mở','Báo'],
guide:'Chọn bạn gác trái và phải bằng cách bấm từng bạn. Mỗi người chỉ xác nhận một lần trong lượt. Khi đủ hai người, cửa mới mở. Cửa báo đang chờ ai; bấm Cửa mặt trời để hủy lượt cũ hoặc bắt đầu lượt mới.',
scripts:[
[2,['flag'],['send','Lượt']],
[2,['click'],['send','Lượt']],
[2,['receive','Lượt'],S('Trái',0),S('Phải',0),S('Mở',0),S('Báo','Chờ cả hai'),['wear','Một'],['send','Dấu']],
[0,['click'],S('Trái',1),['send','Kiểm']],
[1,['click'],S('Phải',1),['send','Kiểm']],
[2,['receive','Kiểm'],['either',E(A(V('Trái'),V('Phải')),2),[S('Mở',1),S('Báo','Đủ hai'),['wear','Hai']],[['either',E(V('Trái'),1),[S('Báo','Chờ phải')],[S('Báo','Chờ trái')]]]],['send','Dấu']],
[0,['receive','Dấu'],['either',E(V('Trái'),1),[['wear','Hai']],[['wear','Một']]]],
[1,['receive','Dấu'],['either',E(V('Phải'),1),[['wear','Hai']],[['wear','Một']]]]
],
gestures:[T([H(0),H(0)],{Trái:1,Phải:0,Mở:0,Báo:'Chờ phải',thirdWear:1,wear:2,otherWear:1}),T([H(1),H(0)],{Trái:1,Phải:1,Mở:1,Báo:'Đủ hai',thirdWear:2,wear:2,otherWear:2}),T([H(0),H(2),H(1)],{Trái:0,Phải:1,Mở:0,Báo:'Chờ trái',thirdWear:1,wear:1,otherWear:2}),T([H(0),H(1),H(2)],{Mở:0,Trái:0,Phải:0,Báo:'Chờ cả hai'})],
bug:s=>bad(s,r=>r[0]==='='&&r[2]===2,E(A(V('Trái'),V('Phải')),1),'condition'),criteria:['Hai người gác xác nhận riêng, không tính bấm lặp','Cửa mở nếu và chỉ nếu cả hai xác nhận cùng lượt','Hủy lượt xóa cả hai cờ; báo đúng người còn thiếu','Hai người gác · mở quá sớm','So tổng xác nhận với 1 thay vì 2.'],hint:'Ba người gác:Thêm một cờ và sửa tổng.',printCompact:true
},
{
id:'S279',bg:'ao-sen',positions:[[-145,-50],[150,-100],[0,0]],sizes:[27,29,110],vars:['Lượt','Trong','Kéo'],hiddenVars:['Kéo'],layers:[4,3,1],
guide:'Giữ kéo Ếch đến lá sen. Chỉ tính khi đi vào vùng tâm lá cách dưới 35 bước và chưa ở trong lá. Phải rời xa hẳn (cách trên 55 bước) mới tính lượt mới; giữ đứng trên lá không tăng. Cá báo lượt, cờ xanh đưa Ếch về bờ.',
scripts:[
[0,['flag'],['go',-145,-50],S('Lượt',0),S('Trong',0),S('Kéo',0),['loop',[['if',['pressed'],[['if',L(['distance','_mouse_'],35),[S('Kéo',1)]],['if',E(V('Kéo'),1),[['goMouse','_mouse_']]]]],['if',not(['pressed']),[S('Kéo',0)]],['if',L(['distance','Lá sen'],35),[['if',E(V('Trong'),0),[C('Lượt',1),S('Trong',1),['send','Báo']]]]],['if',G(['distance','Lá sen'],55),[S('Trong',0)]]]]],
[1,['receive','Báo'],['say',J('Lượt: ',V('Lượt'))]]
],
gestures:[T([{drag:[[-145,-50],[-80,-25],[-20,0],[0,0],[0,0],[0,0]]},D(.6)],{Lượt:1,Trong:1,x:0,y:0,say:'Lượt: 1'}),T([{drag:[[-145,-50],[-20,0],[0,0],[85,0],[20,0],[0,0]]}],{Lượt:2,Trong:1}),T([{drag:[[-145,-50],[-20,0],[0,0],[44,0],[0,0]]}],{Lượt:1,Trong:1}),T([{drag:[[-145,-50],[-80,-40],[-65,0]]}],{Lượt:0,Trong:0})],
bug:s=>bad(s,r=>r[0]==='='&&r[1]?.[1]==='Trong',E(V('Trong'),1),'condition'),criteria:['Kéo Ếch thật để đi vào vùng lá','Dùng hai ngưỡng vào/rời; đứng trên lá không tính thêm','Cá báo lượt đúng và chỉ đếm lại sau khi rời hẳn','Chạm rồi rời · đảo cờ Trong','So Trong=1 thay vì 0.'],hint:'Đổi vùng:Thử ngưỡng vào 30 và rời 60.',printCompact:true
},
{
id:'S286',bg:'san-truong',positions:[[-160,50],[-160,-45],[160,-105],[0,-125]],sizes:[30,30,29,78],vars:['Phiên','Lượt','Thỏ chạy','Rùa chạy','Bận','Tiếp'],hiddenVars:['Bận','Phiên'],
guide:'Bấm nút Chạy. Mỗi lượt hợp lệ chỉ bạn đang giữ phiên tiến 20 bước. Ba lượt xong mới nhường cho bạn kia. Không tính bấm trong lúc đang lướt. Thẻ số đọc tên bạn tiếp theo. Cờ xanh đặt lại đường chạy.',
scripts:[
[3,['flag'],S('Phiên',1),S('Lượt',0),S('Thỏ chạy',0),S('Rùa chạy',0),S('Bận',0),S('Tiếp','Thỏ')],
[0,['flag'],['go',-160,50]],
[1,['flag'],['go',-160,-45]],
[3,['click'],['if',E(V('Bận'),0),[S('Bận',1),['together','Chạy lượt']]]],
[3,['receive','Chạy lượt'],['either',E(V('Phiên'),1),[['send','Thỏ chạy'],C('Thỏ chạy',1)],[['send','Rùa chạy'],C('Rùa chạy',1)]],C('Lượt',1),['if',E(V('Lượt'),3),[S('Lượt',0),S('Phiên',M(3,V('Phiên'))),['either',E(V('Phiên'),1),[S('Tiếp','Thỏ')],[S('Tiếp','Rùa')]]]],['send','Tiếp'],S('Bận',0)],
[0,['receive','Thỏ chạy'],['glide',.28,A(['pos'],20),50]],
[1,['receive','Rùa chạy'],['glide',.28,A(['pos'],20),-45]],
[2,['receive','Tiếp'],['say',J('Tiếp: ',V('Tiếp'))]]
],
gestures:[T([H(3),D(.4),H(3),D(.4),H(3),D(.4)],{Phiên:2,Lượt:0,'Thỏ chạy':3,'Rùa chạy':0,x:-100,other:-160,Tiếp:'Rùa'}),T([H(3),D(.4),H(3),D(.4)],{Phiên:1,Lượt:2,'Thỏ chạy':2,x:-120,Tiếp:'Thỏ'}),T([H(3),D(.4),H(3),D(.4),H(3),D(.4),H(3),D(.4)],{Phiên:2,Lượt:1,'Thỏ chạy':3,'Rùa chạy':1,other:-140}),T([H(3),D(.4),H(3),D(.4),H(3),D(.4),H(3),D(.4),H(3),D(.4),H(3),D(.4)],{Phiên:1,Lượt:0,'Thỏ chạy':3,'Rùa chạy':3,other:-100,Tiếp:'Thỏ'}),T([{burst:{actor:3,count:3}},D(.65)],{Phiên:1,Lượt:1,'Thỏ chạy':1,'Rùa chạy':0,x:-140,Bận:0})],
bug:s=>bad(s,r=>r[0]==='='&&r[2]===3,E(V('Lượt'),2),'condition'),criteria:['Một nút phát lượt cho đúng người đang giữ phiên','Đếm lượt khi di chuyển xong; hết ba lượt mới đổi','Hiện tên tiếp theo, hai vị trí đúng theo số lượt','Đổi phiên · đổi sau hai lượt','So Lượt=2 thay vì 3.'],hint:'Đổi lượt:Thử bốn lượt/phiên và bước 15.',printCompact:true
},
{
id:'S287',bg:'san-truong',positions:[[-145,-90],[145,-70],[140,100],[0,0]],sizes:[30,35,26,88],vars:['Giữ','Mở','Báo','Bận'],hiddenVars:['Bận'],
guide:'Giữ chuột liên tục trên Cửa trăng. Mỗi nửa giây còn giữ đúng vùng cửa thì Giữ tăng một. Rời tay sớm hoặc kéo ra khỏi cửa: Giữ về 0, ổ khóa vẫn đóng. Đủ 3 nhịp liền mới mở, cờ xanh khóa lại.',
scripts:[
[3,['flag'],S('Giữ',0),S('Mở',0),S('Bận',0),S('Báo','Giữ cửa'),['wear','Một']],
[1,['flag'],['wear','Một']],
[3,['click'],['if',E(A(V('Mở'),V('Bận')),0),[S('Bận',1),S('Giữ',0),S('Báo','Đang giữ'),['until',or(or(not(['pressed']),G(['distance','_mouse_'],50)),E(V('Giữ'),3)),[['reset'],['waitFor',or(or(not(['pressed']),G(['distance','_mouse_'],50)),G(['timer'],.5))],['if',not(or(not(['pressed']),G(['distance','_mouse_'],50))),[C('Giữ',1)]]]],['either',E(V('Giữ'),3),[S('Mở',1),S('Báo','Đã mở'),['wear','Hai'],['send','Mở']],[S('Giữ',0),S('Báo','Thử lại'),['send','Lại']]],S('Bận',0)]]],
[1,['receive','Mở'],['wear','Hai']],
[2,['receive','Mở'],['say','Đủ 3 nhịp']],
[0,['receive','Lại'],['say','Giữ liền nhé']]
],
gestures:[T([{hold:{x:0,y:0,actor:3,until:{Giữ:2}}},D(.3)],{Giữ:0,Mở:0,Báo:'Thử lại',otherWear:1,fourthWear:1}),T([{hold:{x:0,y:0,actor:3,until:{Giữ:3}}},D(.3)],{Giữ:3,Mở:1,Báo:'Đã mở',otherWear:2,fourthWear:2}),T([{hold:{x:0,y:0,actor:3,until:{Giữ:1}}},D(.3),{hold:{x:0,y:0,actor:3,until:{Giữ:2}}},D(.3)],{Giữ:0,Mở:0,otherWear:1}),T([{drag:[[0,0],[0,0],[0,0],[90,0]],startActor:3},D(.4)],{Giữ:0,Mở:0})],
bug:s=>({path:findPath(s,r=>r[0]==='either'&&r[1]?.[1]?.[1]==='Giữ').concat(3,0),kind:'variable',wrong:S('Giữ',1)}),criteria:['Giữ cửa theo chuột thật, đếm từng nửa giây','Thả hoặc ra vùng cửa đặt lại toàn bộ tiến độ','Ổ khóa chỉ mở sau 3 nhịp liền, không cộng dồn hai lần','Chờ đủ lâu · không xóa đủ tiến độ','Đặt Giữ=1 thay vì 0 khi rời tay sớm.'],hint:'Đổi thời gian:Thử yêu cầu 4 nhịp liên tục.',printCompact:true
}

,
{
id:'S314',bg:'khu-vuon',positions:[[-150,-100],[150,-100],[-120,10]],sizes:[27,28,85],vars:['Mật'],guide:'Bấm vào từng bông. Chỉ hoa vàng bên phải cho mật; hoa đỏ không cho mật. Hoa báo màu vàng, cờ xanh dựng lại. Đếm số lượt lấy mật đúng.',
scripts:[
[0,['flag'],S('Mật',0)],
[2,['flag'],['go',-120,10],['wear','Một'],['clone','_myself_'],['go',120,10],['wear','Hai']],
[2,['click'],['if',E(['costume','number'],2),[C('Mật',1),['say','Hoa vàng!']]]]
],
gestures:[T([P(120,10,'Hoa')],{Mật:1,flowerCount:2,say:'Hoa vàng!'}),T([P(-120,10,'Hoa'),P(-120,10,'Hoa')],{Mật:0,flowerCount:2}),T([P(120,10,'Hoa'),P(120,10,'Hoa')],{Mật:2})],
bug:s=>bad(s,r=>r[0]==='='&&r[1]?.[0]==='costume',E(['costume','number'],1),'condition'),criteria:['Hai hoa có màu khác nhau, nhận bấm riêng','Chỉ cộng mật khi bấm hoa vàng','Hoa báo đúng và cờ xanh xóa số mật','Hoa vàng · chọn nhầm bông','So số trang phục=1 thay vì 2.'],hint:'Đổi vị trí:Đổi trang phục vàng thành số 1 và sửa điều kiện.'
},
{
id:'S324',bg:'dong-co',positions:[[-170,0],[160,-110],[-60,60],[60,-60]],sizes:[24,25,65,65],vars:['Chạm','Bay'],guide:'Giữ kéo Chim sẻ qua khoảng giữa hai đám mây. Mây trên trôi sang phải, mây dưới trôi sang trái rồi quay về đầu. Nếu vào gần tâm mây dưới 45 bước, lượt bay bị đánh dấu chạm. Bay hiển thị số giây liên tiếp không chạm, làm tròn; chạm đặt lại đồng hồ về 0. Cờ xanh bắt đầu lại.',
scripts:[
[0,['flag'],['go',-170,0],S('Chạm',0),['loop',[['if',or(L(['distance','Mây'],45),L(['distance','Mây dưới'],45)),[S('Chạm',1),['reset']]],S('Bay',['round',['timer']])]]],
[0,['click'],['until',not(['pressed']),[['goMouse','_mouse_']]]],
[2,['flag'],['loop',[['go',-60,60],['glide',2,60,60]]]],
[3,['flag'],['loop',[['go',60,-60],['glide',2,-60,-60]]]]
],
gestures:[T([{drag:[[-170,0],[-100,0],[0,0],[150,0]],startActor:0}],{Chạm:0,x:150,y:0}),T([{drag:[[-170,0],[-50,0],[0,60],[0,60],[0,60]],startActor:0},D(2.4)],{Chạm:1,x:0,y:60}),T([{drag:[[-170,0],[-50,0],[0,-60],[0,-60]],startActor:0},D(2.4)],{Chạm:1,x:0,y:-60})],
bug:s=>bad(s,r=>r[0]==='<'&&r[1]?.[1]==='Mây',G(['distance','Mây'],45),'condition'),criteria:['Hai mây trôi ngược chiều thật','Kéo chim, xét khoảng cách tới cả hai mây','Đo giây an toàn liên tiếp bằng đồng hồ, chạm mây thì xóa','Né mây · so ngược khoảng cách','Đổi dấu nhỏ hơn của mây trên thành lớn hơn.'],hint:'Đường bay:Đổi độ cao mây và thử tìm khe giữa.'
},
{
id:'S325',bg:'bien-dao',positions:[[-140,0],[155,-120],[0,65],[0,-65]],sizes:[28,26,65,65],vars:['Mở','Qua'],guide:'Bấm Phao trên mở cổng trong 3 giây, phao trên đổi dáng; bấm lại lúc mở không kéo dài giờ. Bấm thuyền khi cổng mở: thuyền lướt qua giữa hai phao, cần 1,2 giây. Nếu cổng đã khép lúc thuyền qua hết thì không tính Qua. Cờ xanh đưa thuyền về bờ.',
scripts:[
[2,['flag'],S('Mở',0),S('Qua',0),['wear','Một']],
[0,['flag'],['go',-140,0]],
[2,['click'],['if',E(V('Mở'),0),[S('Mở',1),['together','Cổng']]]],
[2,['receive','Cổng'],['wear','Hai'],['wait',3],S('Mở',0),['wear','Một']],
[0,['click'],['if',E(V('Mở'),1),[['glide',1.2,140,0],['either',E(V('Mở'),1),[S('Qua',1),['say','Qua trọn']],[['go',-140,0]]]]]]
],
gestures:[T([H(2),H(0),D(1.4)],{Qua:1,x:140,say:'Qua trọn'}),T([H(0),D(.4)],{Qua:0,x:-140,Mở:0}),T([H(2),D(3.4),H(0)],{Qua:0,x:-140,Mở:0,thirdWear:1,fourthWear:1}),T([H(2),D(2),H(0),D(1.5)],{Qua:0,x:-140,Mở:0})],
bug:s=>bad(s,r=>r[0]==='='&&r[1]?.[1]==='Mở'&&r[2]===1,E(V('Mở'),0),'condition'),criteria:['Phao mở có thời gian thật và đổi dáng','Thuyền chỉ đi lúc cổng mở','Kiểm cổng còn mở khi thuyền qua hết, thất bại về bờ','Cổng nước · bơi khi đóng','Đảo điều kiện mở lúc bắt đầu.'],hint:'Canh khó:Giảm thời gian mở còn 2 giây.'
},
{
id:'S326',bg:'lop-hoc',positions:[[-145,15],[145,10],[0,-25]],sizes:[30,30,85],vars:['Trang','Dấu','Lệch'],guide:'Bấm Bạn nhỏ lật trang 1..9, qua 9 về 1. Bấm Cú để đặt dấu ở trang đang đọc. Bấm Sách để trở về đúng dấu, nếu chưa có dấu không đổi trang. Sau khi lật, Lệch là Trang trừ Dấu; khi tìm lại, Lệch=0.',
scripts:[
[2,['flag'],S('Trang',1),S('Dấu',0),S('Lệch',0),['wear','Một']],
[1,['click'],S('Trang',A(1,['mod',V('Trang'),9])),['send','Đọc']],
[0,['click'],S('Dấu',V('Trang')),['send','Đọc']],
[2,['click'],['if',G(V('Dấu'),0),[S('Trang',V('Dấu')),['send','Đọc']]]],
[2,['receive','Đọc'],['either',G(V('Dấu'),0),[S('Lệch',M(V('Trang'),V('Dấu'))),['wear','Hai']],[S('Lệch',0)]],['say',J('Trang ',V('Trang'))]]
],
gestures:[T([H(1),H(0),H(1),H(2)],{Trang:2,Dấu:2,Lệch:0,thirdWear:2,say:'Trang 2'}),T([H(1),H(1),H(2)],{Trang:3,Dấu:0,Lệch:0}),T([H(0),H(1),H(1)],{Trang:3,Dấu:1,Lệch:2}),T([H(1),H(0),H(1),H(0),H(1),H(2)],{Trang:3,Dấu:3,Lệch:0})],
bug:s=>bad(s,r=>r[0]==='set'&&r[1]==='Trang'&&r[2]?.[1]==='Dấu',S('Trang',1)),criteria:['Lật trang theo vòng 1–9','Đặt dấu lấy đúng Trang đang đọc, báo khoảng lệch','Tìm lại đúng dấu, chưa đặt dấu thì không đổi','Dấu trang · luôn về trang 1','Thay dấu bằng 1 lúc tìm lại.'],hint:'Đổi sách:Thử 12 trang và kiểm khi qua trang cuối.'
},
{
id:'S340',bg:'san-truong',positions:[[-105,25],[5,25],[115,25],[0,-105]],sizes:[29,25,28,78],vars:['Đầu','Thư','Đúng','Sai','Hết','Chọn','Báo'],hiddenVars:['Chọn'],lists:{Dãy:[]},visibleLists:{Dãy:[320,10,145,105]},guide:'Hàng khách 1 Bạn nhỏ, 2 Chim sẻ, 3 Rô-bốt; mỗi khách cần thư có số tương ứng. Bấm Lá thư đổi số 1..3; bấm khách để giao. Chỉ đúng đầu hàng và đúng số trong 5 giây kể từ lượt khách mới được nhận. Nếu hết 5 giây, khách rời xuống hàng dưới, tới lượt người sau. Đếm số đúng và lưu kết quả từng khách.',
scripts:[
[3,['flag'],S('Đầu',1),S('Thư',1),S('Đúng',0),S('Sai',0),S('Hết',0),S('Báo','Khách 1'),['wipe','Dãy'],['send','Dời'],['reset'],['loop',[['if',G(['timer'],5),[['if',L(V('Đầu'),4),[C('Hết',1),['push',J(V('Đầu'),': hết giờ'),'Dãy'],['send','Sau']]]]],['wait',.1]]]],
[3,['click'],S('Thư',A(1,['mod',V('Thư'),3])),['say',V('Thư')]],
[0,['click'],S('Chọn',1),['send','Giao']],
[1,['click'],S('Chọn',2),['send','Giao']],
[2,['click'],S('Chọn',3),['send','Giao']],
[3,['receive','Giao'],['if',not(or(G(V('Đầu'),3),G(['timer'],5))),[['either',or(not(E(V('Chọn'),V('Đầu'))),not(E(V('Thư'),V('Đầu')))),[C('Sai',1),S('Báo','Sai lượt/thư')],[C('Đúng',1),['push',J(V('Đầu'),': đúng'),'Dãy'],['send','Sau']]]]]],
[3,['receive','Sau'],C('Đầu',1),['reset'],S('Báo','Tiếp theo'),['send','Dời']],
[0,['receive','Dời'],['either',G(V('Đầu'),1),[['go',-105,-45]],[['go',-105,25]]]],
[1,['receive','Dời'],['either',G(V('Đầu'),2),[['go',5,-45]],[['go',5,25]]]],
[2,['receive','Dời'],['either',G(V('Đầu'),3),[['go',115,-45]],[['go',115,25]]]]
],
gestures:[T([H(1),H(0),H(3),H(1)],{Đầu:3,Đúng:2,Sai:1,Hết:0,list:'1: đúng,2: đúng'}),T([H(3),H(0)],{Đầu:1,Đúng:0,Sai:1}),T([D(5.5)],{Đầu:2,Hết:1,Đúng:0,list:'1: hết giờ',y:-45}),T([H(0),H(3),H(1),H(3),H(2)],{Đầu:4,Đúng:3,Hết:0,list:'1: đúng,2: đúng,3: đúng'})],
bug:s=>bad(s,r=>r[0]==='not'&&r[1]?.[1]?.[1]==='Chọn',E(V('Chọn'),V('Đầu')),'condition'),criteria:['Khách đã xong chuyển xuống hàng dưới; Đầu chỉ khách tiếp theo','Chỉ giao đúng khách và đúng số thư; sai không nhảy hàng','Đếm đúng/sai/hết giờ, lịch sử không đếm lặp','Chuyển thư · đảo thứ tự','Đảo kiểm tra chọn đúng khách đầu.'],hint:'Thêm khách: Thử 4 khách và mỗi khách có thời gian khác nhau.',printCompact:true
},
{
id:'S364',bg:'khu-vuon',positions:[[-150,-95],[150,-95],[0,15]],sizes:[26,29,90],vars:['Nụ','Luống'],guide:'Mỗi lần bấm Hoa tưới một nụ. Đủ 3 nụ thì hoàn thành một luống, chuyển sang luống mới. Vườn chỉ nhận tưới trong 60 giây kể từ cờ xanh; hết phút xem số luống nở. Không cần âm thanh.',
scripts:[
[2,['flag'],S('Nụ',0),S('Luống',0),['reset'],['wear','Một']],
[2,['click'],['if',L(['timer'],60),[C('Nụ',1),['if',E(V('Nụ'),3),[C('Luống',1),S('Nụ',0),['wear','Hai']]]]]]
],
gestures:[T([H(2),H(2),H(2)],{Nụ:0,Luống:1,thirdWear:2}),T([H(2),H(2)],{Nụ:2,Luống:0,thirdWear:1}),T([H(2),H(2),H(2),H(2)],{Nụ:1,Luống:1}),T([H(2),D(60.2),H(2)],{Nụ:1,Luống:0})],
bug:s=>bad(s,r=>r[0]==='='&&r[2]===3,E(V('Nụ'),2),'condition'),criteria:['Mỗi lần tưới cộng một nụ trong thời gian cho phép','Đủ ba nụ, chuyển luống và xóa nụ cũ','Số luống đúng, hết 60 giây không tăng','Vườn một phút · nở sớm','So Nụ=2 thay vì 3.'],hint:'Luống lớn: Thử mỗi luống 4 nụ.'
},
{
id:'S365',bg:'ao-sen',positions:[[-165,-5],[165,-85],[0,85]],sizes:[27,27,62],vars:[],guide:'Giọt ở nguồn y=85. Giữ kéo giọt tới bên Ếch (nhánh y=-5) hoặc bên Cá (hồ y=-85). Khi thả, giọt chỉ lướt tới điểm đặt nếu y mới thấp hơn y cũ; nhánh cao hơn không nhận. Có thể đi từ Ếch xuống Cá, nhưng không ngược lại. Cờ xanh đưa giọt về nguồn.',
scripts:[
[2,['flag'],['go',0,85]],
[2,['click'],['waitFor',not(['pressed'])],['if',L(['my'],['height']),[['glide',.5,['mx'],['my']]]]]
],
gestures:[T([{drag:[[0,85],[-60,40],[-130,-5]],startActor:2},D(.7),{drag:[[-130,-5],[0,-40],[130,-85]],startActor:2},D(.7)],{thirdX:130,thirdY:-85}),T([{drag:[[0,85],[0,100],[30,110]],startActor:2},D(.7)],{thirdX:0,thirdY:85}),T([{drag:[[0,85],[60,0],[130,-85]],startActor:2},D(.7),{drag:[[130,-85],[0,-45],[-130,-5]],startActor:2},D(.7)],{thirdX:130,thirdY:-85})],
bug:s=>bad(s,r=>r[0]==='<'&&r[1]?.[0]==='my',G(['my'],['height']),'condition'),criteria:['Chọn nhánh bằng kéo giọt thật','So độ cao đích và giọt, chỉ chảy xuống thấp','Đã xuống hồ không chảy ngược; cờ xanh về nguồn','Giọt nước · so ngược độ cao','Đổi dấu < thành > ở điều kiện y.'],hint:'Thêm nhánh:Thử thêm điểm trung gian y=40.'
},
{
id:'S396',bg:'khu-vuon',positions:[[-160,-100],[155,-100],[0,-120],[-120,10],[0,105]],sizes:[28,28,28,80,60],vars:['Mùa','Giống','Đã trồng','Nở','Kỷ lục','i','Ngày','Báo'],hiddenVars:['i','Ngày','Giống'],lists:{Hạt:[],Hạn:[],Dãy:[],Tên:['A','B','C'],Kỳ:[1,2,3]},visibleLists:{Dãy:[320,8,145,125]},guide:'Ba giống A/B/C cần 1/2/3 mùa để nở. Bấm hoa tương ứng để trồng, mỗi mùa chỉ được một hạt. Bấm Thẻ số qua mùa sau: tính hạn = mùa trồng + số mùa cần, chỉ những hạt đến hạn mới nở, xóa hạt đã nở. Dãy ghi tên giống nở trong mùa, kỷ lục ghi số nở cùng một mùa. Mốc vàng báo lịch hạt còn chờ.',
scripts:[
[2,['flag'],S('Mùa',1),S('Đã trồng',0),S('Nở',0),S('Kỷ lục',0),S('Giống',''),S('Báo','Trồng'),['wipe','Hạt'],['wipe','Hạn'],['wipe','Dãy']],
[3,['flag'],['go',-120,10],['wear','Một'],['clone','_myself_'],['go',0,10],['wear','Hai'],['clone','_myself_'],['go',120,10],['wear','Ba']],
[3,['click'],['either',E(V('Đã trồng'),0),[S('i',A(2,['round',['/',['pos'],120]])),S('Giống',I(V('i'),'Tên')),S('Ngày',A(V('Mùa'),I(V('i'),'Kỳ'))),['push',V('Giống'),'Hạt'],['push',V('Ngày'),'Hạn'],S('Đã trồng',1),S('Báo',J(V('Giống'),J(' nở mùa ',V('Ngày'))))],[S('Báo','Mùa này đã trồng')]]],
[2,['click'],C('Mùa',1),S('Đã trồng',0),S('Nở',0),['wipe','Dãy'],S('i',['length','Hạt']),['repeat',['length','Hạt'],[['if',E(I(V('i'),'Hạn'),V('Mùa')),[C('Nở',1),['push',I(V('i'),'Hạt'),'Dãy'],['del',V('i'),'Hạt'],['del',V('i'),'Hạn']]],C('i',-1)]],['if',G(V('Nở'),V('Kỷ lục')),[S('Kỷ lục',V('Nở'))]],S('Báo',J('Nở: ',V('Nở'))),['send','Hội']],
[1,['receive','Hội'],['say',J('Mùa ',V('Mùa'))],['either',G(V('Nở'),0),[['wear','Hai']],[['wear','Một']]]],
[4,['click'],['say',J('Còn hạt: ',['length','Hạt'])]],
[0,['receive','Hội'],['say',J('Kỷ lục: ',V('Kỷ lục'))]],
[3,['receive','Hội'],['either',['contains',I(A(2,['round',['/',['pos'],120]]),'Tên'),'Dãy'],[['effect','brightness',35]],[['effect','brightness',0]]]]
],
gestures:[T([P(120,10,'Hoa'),H(2),P(0,10,'Hoa'),H(2),P(-120,10,'Hoa'),H(2)],{Mùa:4,Nở:3,'Kỷ lục':3,list:'A,B,C',bloomedFlowers:'-120,0,120'}),T([P(-120,10,'Hoa'),P(120,10,'Hoa'),H(2)],{Mùa:2,Nở:1,'Kỷ lục':1,list:'A',bloomedFlowers:'-120'}),T([P(120,10,'Hoa'),H(2),H(2)],{Mùa:3,Nở:0,'Kỷ lục':0,list:''}),T([P(-120,10,'Hoa'),H(2),H(2)],{Mùa:3,Nở:0,'Kỷ lục':1,list:''})],
bug:s=>bad(s,r=>r[0]==='set'&&r[1]==='Ngày',S('Ngày',A(V('Mùa'),1))),criteria:['Ba giống có hạn nở khác, một hạt mỗi mùa','Lưu từng hạn; sang mùa kiểm từng hạt, xóa đã nở','Nở đồng thời nếu trồng lệch, lịch sử kỷ lục không giảm','Hội mùa · mọi giống nở cùng kỳ','Bỏ kỳ riêng, luôn cộng 1.'],hint:'Mùa thứ tư:Thêm giống D cần 4 mùa.',printCompact:true
},
{
id:'S397',bg:'ao-sen',positions:[[-170,-110],[170,-135],[-100,95],[-120,0],[0,-125]],sizes:[27,28,45,85,35],layers:[3,2,5,1,4],vars:['Nước','Bình','Lượt','Hao','Hứng','Tràn','Bận','i','Báo'],hiddenVars:['Bận','i','Bình','Báo'],lists:{Sức:[9,6,12],Dãy:[],Đã:[]},visibleLists:{Dãy:[325,5,142,125]},guide:'Có 12 đơn vị nước, ba bình A/B/C sức chứa 9/6/12. Bấm Mốc vàng đặt lại. Chọn từng bình chưa dùng để chuyển nước; mỗi chặng mất 2, hứng lại tối đa 1 nếu bình còn chỗ. Nếu vượt sức chứa thì nước tràn. Giọt lướt đến bình, ghi lượng còn sau mỗi chặng; đủ 3 bình báo đến làng. Không tính lại bình đã dùng.',
scripts:[
[4,['flag'],['send','Mới']],
[4,['click'],['if',E(V('Bận'),0),[['send','Mới']]]],
[4,['receive','Mới'],S('Nước',12),S('Lượt',0),S('Hao',0),S('Hứng',0),S('Tràn',0),S('Bận',0),S('Báo','Chọn bình'),['wipe','Dãy'],['wipe','Đã'],['send','Về']],
[3,['flag'],['go',-120,0],['wear','Một'],['clone','_myself_'],['go',0,0],['wear','Hai'],['clone','_myself_'],['go',120,0],['wear','Ba']],
[3,['click'],['if',E(V('Bận'),0),[S('Bình',A(2,['round',['/',['pos'],120]])),['if',not(['contains',V('Bình'),'Đã']),[S('Bận',1),['together','Chuyển']]]]]],
[2,['receive','Về'],['go',-100,95]],
[2,['receive','Chuyển'],['glide',.35,X(120,M(V('Bình'),2)),27],S('i',I(V('Bình'),'Sức')),['either',G(V('Nước'),1),[C('Nước',-2),C('Hao',2)],[C('Hao',V('Nước')),S('Nước',0)]],['if',G(V('Nước'),V('i')),[C('Tràn',M(V('Nước'),V('i'))),S('Nước',V('i'))]],['if',L(V('Nước'),V('i')),[C('Nước',1),C('Hứng',1)]],['push',V('Bình'),'Đã'],C('Lượt',1),['push',J(J(I(V('Bình'),'Tên'),': '),V('Nước')),'Dãy'],S('Bận',0),['if',E(V('Lượt'),3),[S('Báo','Đến làng'),['send','Tới']]]],
[1,['receive','Tới'],['say',J('Làng nhận ',V('Nước'))]]
],
lists:{Sức:[9,6,12],Tên:['A','B','C'],Dãy:[],Đã:[]},
gestures:[T([P(-120,0,'Bình'),D(.6),P(0,0,'Bình'),D(.6),P(120,0,'Bình'),D(.6)],{Nước:5,Lượt:3,Hao:6,Hứng:1,Tràn:2,list:'A: 9,B: 6,C: 5',Báo:'Đến làng',say:'Làng nhận 5',thirdX:120,thirdY:27}),T([P(0,0,'Bình'),D(.6),P(120,0,'Bình'),D(.6),P(-120,0,'Bình'),D(.6)],{Nước:4,Lượt:3,Hao:6,Hứng:2,Tràn:4,list:'B: 6,C: 5,A: 4',thirdX:-120,thirdY:27}),T([P(120,0,'Bình'),D(.6),P(120,0,'Bình'),D(.4)],{Nước:11,Lượt:1,Hao:2,Hứng:1,Tràn:0,list:'C: 11',thirdX:120,thirdY:27}),T([P(-120,0,'Bình'),D(.6),H(4)],{Nước:12,Lượt:0,Hao:0,Hứng:0,Tràn:0,list:'',thirdX:-100,thirdY:95})],
bug:s=>bad(s,r=>r[0]==='add'&&r[1]==='Nước'&&r[2]===-2,C('Nước',-1)),criteria:['Chọn thứ tự bình khác nhau; không dùng lại bình','Từng chặng tính hao, tràn và hứng đúng sức chứa','Lượng còn và biên nhận theo thứ tự; cân bằng nước','Dòng nước · hao sai','Trừ 1 thay vì 2, đối chiếu các lượng.'],hint:'Bình khác:Đổi sức chứa B và tìm thứ tự cho nhiều nước nhất.',printCompact:true
},
{
id:'S398',bg:'lop-hoc',positions:[[-160,-100],[160,-100],[-120,0],[0,0],[120,0]],sizes:[26,29,90,90,90],vars:['Dài','Vị trí','Kỷ lục','Ôn','Trạng thái','Chọn','i','Báo'],hiddenVars:['Chọn','i'],lists:{Mẫu:[],Dãy:[],Chuỗi:[3,2,1]},visibleLists:{Dãy:[328,10,140,100]},guide:'Bấm Bạn nhỏ bắt đầu: xem dãy mẫu trong lời thoại, sau 2 giây mẫu biến mất. Bấm các thẻ số theo đúng thứ tự. Đúng cả dãy thì ghi kỷ lục, tăng độ dài thêm một, giữ nguyên đầu dãy (từ vị trí 4 thêm thẻ ngẫu nhiên) và hiện mẫu mới. Sai thì trở về độ dài cuối thuộc (ít nhất 1) để ôn; lượt ôn đúng không tăng kỷ lục, rồi thử lại dãy dài hơn. Cờ xanh đặt lại.',
scripts:[
[1,['flag'],S('Dài',1),S('Vị trí',0),S('Kỷ lục',0),S('Ôn',0),S('Trạng thái',0),S('Báo','Bắt đầu'),['wipe','Dãy'],['wipe','Mẫu'],['wipe','Chuỗi'],['push',3,'Chuỗi'],['push',2,'Chuỗi'],['push',1,'Chuỗi']],
[1,['click'],['if',E(V('Trạng thái'),0),[S('Trạng thái',1),['together','Mẫu']]]],
[1,['receive','Mẫu'],S('Trạng thái',1),S('Vị trí',0),['wipe','Dãy'],['wipe','Mẫu'],S('i',0),S('Báo',''),['if',G(V('Dài'),['length','Chuỗi']),[['push',['random',1,3],'Chuỗi']]],['repeat',V('Dài'),[C('i',1),['push',I(V('i'),'Chuỗi'),'Mẫu'],S('Báo',J(V('Báo'),J(I(V('i'),'Mẫu'),' ')))]],['say',V('Báo')],['wait',2],['say',''],S('Báo','Nhớ dãy'),S('Trạng thái',2)],
[2,['click'],S('Chọn',1),['send','Chọn']],
[3,['click'],S('Chọn',2),['send','Chọn']],
[4,['click'],S('Chọn',3),['send','Chọn']],
[1,['receive','Chọn'],['if',E(V('Trạng thái'),2),[C('Vị trí',1),['push',V('Chọn'),'Dãy'],['either',E(V('Chọn'),I(V('Vị trí'),'Mẫu')),[['if',E(V('Vị trí'),V('Dài')),[S('Trạng thái',1),['either',E(V('Ôn'),0),[S('Kỷ lục',V('Dài')),C('Dài',1)],[S('Ôn',0),S('Dài',A(V('Kỷ lục'),1))]],['send','Mẫu']]]],[S('Trạng thái',1),S('Ôn',1),S('Dài',V('Kỷ lục')),['if',L(V('Dài'),1),[S('Dài',1)]],['send','Mẫu']]]]]],
[0,['click'],['say',J('Kỷ lục: ',V('Kỷ lục'))]]
],
gestures:[T([H(1),D(2.3),H(4),D(2.3)],{Dài:2,'Kỷ lục':1,Ôn:0,'Trạng thái':2,mauList:'3,2',list:''}),T([H(1),D(2.3),H(2),D(2.3)],{Dài:1,'Kỷ lục':0,Ôn:1,'Trạng thái':2,mauList:'3'}),T([H(1),D(2.3),H(4),D(2.3),H(4),H(3),D(2.3)],{Dài:3,'Kỷ lục':2,Ôn:0,mauList:'3,2,1'}),T([H(1),D(2.3),H(4),D(2.3),H(2),D(2.3),H(4),D(2.3)],{Dài:2,'Kỷ lục':1,Ôn:0,mauList:'3,2'}),T([H(1),D(2.3),H(4),D(2.3),H(4),H(3),D(2.3),H(4),H(3),H(2),D(2.3)],{Dài:4,'Kỷ lục':3,Ôn:0,'Trạng thái':2})],
bug:s=>bad(s,r=>r[0]==='='&&r[1]?.[1]==='Chọn',not(E(V('Chọn'),I(V('Vị trí'),'Mẫu'))),'condition'),criteria:['Hiện mẫu rồi ẩn; bấm các thẻ theo thứ tự thật','So từng vị trí và chỉ tăng độ dài khi đủ dãy','Sai quay về dãy đã thuộc, ôn không tăng kỷ lục','Dãy vô tận · đảo kiểm tra','Đảo điều kiện thẻ đúng.'],hint:'Mẫu khác:Thay miền ngẫu nhiên của thẻ kế và thử nhớ dãy dài hơn.',printCompact:true
}

,
{
id:'S414',bg:'ao-sen',positions:[[-155,-105],[155,-105],[0,20],[0,20]],sizes:[27,27,100,100],layers:[3,4,1,2],vars:[],upright:false,rotationStyle:'all around',
guide:'Bấm Bình để nghiêng trái 30° hoặc dựng thẳng. Đường mặt nước luôn hướng ngang, nằm giữa bình; khi bình nghiêng, chiều rộng đường cắt hai thành tăng theo 1/cos góc nghiêng. Cờ xanh làm bình đứng thẳng.',
scripts:[
[2,['flag'],['dir',90]],
[3,['flag'],['size',100]],
[2,['click'],['dir',M(150,['heading'])],['send','Nghiêng']],
[3,['receive','Nghiêng'],['size',['/',100,['math','cos',M(90,['ofDir','direction','Bình'])]]]]
],
gestures:[T([H(2)],{thirdDir:60,fourthDir:90,fourthSize:115.47005}),T([H(2),H(2)],{thirdDir:90,fourthDir:90,fourthSize:100}),T([D(.4)],{thirdDir:90,fourthDir:90,fourthSize:100})],
bug:s=>bad(s,r=>r[0]==='size'&&Array.isArray(r[1]),['size',100]),criteria:['Bình thật đổi hướng 90°/60° khi bấm','Mặt nước riêng không xoay theo bình','Đường cắt tăng chiều dài khi nghiêng và trở lại khi đứng','Nước đứng · giữ chiều dài','Giữ cỡ mặt nước 100 cả khi nghiêng.'],hint:'Góc khác:Thử nghiêng 20° và quan sát đường cắt.'
},
{
id:'S421',bg:'lop-hoc',positions:[[-160,-85],[160,-85],[0,10],[0,10],[0,10]],sizes:[28,29,100,80,55],layers:[3,4,1,2,5],upright:false,rotationStyle:'all around',vars:['Giờ','Phút'],
guide:'Bạn nhỏ chọn giờ đầu 0–23 (ban đầu 23:00), mỗi lần tăng 1 giờ và đặt phút về 0. Bấm Đồng hồ để đi thêm nửa giờ: kim dài quay 180°, kim ngắn đi 15°, qua 23:30 đến 0:00. Hai biến Giờ, Phút báo giờ thật.',
scripts:[
[0,['flag'],S('Giờ',23),S('Phút',0),['send','Xem']],
[1,['click'],S('Giờ',['mod',A(V('Giờ'),1),24]),S('Phút',0),['send','Xem']],
[0,['click'],S('Phút',M(30,V('Phút'))),['if',E(V('Phút'),0),[S('Giờ',['mod',A(V('Giờ'),1),24])]],['send','Xem']],
[3,['receive','Xem'],['dir',X(V('Phút'),6)]],
[4,['receive','Xem'],['dir',A(X(['mod',V('Giờ'),12],30),['/',V('Phút'),2])]]
],
gestures:[T([H(0)],{Giờ:23,Phút:30,fourthDir:180,fifthDir:-15}),T([H(0),H(0)],{Giờ:0,Phút:0,fourthDir:0,fifthDir:0}),T([H(1),H(1),H(0)],{Giờ:1,Phút:30,fourthDir:180,fifthDir:45}),T([H(1)],{Giờ:0,Phút:0,fifthDir:0})],
bug:s=>bad(s,r=>r[0]==='dir'&&r[1]?.[0]==='+',['dir',X(['mod',V('Giờ'),12],30)]),criteria:['Chọn giờ đầu thật, phút bắt đầu 0','Kim dài đi nửa vòng, kim ngắn đi nửa cung giờ','Giờ 23:30 chuyển 0:00; góc và giờ khớp','Nửa giờ · kim ngắn đứng nguyên','Bỏ phần Phút chia 2 ở kim ngắn.'],hint:'Một phần tư giờ:Thử phút 15, 30, 45 và tính góc.'
},
{
id:'S446',bg:'bien-dao',positions:[[-155,-15],[175,-130],[-150,-120],[0,-125],[0,-55]],sizes:[30,27,27,28,72],vars:['Giờ đi','Dài','An toàn','Báo','i','j','Giờ','Đủ','Mực','Bận'],hiddenVars:['i','j','Giờ','Đủ','Mực','Bận'],lists:{Triều:[5,4,3,2,2,3,4,5,6,5,4,3,5,4,3,2,2,3,4,5,6,5,4,5],Dãy:[],Chuyến:[]},visibleLists:{Dãy:[315,6,150,145],Chuyến:[155,5,145,145]},guide:'Tàu cần mực nước ít nhất 4 trong từng giờ của chuyến. Thẻ số tăng giờ đi 0–23, Cá giảm giờ; Đồng hồ đổi độ dài 2/3/4 giờ. Bấm Phao: rà từng giờ của chuyến, kể cả qua nửa đêm; ghi Chuyến và chỉ tàu đi nếu tất cả đủ. Dãy là mọi giờ xuất phát an toàn trong ngày theo độ dài đã chọn.',
scripts:[
[4,['flag'],S('Giờ đi',22),S('Dài',3),S('An toàn',0),S('Báo','Chưa rà'),S('Bận',0),['wipe','Dãy'],['wipe','Chuyến']],
[0,['flag'],['go',-155,-15]],
[2,['click'],['if',E(V('Bận'),0),[S('Giờ đi',['mod',A(V('Giờ đi'),1),24]),['send','Chọn']]]],
[1,['click'],['if',E(V('Bận'),0),[S('Giờ đi',['mod',A(V('Giờ đi'),23),24]),['send','Chọn']]]],
[3,['click'],['if',E(V('Bận'),0),[S('Dài',A(2,['mod',M(V('Dài'),1),3])),['send','Chọn']]]],
[4,['receive','Chọn'],S('An toàn',0),S('Báo','Chưa rà'),['wipe','Dãy'],['wipe','Chuyến'],['send','Về']],
[0,['receive','Về'],['go',-155,-15],['say','']],
[4,['click'],['if',E(V('Bận'),0),[S('Bận',1),['together','Rà']]]],
[4,['receive','Rà'],['wipe','Dãy'],['wipe','Chuyến'],S('i',0),['repeat',24,[S('Đủ',1),S('j',0),['repeat',V('Dài'),[S('Giờ',['mod',A(V('i'),V('j')),24]),S('Mực',I(A(1,V('Giờ')),'Triều')),['if',L(V('Mực'),4),[S('Đủ',0)]],C('j',1)]],['if',E(V('Đủ'),1),[['push',V('i'),'Dãy']]],C('i',1)]],S('An toàn',0),['if',['contains',V('Giờ đi'),'Dãy'],[S('An toàn',1)]],S('j',0),['repeat',V('Dài'),[S('Giờ',['mod',A(V('Giờ đi'),V('j')),24]),['push',J(J(V('Giờ'),': '),I(A(1,V('Giờ')),'Triều')),'Chuyến'],C('j',1)]],['send','Tàu'],S('Bận',0)],
[0,['receive','Tàu'],['go',-155,-15],['either',E(V('An toàn'),1),[['glide',.65,140,-15],S('Báo','Qua trọn'),['say','Qua trọn']],[S('Báo','Chưa đủ'),['say','Chưa đủ nước']]]]
],
gestures:[T([H(4),D(2.5)],{'Giờ đi':22,Dài:3,'An toàn':1,x:140,list:'6,7,8,18,19,20,21,22,23',tripList:'22: 4,23: 5,0: 5',Báo:'Qua trọn',say:'Qua trọn'}),T([H(2),H(3),H(4),D(2.5)],{'Giờ đi':23,Dài:4,'An toàn':0,x:-155,list:'6,7,18,19,20,21,22',tripList:'23: 5,0: 5,1: 4,2: 3',Báo:'Chưa đủ',say:'Chưa đủ nước'}),T([H(3),H(3),H(4),D(2.5)],{'Giờ đi':22,Dài:2,'An toàn':1,x:140,list:'0,6,7,8,9,12,18,19,20,21,22,23'}),T([H(1),H(4),D(2.5)],{'Giờ đi':21,Dài:3,'An toàn':1,tripList:'21: 5,22: 4,23: 5'}),T([H(4),D(2.5),H(2)],{'Giờ đi':23,'An toàn':0,Báo:'Chưa rà',list:'',tripList:'',x:-155})],
bug:s=>bad(s,r=>r[0]==='<'&&r[2]===4,L(V('Mực'),5),'condition'),criteria:['Chọn giờ và độ dài độc lập, kiểm từng giờ thật','Dùng modulo 24 để đọc mực qua đêm; chỉ đủ mọi giờ mới đạt','Lưu toàn bộ giờ đi an toàn và mực chuyến, tàu chỉ đi khi đủ','Thủy triều · ngưỡng cao sai','Thay ngưỡng 4 bằng 5.'],hint:'Chuyến dài:Thử 4 giờ và so cửa sổ qua nửa đêm.',printCompact:true
},
{
id:'S447',bg:'san-truong',positions:[[-95,-35],[10,-30],[-100,-130],[35,-130],[0,80]],sizes:[32,32,25,26,73],vars:['Bật','Ô','Pin','Trực tiếp','Dùng pin','Ngoài','Giờ','i','Nắng','Cần','Thiếu','Bận'],hiddenVars:['i','Nắng','Cần','Thiếu','Bận','Ô'],lists:{GiờL:[8,10,12,14,16,18],NắngL:[0,3,5,1,0,0],Dùng:[1,0,1,0,1,0],Dãy:[],Mẫu:[]},visibleLists:{Dãy:[305,217,160,112],Mẫu:[305,5,160,204]},guide:'Có 6 ô giờ 8,10,12,14,16,18; nắng lần lượt 0,3,5,1,0,0. Thẻ số chọn ô, Công tắc bật/tắt đèn ô đó (cần 2 đơn vị nếu bật). Mặt Trời chạy lại từ pin rỗng, dùng nắng trực tiếp trước, phần dư sạc pin tối đa 4; thiếu mới lấy pin rồi điện ngoài. Dãy ghi chỉ giờ cần điện ngoài; Mẫu ghi pin cuối từng giờ. Biến Bật và dáng Công tắc báo ô đang bật hay tắt.',
scripts:[
[0,['flag'],S('Ô',1),S('Giờ',8),S('Bật',1),S('Pin',0),S('Trực tiếp',0),S('Dùng pin',0),S('Ngoài',0),S('Bận',0),['wipe','Dãy'],['wipe','Mẫu'],['wipe','Dùng'],['push',1,'Dùng'],['push',0,'Dùng'],['push',1,'Dùng'],['push',0,'Dùng'],['push',1,'Dùng'],['push',0,'Dùng'],['send','Chọn']],
[2,['click'],['if',E(V('Bận'),0),[S('Ô',A(1,['mod',V('Ô'),6])),S('Giờ',I(V('Ô'),'GiờL')),['send','Chọn']]]],
[4,['click'],['if',E(V('Bận'),0),[['replace',V('Ô'),M(1,I(V('Ô'),'Dùng')),'Dùng'],['send','Chọn']]]],
[4,['receive','Chọn'],S('Bật',I(V('Ô'),'Dùng')),['either',E(V('Bật'),1),[['wear','Hai']],[['wear','Một']]]],
[0,['click'],['if',E(V('Bận'),0),[S('Bận',1),['together','Chạy']]]],
[0,['receive','Dư nắng'],C('Trực tiếp',V('Cần')),C('Pin',M(V('Nắng'),V('Cần'))),['if',G(V('Pin'),4),[S('Pin',4)]]],
[0,['receive','Chạy'],S('Pin',0),S('Trực tiếp',0),S('Dùng pin',0),S('Ngoài',0),['wipe','Dãy'],['wipe','Mẫu'],S('i',0),['repeat',6,[C('i',1),S('Nắng',I(V('i'),'NắngL')),S('Cần',X(2,I(V('i'),'Dùng'))),['either',G(V('Nắng'),V('Cần')),[['send','Dư nắng']],[['send','Thiếu nắng']]],['push',J(J(I(V('i'),'GiờL'),': '),V('Pin')),'Mẫu'],['send','Đèn'],['wait',.2]]],S('Bận',0)],
[0,['receive','Thiếu nắng'],C('Trực tiếp',V('Nắng')),S('Thiếu',M(V('Cần'),V('Nắng'))),['either',G(V('Thiếu'),V('Pin')),[C('Dùng pin',V('Pin')),S('Thiếu',M(V('Thiếu'),V('Pin'))),S('Pin',0),C('Ngoài',V('Thiếu')),['push',J(J(I(V('i'),'GiờL'),': '),V('Thiếu')),'Dãy']],[C('Dùng pin',V('Thiếu')),C('Pin',X(-1,V('Thiếu')))]]],
[1,['receive','Đèn'],['either',E(V('Cần'),2),[['wear','Hai']],[['wear','Một']]]]
],
gestures:[T([H(0),D(2.5)],{Pin:2,'Trực tiếp':2,'Dùng pin':2,Ngoài:2,Bật:1,list:'8: 2',mauList:'8: 0,10: 3,12: 4,14: 4,16: 2,18: 2'}),T([H(4),H(0),D(2.5)],{Pin:2,Ngoài:0,Bật:0,list:'',mauList:'8: 0,10: 3,12: 4,14: 4,16: 2,18: 2'}),T([H(2),H(2),H(2),H(2),H(2),H(4),H(0),D(2.5)],{Pin:0,'Dùng pin':4,Ngoài:2,list:'8: 2',mauList:'8: 0,10: 3,12: 4,14: 4,16: 2,18: 0'}),T([H(2),H(4),H(0),D(2.5)],{Pin:2,'Trực tiếp':4,'Dùng pin':2,Ngoài:2,list:'8: 2',mauList:'8: 0,10: 1,12: 4,14: 4,16: 2,18: 2'}),T([H(2),H(4),H(2),H(2),H(4),H(2),H(2),H(4),H(0),D(2.5)],{Pin:0,'Trực tiếp':5,'Dùng pin':4,Ngoài:3,list:'8: 2,18: 1',mauList:'8: 0,10: 1,12: 4,14: 3,16: 1,18: 0'}),T([H(2),H(4)],{Giờ:10,Bật:1}),T([H(4)],{Giờ:8,Bật:0})],
bug:s=>bad(s,r=>r[0]==='set'&&r[1]==='Pin'&&r[2]===4,S('Pin',2)),criteria:['Chọn bật từng ô giờ và chạy từ trạng thái pin rỗng','Nắng cấp trước, chỉ dư mới sạc; pin không vượt 4','Điện ngoài chỉ bù thiếu sau pin; lịch ngoài và pin từng giờ đúng','Nhà dùng nắng · sai sức pin','Giới hạn pin 2 thay vì 4.'],hint:'Pin khác:Thử sức chứa 3 và đổi các ô bật.',printCompact:true,printSplit:6
},
{
id:'S448',bg:'ao-sen',positions:[[-136,-45],[-136,-75],[-175,-130],[0,110],[160,-125]],sizes:[12,12,25,55,75],vars:['Mùa','Bước','Thức ăn','Cá','Trước','Báo'],hiddenVars:['Trước'],pen:true,lists:{Thức:[3,7,9,2],Dãy:[]},visibleLists:{Dãy:[322,5,145,166]},guide:'Cờ xanh: mùa 1, thức ăn 3, cá 5. Bấm Lá sen sang mùa mới (4 lần, về mùa 1). Trước khi đổi thức ăn, cá tăng 2 nếu thức ăn mùa trước >6, giảm 1 nếu <4, còn lại giữ. Giọt báo thức ăn mới. Cá và Ếch vẽ hai đường trên cùng trục thời gian: cá xanh đậm, thức ăn vàng; mỗi bước ngang 60, mỗi đơn vị dọc 15; đường trục sẫm ở y=-120. Thẻ số báo lịch. Không đổi lại quá 4 bước; cờ xanh làm mới.',
scripts:[
[4,['flag'],S('Mùa',1),S('Bước',0),S('Thức ăn',3),S('Cá',5),S('Báo','Mùa 1'),['wipe','Dãy'],['clear'],['push','1: 3/5','Dãy'],['send','Đầu']],
[0,['receive','Đầu'],['up'],['go',-136,-45],['penColor','#126e99'],['width',4]],
[1,['receive','Đầu'],['up'],['go',-136,-75],['penColor','#e9a22e'],['width',3]],
[4,['click'],['if',L(V('Bước'),4),[S('Trước',V('Thức ăn')),['if',G(V('Trước'),6),[C('Cá',2)]],['if',L(V('Trước'),4),[C('Cá',-1)]],C('Bước',1),S('Mùa',A(1,['mod',V('Mùa'),4])),S('Thức ăn',I(V('Mùa'),'Thức')),['push',J(J(V('Mùa'),': '),J(V('Thức ăn'),J('/',V('Cá')))),'Dãy'],S('Báo',J('Mùa ',V('Mùa'))),['send','Vẽ']]]],
[0,['receive','Vẽ'],['down'],['go',A(-136,X(60,V('Bước'))),A(-120,X(15,V('Cá')))],['up']],
[1,['receive','Vẽ'],['down'],['go',A(-136,X(60,V('Bước'))),A(-120,X(15,V('Thức ăn')))],['up']],
[3,['receive','Đầu'],['up'],['go',110,-120],['penColor','#40505d'],['width',1],['down'],['go',-136,-120],['go',-136,40],['up'],['go',0,110]],
[3,['receive','Vẽ'],['say',J('Thức ăn ',V('Thức ăn'))]],
[2,['click'],['say',J(J('Mùa ',V('Mùa')),J(' · cá ',V('Cá')))]]
],
gestures:[T([H(4)],{Mùa:2,Bước:1,'Thức ăn':7,Cá:4,x:-76,y:-60,other:-76,otherY:-15,lines:4,list:'1: 3/5,2: 7/4'}),T([H(4),H(4)],{Mùa:3,Bước:2,'Thức ăn':9,Cá:6,x:-16,y:-30,other:-16,otherY:15,lines:6,list:'1: 3/5,2: 7/4,3: 9/6'}),T([H(4),H(4),H(4),H(4),H(4)],{Mùa:1,Bước:4,Cá:7,'Thức ăn':3,lines:10,x:104,y:-15,other:104,otherY:-75,list:'1: 3/5,2: 7/4,3: 9/6,4: 2/8,1: 3/7'})],
bug:s=>bad(s,r=>r[0]==='set'&&r[1]==='Trước',S('Trước',I(A(1,['mod',V('Mùa'),4]),'Thức'))),criteria:['Mùa mới lấy thức ăn mới từ bảng riêng','Số cá phụ thuộc thức ăn mùa trước, không phản ứng tức thì','Hai đường cùng trục thời gian, lưu chính xác cặp giá trị','Ao theo mùa · phản ứng quá sớm','Lấy thức ăn của mùa sắp tới thay vì mùa hiện tại.'],hint:'Điều kiện khác:Đổi một mùa có thức ăn 5 để xem cá giữ nguyên.',printCompact:true
},
{
id:'S474',bg:'san-truong',positions:[[-40,25],[40,25],[0,-95]],sizes:[28,28,68],vars:['Bước','Khoảng','Nhịp'],guide:'Thỏ chọn tốc độ 10,20,30 bước mỗi nhịp. Bấm Cờ: hai bạn từ hai phía cờ x=-40 và x=40, chạy xa nhau đúng 3 nhịp. Cờ đo khoảng cách thật từ hai tọa độ x sau mỗi nhịp; quan sát khoảng cách sau từng nhịp. Cờ xanh đặt lại.',
scripts:[
[2,['flag'],S('Bước',10),S('Khoảng',80),['send','Về']],
[0,['receive','Về'],['go',-40,25],S('Nhịp',0)],
[1,['receive','Về'],['go',40,25]],
[0,['click'],S('Bước',A(10,['mod',V('Bước'),30]))],
[2,['click'],['send','Về'],['repeat',3,[['send','Đi'],C('Nhịp',1),S('Khoảng',M(['ofX','x position','Rùa'],['ofX','x position','Thỏ'])),['wait',.25]]]],
[0,['receive','Đi'],['dx',X(-1,V('Bước'))]],
[1,['receive','Đi'],['dx',V('Bước')]]
],
gestures:[T([H(2),D(1.4)],{Bước:10,Khoảng:140,Nhịp:3,x:-70,other:70}),T([H(0),H(2),D(1.4)],{Bước:20,Khoảng:200,Nhịp:3,x:-100,other:100}),T([H(0),H(0),H(2),D(1.4)],{Bước:30,Khoảng:260,Nhịp:3,x:-130,other:130})],
bug:s=>bad(s,r=>r[0]==='dx'&&r[1]?.[0]==='×',['dx',V('Bước')]),criteria:['Chọn được tốc độ 10/20/30','Hai bạn đi hai chiều, 3 nhịp','Đo hiệu tọa độ thật; khoảng cách tăng theo tốc độ','Đi hai hướng · đi cùng chiều','Bỏ dấu âm của bước Thỏ.'],hint:'Đổi nhịp:Thử 4 nhịp và tìm nhịp đầu cách ít nhất 160.'
},
{
id:'S475',bg:'ao-sen',positions:[[-145,-105],[150,-105],[0,-80],[0,0]],sizes:[26,28,75,95],layers:[3,4,5,1],vars:['Mực','Trên','Đợt'],guide:'Kéo giọt thẳng đứng qua vạch y=0. Khi thả tính Mực=y. Chỉ đếm một đợt khi lần trước ở y≤0 và lần này y>0; kéo tiếp phía trên không đếm, phải trở về vạch hoặc dưới rồi mới được đếm đợt mới. Cờ xanh bắt đầu dưới vạch.',
scripts:[
[2,['flag'],['go',0,-80],S('Mực',-80),S('Trên',0),S('Đợt',0)],
[2,['click'],['until',not(['pressed']),[['go',0,['my']]]],S('Mực',['height']),['either',G(V('Mực'),0),[['if',E(V('Trên'),0),[C('Đợt',1),S('Trên',1),['send','Báo']]]],[S('Trên',0)]]],
[0,['receive','Báo'],['say',J('Đợt ',V('Đợt'))]]
],
gestures:[T([{drag:[[0,-80],[0,-20],[0,50]],startActor:2}],{Mực:50,Trên:1,Đợt:1,thirdY:50,say:'Đợt 1'}),T([{drag:[[0,-80],[0,30]],startActor:2},{drag:[[0,30],[0,90]],startActor:2}],{Mực:90,Trên:1,Đợt:1}),T([{drag:[[0,-80],[0,50]],startActor:2},{drag:[[0,50],[0,0]],startActor:2},{drag:[[0,0],[0,75]],startActor:2}],{Mực:75,Trên:1,Đợt:2}),T([{drag:[[0,-80],[0,-25]],startActor:2}],{Mực:-25,Trên:0,Đợt:0})],
bug:s=>bad(s,r=>r[0]==='='&&r[1]?.[1]==='Trên',E(V('Trên'),1),'condition'),criteria:['Mực lấy từ y thật sau mỗi lần kéo','Chỉ đếm khi chuyển từ không trên sang trên','Giữ phía trên không đếm lại, trở về vạch mở lượt','Chạm ngưỡng · sai trạng thái cũ','Đổi Trên=0 thành Trên=1.'],hint:'Thử ngưỡng khác:Đưa vạch và điều kiện tới y=40.'
},
{
id:'S484',bg:'lop-hoc',positions:[[-155,-100],[155,-100],[-120,15],[0,15],[120,15]],sizes:[26,34,85,85,85],vars:['A','B','C','Cần','Báo'],hiddenVars:['Cần'],guide:'Ba ô A/B/C có chữ số 0–9, bấm từng ô để tăng một (sau 9 về 0). Ban đầu 7,8,0. Bấm Ổ khóa: cần C bằng phần dư của A+B khi chia 10. Khớp thì mở, sai báo đúng số cần thay ở ô C; chọn lại được. Thẻ số đặt lại.',
scripts:[
[0,['flag'],['send','Mới']],
[0,['click'],['send','Mới']],
[1,['receive','Mới'],S('A',7),S('B',8),S('C',0),S('Cần',5),S('Báo','Chọn'),['wear','Một']],
[2,['click'],S('A',['mod',A(V('A'),1),10]),['send','Sửa']],
[3,['click'],S('B',['mod',A(V('B'),1),10]),['send','Sửa']],
[4,['click'],S('C',['mod',A(V('C'),1),10]),['send','Sửa']],
[1,['receive','Sửa'],['wear','Một'],S('Báo','Chọn')],
[1,['click'],S('Cần',['mod',A(V('A'),V('B')),10]),['either',E(V('C'),V('Cần')),[S('Báo','Mở'),['wear','Hai']],[S('Báo',J('C = ',V('Cần'))),['wear','Một']]]]
],
gestures:[T([H(1)],{A:7,B:8,C:0,Cần:5,Báo:'C = 5',otherWear:1}),T([H(4),H(4),H(4),H(4),H(4),H(1)],{A:7,B:8,C:5,Cần:5,Báo:'Mở',otherWear:2}),T([H(2),H(3),H(1)],{A:8,B:9,C:0,Cần:7,Báo:'C = 7'}),T([H(3),H(3),H(1)],{A:7,B:0,C:0,Cần:7,Báo:'C = 7'})],
bug:s=>bad(s,r=>r[0]==='mod'&&r[1]?.[0]==='+'&&r[1]?.[1]?.[1]==='A'&&r[1]?.[2]?.[1]==='B',['mod',M(V('A'),V('B')),10]),criteria:['Ba ô đổi chữ số độc lập, vòng 0–9','Tính phần dư tổng hai số đầu, so ô cuối','Khóa đổi dáng đúng, báo số C cần thay','Mã ba ô · lấy hiệu','Dùng A-B thay vì A+B.'],hint:'Mã khác:Thử tổng có phần dư 0 rồi kiểm Ổ khóa.',printCompact:true
},
{
id:'S485',bg:'nha-ga',positions:[[0,-125],[155,-105],[-110,-15],[110,-15]],sizes:[27,30,80,80],vars:['Số vé','Đến','Báo'],hiddenVars:['Số vé','Đến','Báo'],lists:{Ưu:[],Thường:[],Dãy:[]},visibleLists:{Ưu:[5,5,140,100],Thường:[168,5,140,100],Dãy:[328,5,140,145]},guide:'Bấm Vé A (ưu tiên) hoặc Vé B (thường) để thêm vé số tiếp theo vào đúng hàng. Bấm Xe nhỏ: lấy người đầu hàng ưu tiên nếu còn, nếu không thì lấy người đầu hàng thường. Cả hai hàng giữ thứ tự đến. Dãy ghi số vé đã lên xe. Bạn nhỏ báo số đang lên; cờ xanh làm mới.',
scripts:[
[0,['flag'],S('Số vé',0),S('Đến',0),S('Báo','Chờ'),['wipe','Ưu'],['wipe','Thường'],['wipe','Dãy']],
[2,['click'],C('Số vé',1),['push',V('Số vé'),'Ưu']],
[3,['click'],C('Số vé',1),['push',V('Số vé'),'Thường']],
[1,['click'],S('Đến',0),['either',G(['length','Ưu'],0),[S('Đến',I(1,'Ưu')),['del',1,'Ưu']],[['if',G(['length','Thường'],0),[S('Đến',I(1,'Thường')),['del',1,'Thường']]]]],['either',G(V('Đến'),0),[['push',V('Đến'),'Dãy'],S('Báo',J('Lên xe ',V('Đến'))),['send','Báo']],[S('Báo','Hết vé'),['send','Báo']]]],
[0,['receive','Báo'],['say',V('Báo')]]
],
gestures:[T([H(3),H(2),H(3),H(2),H(1),H(1),H(1),H(1)],{'Số vé':4,Đến:3,list:'2,4,1,3',Báo:'Lên xe 3',priorityList:'',normalList:''}),T([H(3),H(3),H(1),H(1),H(1)],{'Số vé':2,Đến:0,list:'1,2',Báo:'Hết vé',say:'Hết vé'}),T([H(2),H(1),H(3),H(2),H(1),H(1)],{'Số vé':3,Đến:2,list:'1,3,2'}),T([H(3),H(2),H(3),H(2),H(1)],{'Số vé':4,Đến:2,list:'2',priorityList:'4',normalList:'1,3'})],
bug:s=>bad(s,r=>r[0]==='>'&&r[1]?.[1]==='Ưu',E(['length','Ưu'],0),'condition'),criteria:['Mỗi lần chọn tạo số vé mới vào đúng hàng','Ưu tiên trước, mỗi hàng lấy phần tử đầu tiên và xóa','Dãy lên xe đúng, hàng rỗng không tạo lượt giả','Hàng ưu tiên · đảo kiểm tra','Kiểm hàng ưu tiên rỗng thay vì còn vé.'],hint:'Thêm hàng:Thử một loại vé thứ ba giữa ưu tiên và thường.',printCompact:true
},
{
id:'S486',bg:'san-truong',positions:[[-165,-100],[165,-100],[0,-125],[-150,-10]],sizes:[25,25,26,75],vars:['i','Hạng','Đã','Mức'],hiddenVars:['i','Mức','Đã'],lists:{ĐiểmL:[],Dãy:[],Tên:['A','B','C','D'],Áo:['Một','Hai','Ba','Bốn']},visibleLists:{Dãy:[325,5,145,145],ĐiểmL:[5,5,120,145]},guide:'Bốn thẻ A/B/C/D bắt đầu 1 điểm, bấm thẻ tăng đến 4 rồi về 1. Bấm Thẻ số xếp hạng: duyệt mức điểm từ 4 xuống 1, các bạn bằng điểm cùng hạng, hạng kế tiếp bằng số đã xếp cộng 1. Dãy ghi hạng và tên theo điểm giảm dần.',
scripts:[
[3,['flag'],['wipe','ĐiểmL'],['wipe','Dãy'],['repeat',4,[['push',1,'ĐiểmL']]],['go',-150,-10],['wear','Một'],['repeat',3,[['clone','_myself_'],['dx',100],['wear',I(A(1,['costume','number']),'Áo')]]]],
[3,['click'],S('i',A(1,['round',['/',A(['pos'],150),100]])),['replace',V('i'),A(1,['mod',I(V('i'),'ĐiểmL'),4]),'ĐiểmL']],
[2,['click'],['wipe','Dãy'],S('Mức',4),S('Đã',0),['repeat',4,[S('Hạng',A(V('Đã'),1)),S('i',0),['repeat',4,[C('i',1),['if',E(I(V('i'),'ĐiểmL'),V('Mức')),[['push',J(J(V('Hạng'),':'),I(V('i'),'Tên')),'Dãy'],C('Đã',1)]]]],C('Mức',-1)]]]
],
gestures:[T([P(-150,-10,'Bộ thẻ hạng'),P(-150,-10,'Bộ thẻ hạng'),P(-50,-10,'Bộ thẻ hạng'),P(50,-10,'Bộ thẻ hạng'),H(2)],{list:'1:A,2:B,2:C,4:D',scoreList:'3,2,2,1',rankCards:'-150:1,-50:2,50:3,150:4'}),T([H(2)],{list:'1:A,1:B,1:C,1:D',scoreList:'1,1,1,1'}),T([P(150,-10,'Bộ thẻ hạng'),P(150,-10,'Bộ thẻ hạng'),P(-50,-10,'Bộ thẻ hạng'),H(2)],{list:'1:D,2:B,3:A,3:C',scoreList:'1,2,1,3'})],
bug:s=>bad(s,r=>r[0]==='set'&&r[1]==='Hạng',S('Hạng',M(5,V('Mức')))),criteria:['Bốn điểm được chọn riêng, không sửa sau khi xếp','Duyệt điểm giảm dần, nhóm bằng điểm cùng hạng','Bỏ qua số hạng đã dùng: 1,2,2,4; mọi người đều xuất hiện','Bảng đồng hạng · xếp hạng theo mức','Dùng 5 trừ mức thay vì số người đã xếp +1.'],hint:'Thử đồng hạng đầu:Cho A/B cùng 4 rồi xem hạng tiếp theo.',printCompact:true
}

]};
