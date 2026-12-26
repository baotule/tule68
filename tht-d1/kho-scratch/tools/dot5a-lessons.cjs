module.exports=({V,E,L,G,A,M,X,abs,J,S,C,I,H,T,D,P,findPath})=>{
const bad=(s,p,w,kind='variable')=>({path:findPath(s,p),kind,wrong:w});
const and=(a,b)=>['và',a,b],not=a=>['not',a],or=(a,b)=>['hoặc',a,b],mod=(a,b)=>['mod',a,b];
const drag=(actor,from,to)=>({drag:[from,[(from[0]+to[0])/2,(from[1]+to[1])/2],to],startActor:actor});
return [
{
id:'S030',bg:'duong-pho',positions:[[-165,-45],[-170,-135],[110,-115]],sizes:[23,26,100],vars:['Bến cuối','Đã tới','Bận'],hiddenVars:['Bận'],lists:{Dãy:[]},visibleLists:{Dãy:[325,6,146,100]},
guide:'Bấm biển chọn bến cuối 1, 2 hoặc 3. Rô-bốt xuất phát xe từ x=-165; các bến cách nhau 100 bước. Xe chỉ tới bến đã chọn; nhật ký ghi số bến đã ghé. Chờ hết lượt rồi chọn lại.',
scripts:[
[2,['flag'],S('Bến cuối',1),S('Đã tới',0),S('Bận',0),['wear','Một'],['wipe','Dãy']],
[2,['click'],['if',E(V('Bận'),0),[S('Bến cuối',A(1,mod(V('Bến cuối'),3))),['nextCostume']]]],
[1,['click'],['if',E(V('Bận'),0),[S('Bận',1),['send','Đi'],S('Bận',0)]]],
[0,['receive','Đi'],['go',-165,-45],S('Đã tới',0),['wipe','Dãy'],['repeat',V('Bến cuối'),[C('Đã tới',1),['glide',.45,A(-165,X(100,V('Đã tới'))),-45],['push',V('Đã tới'),'Dãy']]],['say',J('Dừng bến ',V('Đã tới'))]]
],
gestures:[T([H(2),H(1),D(2)],{'Bến cuối':2,'Đã tới':2,x:35,list:'1,2',thirdWear:2}),T([H(1),D(1.1)],{'Bến cuối':1,'Đã tới':1,x:-65,list:'1'}),T([H(2),H(2),H(1),D(2.6)],{'Bến cuối':3,'Đã tới':3,x:135,list:'1,2,3'}),T([H(2),H(1),D(2),H(2),H(1),D(2.5)],{'Bến cuối':3,'Đã tới':3,list:'1,2,3'})],
bug:s=>bad(s,r=>r[0]==='repeat'&&r[1]?.[1]==='Bến cuối',['repeat',3,s[3][5][2]]),criteria:['Chọn được bến cuối trước lượt đi','Xe chạy từng chặng và ghi bến thật','Dừng tại bến đã chọn, lượt sau làm mới','Xe quá bến · luôn lặp 3','Thay số lần lặp bằng 3, không đọc Bến cuối.'],hint:'Bến xa:Thử khoảng cách 80 bước giữa các bến.'
},
{
id:'S031',bg:'bien-dao',positions:[[-150,-30],[170,-125],[0,50],[-150,-30],[150,-30]],sizes:[22,25,64,100,100],layers:[5,4,3,1,2],pen:true,vars:['Dài','Chặng 1','Chặng 2'],guide:'Kéo Phao tới điểm giữa mới. Giữ bến trái (-150,-30) và bến phải (150,-30). Bấm Cá để thuyền vẽ hai chặng qua chính tâm phao, cộng khoảng cách. Kéo tiếp và đo lại, đường cũ bị xóa.',
scripts:[
[2,['flag'],['go',0,50]],
[2,['click'],['until',not(['pressed']),[['goMouse','_mouse_']]],['send','Vẽ']],
[1,['click'],['send','Vẽ']],
[0,['flag'],['clear'],['up'],['go',-150,-30],S('Dài',0)],
[0,['receive','Vẽ'],['clear'],['up'],['go',-150,-30],['penColor','#157f8c'],['width',4],S('Chặng 1',['distance','Phao']),['down'],['goMouse','Phao'],S('Chặng 2',['distance','Bến phải']),['goMouse','Bến phải'],['up'],S('Dài',['round',A(V('Chặng 1'),V('Chặng 2'))]),['say',J('Hai chặng: ',V('Dài'))]]
],
gestures:[T([drag(2,[0,50],[0,-30]),D(.5)],{Dài:300,'Chặng 1':150,'Chặng 2':150,x:150,thirdY:-30,penLength:300}),T([H(1),D(.5)],{Dài:340,'Chặng 1':170,'Chặng 2':170,x:150,penLength:340}),T([drag(2,[0,50],[-60,90]),D(.5)],{Dài:392,'Chặng 1':150,x:150,thirdX:-60,thirdY:90}),T([drag(2,[0,50],[60,-30]),D(.5)],{Dài:300,'Chặng 1':210,'Chặng 2':90,penLength:300})],
bug:s=>bad(s,r=>r[0]==='goMouse'&&r[1]==='Phao',['go',0,50]),criteria:['Kéo phao, hai bến cố định','Đo hai đoạn bằng tọa độ thực và vẽ nối','Thay tuyến cũ bằng tuyến mới, tổng đúng','Gấp sai chỗ · luôn qua tọa độ cũ','Thay đi tới Phao bằng đi tới 0,50.'],hint:'Điểm thấp:Đặt phao dưới hai bến và so độ dài.',printCompact:true
},
{
id:'S032',bg:'ao-sen',positions:[[-150,-115],[170,-130],[-120,-10]],sizes:[24,25,78],layers:[4,2,1],vars:['Nhịp','Đoán','Hụt','Đang trôi','Nhảy'],hiddenVars:['Nhảy'],guide:'Cá thả Lá từ x=-120. Lá dịch 40 bước mỗi nhịp; bấm Ếch lúc đang trôi để nhảy đón vị trí của nhịp kế tiếp. So x Ếch với x Lá sau nhịp đó; bấm Cá đặt lại lượt.',
scripts:[
[1,['flag'],S('Nhịp',0),S('Đoán',0),S('Hụt',0),S('Đang trôi',0),S('Nhảy',0)],
[1,['click'],['if',E(V('Đang trôi'),0),[S('Đang trôi',1),S('Nhịp',0),S('Nhảy',0),S('Hụt',0),['send','Mới'],['send','Trôi'],S('Đang trôi',0)]]],
[2,['receive','Mới'],['go',-120,-10]],
[2,['receive','Trôi'],['repeat',5,[['wait',1.4],['dx',40],C('Nhịp',1),['if',E(V('Nhảy'),1),[S('Hụt',abs(M(['pos'],V('Đoán')))),S('Nhảy',2)]]]]],
[0,['receive','Mới'],['go',-150,-115]],
[0,['flag'],['go',-150,-115]],
[0,['click'],['if',and(E(V('Đang trôi'),1),E(V('Nhảy'),0)),[S('Đoán',A(['ofX','x position','Lá sen'],40)),S('Nhảy',1),['go',V('Đoán'),-10]]]]
],
gestures:[T([H(1),{waitVar:{Nhịp:1}},H(0),{waitVar:{Nhịp:2}},D(.2)],{Đoán:-40,Hụt:0,x:-40,thirdX:-40,Nhảy:2}),T([H(1),{waitVar:{Nhịp:2}},H(0),{waitVar:{Nhịp:3}},D(.2)],{Đoán:0,Hụt:0,x:0,thirdX:0}),T([H(0)],{'Đang trôi':0,Nhảy:0,x:-150}),T([H(1),{waitVar:{Nhịp:3}},H(0),D(3.5)],{Đoán:40,Hụt:0,x:40,thirdX:80,'Đang trôi':0})],
bug:s=>bad(s,r=>r[0]==='set'&&r[1]==='Đoán'&&Array.isArray(r[2]),S('Đoán',['ofX','x position','Lá sen'])),criteria:['Lá trôi từng nhịp có tốc độ cố định','Dự đoán vị trí sau một nhịp, không dùng vị trí hiện tại','Đối chiếu sai lệch thật, chỉ nhận một lần nhảy','Ếch nhảy hụt · nhắm hiện tại','Bỏ cộng 40 ở tọa độ dự đoán.'],hint:'Lá nhanh:Đổi mỗi nhịp thành 50 và sửa dự đoán theo.'
},
{
id:'S040',bg:'ao-sen',positions:[[-170,-130],[170,-130],[-130,-25],[0,-25],[130,-25]],sizes:[25,25,86,86,86],vars:['Nhịp','Độ trễ','Bận','Đã qua'],hiddenVars:['Bận'],lists:{Dãy:[]},visibleLists:{Dãy:[330,6,145,99]},
guide:'Bấm Cá đổi nhịp 0,3 hoặc 0,6 giây. Ếch khởi sóng; Lá A nhô cao, sau một nhịp Lá B nhô, rồi Lá C. Mỗi lá trở về mặt ao sau một nhịp. Đợi đủ 3 lá, danh sách ghi thứ tự sóng đến.',
scripts:[
[0,['flag'],S('Nhịp',1),S('Độ trễ',.3),S('Bận',0),S('Đã qua',0),['wipe','Dãy']],
[1,['click'],['if',E(V('Bận'),0),[S('Nhịp',M(3,V('Nhịp'))),S('Độ trễ',X(V('Nhịp'),.3)),['say',J('Nhịp ',V('Độ trễ'))]]]],
[0,['click'],['if',E(V('Bận'),0),[S('Bận',1),S('Đã qua',0),['wipe','Dãy'],['send','Sóng'],S('Bận',0)]]],
[2,['receive','Sóng'],['sety',25],['push','A','Dãy'],C('Đã qua',1),['wait',V('Độ trễ')],['sety',-25]],
[3,['receive','Sóng'],['wait',V('Độ trễ')],['sety',25],['push','B','Dãy'],C('Đã qua',1),['wait',V('Độ trễ')],['sety',-25]],
[4,['receive','Sóng'],['wait',X(2,V('Độ trễ'))],['sety',25],['push','C','Dãy'],C('Đã qua',1),['wait',V('Độ trễ')],['sety',-25]],
[2,['flag'],['sety',-25]],[3,['flag'],['sety',-25]],[4,['flag'],['sety',-25]]
],
gestures:[T([H(1),H(0),D(2.7)],{Nhịp:2,'Đã qua':3,list:'A,B,C',thirdY:-25,fourthY:-25,fifthY:-25,Bận:0}),T([H(0),D(2)],{Nhịp:1,'Đã qua':3,list:'A,B,C',thirdY:-25,fourthY:-25,fifthY:-25,Bận:0}),T([H(1),H(0),D(2.5),H(0),D(2.5)],{Nhịp:2,'Đã qua':3,list:'A,B,C',Bận:0})],
bug:s=>bad(s,r=>r[0]==='wait'&&r[1]?.[0]==='×',['wait',0]),criteria:['Chỉnh hai độ trễ thực trước khi chạy','Ba lá nhô lên nối tiếp theo đúng một nhịp','Cả ba hạ về mặt ao, danh sách A B C','Sóng sai · lá C xuất hiện ngay','Bỏ thời gian chờ 2 nhịp của Lá C.'],hint:'Lá thứ tư:Thêm lá D trễ 3 nhịp.'
},
{
id:'S047',bg:'bien-dao',positions:[[-185,-75],[170,-130],[-105,35],[30,35],[155,35]],sizes:[24,26,100,100,100],vars:['A','B','C','Nút','Kết quả','Bận'],hiddenVars:['A','B','C','Nút','Bận'],varPositions:{'Kết quả':[6,6]},lists:{Dãy:[],X:[-105,30,155],Y:[-25,-25,-25]},visibleLists:{Dãy:[330,6,145,95]},guide:'Ba phao A B C có hai mũi tên. Chạm từng phao để đổi đường: A→B/C, B→C/A, C→Ra/B. Bấm Cá xuất phát thuyền tại A rồi theo lựa chọn tại từng phao. Gặp phao đã ghé thì dừng, đánh dấu vòng lặp; tới Ra thì thoát. Chỉ đổi mũi tên khi dừng.',
scripts:[
[1,['flag'],S('A',2),S('B',3),S('C',4),S('Nút',1),S('Kết quả','Chờ'),S('Bận',0),['wipe','Dãy']],
[2,['flag'],['wear','Một']],[3,['flag'],['wear','Một']],[4,['flag'],['wear','Một']],
[2,['click'],['if',E(V('Bận'),0),[S('A',M(5,V('A'))),['nextCostume']]]],
[3,['click'],['if',E(V('Bận'),0),[S('B',M(4,V('B'))),['nextCostume']]]],
[4,['click'],['if',E(V('Bận'),0),[S('C',M(6,V('C'))),['nextCostume']]]],
[1,['click'],['if',E(V('Bận'),0),[S('Bận',1),S('Nút',1),S('Kết quả','Đi'),['wipe','Dãy'],['send','Theo luồng'],S('Bận',0)]]],
[0,['flag'],['go',-185,-75]],
[0,['receive','Theo luồng'],['go',-185,-75],['until',or(E(V('Nút'),4),['contains',V('Nút'),'Dãy']),[['glide',.45,I(V('Nút'),'X'),I(V('Nút'),'Y')],['push',V('Nút'),'Dãy'],['either',E(V('Nút'),1),[S('Nút',V('A'))],[['either',E(V('Nút'),2),[S('Nút',V('B'))],[S('Nút',V('C'))]]]]]],['either',E(V('Nút'),4),[['glide',.45,190,-60],S('Kết quả','Thoát')],[['glide',.45,I(V('Nút'),'X'),I(V('Nút'),'Y')],S('Kết quả','Lặp'),['effect','color',35]]],['say',V('Kết quả')],['effect','color',0]]
],
gestures:[T([H(1),D(3.3)],{'Kết quả':'Thoát',A:2,B:3,C:4,list:'1,2,3',x:190,y:-60}),T([H(2),H(1),D(2.4)],{'Kết quả':'Thoát',A:3,list:'1,3',x:190}),T([H(3),H(1),D(2.5)],{'Kết quả':'Lặp',B:1,list:'1,2',x:-105,y:-25}),T([H(4),H(1),D(3.3)],{'Kết quả':'Lặp',C:2,list:'1,2,3',x:30,y:-25})],
bug:s=>bad(s,r=>r[0]==='set'&&r[1]==='Nút'&&r[2]?.[1]==='A',S('Nút',3)),criteria:['Mỗi phao đổi điểm đến và giữ cấu hình riêng','Thuyền theo điểm đến thực, ghi thứ tự ghé','Phát hiện lặp bằng danh sách; phân biệt Ra và Lặp','Bỏ bến B · A luôn trỏ C','Thay Nút = A bằng Nút = 3.'],hint:'Phao thứ tư:Thêm phao D và cập nhật tọa độ cùng điểm thoát.',printCompact:true
},
{
id:'S080',bg:'duoi-bien',positions:[[-120,-30],[120,-30],[0,100]],sizes:[31,31,100],vars:['Vai','Lượt'],guide:'Chạm Bong bóng để đổi vai Cá/Rùa. Người kể đứng bên trái, nhân vật trong mơ đứng bên phải. Mỗi lần đổi hai bạn tự đổi chỗ và lời. Bấm người kể để kể đúng vai, bấm bong bóng lần nữa trở về.',
scripts:[
[2,['flag'],S('Vai',1),S('Lượt',0),['wear','Một']],
[0,['flag'],['go',-120,-30]],[1,['flag'],['go',120,-30]],
[2,['click'],S('Vai',M(3,V('Vai'))),C('Lượt',1),['nextCostume'],['send','Đổi']],
[0,['receive','Đổi'],['x',X(120,M(X(2,V('Vai')),3))],['either',E(V('Vai'),1),[['say','Cá kể: mình vừa tỉnh!']],[['say','']]]],
[1,['receive','Đổi'],['x',X(-120,M(X(2,V('Vai')),3))],['either',E(V('Vai'),2),[['say','Rùa kể: Cá đang mơ.']],[['say','']]]],
[0,['click'],['if',E(V('Vai'),1),[['say','Cá kể: mình vừa tỉnh!']]]],
[1,['click'],['if',E(V('Vai'),2),[['say','Rùa kể: Cá đang mơ.']]]]
],
gestures:[T([H(2),H(1)],{Vai:2,Lượt:1,x:120,other:-120,thirdWear:2,say:'Rùa kể: Cá đang mơ.'}),T([H(2),H(2),H(0)],{Vai:1,Lượt:2,x:-120,other:120,thirdWear:1,say:'Cá kể: mình vừa tỉnh!'}),T([H(0)],{Vai:1,Lượt:0,say:'Cá kể: mình vừa tỉnh!'}),T([H(2),H(0),H(1)],{Vai:2,Lượt:1,say:'Rùa kể: Cá đang mơ.'})],
bug:s=>bad(s,r=>r[0]==='set'&&r[1]==='Vai'&&Array.isArray(r[2]),S('Vai',1)),criteria:['Bong bóng đổi vai theo trạng thái trước','Hai nhân vật đổi vị trí và lời thoại đúng vai','Trở lại vai kể ban đầu khi đổi lần nữa','Không đổi vai · luôn là Cá','Đặt Vai bằng 1 thay vì 3 − Vai.'],hint:'Kể thêm:Thêm lượt kể cho một nhân vật khác.'
},
{
id:'S081',bg:'duong-pho',positions:[[-165,-115],[-165,-30],[145,-120]],sizes:[26,28,100],vars:['Túi','Bến','Bận'],hiddenVars:['Bận'],varPositions:{Túi:[165,6],Bến:[165,34]},lists:{Dãy:[],Vật:['Nước','Bản đồ','Cả hai']},visibleLists:{Dãy:[6,6,150,100]},guide:'Bấm Trạm đổi hành lý Nước, Bản đồ hoặc Cả hai. Bấm Bạn nhỏ xuất phát. Thiếu bản đồ xe dừng bến tìm đường; thiếu nước dừng bến nghỉ; có cả hai tới đích. Nhật ký ghi vật đã mang.',
scripts:[
[2,['flag'],S('Túi',1),S('Bến','Chờ'),S('Bận',0),['wipe','Dãy'],['wear','Một']],
[2,['click'],['if',E(V('Bận'),0),[S('Túi',A(1,mod(V('Túi'),3))),['nextCostume']]]],
[0,['click'],['if',E(V('Bận'),0),[S('Bận',1),['send','Đi'],S('Bận',0)]]],
[1,['receive','Đi'],['go',-165,-30],['wipe','Dãy'],['push',I(V('Túi'),'Vật'),'Dãy'],['either',E(V('Túi'),1),[['glide',.6,-60,-30],S('Bến','Tìm đường')],[['either',E(V('Túi'),2),[['glide',.8,45,-30],S('Bến','Nghỉ')],[['glide',1.1,145,-30],S('Bến','Đích')]]]],['say',V('Bến')]],
[1,['flag'],['go',-165,-30]]
],
gestures:[T([H(0),D(1.6)],{Túi:1,Bến:'Tìm đường',other:-60,list:'Nước'}),T([H(2),H(0),D(1.7)],{Túi:2,Bến:'Nghỉ',other:45,list:'Bản đồ'}),T([H(2),H(2),H(0),D(2)],{Túi:3,Bến:'Đích',other:145,list:'Cả hai'}),T([H(0),D(1.6),H(2),H(0),D(1.7)],{Túi:2,Bến:'Nghỉ',list:'Bản đồ'})],
bug:s=>bad(s,r=>r[0]==='='&&r[1]?.[1]==='Túi'&&r[2]===1,E(V('Túi'),2),'condition'),criteria:['Chọn ba bộ hành lý có hình khác nhau','Xe tới bến tùy vật còn thiếu','Nhật ký giữ đúng hành lý của lượt mới','Nhầm vật thiếu · nước bị coi như bản đồ','Đổi điều kiện Túi = 1 thành Túi = 2.'],hint:'Hành lý mới:Thêm áo mưa và một bến tương ứng.'
},
{
id:'S082',bg:'dong-co',positions:[[-95,-15],[100,40],[0,-120]],sizes:[35,25,100],vars:['Rõ','Bước','Gần','Xa'],lists:{Dãy:[]},visibleLists:{Dãy:[330,6,140,90]},guide:'Giữ Mốc để tan sương từng bước. Bạn gần (Chim) hiện rõ sau bước 2, bạn xa (Bướm) hiện sau bước 4. Thả tay giữa chừng, trạng thái được giữ; giữ tiếp tới đủ 4. Cờ xanh làm sương trở lại.',
scripts:[
[2,['flag'],S('Rõ',0),S('Bước',0),S('Gần',0),S('Xa',0),['wipe','Dãy']],
[0,['flag'],['effect','ghost',100]],[1,['flag'],['effect','ghost',100]],
[2,['click'],['until',or(not(['pressed']),E(V('Bước'),4)),[['wait',.7],['if',['pressed'],[C('Bước',1),S('Rõ',X(25,V('Bước'))),['send','Tan']]]]]],
[0,['receive','Tan'],['effect','ghost',M(100,X(50,V('Bước')))],['if',E(V('Bước'),2),[S('Gần',1),['push','Chim','Dãy']]]],
[1,['receive','Tan'],['effect','ghost',M(100,X(25,V('Bước')))],['if',E(V('Bước'),4),[S('Xa',1),['push','Bướm','Dãy']]]]
],
gestures:[T([{hold:{actor:2,x:0,y:-120,until:{Bước:2}}}],{Bước:2,Rõ:50,Gần:1,Xa:0,list:'Chim',ghost:0,otherGhost:50}),T([{hold:{actor:2,x:0,y:-120,until:{Bước:4}}}],{Bước:4,Rõ:100,Gần:1,Xa:1,list:'Chim,Bướm',ghost:0,otherGhost:0}),T([{hold:{actor:2,x:0,y:-120,until:{Bước:1}}}],{Bước:1,Gần:0,Xa:0,list:'',ghost:50,otherGhost:75}),T([{hold:{actor:2,x:0,y:-120,until:{Bước:2}}},{hold:{actor:2,x:0,y:-120,until:{Bước:4}}}],{Bước:4,list:'Chim,Bướm'})],
bug:s=>bad(s,r=>r[0]==='effect'&&r[1]==='ghost'&&r[2]?.[0]==='-'&&r[2]?.[2]?.[1]===50,['effect','ghost',M(100,X(25,V('Bước')))]),criteria:['Giữ tay theo nhịp, nhả không tăng bước','Chim gần rõ trước Bướm xa; hiệu ứng mờ thực','Nhật ký đúng một lần mỗi bạn, dừng ở 4','Sương sai · hai bạn cùng tốc độ','Đổi hệ số 50 của Chim thành 25.'],hint:'Sương dày:Thử 6 bước, bạn gần rõ sau 3.'
},
{
id:'S098',bg:'dong-co',positions:[[-25,40],[25,65],[0,-125],[-25,-20],[25,-20]],sizes:[27,23,95,100,100],layers:[3,2,5,4,1],vars:['Người xem','Gần x','Xa x','Lớp','Chênh','Đang kéo'],hiddenVars:['Đang kéo'],varPositions:{'Người xem':[6,6],'Gần x':[155,6],'Xa x':[300,6],Lớp:[155,34],Chênh:[6,34]},guide:'Kéo Mốc người xem theo hàng ngang −70 đến 70. Cảnh gần là tảng đá A, dịch ngược 2 lần; cảnh xa là bụi cây B, dịch ngược một lần với độ lệch đầu. Khi hai tâm vượt nhau đổi thứ tự lớp; Chim/Bướm theo cảnh tương ứng. Thả ra xem độ lệch.',
scripts:[
[2,['flag'],S('Người xem',0),S('Gần x',-25),S('Xa x',25),S('Chênh',abs(M(V('Gần x'),V('Xa x')))),S('Lớp','B trước'),S('Đang kéo',0),['go',0,-125],['send','Cập nhật']],
[2,['click'],S('Đang kéo',1),['until',not(['pressed']),[S('Người xem',['mx']),['if',G(V('Người xem'),70),[S('Người xem',70)]],['if',L(V('Người xem'),-70),[S('Người xem',-70)]],['x',V('Người xem')],S('Gần x',M(-25,X(2,V('Người xem')))),S('Xa x',M(25,V('Người xem'))),S('Chênh',abs(M(V('Gần x'),V('Xa x')))),['send','Cập nhật']]],S('Đang kéo',0)],
[3,['receive','Cập nhật'],['x',V('Gần x')],['either',G(V('Gần x'),V('Xa x')),[['front','front'],S('Lớp','A trước')],[['front','back'],S('Lớp','B trước')]]],
[4,['receive','Cập nhật'],['x',V('Xa x')],['either',G(V('Gần x'),V('Xa x')),[['front','back']],[['front','front']]]],
[0,['receive','Cập nhật'],['x',V('Gần x')],['size',A(27,['/',abs(V('Người xem')),7])],['sety',40]],
[1,['receive','Cập nhật'],['x',V('Xa x')],['size',23],['sety',65]]
],
gestures:[T([drag(2,[0,-125],[50,-125]),D(.5)],{'Người xem':50,'Gần x':-125,'Xa x':-25,Chênh:100,Lớp:'B trước',fourthX:-125,fifthX:-25,x:-125,other:-25,layerAhead:0}),T([drag(2,[0,-125],[-60,-125]),D(.5)],{'Người xem':-60,'Gần x':95,'Xa x':85,Chênh:10,Lớp:'A trước',fourthX:95,fifthX:85,layerAhead:1}),T([drag(2,[0,-125],[100,-125]),D(.5)],{'Người xem':70,'Gần x':-165,'Xa x':-45,Chênh:120}),T([drag(2,[0,-125],[50,-125]),drag(2,[50,-125],[-60,-125]),D(.5)],{'Người xem':-60,'Gần x':95,'Xa x':85,Lớp:'A trước',layerAhead:1})],
bug:s=>bad(s,r=>r[0]==='set'&&r[1]==='Gần x'&&Array.isArray(r[2]),S('Gần x',M(-25,V('Người xem')))),criteria:['Kéo người xem, kẹp vị trí trong vùng an toàn','Tọa độ gần dịch gấp đôi xa','Đổi lớp thực theo phía nhìn, đo chênh lệch','Mất chiều sâu · gần dịch bằng xa','Bỏ hệ số 2 ở dịch chuyển cảnh gần.'],hint:'Thêm lớp trung:Thử một cảnh dịch 1,5 lần.',printCompact:true
},
{
id:'S099',bg:'lop-hoc',positions:[[-170,-125],[0,-110],[0,35],[0,35],[150,-125],[0,35]],sizes:[25,24,100,60,100,60],layers:[4,5,1,3,4,2],vars:['Khoảng','Bóng','Chuẩn','Sai','Mở','Đang kéo'],hiddenVars:['Đang kéo'],guide:'Kéo Đèn ngang từ x=−100 đến 100. Khoảng cách tới mốc bên trái x=−140 là x đèn +140; bóng trên rèm có cỡ 8400/khoảng cách, làm tròn. Bấm thẻ chọn bóng mẫu 60, 70, 105; kéo đèn cho cỡ bóng trùng mẫu (sai ≤1), rồi bấm Bạn nhỏ mở màn. Cờ xanh đặt lại.',
scripts:[
[1,['flag'],['go',0,-110],S('Khoảng',140),S('Bóng',60),S('Đang kéo',0),S('Mở',0),S('Chuẩn',60),S('Sai',0),['send','Mẫu'],['send','Chiếu']],
[1,['click'],['if',E(V('Mở'),0),[S('Đang kéo',1),['until',not(['pressed']),[['x',['mx']],['if',G(['pos'],100),[['x',100]]],['if',L(['pos'],-100),[['x',-100]]],S('Khoảng',A(['pos'],140)),S('Bóng',['round',['/',8400,V('Khoảng')]]),S('Sai',abs(M(V('Bóng'),V('Chuẩn')))),['send','Chiếu']]],S('Đang kéo',0)]]],
[4,['flag'],['wear','Một']],
[4,['click'],['if',E(V('Mở'),0),[['nextCostume'],S('Chuẩn',I(['costume','number'],'Cỡ mẫu')),S('Sai',abs(M(V('Bóng'),V('Chuẩn')))),['send','Mẫu']]]],
[3,['receive','Chiếu'],['size',V('Bóng')],['effect','ghost',20]],
[2,['receive','Mẫu'],['wear','Một'],['send','Mẫu cỡ']],
[2,['receive','Mở màn'],['wear','Hai']],
[0,['click'],['if',E(V('Đang kéo'),0),[['either',L(V('Sai'),2),[S('Mở',1),['send','Mở màn'],['say','Trùng mẫu!']],[['say',J('Còn lệch ',V('Sai'))]]]]]],
[3,['receive','Mở màn'],['effect','ghost',0]],
[5,['receive','Mẫu cỡ'],['size',V('Chuẩn')],['effect','ghost',10]]
],lists:{'Cỡ mẫu':[60,70,105]},
gestures:[T([H(4),drag(1,[0,-110],[-20,-110]),H(0)],{Chuẩn:70,Khoảng:120,Bóng:70,Sai:0,Mở:1,fourthSize:70,sixthSize:70,thirdWear:2}),T([H(4),H(0)],{Chuẩn:70,Khoảng:140,Bóng:60,Sai:10,Mở:0,thirdWear:1}),T([H(4),H(4),drag(1,[0,-110],[-60,-110]),H(0)],{Chuẩn:105,Khoảng:80,Bóng:105,Sai:0,Mở:1,fourthSize:105,sixthSize:105}),T([drag(1,[0,-110],[100,-110]),H(0)],{Chuẩn:60,Khoảng:240,Bóng:35,Sai:25,Mở:0,fourthSize:35})],
bug:s=>bad(s,r=>r[0]==='set'&&r[1]==='Bóng'&&Array.isArray(r[2]),S('Bóng',60)),criteria:['Kéo đèn và tính khoảng cách có giới hạn','Bóng đổi kích cỡ theo khoảng cách nghịch, làm tròn','So mẫu đang chọn, chỉ mở màn đúng kích thước','Bóng bất động · luôn cỡ 60','Thay công thức bằng 60.'],hint:'Mẫu mới:Thêm cỡ 84, tìm tọa độ đèn tương ứng.',printCompact:true
}
,
{
id:'S122',bg:'ao-sen',positions:[[-135,-45],[135,-45],[0,95]],sizes:[31,28,70],layers:[3,3,2],vars:['Mái','Ao','Đích'],hiddenVars:['Đích'],guide:'Bấm Chuông (mái hiên) hoặc Nốt nhạc (ao) để giọt rơi tới nguồn đã chọn. Mỗi nơi có bộ đếm riêng và sáng khi nhận giọt. Không dùng âm thanh. Cờ xanh xóa cả hai đếm.',
scripts:[
[2,['flag'],S('Mái',0),S('Ao',0),S('Đích',0),['go',0,95]],
[0,['click'],['if',E(V('Đích'),0),[S('Đích',-135),C('Mái',1),['send','Rơi'],['effect','brightness',35]]]],
[1,['click'],['if',E(V('Đích'),0),[S('Đích',135),C('Ao',1),['send','Rơi'],['effect','brightness',35]]]],
[2,['receive','Rơi'],['go',0,95],['glide',.4,V('Đích'),0],S('Đích',0)],
[0,['flag'],['effect','brightness',0]],[1,['flag'],['effect','brightness',0]]
],
gestures:[T([H(0),D(.8),H(1),D(.8)],{Mái:1,Ao:1,thirdX:135,thirdY:0,brightness:35,otherBrightness:35}),T([H(0),D(.8),H(0),D(.8)],{Mái:2,Ao:0,thirdX:-135,otherBrightness:0}),T([H(1),D(.8)],{Mái:0,Ao:1,thirdX:135,brightness:0})],
bug:s=>bad(s,r=>r[0]==='add'&&r[1]==='Ao',C('Mái',1)),criteria:['Chọn đúng một nơi nhận giọt','Giọt di chuyển thật đến nơi đó và đèn báo sáng','Hai số đếm riêng, chọn lặp không trộn nguồn','Nhầm nguồn · ao tăng mái','Thay tăng Ao bằng tăng Mái.'],hint:'Mưa ba nơi:Thêm một vùng nhận và bộ đếm riêng.'
},
{
id:'S123',bg:'khu-vuon',positions:[[-155,-100],[0,0],[155,-100]],sizes:[32,35,85],vars:['Đổi','Nhịp','Màu'],guide:'Bấm Bướm chọn có/không đổi màu; bấm Hoa bắt đầu bốn nhịp hình. Nốt nhạc đi 4 nấc, không đổi độ dài; nếu chọn đổi thì từ nhịp 3, đổi màu. Không phát nhạc.',
scripts:[
[0,['flag'],S('Đổi',0),S('Nhịp',0),S('Màu',0)],
[0,['click'],S('Đổi',M(1,V('Đổi')))],
[2,['click'],['send','Chạy']],
[1,['receive','Chạy'],['go',-120,0],['effect','color',0],S('Màu',0),S('Nhịp',0),['repeat',4,[C('Nhịp',1),['if',and(E(V('Đổi'),1),E(V('Nhịp'),3)),[S('Màu',80),['effect','color',V('Màu')]]],['dx',60],['wait',.25]]]]
],
gestures:[T([H(0),H(2),D(1.8)],{Đổi:1,Nhịp:4,Màu:80,other:120,otherColor:80}),T([H(2),D(1.8)],{Đổi:0,Nhịp:4,Màu:0,other:120,otherColor:0}),T([H(0),H(2),D(1.8),H(0),H(2),D(1.8)],{Đổi:0,Nhịp:4,Màu:0,other:120})],
bug:s=>bad(s,r=>r[0]==='='&&r[1]?.[1]==='Nhịp'&&r[2]===3,E(V('Nhịp'),5),'condition'),criteria:['Chọn đổi hoặc giữ màu','Nốt đi đủ bốn nấc cùng độ dài','Đổi màu ở nhịp ba, chọn lại được','Không đổi màu · nhịp 5 không có','Đổi điều kiện nhịp 3 thành 5.'],hint:'Đổi ở nhịp khác:Thử đổi khi Nhịp = 2.'
},
{
id:'S137',bg:'dong-co',positions:[[0,-115],[0,65],[0,-15],[-130,0],[130,0]],sizes:[27,25,65,70,70],layers:[5,4,1,2,2],vars:['Vị trí','Trái','Phải','Cân','Bên'],varPositions:{'Vị trí':[6,6],Trái:[155,6],Phải:[300,6],Cân:[6,34],Bên:[155,34]},guide:'Kéo Ong ngang hàng dưới từ −150 đến 150. Hai bảng Trái/Phải đổi độ sáng và kích cỡ theo khoảng cách: Trái=50−x/3, Phải=100−Trái. Nốt nhạc dịch về phía mạnh hơn; ở tâm Hoa, hai bên cân bằng. Đây là tín hiệu thị giác, không phát âm thanh.',
scripts:[
[0,['flag'],['go',0,-115],S('Vị trí',0),['send','Cập nhật']],
[0,['click'],['until',not(['pressed']),[S('Vị trí',['mx']),['if',G(V('Vị trí'),150),[S('Vị trí',150)]],['if',L(V('Vị trí'),-150),[S('Vị trí',-150)]],['x',V('Vị trí')],['send','Cập nhật']]]],
[2,['receive','Cập nhật'],S('Trái',['round',M(50,['/',V('Vị trí'),3])]),S('Phải',M(100,V('Trái'))),S('Cân',M(V('Phải'),V('Trái'))),['either',E(V('Cân'),0),[S('Bên','Cân bằng')],[['either',L(V('Cân'),0),[S('Bên','Trái')],[S('Bên','Phải')]]]],['send','Hiện']],
[3,['receive','Hiện'],['size',A(40,V('Trái'))],['effect','brightness',['/',M(V('Trái'),50),3]]],
[4,['receive','Hiện'],['size',A(40,V('Phải'))],['effect','brightness',['/',M(V('Phải'),50),3]]],
[1,['receive','Hiện'],['x',['round',X(.6,V('Vị trí'))]]]
],
gestures:[T([drag(0,[0,-115],[-120,-115]),D(.5)],{'Vị trí':-120,Trái:90,Phải:10,Cân:-80,Bên:'Trái',fourthSize:130,fifthSize:50,x:-120,other:-72}),T([drag(0,[0,-115],[120,-115]),D(.5)],{Trái:10,Phải:90,Cân:80,Bên:'Phải',fourthSize:50,fifthSize:130,other:72}),T([drag(0,[0,-115],[-90,-115]),drag(0,[-90,-115],[0,-115]),D(.5)],{Trái:50,Phải:50,Cân:0,Bên:'Cân bằng',fourthSize:90,fifthSize:90}),T([drag(0,[0,-115],[180,-115]),D(.5)],{'Vị trí':150,Trái:0,Phải:100,x:150})],
bug:s=>bad(s,r=>r[0]==='set'&&r[1]==='Trái',S('Trái',['round',A(50,['/',V('Vị trí'),3])])),criteria:['Kéo ngang và chặn biên trái/phải','Hai mức cộng đúng 100, kích cỡ và sáng thay thật','Cân khi x=0, nghiêng theo phía người kéo','Tín hiệu ngược · cộng x/3','Đổi 50−x/3 thành 50+x/3.'],hint:'Vùng hẹp:Giới hạn ±100, sửa công thức tỉ lệ.',printCompact:true
},
{
id:'S138',bg:'ao-sen',positions:[[-170,-125],[170,-125],[0,75],[125,65]],sizes:[27,24,50,100],vars:['Mức','Nhịp','Khoảng','Đã rơi','Bận'],hiddenVars:['Bận'],lists:{Dãy:[]},visibleLists:{Dãy:[6,6,139,100]},varPositions:{Mức:[155,6],Nhịp:[155,34],Khoảng:[290,6],'Đã rơi':[290,34]},guide:'Bấm Mây chọn 2 hoặc 4 giọt mưa dày ở giữa cơn. Bấm Cá: 2 giọt cách nhau 0,7 giây, rồi 2/4 giọt cách 0,25 giây, cuối cùng 2 giọt cách 0,7 giây. Nốt nhạc chỉ báo số giọt bằng hình và chữ, không phát âm thanh.',
scripts:[
[0,['flag'],S('Mức',2),S('Bận',0),S('Nhịp',0),S('Khoảng',0),S('Đã rơi',0),['wipe','Dãy']],
[3,['flag'],['wear','Một']],
[3,['click'],['if',E(V('Bận'),0),[S('Mức',M(6,V('Mức'))),['nextCostume']]]],
[0,['click'],['if',E(V('Bận'),0),[S('Bận',1),S('Nhịp',0),S('Đã rơi',0),['wipe','Dãy'],['send','Cơn'],S('Bận',0)]]],
[2,['flag'],['go',0,75],['hide']],
[2,['receive','Cơn'],['show'],['repeat',A(4,V('Mức')),[C('Nhịp',1),['either',and(G(V('Nhịp'),2),L(V('Nhịp'),A(3,V('Mức')))),[S('Khoảng',.25)],[S('Khoảng',.7)]],['go',0,75],['wait',V('Khoảng')],['glide',.16,0,-65],C('Đã rơi',1),['push',V('Khoảng'),'Dãy'],['together','Giọt']]],['hide']],
[1,['receive','Giọt'],['say',J('Giọt ',V('Đã rơi'))],['effect','brightness',35]],
[1,['flag'],['effect','brightness',0]]
],
gestures:[T([H(3),H(0),D(5.8)],{Mức:4,Nhịp:8,'Đã rơi':8,Khoảng:.7,list:'0.7,0.7,0.25,0.25,0.25,0.25,0.7,0.7',Bận:0,thirdVisible:0}),T([H(0),D(5.2)],{Mức:2,Nhịp:6,'Đã rơi':6,list:'0.7,0.7,0.25,0.25,0.7,0.7',thirdVisible:0}),T([H(3),H(0),D(5.8),{waitVar:{Bận:0}},H(3),H(0),D(5.2),{waitVar:{Bận:0}}],{Mức:2,'Đã rơi':6,list:'0.7,0.7,0.25,0.25,0.7,0.7',Bận:0})],
bug:s=>bad(s,r=>r[0]==='set'&&r[1]==='Khoảng'&&r[2]===.25,S('Khoảng',.7)),criteria:['Chọn độ dài giai đoạn mưa dày','Chờ khoảng khác nhau và rơi đúng số giọt','Nhật ký thưa/dày/thưa, hết cơn ẩn giọt','Mưa không dày · khoảng luôn 0,7','Đổi khoảng của mưa dày thành 0,7.'],hint:'Mưa dài:Thêm mức 6 giọt dày và kiểm nhật ký.'
},
{
id:'S139',bg:'lop-hoc',positions:[[0,10],[-170,-125],[170,-125],[-105,55],[105,55]],sizes:[35,27,24,115,115],vars:['A','B','Ghép','i','Bận'],hiddenVars:['i','Bận'],varPositions:{A:[6,6],B:[125,6],Ghép:[250,6]},lists:{A1:[1,2,3],A2:[2,3,4],B1:[3,4,2],B2:[4,1,2],Trái:[],Phải:[],Dãy:[]},visibleLists:{Dãy:[155,225,165,110]},guide:'Chọn thẻ đoạn A hoặc B: mỗi đoạn là 3 số tượng trưng 3 tín hiệu màu. Bấm Bạn nhỏ: nếu số cuối A bằng số đầu B thì ghép thành 5 số (chỉ giữ một số nối), nếu khác báo không khớp. Không phát giai điệu.',
scripts:[
[1,['flag'],S('A',1),S('B',1),S('Ghép','Chờ'),S('Bận',0),['wipe','Dãy']],
[3,['flag'],['wear','Một']],[4,['flag'],['wear','Một']],
[3,['click'],['if',E(V('Bận'),0),[S('A',M(3,V('A'))),['nextCostume']]]],
[4,['click'],['if',E(V('Bận'),0),[S('B',M(3,V('B'))),['nextCostume']]]],
[1,['click'],['if',E(V('Bận'),0),[S('Bận',1),['wipe','Dãy'],['wipe','Trái'],['wipe','Phải'],S('i',1),['repeat',3,[['either',E(V('A'),1),[['push',I(V('i'),'A1'),'Trái']],[['push',I(V('i'),'A2'),'Trái']]],['either',E(V('B'),1),[['push',I(V('i'),'B1'),'Phải']],[['push',I(V('i'),'B2'),'Phải']]],C('i',1)]],['either',E(I(3,'Trái'),I(1,'Phải')),[S('Ghép','Khớp'),S('i',1),['repeat',3,[['push',I(V('i'),'Trái'),'Dãy'],C('i',1)]],S('i',2),['repeat',2,[['push',I(V('i'),'Phải'),'Dãy'],C('i',1)]],['send','Hiện']],[S('Ghép','Không khớp'),['together','Sai']]],S('Bận',0)]]],
[0,['receive','Hiện'],S('i',1),['repeat',5,[['effect','color',X(35,I(V('i'),'Dãy'))],['say',I(V('i'),'Dãy')],C('i',1),['wait',.2]]]],
[2,['receive','Sai'],['say','Đổi đoạn B hoặc A.']]
],
gestures:[T([H(1),D(2)],{A:1,B:1,Ghép:'Khớp',list:'1,2,3,4,2',say:'2'}),T([H(4),H(1),D(.5)],{A:1,B:2,Ghép:'Không khớp',list:''}),T([H(3),H(4),H(1),D(2)],{A:2,B:2,Ghép:'Khớp',list:'2,3,4,1,2'}),T([H(3),H(1),D(.5)],{A:2,B:1,Ghép:'Không khớp',list:''})],
bug:s=>bad(s,r=>r[0]==='set'&&r[1]==='i'&&r[2]===2,S('i',1)),criteria:['Chọn độc lập A/B','So đúng số cuối và số đầu','Ghép 5 số không lặp số nối hoặc báo khác','Lặp điểm nối · bắt đầu B tại 1','Đặt i=1 trước khi lấy hai phần tử B.'],hint:'Đoạn dài:Thử mỗi đoạn 4 số và chỉ bỏ một số nối.',printCompact:true
},
{
id:'S171',bg:'san-truong',positions:[[-100,-30],[-170,-125],[170,-125]],sizes:[12,27,75],layers:[4,2,2],pen:true,vars:['Lõm'],guide:'Bấm Thỏ đổi độ lõm 30 hoặc 60. Bấm Cờ để Bút vẽ đường biên từ (-100,-30) lên (-100,60), qua (100,60), lõm vào giữa tại (100−Lõm,15), ra (100,-30), trở về đầu. Thay nét cũ khi chọn lại.',
scripts:[
[1,['flag'],S('Lõm',30)],
[1,['click'],S('Lõm',M(90,V('Lõm')))],
[2,['click'],['send','Vẽ']],
[0,['flag'],['clear'],['up'],['go',-100,-30]],
[0,['receive','Vẽ'],['clear'],['up'],['go',-100,-30],['width',4],['penColor','#ce7651'],['down'],['go',-100,60],['go',100,60],['go',M(100,V('Lõm')),15],['go',100,-30],['go',-100,-30],['up']]
],
gestures:[T([H(2)],{Lõm:30,lines:5,penLength:598.1665382639,x:-100,y:-30}),T([H(1),H(2)],{Lõm:60,lines:5,penLength:640,x:-100,y:-30}),T([H(2),H(1),H(2),H(1),H(2)],{Lõm:30,lines:5,penLength:598.1665382639})],
bug:s=>bad(s,r=>r[0]==='go'&&Array.isArray(r[1])&&r[2]===15,['go',100,15]),criteria:['Chọn một trong hai độ lõm','Đi vòng biên và rẽ vào giữa cạnh phải','Khép nét chữ V, thay nét cũ','Mất đuôi V · không lõm','Thay x=100−Lõm bằng x=100.'],hint:'Cờ dài:Thay hai điểm trái bằng x=-140, giữ đuôi V.'
},
{
id:'S190',bg:'duong-pho',positions:[[-150,-55],[193,-125],[-100,-125],[0,-125],[100,-125]],sizes:[12,25,100,100,100],layers:[4,2,2,2,2],pen:true,vars:['i','Cao','Tổng'],hiddenVars:['i','Cao'],lists:{Dãy:[40,40,40]},visibleLists:{Dãy:[6,6,116,85]},varPositions:{Tổng:[145,6]},guide:'Bấm từng thẻ lô A/B/C để chọn cao 40,80,120, rồi Xe nhỏ vẽ lại. Bút đi dọc đường chân trời từ x=-150, mỗi lô rộng 100, đỉnh y=-55+Cao. Nối tiếp các đỉnh theo chiều cao mới và khép bằng đường đất chung.',
scripts:[
[1,['flag'],['wipe','Dãy'],['repeat',3,[['push',40,'Dãy']]],S('Tổng',0),['send','Vẽ']],
[2,['flag'],['wear','Một']],[3,['flag'],['wear','Một']],[4,['flag'],['wear','Một']],
[2,['click'],['nextCostume'],['replace',1,X(40,['costume','number']),'Dãy']],
[3,['click'],['nextCostume'],['replace',2,X(40,['costume','number']),'Dãy']],
[4,['click'],['nextCostume'],['replace',3,X(40,['costume','number']),'Dãy']],
[1,['click'],['send','Vẽ']],
[0,['receive','Vẽ'],['clear'],['up'],['go',-150,-55],['penColor','#195f86'],['width',4],['down'],S('i',1),S('Tổng',0),['repeat',3,[S('Cao',I(V('i'),'Dãy')),['sety',A(-55,V('Cao'))],['dx',100],C('Tổng',V('Cao')),C('i',1)]],['sety',-55],['x',-150],['up']]
],
gestures:[T([H(2),H(3),H(3),H(1)],{Tổng:240,list:'80,120,40',lines:8,penLength:840,thirdWear:2,fourthWear:3}),T([H(1)],{Tổng:120,list:'40,40,40',penLength:680}),T([H(4),H(4),H(1)],{Tổng:200,list:'40,40,120',penLength:840}),T([H(2),H(2),H(1),H(2),H(1)],{Tổng:120,list:'40,40,40',penLength:680})],
bug:s=>bad(s,r=>r[0]==='set'&&r[1]==='Cao',S('Cao',I(1,'Dãy'))),criteria:['Chọn chiều cao từng lô độc lập','Bút lấy đúng chiều cao theo chỉ số và nối các đỉnh','Đường đất liên tục, thay bản vẽ cũ','Mọi nhà bằng lô đầu · đọc sai chỉ số','Đổi chỉ số i thành 1.'],hint:'Lô thứ tư:Đổi chiều ngang còn 75 bước và thêm lô D.',printCompact:true
},
{
id:'S191',bg:'khu-vuon',positions:[[0,-80],[0,10],[-85,0],[120,-125],[0,-128]],sizes:[11,24,100,100,100],layers:[5,4,1,4,4],pen:true,vars:['Đã','i','X','Y','Khép'],hiddenVars:['i','X','Y'],lists:{Dãy:[],YY:[],Điểm:[]},varPositions:{Đã:[6,6],Khép:[145,6]},guide:'Bấm 3 điểm khác nhau trên vùng cánh trái (x<−10). Bút bắt đầu tại (0,−80), nối 3 điểm và lưu x/y. Bấm nút SOI: đi đến (0,80), đọc các điểm theo thứ tự ngược và đổi dấu x để vẽ cánh phải, rồi khép về (0,−80). Hoa xóa bản vẽ.',
scripts:[
[4,['flag'],['send','Xóa']],
[4,['click'],['send','Xóa']],
[0,['receive','Xóa'],['clear'],['up'],['go',0,-80],['penColor','#427a91'],['width',4],S('Đã',0),S('Khép',0),['wipe','Dãy'],['wipe','YY'],['wipe','Điểm']],
[2,['click'],['if',L(V('Đã'),3),[S('X',['round',['mx']]),S('Y',['round',['my']]),['if',and(L(V('X'),-10),not(['contains',J(J(V('X'),'/'),V('Y')),'Điểm'])),[['push',J(J(V('X'),'/'),V('Y')),'Điểm'],['push',V('X'),'Dãy'],['push',V('Y'),'YY'],C('Đã',1),['send','Đỉnh']]]]]],
[0,['receive','Đỉnh'],['down'],['go',V('X'),V('Y')],['up']],
[3,['click'],['if',and(E(V('Đã'),3),E(V('Khép'),0)),[S('Khép',1),['send','Soi']]]],
[0,['receive','Soi'],['down'],['go',0,80],S('i',3),['repeat',3,[['go',X(-1,I(V('i'),'Dãy')),I(V('i'),'YY')],C('i',-1)]],['go',0,-80],['up']]
],
gestures:[T([P(-70,-45,'Vùng cánh'),P(-70,-45,'Vùng cánh'),P(-140,5,'Vùng cánh'),P(-80,55,'Vùng cánh'),H(3)],{Đã:3,Khép:1,list:'-70,-140,-80',lines:8,maxX:140,x:0,y:-80}),T([P(-60,-40,'Vùng cánh'),P(-100,20,'Vùng cánh'),H(3)],{Đã:2,Khép:0,lines:2,x:-100,y:20}),T([P(-90,-45,'Vùng cánh'),P(-120,15,'Vùng cánh'),P(-40,50,'Vùng cánh'),H(3)],{Đã:3,Khép:1,lines:8,maxX:120,list:'-90,-120,-40',x:0,y:-80}),T([P(-90,-45,'Vùng cánh'),P(-120,15,'Vùng cánh'),H(4)],{Đã:0,Khép:0,lines:0,list:''})],
bug:s=>bad(s,r=>r[0]==='go'&&r[1]?.[0]==='×'&&r[1]?.[1]===-1,['go',I(V('i'),'Dãy'),I(V('i'),'YY')]),criteria:['Bấm 3 điểm trái và lưu x/y thật','Đọc điểm từ cuối về đầu, đổi dấu x','Hai cánh đối xứng và khép đường, xóa được','Hai cánh cùng bên · không đổi dấu x','Bỏ nhân -1 khi vẽ cánh phải.'],hint:'Cánh nhiều đỉnh:Thử 4 điểm và đọc ngược 4 lần.',printCompact:true
},
{
id:'S192',bg:'lop-hoc',positions:[[-60,60],[-185,-125],[185,-125],[0,0],[-65,-125],[65,-125]],sizes:[11,26,24,100,100,100],layers:[5,3,3,1,3,3],pen:true,vars:['Hàng','Cột','Ô','r','c'],hiddenVars:['r','c'],varPositions:{Hàng:[6,6],Cột:[145,6],Ô:[285,6]},guide:'Chọn 2/3/4 hàng và 2/3/4 cột bằng hai thẻ. Bấm Rô-bốt để Bút tô riêng giao: hàng từ trên xuống, cột từ trái sang. Đường viền hai dải có màu khác nhau, mỗi ô giao có một nét dày. Thẻ số xóa.',
scripts:[
[4,['flag'],S('Hàng',2),['wear','Một']],[5,['flag'],S('Cột',2),['wear','Một']],
[4,['click'],S('Hàng',A(2,mod(M(V('Hàng'),1),3))),['nextCostume']],
[5,['click'],S('Cột',A(2,mod(M(V('Cột'),1),3))),['nextCostume']],
[2,['flag'],['send','Xóa']],[2,['click'],['send','Xóa']],
[1,['click'],['send','Tô']],
[0,['receive','Xóa'],['clear'],['up'],['go',-60,60],S('Ô',0)],
[0,['receive','Tô'],['clear'],['up'],S('Ô',0),S('r',1),['penColor','#2c9d87'],['width',30],['repeat',V('Hàng'),[S('c',1),['repeat',V('Cột'),[['go',M(-64,X(-40,M(V('c'),1))),M(60,X(40,M(V('r'),1)))],['down'],['dx',8],['up'],C('Ô',1),C('c',1)]],C('r',1)]],['width',3],['penColor','#2771bd'],['go',-80,M(80,X(40,V('Hàng')))],['down'],['x',80],['up'],['penColor','#be7a2d'],['go',A(-80,X(40,V('Cột'))),80],['down'],['sety',-80],['up']]
],
gestures:[T([H(4),H(5),H(5),H(1),D(.7)],{Hàng:3,Cột:4,Ô:12,lines:14,penLength:416}),T([H(1),D(.7)],{Hàng:2,Cột:2,Ô:4,lines:6,penLength:352}),T([H(4),H(4),H(1),D(.7)],{Hàng:4,Cột:2,Ô:8,lines:10,penLength:384}),T([H(1),D(.7),H(2),D(.3)],{Ô:0,lines:0,penLength:0})],
bug:s=>{const p=findPath(s,r=>r[0]==='repeat'&&r[1]?.[1]==='Cột');return {path:p,kind:'variable',wrong:['repeat',V('Hàng'),p.reduce((a,i)=>a[i],s)[2]]}},criteria:['Chọn số hàng/cột độc lập','Lặp lồng, tô mỗi ô giao đúng một nét','Đếm số ô bằng tích và vẽ hai ranh giới','Tô vuông · lặp Cột theo Hàng','Thay số lần lặp trong bằng Hàng.'],hint:'Lưới 5×5:Thêm hàng và cột thứ năm, thử 3×5.',printCompact:true
},
{
id:'S198',bg:'san-truong',positions:[[-170,115],[-165,-125],[0,0],[10,-150],[165,-125]],sizes:[11,26,100,100,100],layers:[5,4,1,4,4],pen:true,vars:['Chế độ','Ô chọn','Hàng','Cột','GX','GY','Đã xây','Đã nối','Thiếu','i'],hiddenVars:['Hàng','Cột','GX','GY','i'],lists:{Dãy:[],Đường:[],Còn:[]},visibleLists:{Còn:[6,85,94,100]},varPositions:{'Chế độ':[6,6],'Ô chọn':[175,6],'Đã xây':[6,34],'Đã nối':[175,34],Thiếu:[315,34]},guide:'Bấm thẻ XÂY/NỐI đổi chế độ. Chạm ô trong lưới 3×3: Xây ô mới (không trùng), Nối chỉ khi đã xây và chưa nối. Đường đi từ cửa bên phải qua hành lang ô rồi xuống lối chung y=-120. Danh sách Còn cập nhật theo từng thao tác. Bấm Bạn nhỏ đọc số ô còn thiếu, thẻ Xóa làm mới.',
scripts:[
[3,['flag'],S('Chế độ','Xây'),['wear','Một'],['send','Xóa']],
[3,['click'],['nextCostume'],['either',E(V('Chế độ'),'Xây'),[S('Chế độ','Nối')],[S('Chế độ','Xây')]]],
[4,['click'],['send','Xóa']],
[0,['receive','Xóa'],['clear'],['up'],['wipe','Dãy'],['wipe','Đường'],['wipe','Còn'],S('Đã xây',0),S('Đã nối',0),S('Thiếu',0),S('Ô chọn',0),['go',-150,-120],['penColor','#687d89'],['width',4],['down'],['x',150],['up'],['go',-170,115]],
[1,['click'],['send','Cập nhật Còn'],['say',J('Thiếu: ',['length','Còn'])]],
[2,['click'],S('Cột',A(2,['round',['/', ['mx'],90]])),S('Hàng',M(2,['round',['/', ['my'],70]])),['if',G(V('Cột'),3),[S('Cột',3)]],['if',L(V('Hàng'),1),[S('Hàng',1)]],S('Ô chọn',A(X(3,M(V('Hàng'),1)),V('Cột'))),S('GX',X(90,M(V('Cột'),2))),S('GY',X(70,M(2,V('Hàng')))),['either',E(V('Chế độ'),'Xây'),[['if',not(['contains',V('Ô chọn'),'Dãy']),[['push',V('Ô chọn'),'Dãy'],C('Đã xây',1),C('Thiếu',1),['send','Nhà']]]],[['if',and(['contains',V('Ô chọn'),'Dãy'],not(['contains',V('Ô chọn'),'Đường'])),[['push',V('Ô chọn'),'Đường'],C('Đã nối',1),C('Thiếu',-1),['send','Lối']]]]],['send','Cập nhật Còn']],
[0,['receive','Nhà'],['up'],['go',M(V('GX'),20),M(V('GY'),20)],['penColor','#267c70'],['width',4],['down'],['dx',40],['dy',40],['dx',-40],['dy',-40],['up'],['go',-170,115]],
[0,['receive','Lối'],['up'],['go',A(V('GX'),20),V('GY')],['penColor','#d48d39'],['width',4],['down'],['dx',15],['sety',-120],['up'],['go',-170,115]],
[1,['receive','Cập nhật Còn'],['wipe','Còn'],S('i',1),['repeat',['length','Dãy'],[['if',not(['contains',I(V('i'),'Dãy'),'Đường']),[['push',I(V('i'),'Dãy'),'Còn']]],C('i',1)]]]
],
gestures:[T([P(-90,70,'Lưới khu'),P(0,0,'Lưới khu'),P(-90,70,'Lưới khu'),H(3),P(-90,70,'Lưới khu'),H(1)],{'Đã xây':2,'Đã nối':1,Thiếu:1,list:'1,5',roadList:'1',missingList:'5',lines:11,penLength:825,say:'Thiếu: 1'}),T([H(3),P(90,-70,'Lưới khu'),H(1)],{'Đã xây':0,'Đã nối':0,Thiếu:0,lines:1,penLength:300,roadList:'',say:'Thiếu: 0'}),T([P(90,-70,'Lưới khu'),H(3),P(90,-70,'Lưới khu'),P(90,-70,'Lưới khu')],{'Đã xây':1,'Đã nối':1,Thiếu:0,list:'9',roadList:'9',missingList:'',lines:7,penLength:525}),T([P(0,0,'Lưới khu'),P(90,70,'Lưới khu'),H(4)],{'Đã xây':0,'Đã nối':0,Thiếu:0,lines:1,list:'',roadList:''})],
bug:s=>{const p=findPath(s,r=>r[0]==='if'&&r[1]?.[0]==='not'&&r[1][1]?.[0]==='contains'&&r[1][1]?.[2]==='Dãy');return {path:p,kind:'condition',wrong:['if',E(1,1),p.reduce((a,i)=>a[i],s)[2]]}},criteria:['Chạm đúng ô, mã theo hàng/cột, chặn xây trùng','Chỉ nối ô đã xây, mỗi cổng một lối','Liệt kê thiếu đường; giữ đường chung và xóa được','Xây trùng · bỏ điều kiện danh sách','Thay điều kiện chưa có trong Dãy bằng luôn đúng.'],hint:'Lưới lớn:Thêm hàng và lối chung, cập nhật cách tính mã.',printCompact:true,printBreak:{5:8},printSplit:6
},{
id:'S221',bg:'lop-hoc',upright:false,positions:[[-100,15],[125,-60]],sizes:[48,36],vars:['Phút','Giờ','Dư'],guide:'Chạm Đồng hồ để chọn 65, 130 hoặc 195 phút. Bấm Rô-bốt: tách từng nhóm 60 phút, đếm giờ và giữ số phút còn lại; đồng hồ nghiêng theo số phút lẻ.',
scripts:[
[0,['flag'],S('Phút',65),S('Giờ',0),S('Dư',0),['dir',90]],
[0,['click'],C('Phút',65),['if',G(V('Phút'),195),[S('Phút',65)]],['say',J(V('Phút'),' phút')]],
[1,['click'],S('Giờ',0),S('Dư',V('Phút')),['repeat', ['math','floor',['/',V('Phút'),60]],[C('Giờ',1),C('Dư',-60)]],['say',J(J(V('Giờ'),' giờ '),J(V('Dư'),' phút'))],['send','Lẻ']],
[0,['receive','Lẻ'],['dir',X(6,V('Dư'))]]
],gestures:[T([H(0),H(1)],{Phút:130,Giờ:2,Dư:10,say:'2 giờ 10 phút',dir:60}),T([H(1)],{Phút:65,Giờ:1,Dư:5,dir:30}),T([H(0),H(0),H(1)],{Phút:195,Giờ:3,Dư:15,dir:90})],
bug:s=>bad(s,r=>r[0]==='add'&&r[1]==='Dư',C('Dư',-50)),criteria:['Chọn thời lượng khác nhau','Tách từng nhóm 60 và đếm giờ','Đọc giờ/phút dư đúng, đồng hồ đổi hướng theo phần dư','Sai phút dư · trừ 50','Thay −60 bằng −50.'],hint:'Giờ tròn:Thử 120 phút, phần dư phải bằng 0.'
},
{
id:'S222',bg:'khu-vuon',positions:[[-140,-45],[170,-125],[20,20]],sizes:[27,26,100],vars:['Ngày','Mật','Đếm'],hiddenVars:['Đếm'],lists:{Dãy:[]},visibleLists:{Dãy:[315,6,155,105]},guide:'Bấm Hoa chọn 2, 4 hoặc 6 ngày. Bạn nhỏ mở lượt; Ong bay ra hoa từng ngày làm việc, mỗi ngày được 3 giọt. Ngày thứ 3 nghỉ. Danh sách ghi tổng tích lũy sau từng ngày. Chờ hết lượt trước khi đổi số ngày.',
scripts:[
[2,['flag'],S('Ngày',2),['wear','Một']],[2,['click'],S('Ngày',A(2,mod(V('Ngày'),6))),['nextCostume']],
[1,['click'],['send','Mật']],
[0,['receive','Mật'],S('Mật',0),S('Đếm',0),['wipe','Dãy'],['repeat',V('Ngày'),[C('Đếm',1),['if',not(E(V('Đếm'),3)),[['glide',.2,20,-15],C('Mật',3),['glide',.2,-140,-45]]],['push',V('Mật'),'Dãy']]],['say',J('Mật: ',V('Mật'))]]
],gestures:[T([H(2),H(1),D(2.1)],{Ngày:4,Mật:9,list:'3,6,6,9',x:-140}),T([H(1),D(1.3)],{Ngày:2,Mật:6,list:'3,6'}),T([H(2),H(2),H(1),D(3.1)],{Ngày:6,Mật:15,list:'3,6,6,9,12,15'})],
bug:s=>{const p=findPath(s,r=>r[0]==='if'&&r[1]?.[0]==='not');return {path:p,kind:'condition',wrong:['if',E(1,1),p.reduce((a,i)=>a[i],s)[2]]}},criteria:['Chọn số ngày','Cộng đúng 3 mỗi ngày làm, bỏ ngày nghỉ','Ghi tổng mỗi ngày, bắt đầu lại từ 0','Sai ngày nghỉ · thu cả ngày 3','Bỏ điều kiện ngày nghỉ.'],hint:'Thêm lịch nghỉ:Cho Ong nghỉ cả ngày thứ 5.'
},
{
id:'S228',bg:'khu-vuon',positions:[[-80,-20],[170,-125],[100,55]],sizes:[43,27,100],vars:['Quả','Đầy','Lẻ','Giỏ','Còn'],hiddenVars:['Còn'],lists:{Dãy:[]},visibleLists:{Dãy:[6,170,130,140]},guide:'Chọn thẻ 8, 10 hoặc 13 quả. Mỗi giỏ chứa tối đa 5 quả. Bấm Bạn nhỏ để Giỏ sao đóng từng mẻ 5, nếu còn lẻ thì thêm một giỏ nhỏ. Danh sách ghi số quả từng giỏ. Chờ hết lượt trước khi đổi số quả.',
scripts:[
[2,['flag'],S('Quả',8),['wear','Một']],[2,['click'],['nextCostume'],['either',E(['costume','number'],1),[S('Quả',8)],[['either',E(['costume','number'],2),[S('Quả',10)],[S('Quả',13)]]]]],
[1,['click'],['send','Đóng']],
[0,['receive','Đóng'],S('Còn',V('Quả')),S('Đầy',0),S('Giỏ',0),['wipe','Dãy'],['until',L(V('Còn'),5),[C('Còn',-5),C('Đầy',1),C('Giỏ',1),['push',5,'Dãy'],['go',-80,-20],['glide',.35,20,-20]]],S('Lẻ',V('Còn')),['if',G(V('Lẻ'),0),[C('Giỏ',1),['push',V('Lẻ'),'Dãy'],['go',-80,-20],['glide',.35,20,-20]]],['say',J('Ít nhất ',V('Giỏ'))]]
],gestures:[T([H(1),D(1.5)],{Quả:8,Đầy:1,Lẻ:3,Giỏ:2,list:'5,3',x:20}),T([H(2),H(1),D(1.5)],{Quả:10,Đầy:2,Lẻ:0,Giỏ:2,list:'5,5'}),T([H(2),H(2),H(1),D(2)],{Quả:13,Đầy:2,Lẻ:3,Giỏ:3,list:'5,5,3'})],
bug:s=>{const p=findPath(s,r=>r[0]==='if'&&r[1]?.[1]?.[1]==='Lẻ');return {path:p,kind:'condition',wrong:['if',E(V('Lẻ'),0),p.reduce((a,i)=>a[i],s)[2]]}},criteria:['Chọn số quả','Đóng từng giỏ 5 và giữ phần dư','Chỉ thêm giỏ khi có phần dư; tối thiểu','Thiếu giỏ lẻ · kiểm tra ngược','Đổi Lẻ > 0 thành Lẻ = 0.'],hint:'Giỏ 4:Thử sức chứa 4 và so kết quả.',printCompact:true
},
{
id:'S229',bg:'duong-pho',positions:[[-150,45],[-150,-75],[175,-70]],sizes:[34,26,64],layers:[2,4,1],vars:['Đi','Đến','Dư','Bước'],hiddenVars:['Bước'],guide:'Bấm Đồng hồ để chọn khởi hành 7:00, 7:10 hoặc 7:20. Bấm Bạn nhỏ: đi hết 15 phút, dừng tại trường thêm 5 phút thay đồ. So với giờ vào lớp 7:30, báo phút dư hoặc muộn.',
scripts:[
[0,['flag'],S('Đi',0),S('Đến',0),S('Dư',0)],[0,['click'],S('Đi',mod(A(V('Đi'),10),30)),['say',J('7 giờ + ',V('Đi'))]],
[1,['click'],['go',-150,-75],S('Đến',V('Đi')),['repeat',3,[['glide',.35,A(['pos'],85),-75],C('Đến',5)]],['wait',.4],C('Đến',5),S('Dư',M(30,V('Đến'))),['either',L(V('Dư'),0),[['say',J('Muộn ',abs(V('Dư')))]],[['say',J('Dư ',V('Dư'))]]],['send','Báo']],
[2,['receive','Báo'],['either',L(V('Dư'),0),[['effect','color',60]],[['effect','color',0]]]],
[1,['flag'],['go',-150,-75]]
],gestures:[T([H(0),H(0),H(1),D(2.3)],{Đi:20,Đến:40,Dư:-10,other:105,say:'Muộn 10'}),T([H(1),D(2.3)],{Đi:0,Đến:20,Dư:10,say:'Dư 10'}),T([H(0),H(1),D(2.3)],{Đi:10,Đến:30,Dư:0,say:'Dư 0'})],
bug:s=>({path:[2,6],kind:'variable',wrong:C('Đến',0)}),criteria:['Chọn thời điểm đi','Cộng từng chặng đường và thêm thời gian chuẩn bị','Báo đúng đến sớm, kịp hoặc muộn','Quên thay đồ · thiếu 5 phút','Bỏ cộng 5 phút sau vòng lặp.'],hint:'Đi xa:Thử mỗi chặng 10 phút và so giờ đến.'
},
{
id:'S250',bg:'lop-hoc',positions:[[-130,-105],[175,-125],[-130,0],[0,0],[130,0],[0,-92]],sizes:[30,28,100,100,100,100],vars:['Mẫu chọn','Cộng?','Nhân?','Chênh','Tỉ số','i','Kết luận','Tiếp'],hiddenVars:['i','Chênh','Tỉ số'],lists:{A:[2,5,8,11],B:[2,4,8,16],C:[3,6,10,18],Dãy:[]},visibleLists:{Dãy:[6,6,120,138]},varPositions:{'Mẫu chọn':[150,6],'Cộng?':[150,34],'Nhân?':[255,34],'Kết luận':[150,62],Tiếp:[330,6]},guide:'Chọn một trong ba bảng A/B/C. Rô-bốt chép dãy, kiểm hiệu và tỉ số của mọi cặp liền nhau. Nếu toàn bộ hiệu giống nhau, dự đoán cộng; nếu toàn bộ tỉ số giống nhau, dự đoán nhân. Nếu không, yêu cầu thêm số. Thẻ số đọc dự đoán.',
scripts:[
[0,['flag'],S('Mẫu chọn',1),['wipe','Dãy'],S('Kết luận','Chờ'),S('Tiếp','?')],
[2,['click'],S('Mẫu chọn',1)],[3,['click'],S('Mẫu chọn',2)],[4,['click'],S('Mẫu chọn',3)],
[0,['click'],['wipe','Dãy'],S('i',1),['repeat',4,[['either',E(V('Mẫu chọn'),1),[['push',I(V('i'),'A'),'Dãy']],[['either',E(V('Mẫu chọn'),2),[['push',I(V('i'),'B'),'Dãy']],[['push',I(V('i'),'C'),'Dãy']]]]],C('i',1)]],S('Chênh',M(I(2,'Dãy'),I(1,'Dãy'))),S('Tỉ số',['/',I(2,'Dãy'),I(1,'Dãy')]),S('Cộng?',1),S('Nhân?',1),S('i',1),['repeat',3,[['if',not(E(M(I(A(V('i'),1),'Dãy'),I(V('i'),'Dãy')),V('Chênh'))),[S('Cộng?',0)]],['if',not(E(I(A(V('i'),1),'Dãy'),X(V('Tỉ số'),I(V('i'),'Dãy')))),[S('Nhân?',0)]],C('i',1)]],['either',E(V('Cộng?'),1),[S('Kết luận','Cộng'),S('Tiếp',A(I(4,'Dãy'),V('Chênh')))],[['either',E(V('Nhân?'),1),[S('Kết luận','Nhân'),S('Tiếp',X(I(4,'Dãy'),V('Tỉ số')))],[S('Kết luận','Chưa rõ'),S('Tiếp','?')]]]],['say',V('Kết luận')]],
[1,['click'],['say',J('Số tiếp: ',V('Tiếp'))]],[5,['click'],['say','Kiểm hết ba cặp!']]
],gestures:[T([H(4),H(0),H(1)],{'Mẫu chọn':3,'Cộng?':0,'Nhân?':0,'Kết luận':'Chưa rõ',Tiếp:'?',list:'3,6,10,18',say:'Số tiếp: ?'}),T([H(2),H(0),H(1)],{'Cộng?':1,'Nhân?':0,'Kết luận':'Cộng',Tiếp:14,list:'2,5,8,11'}),T([H(3),H(0),H(1)],{'Cộng?':0,'Nhân?':1,'Kết luận':'Nhân',Tiếp:32,list:'2,4,8,16'})],
bug:s=>{const p=findPath(s,r=>r[0]==='repeat'&&r[1]===3);return {path:p,kind:'variable',wrong:['repeat',0,p.reduce((a,i)=>a[i],s)[2]]}},criteria:['Chọn và chép dãy đúng','Kiểm hiệu/tỉ số của tất cả ba cặp','Chỉ dự đoán quy luật nhất quán, không tự đoán dãy khác','Kết luận vội · không duyệt mọi cặp','Đặt lặp kiểm cặp thành 0.'],hint:'Dãy giảm:Thêm dãy 20,16,12,8 và kiểm số tiếp.',printCompact:true
},
{
id:'S264',bg:'ao-sen',positions:[[0,-30],[175,-125],[-55,0]],sizes:[23,25,100],layers:[4,3,1],vars:[],guide:'Giữ và kéo Ếch theo chiều ngang. Ếch theo chuột, nếu vượt mép phải x=120 thì lùi về đúng mép. Bờ trái là mép sân khấu. Cá nhắc mép hồ. Cờ xanh đưa Ếch về giữa.',
scripts:[
[0,['flag'],['go',0,-30]],
[0,['click'],['until',not(['pressed']),[['x',['mx']],['if',G(['pos'],120),[['x',120]]]]]],
[1,['click'],['say','Mép phải 120']]
],gestures:[T([drag(0,[0,-30],[200,-30]),D(.5)],{x:120,y:-30}),T([drag(0,[0,-30],[-100,-30]),D(.5)],{x:-100,y:-30}),T([drag(0,[0,-30],[50,-30]),D(.5),H(1)],{x:50,y:-30,say:'Mép phải 120'})],
bug:s=>bad(s,r=>r[0]==='x'&&r[1]===120,['x',200]),criteria:['Giữ/kéo theo chiều ngang','Theo chuột và lùi phần vượt mép','Ếch không vượt bờ phải, cờ xanh đặt lại','Vượt bờ · bỏ bước lùi','Thay vị trí mép 120 bằng 200.'],hint:'Hồ hẹp:Đổi giới hạn 120 thành 80.'
},
{
id:'S265',bg:'san-truong',positions:[[-175,-125],[175,-125],[-120,5]],sizes:[26,26,85],vars:['Bước'],guide:'Bấm Bạn nhỏ chọn bước đầu 64, Thỏ chọn 32. Bấm Bóng để lăn từ x=-120. Mỗi lần đi Bước rồi giảm một nửa, dừng khi Bước dưới 1. Chọn lại trước lượt mới.',
scripts:[
[0,['flag'],S('Bước',64)],[0,['click'],S('Bước',64)],[1,['click'],S('Bước',32)],
[2,['click'],['go',-120,5],['until',L(V('Bước'),1),[['dx',V('Bước')],S('Bước',['/',V('Bước'),2]),['wait',.16]]]]
],gestures:[T([H(2),D(2)],{Bước:.5,thirdX:7}),T([H(1),H(2),D(2)],{Bước:.5,thirdX:-57}),T([H(1),H(2),D(2),H(0),H(2),D(2)],{Bước:.5,thirdX:7})],
bug:s=>bad(s,r=>r[0]==='set'&&r[1]==='Bước'&&r[2]?.[0]==='/',S('Bước',['/',V('Bước'),4])),criteria:['Bấm bóng bắt đầu ở điểm cố định','Mỗi lần dịch thật, giảm bước một nửa','Dừng khi bước dưới 1, chọn lại được','Lăn quá ngắn · chia 4','Thay chia 2 bằng chia 4.'],hint:'Giảm chậm:Thử nhân 0,75 và so quãng đường.'
}
,{
id:'S291',bg:'khu-vuon',positions:[[-175,-125],[175,-125],[0,75],[-125,-20],[0,-20],[125,-20]],sizes:[26,26,55,100,100,100],vars:['Chọn','Vòi','i','Khô','Mức','Tổng','Bận'],hiddenVars:['i','Khô','Mức','Bận'],lists:{Mức:[0,2,1],Dãy:[],XX:[-125,0,125]},visibleLists:{Mức:[6,6,110,110],Dãy:[330,6,140,105]},varPositions:{Chọn:[135,6],Vòi:[135,34],Tổng:[135,62]},guide:'Ba luống A/B/C bắt đầu với mức nước 0/2/1. Chạm thẻ chọn luống tưới đầu, bấm Ong. Mỗi lần tưới tăng 1; sau đó chuyển vòi tới luống khô nhất (nếu bằng nhau chọn từ trái). Dừng khi cả ba đạt ít nhất 4. Mầm cây đặt lại.',
scripts:[
[0,['flag'],['send','Mới']],
[0,['click'],['if',E(V('Bận'),0),[['send','Mới']]]],
[2,['receive','Mới'],S('Chọn',1),S('Vòi',1),S('Bận',0),S('Tổng',3),['wipe','Mức'],['push',0,'Mức'],['push',2,'Mức'],['push',1,'Mức'],['wipe','Dãy']],
[3,['click'],['if',E(V('Bận'),0),[S('Chọn',1)]]],[4,['click'],['if',E(V('Bận'),0),[S('Chọn',2)]]],[5,['click'],['if',E(V('Bận'),0),[S('Chọn',3)]]],
[1,['click'],['if',E(V('Bận'),0),[S('Bận',1),['send','Tưới'],S('Bận',0)]]],
[2,['receive','Tưới'],S('Vòi',V('Chọn')),['until',or(G(V('Tổng'),15),and(G(I(1,'Mức'),3),and(G(I(2,'Mức'),3),G(I(3,'Mức'),3)))),[['go',I(V('Vòi'),'XX'),75],['glide',.18,I(V('Vòi'),'XX'),25],['replace',V('Vòi'),A(I(V('Vòi'),'Mức'),1),'Mức'],C('Tổng',1),['push',V('Vòi'),'Dãy'],S('Khô',1),S('i',2),['repeat',2,[['if',L(I(V('i'),'Mức'),I(V('Khô'),'Mức')),[S('Khô',V('i'))]],C('i',1)]],S('Vòi',V('Khô'))]],['go',0,75],['either',E(V('Tổng'),12),[['say','Đủ ẩm']],[['say','Kiểm lại luống']]]]
],gestures:[T([H(4),H(1),D(4.5)],{Chọn:2,Tổng:12,Bận:0,list:'2,1,1,3,1,3,1,2,3',thirdX:0,thirdY:75,say:'Đủ ẩm'}),T([H(1),D(4.5)],{Chọn:1,Tổng:12,list:'1,1,3,1,2,3,1,2,3'}),T([H(5),H(1),D(4.5)],{Chọn:3,Tổng:12,list:'3,1,1,1,2,3,1,2,3'})],
bug:s=>bad(s,r=>r[0]==='<'&&r[1]?.[0]==='item',G(I(V('i'),'Mức'),I(V('Khô'),'Mức')),'condition'),criteria:['Chọn luống đầu','Vòi đi thật từng luống, tìm mức thấp nhất bằng vòng lặp','Dừng khi cả ba đủ ẩm; nhật ký khớp luống','Tưới luống ướt nhất · so ngược','Đổi so nhỏ hơn thành lớn hơn.'],hint:'Luống thứ tư:Thêm mức ban đầu và mở vòng tìm min.',printCompact:true
},
{
id:'S292',bg:'duong-pho',positions:[[-185,-45],[-10,-125],[32,-25],[75,-125]],sizes:[25,26,100,100],layers:[3,4,1,4],vars:['Xin','Đã qua','Tốc','Bận','Đợi','A','B'],hiddenVars:['Bận','A','B'],guide:'Bấm Bạn nhỏ và thẻ “Bạn 2” để xin qua (tối đa hai người). Bấm Xe: đến điểm −70 thì dừng nếu có người đang chờ; từng bạn qua từ dưới lên trên, xe chỉ tăng tốc khi cả hai qua hết. Bấm Xe lần nữa mở lượt mới.',
scripts:[
[0,['flag'],S('Xin',0),S('Đã qua',0),S('Tốc',0),S('Bận',0),S('Đợi',0),S('A',0),S('B',0),['go',-185,-45]],
[1,['click'],['if',and(E(V('Bận'),0),E(V('A'),0)),[C('Xin',1),S('A',1)]]],
[3,['click'],['if',and(E(V('Bận'),0),E(V('B'),0)),[C('Xin',1),S('B',1)]]],
[0,['click'],['if',E(V('Bận'),0),[S('Bận',1),S('Đã qua',0),S('Đợi',0),['go',-185,-45],['send','Về'],S('Tốc',5),['glide',.7,-70,-45],['if',G(V('Xin'),0),[S('Tốc',0),S('Đợi',1),['if',E(V('A'),1),[['send','Qua']]],['if',E(V('B'),1),[['send','Qua nữa']]],S('Đợi',0)]],S('Tốc',10),['glide',.7,175,-45],S('Tốc',0),S('Bận',0)]]],
[1,['receive','Về'],['go',-10,-125]],[3,['receive','Về'],['go',75,-125]],
[1,['receive','Qua'],['glide',1,-10,70],C('Xin',-1),C('Đã qua',1),S('A',0)],
[3,['receive','Qua nữa'],['glide',1,75,70],C('Xin',-1),C('Đã qua',1),S('B',0)],
[1,['flag'],['go',-10,-125]],[3,['flag'],['go',75,-125]]
],gestures:[T([H(1),H(3),H(0),{waitVar:{Đợi:1}},D(.65)],{Xin:2,'Đã qua':0,Tốc:0,x:-70,Bận:1,fourthY:-125}),T([H(1),H(3),H(0),D(4.5)],{Xin:0,'Đã qua':2,Tốc:0,x:175,otherY:70,fourthY:70,Bận:0}),T([H(3),H(3),H(0),D(3.2)],{Xin:0,'Đã qua':1,x:175,otherY:-125,fourthY:70}),T([H(0),D(2)],{Xin:0,'Đã qua':0,x:175,otherY:-125})],
bug:s=>bad(s,r=>r[0]==='send'&&r[1]==='Qua',['together','Qua']),criteria:['Đăng ký một hoặc hai người','Xe dừng tại vạch, từng bạn băng qua','Xe chỉ rời vạch khi hàng chờ về 0','Hai bạn qua cùng lúc · không chờ bạn thứ nhất','Đổi phát tin và đợi Qua thành phát tin không đợi.'],hint:'Ba người:Thêm người thứ ba và đếm trước khi cho xe đi.',printCompact:true
},
{
id:'S300',bg:'duong-pho',positions:[[-170,60],[175,0],[-120,-125],[0,-125],[120,-125]],sizes:[24,32,100,100,100],vars:['A','B','Vòng','Chọn','Xanh','Đợi A','Đợi B','Lâu nhất','Đã qua','Bận','i','Đặt A','Đặt B'],hiddenVars:['i','Bận','Đặt A','Đặt B'],lists:{Dãy:[]},visibleLists:{Dãy:[6,6,128,95]},varPositions:{A:[150,6],B:[255,6],Vòng:[150,35],Chọn:[255,35],Xanh:[150,64],'Lâu nhất':[255,64],'Đợi A':[150,92],'Đợi B':[255,92],'Đã qua':[150,120]},guide:'Chọn hàng A/B độc lập 1,4,7 xe bằng hai thẻ. Bấm Chạy: ba vòng đèn, mỗi vòng phục vụ hàng đông hơn, trừ khi hàng kia đã đợi 2 vòng. Đèn xanh 1–3 nhịp, mỗi nhịp một xe qua, không trừ âm. Ghi hàng phục vụ và số vòng đợi lâu nhất.',
scripts:(()=>{const stacks=[
[1,['flag'],S('A',1),S('B',1),S('Đặt A',1),S('Đặt B',1),S('Bận',0),S('Vòng',0),S('Đã qua',0),S('Lâu nhất',0),['wipe','Dãy']],
[2,['flag'],['wear','Một']],[3,['flag'],['wear','Một']],
[2,['click'],['if',E(V('Bận'),0),[['nextCostume'],S('Đặt A',M(X(3,['costume','number']),2)),S('A',V('Đặt A'))]]],
[3,['click'],['if',E(V('Bận'),0),[['nextCostume'],S('Đặt B',M(X(3,['costume','number']),2)),S('B',V('Đặt B'))]]],
[4,['click'],['if',E(V('Bận'),0),[S('Bận',1),S('A',V('Đặt A')),S('B',V('Đặt B')),S('Vòng',0),S('Đợi A',0),S('Đợi B',0),S('Lâu nhất',0),S('Đã qua',0),['wipe','Dãy'],['repeat',3,[C('Vòng',1),S('Chọn','-'),S('Xanh',0),['either',and(G(V('A'),0),or(E(V('B'),0),or(and(G(V('Đợi A'),1),L(V('Đợi B'),2)),and(L(V('Đợi B'),2),not(L(V('A'),V('B'))))))),[S('Chọn','A'),S('Xanh',V('A'))],[['if',G(V('B'),0),[S('Chọn','B'),S('Xanh',V('B'))]]]],['if',G(V('Xanh'),3),[S('Xanh',3)]],['if',G(V('Xanh'),0),[['send','Xanh'],['repeat',V('Xanh'),[['send','Xe qua'],C('Đã qua',1),['either',E(V('Chọn'),'A'),[C('A',-1)],[C('B',-1)]]]],['send','Đỏ']]],['push',J(J(V('Chọn'),':'),V('Xanh')),'Dãy'],['either',or(E(V('Chọn'),'A'),E(V('A'),0)),[S('Đợi A',0)],[C('Đợi A',1)]],['either',or(E(V('Chọn'),'B'),E(V('B'),0)),[S('Đợi B',0)],[C('Đợi B',1)]],['if',G(V('Đợi A'),V('Lâu nhất')),[S('Lâu nhất',V('Đợi A'))]],['if',G(V('Đợi B'),V('Lâu nhất')),[S('Lâu nhất',V('Đợi B'))]]]],S('Bận',0),['say',J('Đợi lâu nhất ',V('Lâu nhất'))]]]],
[0,['receive','Xe qua'],['either',E(V('Chọn'),'A'),[['go',-175,55],['glide',.23,120,55]],[['go',-175,-30],['glide',.23,120,-30]]]],
[1,['receive','Xanh'],['effect','color',45]],[1,['receive','Đỏ'],['effect','color',0]]
 ];const loop=stacks[5][2][2].find(r=>r[0]==='repeat');const round=loop[2];loop[2]=[['send','Vòng mới']];return [stacks[0],stacks[6],stacks[5],[4,['receive','Vòng mới'],...round],...stacks.slice(1,5),...stacks.slice(7)];})(),gestures:[T([H(2),H(2),H(4),D(5)],{A:1,B:0,Vòng:3,'Đã qua':7,'Lâu nhất':2,list:'A:3,A:3,B:1',Bận:0}),T([H(3),H(3),H(4),D(5)],{A:0,B:1,Vòng:3,'Đã qua':7,'Lâu nhất':2,list:'B:3,B:3,A:1'}),T([H(4),D(3)],{A:0,B:0,Vòng:3,'Đã qua':2,'Lâu nhất':1,list:'A:1,B:1,-:0'})],
bug:s=>bad(s,r=>r[0]==='set'&&r[1]==='Xanh'&&r[2]===3,S('Xanh',4)),criteria:['Chọn hai hàng riêng','Ba vòng phân luồng theo đông và đợi lâu, xanh tối đa 3','Xe qua từng nhịp, hàng không âm, ghi đợi lâu nhất','Xanh quá dài','Gán 4 thay vì 3.'],hint:'Hàng ba:Thêm hàng, giới hạn đợi 2 vòng.',printCompact:true,printBreak:{3:6},printSplit:4
}
,{
id:'S318',bg:'lop-hoc',positions:[[-155,-60],[150,-105],[0,20]],sizes:[30,28,100],vars:['Gợi ý'],guide:'Cú chọn gợi ý 1 Cây hoặc 2 Cá (xem biến Gợi ý); bìa 3 Sao là bìa nhiễu. Chạm Sách đổi bìa; bấm Bạn nhỏ để kiểm tra bìa đúng đề tài. Ba bìa có số và hình khác nhau.',
scripts:[
[0,['flag'],S('Gợi ý',1)],
[0,['click'],S('Gợi ý',M(3,V('Gợi ý')))],
[2,['flag'],['wear','Một']],
[2,['click'],['nextCostume']],
[1,['click'],['either',E(V('Gợi ý'),['ofX','costume #','Sách bìa']),[['say','Đúng bìa!']],[['say','Chưa khớp']]]]
],
gestures:[T([H(0),H(2),H(1)],{'Gợi ý':2,thirdWear:2,say:'Đúng bìa!'}),T([H(0),H(1)],{'Gợi ý':2,thirdWear:1,say:'Chưa khớp'}),T([H(2),H(2),H(1)],{'Gợi ý':1,thirdWear:3,say:'Chưa khớp'})],
bug:s=>bad(s,r=>r[0]==='='&&r[1]?.[1]==='Gợi ý',E(V('Gợi ý'),1),'condition'),criteria:['Đổi được gợi ý','Đổi bìa theo hình và số','So đúng cả hai, báo đúng hoặc chưa khớp','Chỉ kiểm bìa 1','So Gợi ý với 1 thay cho Bìa.'],hint:'Thêm bìa:Thử gợi ý Mặt trời và bìa thứ tư.'
},
{
id:'S319',bg:'ao-sen',positions:[[-140,-50],[180,-125],[15,-50]],sizes:[25,25,100],layers:[4,3,1],vars:['Lối'],guide:'Bấm Lá chọn xanh hoặc úa. Bấm Ếch để nhảy: lá xanh là lối an toàn tới bờ phải, lá úa không cho qua và Ếch ở bờ trái. Cờ xanh mở lại.',
scripts:[
[2,['flag'],S('Lối',1),['wear','Một']],
[2,['click'],S('Lối',M(3,V('Lối'))),['nextCostume']],
[0,['flag'],['go',-140,-50]],
[0,['click'],['either',E(V('Lối'),1),[['glide',.5,140,-50]],[['say','Không an toàn!']]]]
],gestures:[T([H(0),D(.8)],{Lối:1,x:140,y:-50}),T([H(2),H(0),D(.8)],{Lối:2,x:-140,say:'Không an toàn!'}),T([H(2),H(2),H(0),D(.8)],{Lối:1,x:140,thirdWear:1})],
bug:s=>bad(s,r=>r[0]==='='&&r[1]?.[1]==='Lối',E(V('Lối'),2),'condition'),criteria:['Chọn lá xanh hoặc lá úa','Chỉ nhảy nếu lối an toàn','Lá úa không cho qua bờ, chọn lại được','Chọn ngược lá úa','Đổi điều kiện Lối=1 thành Lối=2.'],hint:'Hai bờ:Thêm thử một lá xanh nữa.'
},
{
id:'S320',bg:'khu-vuon',positions:[[-130,-110],[160,-110],[0,30],[135,70]],sizes:[33,26,80,100],vars:[],guide:'Kéo miệng giỏ (hình ngang ở giữa); độ rộng theo |x chuột|. Quả mẫu rộng 60. Bạn nhỏ kiểm tra rồi báo vừa hoặc chưa: 60 đến 119 vừa một quả, dưới 60 quá hẹp, từ 120 lọt hai quả. Kéo lại để thử cỡ khác.',
scripts:[
[2,['click'],['until',not(['pressed']),[['size',abs(['mx'])]]]],
[1,['click'],['either',L(abs(M(['ofX','size','Miệng giỏ'],89.5)),30),[['say','Vừa một quả']],[['say','Chưa vừa']]]]
],gestures:[T([drag(2,[0,30],[90,30]),D(.3),H(1)],{thirdSize:90,say:'Vừa một quả'}),T([drag(2,[0,30],[40,30]),D(.3),H(1)],{thirdSize:40,say:'Chưa vừa'}),T([drag(2,[0,30],[140,30]),D(.3),H(1)],{thirdSize:140,say:'Chưa vừa'})],
bug:s=>bad(s,r=>r[0]==='<'&&r[2]===30,L(abs(M(['ofX','size','Miệng giỏ'],89.5)),0),'condition'),criteria:['Kéo để thay đổi độ rộng thật','So độ rộng với một và hai quả','Chỉ khoảng 60–119 báo vừa','Giới hạn quá hẹp','Đổi sai lệch cho phép 30 thành 0.'],hint:'Quả to:Thử quả rộng 70.'
},
{
id:'S349',bg:'bien-dao',positions:[[-80,-100],[202,-65],[-125,-150],[0,-150],[125,-150],[-50,30],[0,135]],sizes:[23,21,100,100,100,44,100],layers:[5,3,2,2,2,1,1],vars:['Góc','Vùng','Gió','Đích','Sai lệch','Bận','Xoáy','NX','NY'],hiddenVars:['Bận','NX','NY'],lists:{Dãy:[],Gió:[20,-40,30]},visibleLists:{Dãy:[6,6,105,112]},varPositions:{Góc:[337,6],Vùng:[337,34],Gió:[337,62],Đích:[320,90],'Sai lệch':[320,118],Xoáy:[337,146]},guide:'Bấm trái/thẳng/phải chọn hiệu ứng lái −30/0/+30 theo x. Bấm thuyền đi đúng một vùng, cộng gió 20/−40/30; vùng 2 nếu x từ −65 đến −35 gặp xoáy. Ba chặng x/y thật; cập bến x=0, ghi độ lệch. Cá đặt lại.',
scripts:[
[1,['flag'],['send','Mới']],[1,['click'],['if',E(V('Bận'),0),[['send','Mới']]]],
[0,['receive','Mới'],['go',-80,-100],['effect','color',0],S('Góc',0),S('Vùng',0),S('Gió',20),S('Đích','Chờ'),S('Sai lệch',0),S('Xoáy',0),S('Bận',0),['wipe','Dãy']],
[2,['click'],['if',E(V('Bận'),0),[S('Góc',-30)]]],[3,['click'],['if',E(V('Bận'),0),[S('Góc',0)]]],[4,['click'],['if',E(V('Bận'),0),[S('Góc',30)]]],
[0,['click'],['if',and(E(V('Bận'),0),and(L(V('Vùng'),3),E(V('Xoáy'),0))),[S('Bận',1),C('Vùng',1),S('Gió',I(V('Vùng'),'Gió')),S('NX',A(['pos'],A(V('Gió'),V('Góc')))),S('NY',A(-100,X(V('Vùng'),65))),['glide',.4,V('NX'),V('NY')],['push',V('NX'),'Dãy'],['either',and(E(V('Vùng'),2),and(G(V('NX'),-66),L(V('NX'),-34))),[S('Xoáy',1),S('Đích','Xoáy'),['effect','color',65],['say','Gặp xoáy!']],[['if',E(V('Vùng'),3),[S('Sai lệch',abs(V('NX'))),['either',L(V('Sai lệch'),21),[S('Đích','Gần bến'),['send','Cờ']],[S('Đích','Xa bến')]],['say',J('Lệch ',V('Sai lệch'))]]]]],S('Bận',0)]]],
[6,['receive','Cờ'],['effect','brightness',35]],[6,['receive','Mới'],['effect','brightness',0]]
],gestures:[T([H(4),H(0),D(.7),H(3),H(0),D(.7),H(4),H(0),D(.7)],{Vùng:3,Đích:'Gần bến','Sai lệch':10,Xoáy:0,list:'-30,-70,-10',x:-10,y:95,Bận:0}),T([H(0),D(.7),H(0),D(.7),H(0),D(.7)],{Vùng:3,Đích:'Xa bến','Sai lệch':70,list:'-60,-100,-70',x:-70,y:95}),T([H(4),H(0),D(.7),H(0),D(.7),H(0),D(.5)],{Vùng:2,Đích:'Xoáy',Xoáy:1,list:'-30,-40',x:-40,y:30}),T([H(4),H(0),D(.7),H(1)],{Vùng:0,Đích:'Chờ',list:'',x:-80,y:-100})],
bug:s=>bad(s,r=>r[0]==='set'&&r[1]==='NX',S('NX',A(['pos'],V('Góc')))),criteria:['Chọn góc lái từng vùng, khóa lúc đi','Cộng gió từng chặng vào vị trí thật','Phát hiện xoáy, dừng hoặc đo lệch bến','Bỏ gió ngang','Tính NX bằng x+Góc, bỏ Gió.'],hint:'Gió mạnh:Thử gió vùng 3 đổi thành −20.',printCompact:true
},
{
id:'S350',bg:'lop-hoc',positions:[[-170,-115],[170,-115],[-125,35],[0,35],[125,35]],sizes:[28,27,100,100,100],vars:['Yêu cầu','Giữ','Chọn','Hạn','Xong','Sai','Trễ','Lượt','Bận'],hiddenVars:['Chọn','Lượt','Bận'],lists:{Dãy:[],Mã:[2,1,3],XX:[-125,0,125]},visibleLists:{Dãy:[6,6,110,100]},varPositions:{'Yêu cầu':[135,6],Giữ:[135,34],Hạn:[270,6],Xong:[270,34],Sai:[135,62],Trễ:[270,62]},guide:'Bấm Cú mở yêu cầu sách theo thứ tự 2,1,3. Chạm kệ sách để lấy, sau đó chạm kệ muốn trả. Có 3 thao tác cho mỗi yêu cầu; lấy/trả sai mất một lượt. Hết hạn tự trả sách đang giữ về đúng kệ và ghi Trễ. Bạn nhỏ thật đi lấy và trả; Cú chỉ mở lượt mới khi yêu cầu trước đã hết.',
scripts:[
[0,['flag'],S('Lượt',0),S('Yêu cầu',0),S('Giữ',0),S('Hạn',0),S('Xong',0),S('Sai',0),S('Trễ',0),S('Bận',0),['wipe','Dãy']],
[0,['click'],['if',and(E(V('Bận'),0),E(V('Yêu cầu'),0)),[S('Lượt',A(1,mod(V('Lượt'),3))),S('Yêu cầu',I(V('Lượt'),'Mã')),S('Hạn',3),['say',J('Tìm ',V('Yêu cầu'))]]]],
[2,['click'],['if',E(V('Bận'),0),[S('Chọn',1),['send','Chọn']]]],[3,['click'],['if',E(V('Bận'),0),[S('Chọn',2),['send','Chọn']]]],[4,['click'],['if',E(V('Bận'),0),[S('Chọn',3),['send','Chọn']]]],
[0,['receive','Chọn'],['if',and(E(V('Bận'),0),G(V('Yêu cầu'),0)),[S('Bận',1),C('Hạn',-1),['either',E(V('Giữ'),0),[['either',E(V('Chọn'),V('Yêu cầu')),[S('Giữ',V('Chọn')),['send','Lấy']],[C('Sai',1)]]],[['either',E(V('Chọn'),V('Giữ')),[['send','Trả'],C('Xong',1),['push',J('Xong ',V('Giữ')),'Dãy'],S('Giữ',0),S('Yêu cầu',0)],[C('Sai',1)]]]],['if',and(E(V('Hạn'),0),G(V('Yêu cầu'),0)),[['if',G(V('Giữ'),0),[['send','Trả']]],C('Trễ',1),['push',J('Trễ ',V('Yêu cầu')),'Dãy'],S('Giữ',0),S('Yêu cầu',0)]],S('Bận',0)]]],
[1,['receive','Lấy'],['glide',.3,I(V('Giữ'),'XX'),-10],['glide',.3,170,-115],['say',J('Giữ ',V('Giữ'))]],
[1,['receive','Trả'],['glide',.3,I(V('Giữ'),'XX'),-10],['glide',.3,170,-115],['say','Đã trả']]
],gestures:[T([H(0),H(3),D(.9),H(3),D(.9)],{'Yêu cầu':0,Giữ:0,Hạn:1,Xong:1,Sai:0,Trễ:0,list:'Xong 2',other:170}),T([H(0),H(2),H(3),D(.9),H(4),D(.9)],{'Yêu cầu':0,Giữ:0,Hạn:0,Xong:0,Sai:2,Trễ:1,list:'Trễ 2'}),T([H(0),H(3),D(.9),H(3),D(.9),H(0),H(2),D(.9),H(2),D(.9)],{Xong:2,Sai:0,Trễ:0,list:'Xong 2,Xong 1'}),T([H(0),H(2),H(4),H(2),D(.5)],{Xong:0,Sai:3,Trễ:1,Giữ:0,list:'Trễ 2'})],
bug:s=>bad(s,r=>r[0]==='='&&r[1]?.[1]==='Chọn'&&r[2]?.[1]==='Giữ',E(V('Chọn'),1),'condition'),criteria:['Yêu cầu mới chỉ mở khi lượt trước xong','Lấy đúng sách, trả đúng kệ, sai mất thời hạn','Đếm đơn xong/sai/trễ và trả sách khi hết','Trả sai kệ · luôn kiểm kệ 1','Đổi kiểm Chọn=Giữ thành Chọn=1.'],hint:'Bốn sách:Thêm một kệ và yêu cầu thứ tư.',printCompact:true
},
{
id:'S367',bg:'bien-dao',positions:[[-160,-30],[130,-125],[120,35]],sizes:[25,27,100],vars:['Khách'],lists:{Dãy:[]},visibleLists:{Dãy:[6,6,145,90]},varPositions:{'Khách':[190,6]},guide:'Bến cần đúng 3 khách. Bấm Xe nhỏ đưa từng khách lên; nếu quá 3, bấm thêm sẽ quay lại 0. Bấm Thuyền chỉ khi đủ 3 mới đi tới bến và ghi đủ khách. Cờ xanh đặt lại.',
scripts:[
[0,['flag'],S('Khách',0),['wipe','Dãy'],['go',-160,-30]],
[1,['click'],S('Khách',mod(A(V('Khách'),1),4))],
[0,['click'],['if',E(V('Khách'),3),[['glide',.5,120,-30],['push','Bến 3','Dãy']]]]
],gestures:[T([H(1),H(1),H(1),H(0),D(.8)],{'Khách':3,x:120,list:'Bến 3'}),T([H(1),H(1),H(0),D(.8)],{'Khách':2,x:-160,list:''}),T([H(1),H(1),H(1),H(1),H(0),D(.8)],{'Khách':0,x:-160,list:''})],
bug:s=>bad(s,r=>r[0]==='='&&r[1]?.[1]==='Khách',E(V('Khách'),2),'condition'),criteria:['Đón khách bằng từng lần bấm','Chỉ đi khi đúng 3 khách','Ghi đúng bến đủ khách','Đi khi mới có 2','Đổi Khách=3 thành Khách=2.'],hint:'Bến 4:Thử sức chứa 4 khách.'
},
{
id:'S368',bg:'thanh-pho-dem',positions:[[-150,-110],[0,0],[110,-105],[0,0]],sizes:[25,24,100,40],layers:[4,4,3,1],vars:['Chọn'],guide:'Bấm công tắc đổi giữa 1 (sai) và 2 (đúng). Bạn nhỏ kiểm tra; công tắc đúng làm vòng sáng Đèn rộng thêm 25%, sai thì không đổi. Cờ xanh thu vòng sáng. Thử nhiều lần để soi cả phòng.',
scripts:[
[2,['flag'],S('Chọn',1),['wear','Một']],[2,['click'],S('Chọn',M(3,V('Chọn'))),['nextCostume']],
[3,['flag'],['size',40]],
[0,['click'],['send','Thử']],
[3,['receive','Thử'],['if',E(V('Chọn'),2),[['grow',25]]]]
],gestures:[T([H(2),H(0)],{Chọn:2,fourthSize:65}),T([H(0)],{Chọn:1,fourthSize:40}),T([H(2),H(0),H(0),H(2),H(0)],{Chọn:1,fourthSize:90})],
bug:s=>bad(s,r=>r[0]==='='&&r[1]?.[1]==='Chọn',E(V('Chọn'),1),'condition'),criteria:['Đổi trạng thái công tắc','Chỉ làm vòng sáng lớn khi chọn đúng','Cỡ vòng sáng thay đổi thật, sai không tăng','Sáng khi công tắc sai','Đổi Chọn=2 thành Chọn=1.'],hint:'Phòng lớn:Thử tăng 20% mỗi lần.'
},
{
id:'S369',bg:'san-truong',positions:[[-55,-120],[55,120],[0,0]],sizes:[25,25,100],layers:[4,4,1],vars:['Lượt'],guide:'Thỏ đứng dưới và Rùa đứng trên. Bấm mỗi bạn một lần để đi 40 bước về giữa; chỉ bạn đến lượt mới được đi. Sau 3 lượt mỗi bạn gặp nhau ở bậc giữa. Cờ xanh mở lại.',
scripts:[
[0,['flag'],['go',-55,-120],S('Lượt',1)],[1,['flag'],['go',55,120]],
[0,['click'],['if',E(V('Lượt'),1),[['dy',40],S('Lượt',2)]]],
[1,['click'],['if',E(V('Lượt'),2),[['dy',-40],S('Lượt',1)]]]
],gestures:[T([H(0),H(0),H(1),H(0),H(1),H(0),H(1)],{Lượt:1,y:0,otherY:0}),T([H(1),H(1),H(0)],{Lượt:2,y:-80,otherY:120}),T([H(0),H(1),H(1)],{Lượt:1,y:-80,otherY:80})],
bug:s=>bad(s,r=>r[0]==='set'&&r[1]==='Lượt'&&r[2]===2,S('Lượt',1)),criteria:['Bắt đầu hai phía cầu thang','Chỉ di chuyển đúng lượt, bấm trùng không bước','Gặp ở bậc giữa sau ba lượt mỗi bạn','Không đổi lượt Thỏ','Gán Lượt=1 thay vì 2.'],hint:'Bậc ngắn:Thử mỗi bước 30.'
}
,{
id:'S399',bg:'duong-pho',positions:[[-185,-45],[-185,10],[-75,20],[40,20],[155,20],[-125,-125],[10,-125]],sizes:[23,23,72,72,72,100,100],layers:[5,4,1,1,1,3,3],vars:['Bắt đầu','Tuyến','Đến','Chặng','Chờ','Lỡ','Xuất phát','i','Bận','Kế'],hiddenVars:['i','Bận','Kế'],lists:{Dãy:[],Giờ:[1,5,12],Chu:[5,6,8],Dài:[3,4,4],XX:[-75,40,155]},visibleLists:{Dãy:[6,6,138,116]},varPositions:{'Bắt đầu':[155,6],Tuyến:[155,34],Đến:[285,6],Chặng:[285,34],Chờ:[155,62],Lỡ:[285,62],'Xuất phát':[155,90]},guide:'Thẻ giờ chọn bắt đầu phút 0/3/7. Chọn tuyến A (chặng giữa 4 phút) hoặc B (7 phút). Bấm Bạn nhỏ: 3 chặng có chuyến đầu 1/5/12, lặp lại 5/6/8 phút; nếu đến sau giờ khởi hành thì cộng chu kỳ tới chuyến kế. Nhật ký ghi giờ đi→đến từng chặng, Lỡ đếm số chuyến đã qua. Xe và bạn tới từng trạm.',
scripts:[
[0,['flag'],S('Bắt đầu',0),S('Tuyến','A'),S('Đến',0),S('Chặng',0),S('Lỡ',0),S('Chờ',0),S('Bận',0),['wipe','Dãy'],['go',-185,-45]],
[5,['flag'],['wear','Một']],[6,['flag'],['wear','Một']],
[5,['click'],['if',E(V('Bận'),0),[['nextCostume'],['either',E(['costume','number'],1),[S('Bắt đầu',0)],[['either',E(['costume','number'],2),[S('Bắt đầu',3)],[S('Bắt đầu',7)]]]]]]],
[6,['click'],['if',E(V('Bận'),0),[['nextCostume'],['either',E(V('Tuyến'),'A'),[S('Tuyến','B')],[S('Tuyến','A')]]]]],
[0,['click'],['if',E(V('Bận'),0),[S('Bận',1),S('Đến',V('Bắt đầu')),S('Chặng',0),S('Lỡ',0),S('Chờ',0),['wipe','Dãy'],['go',-185,-45],['send','Đầu'],['repeat',3,[C('Chặng',1),['send','Lịch'],['send','Đi'],['glide',.3,I(V('Chặng'),'XX'),-45]]],['say',J('Đến phút ',V('Đến'))],S('Bận',0)]]],
[0,['receive','Lịch'],S('Xuất phát',I(V('Chặng'),'Giờ')),['until',not(L(V('Xuất phát'),V('Đến'))),[C('Xuất phát',I(V('Chặng'),'Chu')),C('Lỡ',1)]],C('Chờ',M(V('Xuất phát'),V('Đến'))),S('Kế',I(V('Chặng'),'Dài')),['if',and(E(V('Chặng'),2),E(V('Tuyến'),'B')),[S('Kế',7)]],S('Đến',A(V('Xuất phát'),V('Kế'))),['push',J(J(V('Xuất phát'),'>'),V('Đến')),'Dãy']],
[1,['receive','Đầu'],['go',-185,10]],[1,['receive','Đi'],['glide',.35,I(V('Chặng'),'XX'),10]]
],gestures:[T([H(6),H(0),D(3.4)],{Tuyến:'B',Chặng:3,Đến:16,Chờ:2,Lỡ:0,list:'1>4,5>12,12>16',x:155,other:155}),T([H(5),H(0),D(3.4)],{'Bắt đầu':3,Tuyến:'A',Đến:24,Chờ:10,Lỡ:3,list:'6>9,11>15,20>24'}),T([H(5),H(5),H(6),H(0),D(3.4)],{'Bắt đầu':7,Tuyến:'B',Đến:32,Chờ:11,Lỡ:6,list:'11>14,17>24,28>32'}),T([H(0),D(3.4)],{Đến:16,Lỡ:0,Chờ:5,list:'1>4,5>9,12>16'})],
bug:s=>bad(s,r=>r[0]==='not'&&r[1]?.[0]==='<'&&r[1]?.[1]?.[1]==='Xuất phát',G(V('Xuất phát'),V('Đến')),'condition'),criteria:['Chọn giờ xuất phát và tuyến giữa','Tính chuyến kế theo chu kỳ, giữ chuyến đúng giờ','Nhật ký thực đi, chờ và lỡ, xe đến đủ trạm','Lỡ oan · bỏ chuyến đúng giờ','Đổi Xuất phát ≥ Đến thành Xuất phát > Đến.'],hint:'Tuyến đêm:Thử chặng cuối cách nhau 10 phút.',printCompact:true
},
{
id:'S400',bg:'thanh-pho-dem',positions:[[-170,-125],[170,-125],[0,0],[-90,-145],[90,-145]],sizes:[25,20,100,100,100],layers:[5,5,1,4,4],pen:true,vars:['Đội','A','B','Điểm A','Điểm B','r','c','Ô','GX','GY'],hiddenVars:['r','c','Ô','GX','GY'],lists:{Dãy:[]},visibleLists:{Dãy:[6,6,100,100]},varPositions:{Đội:[125,6],A:[320,6],B:[320,34],'Điểm A':[320,62],'Điểm B':[320,90]},guide:'Lưới 4×2: 2 hàng trên của đội A (Đội=1) màu xanh, 2 hàng dưới của B (Đội=2) màu vàng. Mỗi đội 3 lượt. Bấm Bạn nhỏ đổi đội, chạm ô đúng đội chưa sáng để thắp đèn và trừ lượt; hai ô cùng hàng đều sáng được 1 điểm. Chuyển nhường 1 lượt còn lại sang đội kia. Đèn đọc tổng điểm; Xóa đặt lại.',
scripts:[
[4,['flag'],['send','Mới']],[4,['click'],['send','Mới']],
[1,['receive','Mới'],['clear'],['up'],S('Đội',1),S('A',3),S('B',3),S('Điểm A',0),S('Điểm B',0),['wipe','Dãy'],['go',170,-125]],
[0,['click'],S('Đội',M(3,V('Đội')))],
[3,['click'],['either',E(V('Đội'),1),[['if',G(V('A'),0),[C('A',-1),C('B',1)]]],[['if',G(V('B'),0),[C('B',-1),C('A',1)]]]]],
[2,['click'],S('r',A(1,['math','floor',['/',M(100,['my']),50]])),S('c',1),['if',G(['mx'],0),[S('c',2)]],S('Ô',A(X(2,M(V('r'),1)),V('c'))),['if',not(['contains',V('Ô'),'Dãy']),[['either',E(V('Đội'),1),[['if',and(L(V('r'),3),G(V('A'),0)),[C('A',-1),['send','Sáng']]]],[['if',and(G(V('r'),2),G(V('B'),0)),[C('B',-1),['send','Sáng']]]]]]]],
[1,['receive','Sáng'],['push',V('Ô'),'Dãy'],S('GX',M(X(V('c'),80),120)),S('GY',M(125,X(V('r'),50))),['go',M(V('GX'),12),V('GY')],['width',30],['either',E(V('Đội'),1),[['penColor','#4bd6db']],[['penColor','#ffd35a']]],['down'],['dx',24],['up'],['go',170,-125],['if',and(['contains',M(X(2,V('r')),1),'Dãy'],['contains',X(2,V('r')),'Dãy']),[['either',E(V('Đội'),1),[C('Điểm A',1)],[C('Điểm B',1)]]]]],
[1,['click'],['say',J(J('A: ',V('Điểm A')),J(' / B: ',V('Điểm B')))]]
],gestures:[T([P(-40,75,'Lưới đèn'),P(40,75,'Lưới đèn'),H(3),H(0),P(-40,-25,'Lưới đèn'),P(40,-25,'Lưới đèn'),P(-40,-75,'Lưới đèn'),P(40,-75,'Lưới đèn'),H(1)],{Đội:2,A:0,B:0,'Điểm A':1,'Điểm B':2,list:'1,2,5,6,7,8',lines:6,penLength:144,say:'A: 1 / B: 2'}),T([P(-40,75,'Lưới đèn'),P(-40,75,'Lưới đèn'),P(40,-25,'Lưới đèn'),H(1)],{A:2,B:3,'Điểm A':0,'Điểm B':0,list:'1',lines:1}),T([H(0),P(-40,-25,'Lưới đèn'),P(40,-25,'Lưới đèn'),P(-40,-75,'Lưới đèn'),P(40,-75,'Lưới đèn')],{A:3,B:0,'Điểm A':0,'Điểm B':1,list:'5,6,7',lines:3}),T([P(-40,75,'Lưới đèn'),H(4)],{A:3,B:3,'Điểm A':0,'Điểm B':0,list:'',lines:0})],
bug:s=>bad(s,r=>r[0]==='add'&&r[1]==='B'&&r[2]===1,C('B',0)),criteria:['Chọn đội và đúng ô hàng của đội','Chặn trùng, sai hàng, hết lượt; Chuyển giữ tổng lượt','Vẽ đèn đúng màu và đếm mỗi hàng đủ 2 ô một lần','Chuyển mất lượt · B không nhận','Bỏ cộng 1 lượt cho B khi A nhường.'],hint:'Lưới 3 cột:Thử tính điểm khi cả ba ô sáng.',printCompact:true
}
,{
id:'S422',bg:'bien-dao',positions:[[-140,-35],[170,-120],[0,-135]],sizes:[25,25,100],vars:['Nghỉ','Trôi','Tổng'],guide:'Bấm phao chọn nghỉ 1,2,3 nhịp. Bấm Cá thả thuyền: chèo 40 bước, nghỉ n nhịp (dòng nước đưa đi 10 bước mỗi nhịp), rồi chèo 40 bước. Đo riêng Trôi và Tổng, mỗi lượt trở về x=-140.',
scripts:[
[2,['flag'],S('Nghỉ',1),['wear','Một']],
[2,['click'],S('Nghỉ',A(1,mod(V('Nghỉ'),3))),['nextCostume']],
[1,['click'],['send','Thả']],
[0,['receive','Thả'],['go',-140,-35],S('Trôi',0),['glide',.45,-100,-35],['repeat',V('Nghỉ'),[['dx',10],C('Trôi',10),['wait',.25]]],['glide',.45,A(['pos'],40),-35],S('Tổng',A(80,V('Trôi')))]
],gestures:[T([H(2),H(1),D(2)],{Nghỉ:2,Trôi:20,Tổng:100,x:-40}),T([H(1),D(2)],{Nghỉ:1,Trôi:10,Tổng:90,x:-50}),T([H(2),H(2),H(1),D(2.4)],{Nghỉ:3,Trôi:30,Tổng:110,x:-30})],
bug:s=>bad(s,r=>r[0]==='add'&&r[1]==='Trôi',C('Trôi',5)),criteria:['Chọn số nhịp nghỉ','Chèo và trôi là các chuyển động riêng','Đo đúng quãng trôi và tổng','Đếm trôi thiếu · cộng 5','Đổi mỗi nhịp Trôi từ 10 thành 5.'],hint:'Dòng nhanh:Thử mỗi nhịp trôi 15 bước.'
},
{
id:'S423',bg:'thanh-pho-dem',positions:[[-170,-110],[0,70],[-95,-30],[95,-30]],sizes:[26,30,100,100],vars:['A','B','Kiểu'],guide:'Bấm công tắc A/B để bật tắt độc lập. Bạn nhỏ đổi Kiểu=1 nối tiếp, Kiểu=2 song song. Bấm Đèn kiểm tra: nối tiếp cần cả hai bật, song song chỉ cần một. Đèn sáng thật (hiệu ứng độ sáng) nếu có đường kín.',
scripts:[
[0,['flag'],S('Kiểu',1),S('A',0),S('B',0)],
[0,['click'],S('Kiểu',M(3,V('Kiểu')))],
[2,['flag'],['wear','Một']],[3,['flag'],['wear','Một']],
[2,['click'],S('A',M(1,V('A'))),['nextCostume']],
[3,['click'],S('B',M(1,V('B'))),['nextCostume']],
[1,['click'],['either',G(A(V('A'),V('B')),M(2,V('Kiểu'))),[['effect','brightness',55]],[['effect','brightness',-40]]]]
],gestures:[T([H(2),H(0),H(1)],{A:1,B:0,Kiểu:2,otherBrightness:55}),T([H(2),H(1)],{A:1,B:0,Kiểu:1,otherBrightness:-40}),T([H(2),H(3),H(1)],{A:1,B:1,Kiểu:1,otherBrightness:55}),T([H(0),H(1)],{A:0,B:0,Kiểu:2,otherBrightness:-40})],
bug:s=>bad(s,r=>r[0]==='>'&&r[1]?.[0]==='+',G(A(V('A'),V('B')),1),'condition'),criteria:['A/B bật tắt độc lập','Đổi hai cách mắc','Đèn sáng tối đúng theo điều kiện','Song song sai · cần cả hai','Đổi tổng A+B >0 thành >1.'],hint:'Công tắc thứ ba:Thử thêm nhánh song song.'
},
{
id:'S424',bg:'khu-vuon',positions:[[0,-40],[-145,65],[145,65]],sizes:[30,27,100],vars:['Nắng','Nước'],guide:'Chạm Mặt Trời để cấp nắng, chạm Giọt để cấp nước. Bấm Mầm cây: chỉ khi đủ cả hai thì cao thêm 15% và dùng hết phần đã cấp. Nếu thiếu, xem hai biến Nắng/Nước để biết cần bổ sung gì.',
scripts:[
[0,['flag'],S('Nắng',0),S('Nước',0),['size',30]],
[1,['click'],S('Nắng',1)],
[2,['click'],S('Nước',1)],
[0,['click'],['either',and(E(V('Nắng'),1),E(V('Nước'),1)),[['grow',15],S('Nắng',0),S('Nước',0),['say','Đủ nắng nước']],[['say','Còn thiếu']]]]
],gestures:[T([H(1),H(0),H(2),H(0)],{Nắng:0,Nước:0,size:45,say:'Đủ nắng nước'}),T([H(1),H(0)],{Nắng:1,Nước:0,size:30,say:'Còn thiếu'}),T([H(2),H(0),H(1),H(0)],{Nắng:0,Nước:0,size:45,say:'Đủ nắng nước'}),T([H(1),H(2),H(0),H(1),H(2),H(0)],{Nắng:0,Nước:0,size:60})],
bug:s=>bad(s,r=>r[0]==='và',or(E(V('Nắng'),1),E(V('Nước'),1)),'condition'),criteria:['Cấp nắng/nước riêng','Chỉ lớn khi đủ cả hai rồi dùng hết','Thiếu bất kỳ yếu tố nào không tăng cỡ','Chỉ cần một yếu tố · hoặc','Đổi và thành hoặc.'],hint:'Cây cần hai giọt:Thử dùng lượng nước 2.'
},
{
id:'S430',bg:'bien-dao',positions:[[-60,-30],[175,-125],[0,-130],[0,75]],sizes:[25,25,100,100],vars:['Chèo','Dòng','Bước','Đã đi','Kết quả','Bận'],hiddenVars:['Bận'],guide:'Bấm thẻ lực chèo 20,40,60; dòng ngược cố định 40. Bấm Cá để thuyền xuất phát x=-60, mỗi nhịp đi Chèo−Dòng, ba nhịp. Thuyền tới x=0 là tới bến, x=-60 đứng yên, nhỏ hơn là trôi lùi. Đợi hết lượt mới đổi lực.',
scripts:[
[2,['flag'],S('Chèo',20),['wear','Một'],S('Dòng',40),S('Bận',0)],
[2,['click'],['if',E(V('Bận'),0),[['nextCostume'],S('Chèo',X(20,['costume','number']))]]],
[1,['click'],['if',E(V('Bận'),0),[S('Bận',1),['send','Đi'],S('Bận',0)]]],
[0,['receive','Đi'],['go',-60,-30],S('Đã đi',0),S('Bước',M(V('Chèo'),V('Dòng'))),['repeat',3,[['glide',.3,A(['pos'],V('Bước')),-30],C('Đã đi',V('Bước'))]],['either',E(V('Bước'),0),[S('Kết quả','Đứng yên')],[['either',G(V('Bước'),0),[S('Kết quả','Tới bến')],[S('Kết quả','Trôi lùi')]]]],['say',V('Kết quả')]]
],gestures:[T([H(2),H(2),H(1),D(1.5)],{Chèo:60,Bước:20,'Đã đi':60,x:0,'Kết quả':'Tới bến'}),T([H(2),H(1),D(1.5)],{Chèo:40,Bước:0,'Đã đi':0,x:-60,'Kết quả':'Đứng yên'}),T([H(1),D(1.5)],{Chèo:20,Bước:-20,'Đã đi':-60,x:-120,'Kết quả':'Trôi lùi'})],
bug:s=>bad(s,r=>r[0]==='set'&&r[1]==='Bước',S('Bước',A(V('Chèo'),V('Dòng')))),criteria:['Chọn lực chèo','Lấy hiệu với dòng và chạy ba nhịp','Phân biệt tới bến, đứng yên, trôi lùi','Cộng dòng ngược','Đổi phép trừ thành cộng.'],hint:'Nước yếu:Thử dòng bằng 30 và dự đoán vị trí.'
},
{
id:'S442',bg:'lop-hoc',positions:[[-135,-15],[0,-15],[135,-15],[-150,-150],[150,-150]],sizes:[23,23,23,85,85],layers:[4,4,4,5,5],vars:['Mẫu','i','j','Hạng','Vàng','Bạc','Đồng'],hiddenVars:['i','j','Hạng'],lists:{Dãy:[],Điểm:[8,8,6],Mức:[],'Mẫu điểm':[8,8,6,9,7,7,6,8,7]},visibleLists:{Điểm:[6,6,108,112],Dãy:[365,6,109,112]},varPositions:{Mẫu:[135,6],Vàng:[135,34],Bạc:[245,34],Đồng:[135,62]},guide:'Chạm thẻ Mẫu chọn 3 kết quả A 8/8/6, B 9/7/7 hoặc C 6/8/7. Bấm thẻ Xếp. Tạo danh sách điểm khác nhau, mỗi hạng = 1 + số mức điểm lớn hơn. Ba bạn cùng điểm đứng cùng cột (khác y), đếm huy hiệu vàng/bạc/đồng.',
scripts:[
[3,['flag'],S('Mẫu',1),['wear','Một']],
[3,['click'],['nextCostume'],S('Mẫu',['costume','number'])],
[4,['click'],['wipe','Điểm'],['wipe','Mức'],['wipe','Dãy'],S('i',1),['repeat',3,[['push',I(A(X(3,M(V('Mẫu'),1)),V('i')),'Mẫu điểm'),'Điểm'],['if',not(['contains',I(V('i'),'Điểm'),'Mức']),[['push',I(V('i'),'Điểm'),'Mức']]],C('i',1)]],S('Vàng',0),S('Bạc',0),S('Đồng',0),S('i',1),['repeat',3,[S('Hạng',1),S('j',1),['repeat',['length','Mức'],[['if',G(I(V('j'),'Mức'),I(V('i'),'Điểm')),[C('Hạng',1)]],C('j',1)]],['push',V('Hạng'),'Dãy'],['either',E(V('Hạng'),1),[C('Vàng',1)],[['either',E(V('Hạng'),2),[C('Bạc',1)],[C('Đồng',1)]]]],C('i',1)]],['send','Xếp']],
[0,['receive','Xếp'],['go',A(-120,X(120,M(I(1,'Dãy'),1))),30]],
[1,['receive','Xếp'],['go',A(-120,X(120,M(I(2,'Dãy'),1))),-35]],
[2,['receive','Xếp'],['go',A(-120,X(120,M(I(3,'Dãy'),1))),-95]]
],gestures:[T([H(4),D(.5)],{Mẫu:1,Vàng:2,Bạc:1,Đồng:0,list:'1,1,2',x:-120,other:-120,thirdX:0}),T([H(3),H(4),D(.5)],{Mẫu:2,Vàng:1,Bạc:2,Đồng:0,list:'1,2,2',x:-120,other:0,thirdX:0}),T([H(3),H(3),H(4),D(.5)],{Mẫu:3,Vàng:1,Bạc:1,Đồng:1,list:'3,1,2',x:120,other:-120,thirdX:0})],
bug:s=>{const p=findPath(s,r=>r[0]==='if'&&r[1]?.[0]==='not'&&r[1][1]?.[0]==='contains');return {path:p,kind:'condition',wrong:['if',E(1,1),p.reduce((a,i)=>a[i],s)[2]]}},criteria:['Chọn kết quả ba bạn','Chỉ đếm mỗi mức điểm khác nhau một lần','Cùng điểm cùng cột, thống kê đúng huy hiệu','Tính lặp điểm trùng','Bỏ điều kiện điểm chưa có trong Mức.'],hint:'Bốn bạn:Thêm một điểm và kiểm tất cả hạng.',printCompact:true
},
{
id:'S469',bg:'duong-pho',positions:[[-150,-110],[145,-40],[0,55],[145,65]],sizes:[26,30,100,100],vars:[],guide:'Xe tuyến B. Chạm vé để đổi A/B/C, bấm Xe: vé B thì tín hiệu cửa MỞ, hai vé khác thì ĐÓNG và xe nhắc tuyến B.',
scripts:[
[2,['flag'],['wear','Một']],
[2,['click'],['nextCostume']],
[1,['click'],['either',E(['ofX','costume #','Vé tuyến'],2),[['send','Mở']],[['send','Đóng'],['say','Tìm tuyến B']]]],
[3,['receive','Mở'],['wear','Hai']],[3,['receive','Đóng'],['wear','Một']]
],gestures:[T([H(2),H(1)],{thirdWear:2,fourthWear:2}),T([H(1)],{thirdWear:1,fourthWear:1,say:'Tìm tuyến B'}),T([H(2),H(2),H(1)],{thirdWear:3,fourthWear:1,say:'Tìm tuyến B'}),T([H(2),H(1),H(2),H(1)],{thirdWear:3,fourthWear:1,say:'Tìm tuyến B'})],
bug:s=>bad(s,r=>r[0]==='='&&r[2]===2,E(['ofX','costume #','Vé tuyến'],1),'condition'),criteria:['Đổi vé A/B/C','So mã vé với tuyến B','Mở đúng, vé sai đóng và nhắc B','Cho vé A qua','Thay mã 2 bằng 1.'],hint:'Tuyến C:Đổi mã xe thành 3.'
},
{
id:'S487',bg:'lop-hoc',positions:[[-145,-95],[145,-65],[0,-80]],sizes:[25,30,100],vars:['Mượn','Ngày','Đếm'],lists:{Dãy:[]},visibleLists:{Dãy:[6,6,145,115]},varPositions:{Mượn:[180,6],Ngày:[180,34],Đếm:[320,6]},guide:'Ngày 1 là thứ Hai, ngày 6–7 thư viện đóng; cứ 7 ngày lặp lại. Chọn ngày mượn 1,4,5 bằng Sách. Bấm Cú: không tính ngày mượn, tăng từng ngày, chỉ đếm ngày mở. Khi đủ 3 ngày mở thì dừng. Danh sách Dãy ghi những ngày đóng đã bỏ qua.',
scripts:[
[2,['flag'],S('Mượn',1),['wear','Một']],
[2,['click'],['nextCostume'],['either',E(['costume','number'],1),[S('Mượn',1)],[['either',E(['costume','number'],2),[S('Mượn',4)],[S('Mượn',5)]]]]],
[0,['click'],S('Ngày',V('Mượn')),S('Đếm',0),['wipe','Dãy'],['until',E(V('Đếm'),3),[C('Ngày',1),['either',L(mod(M(V('Ngày'),1),7),5),[C('Đếm',1)],[['push',V('Ngày'),'Dãy']]],['send','Lật']]],['say',J('Trả ngày ',V('Ngày'))]],
[1,['receive','Lật'],['say',J('Ngày ',V('Ngày'))],['wait',.15]]
],gestures:[T([H(2),H(0),D(1.5)],{Mượn:4,Ngày:9,Đếm:3,list:'6,7',say:'Trả ngày 9'}),T([H(2),H(2),H(0),D(1.5)],{Mượn:5,Ngày:10,Đếm:3,list:'6,7',say:'Trả ngày 10'}),T([H(0),D(1.1)],{Mượn:1,Ngày:4,Đếm:3,list:'',say:'Trả ngày 4'})],
bug:s=>bad(s,r=>r[0]==='<'&&r[2]===5,L(mod(M(V('Ngày'),1),7),7),'condition'),criteria:['Chọn ngày mượn','Tăng từng ngày, bỏ hai ngày đóng theo chu kỳ','Dừng khi có đủ 3 ngày mở, ghi ngày bỏ','Tính cả cuối tuần','Đổi điều kiện phần dư <5 thành <7.'],hint:'Hạn năm ngày:Thử đếm đủ 5 ngày mở.'
}
,{
id:'S488',bg:'khu-vuon',positions:[[-125,-50],[185,-125],[0,-50],[125,-50],[0,75]],sizes:[25,25,100,100,100],layers:[3,3,2,2,5],vars:['Còn','Giỏ'],hiddenVars:['Giỏ'],lists:{Dãy:[0,0,0]},visibleLists:{Dãy:[6,6,104,110]},varPositions:{Còn:[140,6]},guide:'Có 6 quả lần lượt nặng 1,2,1,2,1,2. Giữ kéo từng quả từ phía trên vào một trong ba giỏ A/B/C dưới y=0; thả ngoài giỏ không tính. Giỏ ghi tổng cân theo thứ tự A,B,C. Bấm Bạn kiểm khi đủ 6 quả: ba tổng phải bằng nhau.',
scripts:[
[4,['flag'],S('Còn',6),['wear','Một'],['wipe','Dãy'],['repeat',3,[['push',0,'Dãy']]]],
[4,['click'],['if',G(V('Còn'),0),[['until',not(['pressed']),[['goMouse','_mouse_']]],['if',and(L(['my'],0),L(abs(['mx']),180)),[S('Giỏ',A(2,['round',['/', ['mx'],125]])),['replace',V('Giỏ'),A(I(V('Giỏ'),'Dãy'),['costume','number']),'Dãy'],C('Còn',-1),['nextCostume']]],['go',0,75]]]],
[1,['click'],['either',and(E(V('Còn'),0),and(E(I(1,'Dãy'),I(2,'Dãy')),E(I(2,'Dãy'),I(3,'Dãy')))),[['say','Ba giỏ đều']],[['say','Chưa đều']]]]
],gestures:[T([drag(4,[0,75],[-125,-50]),drag(4,[0,75],[-125,-50]),drag(4,[0,75],[0,-50]),drag(4,[0,75],[0,-50]),drag(4,[0,75],[125,-50]),drag(4,[0,75],[125,-50]),H(1)],{Còn:0,list:'3,3,3',say:'Ba giỏ đều'}),T([drag(4,[0,75],[-125,-50]),H(1)],{Còn:5,list:'1,0,0',fifthWear:2,say:'Chưa đều'}),T([drag(4,[0,75],[150,65]),drag(4,[0,75],[125,-50]),H(1)],{Còn:5,list:'0,0,1',say:'Chưa đều'})],
bug:s=>bad(s,r=>r[0]==='replace'&&r[3]==='Dãy',['replace',V('Giỏ'),A(I(V('Giỏ'),'Dãy'),1),'Dãy']),criteria:['Kéo quả vào đúng giỏ','Cộng trọng lượng mới, ngoài giỏ không tính','Đủ 6 mới xét ba tổng bằng nhau','Quả nào cũng nặng 1','Cộng 1 thay cho trọng lượng trên trang phục.'],hint:'Chia 12:Thử thêm hai quả và tìm tổng mỗi giỏ.',printCompact:true
},
{
id:'S489',bg:'lop-hoc',positions:[[-155,-135],[160,-80],[0,-115]],sizes:[24,29,100],pen:true,layers:[3,4,3],vars:['A','B','i','Dài','Dài nhất','Đầu','Cuối'],hiddenVars:['i','Dài'],lists:{Dãy:[],SA:[1,1,1,0,0,0,0,0],SB:[0,0,1,1,1,0,0,0]},visibleLists:{Dãy:[6,6,140,245]},varPositions:{A:[160,6],B:[275,6],'Dài nhất':[160,34],Đầu:[160,62],Cuối:[275,62]},guide:'8 ô giờ từ 8h đến 16h (ô1=8–9h). Bấm Bạn bật/tắt hẹn A 8–11h; bấm Sách bật/tắt hẹn B 10–13h. Bấm Đồng hồ: mỗi ô chỉ tính bận một lần dù trùng hai hẹn, tô đỏ ô bận, xanh ô trống và quét đoạn trống liên tiếp dài nhất, báo giờ đầu/cuối. Nếu bằng nhau giữ đoạn sớm hơn.',
scripts:[
[0,['flag'],S('A',0),S('B',0)],
[0,['click'],S('A',M(1,V('A')))],
[2,['click'],S('B',M(1,V('B')))],
[1,['click'],['clear'],['up'],['go',-80,30],['width',20],['wipe','Dãy'],S('Dài',0),S('Dài nhất',0),S('i',1),['repeat',8,[['either',G(A(X(V('A'),I(V('i'),'SA')),X(V('B'),I(V('i'),'SB'))),0),[S('Dài',0),['push','Bận','Dãy'],['penColor','#bf655c']],[C('Dài',1),['push','Trống','Dãy'],['penColor','#4bb8a0'],['if',G(V('Dài'),V('Dài nhất')),[S('Dài nhất',V('Dài')),S('Cuối',A(8,V('i')))]]]],['down'],['dx',25],['up'],C('i',1)]],['go',160,-80],S('Đầu',M(V('Cuối'),V('Dài nhất')))]
],gestures:[T([H(0),H(2),H(1),D(.7)],{A:1,B:1,'Dài nhất':3,Đầu:13,Cuối:16,lines:8,penLength:200,list:'Bận,Bận,Bận,Bận,Bận,Trống,Trống,Trống'}),T([H(0),H(1),D(.7)],{A:1,B:0,'Dài nhất':5,Đầu:11,Cuối:16,lines:8,penLength:200,list:'Bận,Bận,Bận,Trống,Trống,Trống,Trống,Trống'}),T([H(2),H(1),D(.7)],{A:0,B:1,'Dài nhất':3,Đầu:13,Cuối:16,lines:8,penLength:200,list:'Trống,Trống,Bận,Bận,Bận,Trống,Trống,Trống'}),T([H(1),D(.7)],{A:0,B:0,'Dài nhất':8,Đầu:8,Cuối:16,lines:8,penLength:200,list:'Trống,Trống,Trống,Trống,Trống,Trống,Trống,Trống'})],
bug:s=>bad(s,r=>r[0]==='add'&&r[1]==='Dài',C('Dài',2)),criteria:['Bật hai hẹn độc lập','Gộp trùng thành ô bận, cắt đoạn khi bận','Quét đúng chuỗi trống dài nhất, đầu/cuối đúng','Đếm sai độ dài trống','Đổi tăng Dài 1 thành 2.'],hint:'Hẹn thứ ba:Thử thêm một hẹn 14–15h.',printCompact:true
},
{
id:'S493',bg:'duong-pho',positions:[[185,-125],[-180,-17],[0,-5],[10,-125]],sizes:[26,24,100,100],layers:[4,5,1,3],vars:['Mẫu','i','j','Đến','Dọn xong','Số bến','Bận'],hiddenVars:['i','j','Bận'],lists:{Dãy:[],Rảnh:[],Lịch:[],Giờ:[0,2,5,8,0,6,12,18,0,1,2,4],Dài:[4,3,2,3],XX:[-135,-45,45,135]},visibleLists:{Dãy:[6,6,108,136],Rảnh:[365,6,110,136],Lịch:[6,225,145,130]},varPositions:{Mẫu:[130,6],Đến:[130,34],'Dọn xong':[240,34],'Số bến':[240,6]},guide:'Chọn mẫu giờ xe đến: A=0,2,5,8; B=0,6,12,18; C=0,1,2,4. Xe phục vụ lần lượt 4,3,2,3 phút; bến bận thêm 2 phút dọn. Bấm Bạn: tìm bến đầu tiên đã rảnh đúng giờ, nếu chưa có thì mở bến mới. Xe tới từng bến; Dãy ghi số bến, Rảnh ghi giờ bến dùng lại, Lịch ghi đến→dọn xong.',
scripts:[
[3,['flag'],S('Mẫu',1),S('Bận',0),['wear','Một']],
[3,['click'],['if',E(V('Bận'),0),[['nextCostume'],S('Mẫu',['costume','number'])]]],
[0,['click'],['if',E(V('Bận'),0),[S('Bận',1),['wipe','Dãy'],['wipe','Rảnh'],['wipe','Lịch'],S('i',1),['repeat',4,[S('Đến',I(A(X(4,M(V('Mẫu'),1)),V('i')),'Giờ')),S('j',1),['until',or(G(V('j'),['length','Rảnh']),not(G(I(V('j'),'Rảnh'),V('Đến')))),[C('j',1)]],['if',G(V('j'),['length','Rảnh']),[['push',0,'Rảnh']]],S('Dọn xong',A(A(V('Đến'),I(V('i'),'Dài')),2)),['replace',V('j'),V('Dọn xong'),'Rảnh'],['push',V('j'),'Dãy'],['push',J(J(V('Đến'),'>'),V('Dọn xong')),'Lịch'],['send','Đỗ'],C('i',1)]],S('Số bến',['length','Rảnh']),['say',J('Cần ',V('Số bến'))],S('Bận',0)]]],
[1,['receive','Đỗ'],['go',-180,-17],['glide',.35,I(V('j'),'XX'),-17],['wait',.15]]
],gestures:[T([H(0),D(3.3)],{Mẫu:1,'Số bến':3,list:'1,2,3,1',Đến:8,'Dọn xong':13,other:-135,say:'Cần 3'}),T([H(3),H(0),D(3.3)],{Mẫu:2,'Số bến':1,list:'1,1,1,1',Đến:18,'Dọn xong':23,other:-135,say:'Cần 1'}),T([H(3),H(3),H(0),D(3.3)],{Mẫu:3,'Số bến':4,list:'1,2,3,4',Đến:4,'Dọn xong':9,other:135,say:'Cần 4'})],
bug:s=>bad(s,r=>r[0]==='set'&&r[1]==='Dọn xong',S('Dọn xong',A(V('Đến'),I(V('i'),'Dài')))),criteria:['Chọn lịch xe đến','Tìm bến rảnh, chỉ mở mới khi hết bến','Tính cả thời gian phục vụ và dọn, số bến tối thiểu','Quên dọn bến','Bỏ cộng 2 phút dọn.'],hint:'Dọn lâu:Thử tăng dọn lên 3 phút.',printCompact:true
}

];
};
