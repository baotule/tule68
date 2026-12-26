module.exports=({V,E,L,G,A,M,X,abs,J,S,C,I,H,T,D,P,findPath})=>{
const bad=(s,p,w,kind='variable')=>({path:findPath(s,p),kind,wrong:w});
const and=(a,b)=>['và',a,b],not=a=>['not',a],or=(a,b)=>['hoặc',a,b];
return [
{
id:'S021',bg:'khu-vuon',positions:[[80,0],[-170,-115],[0,0]],sizes:[26,28,100],vars:['Chiều','Góc','Bận'],hiddenVars:['Bận'],
guide:'Bấm Bạn nhỏ chọn chiều (+30 hay -30). Bấm Hoa, Ong bay 12 nhịp quanh tâm, bán kính 80 không đổi. Hoa sáng khi đủ vòng. Cờ xanh đặt lại.',
scripts:[
[1,['flag'],S('Chiều',30),S('Góc',90),S('Bận',0)],
[1,['click'],['if',E(V('Bận'),0),[S('Chiều',X(-1,V('Chiều')))]]],
[2,['click'],['if',E(V('Bận'),0),[S('Bận',1),['together','Bắt đầu']]]],
[2,['receive','Bắt đầu'],['effect','brightness',0],['send','Vòng'],['effect','brightness',35],S('Bận',0)],
[0,['receive','Vòng'],['repeat',12,[C('Góc',V('Chiều')),['go',X(80,['math','sin',V('Góc')]),X(80,['math','cos',V('Góc')])],['wait',.12]]]]
],
gestures:[T([H(2),D(2.3)],{Chiều:30,Góc:450,x:80,y:0}),T([H(1),H(2),D(2.3)],{Chiều:-30,Góc:-270,x:80,y:0}),T([H(2),D(2.3),H(1),H(2),D(2.3)],{Chiều:-30,Góc:90,x:80,y:0})],
bug:s=>bad(s,r=>r[0]==='repeat'&&r[1]===12,['repeat',11,s[4][2][2]],'variable'),
criteria:['Chọn chiều quay trước khi bắt đầu','Mỗi nhịp đổi góc theo chiều và giữ bán kính 80','Đủ 12 nhịp, hoa sáng và trở về điểm đầu','Vòng không kín · thiếu một nhịp','Lặp 11 thay vì 12.'],hint:'Đổi bán kính:Thử 60 bước và giữ đủ 12 nhịp.'
},
{
id:'S022',bg:'duong-pho',positions:[[0,-145],[-180,-90],[0,-90]],sizes:[22,23,48],layers:[3,4,1],vars:['Chờ','Mốc xe'],guide:'Bấm vạch sang đường. Xe đi từ trái sang phải; bạn đứng nguyên ở lề cho đến khi xe tới x=170, rồi mới sang. Bấm lại thử lượt khác. Khi xe chưa đến đích bạn không bước; Mốc xe lưu x của xe lúc bắt đầu sang.',
scripts:[
[2,['flag'],S('Chờ',0),S('Mốc xe',0)],
[2,['click'],['if',E(V('Chờ'),0),[S('Chờ',1),['together','Bắt đầu']]]],
[2,['receive','Bắt đầu'],['together','Qua phố'],['wait',.1],['waitFor',E(['ofX','x position','Xe nhỏ'],170)],S('Mốc xe',['ofX','x position','Xe nhỏ']),['send','Bước'],S('Chờ',0)],
[1,['receive','Qua phố'],['go',-180,-90],['glide',1.5,170,-90]],
[0,['receive','Qua phố'],['go',0,-145]],
[0,['receive','Bước'],['glide',.6,0,-30],['say','An toàn']]
],
gestures:[T([H(2),D(2.8)],{Chờ:0,y:-30,other:170,'Mốc xe':170,say:'An toàn'}),T([H(2),D(.25)],{Chờ:1,y:-145}),T([H(2),D(.2),H(2),D(2.8)],{Chờ:0,y:-30,other:170,'Mốc xe':170})],
bug:s=>bad(s,r=>r[0]==='='&&r[2]===170&&r[1]?.[0]==='ofX',G(['ofX','x position','Xe nhỏ'],-190),'condition'),criteria:['Xe chạy thật sau khi bấm vạch','Bạn chờ ở lề khi xe chưa tới x=170','Xe qua rồi bạn mới sang; lượt mới đưa về lề','Qua sớm · ngưỡng sai','Đổi điều kiện x=170 thành x>-190.'],hint:'Chờ lâu hơn:Cho xe chạy 2.5 giây, thử lại lúc giữa đường.'
},
{
id:'S023',bg:'bien-dao',positions:[[-145,-65],[0,-135],[0,-5]],sizes:[27,21,38],vars:['Trôi'],guide:'Kéo Cá theo hàng ngang từ x=-100 tới 100 để chỉnh dòng nước. Độ trôi bằng x Cá chia 10. Bấm thuyền: từ bờ trái, chèo 4 nhịp, mỗi nhịp 30 cộng Trôi; Phao ở phía trên đánh dấu cột x thuyền dạt tới.',
scripts:[
[1,['flag'],S('Trôi',0),['go',0,-135]],
[0,['flag'],['go',-145,-65]],
[2,['flag'],['go',0,-5]],
[1,['click'],['until',not(['pressed']),[['x',['mx']]]],S('Trôi',['/', ['pos'],10])],
[0,['click'],['go',-145,-65],['repeat',4,[['dx',A(30,V('Trôi'))],['wait',.2]]],['send','Dạt']],
[2,['receive','Dạt'],['x',['ofX','x position','Thuyền buồm']]]
],
gestures:[T([{drag:[[0,-135],[50,-135],[100,-135]],startActor:1},H(0),D(1.3)],{Trôi:10,x:15,thirdX:15}),T([{drag:[[0,-135],[-50,-135],[-100,-135]],startActor:1},H(0),D(1.3)],{Trôi:-10,x:-65,thirdX:-65}),T([H(0),D(1.3)],{Trôi:0,x:-25,thirdX:-25})],
bug:s=>bad(s,r=>r[0]==='+'&&r[1]===30,M(30,V('Trôi'))),criteria:['Kéo Cá chỉnh dòng theo hai hướng','Mỗi nhịp chèo cộng độ trôi thực tế','Phao đánh dấu đúng điểm dạt của thuyền','Nước ngược · trừ độ trôi','Thay cộng Trôi thành trừ.'],hint:'Dòng mạnh:Thử chia x cho 5 và so các điểm dạt.'
},
{
id:'S028',bg:'dong-co',positions:[[-160,-85],[160,85],[0,0]],sizes:[25,25,55],vars:['Cao','Gặp','Bận'],hiddenVars:['Bận'],
guide:'Bấm Bướm chọn độ cao đối xứng 85 hoặc 40. Bấm Mốc cho cả hai bay chéo tới tâm; khi gặp tại tâm, đổi làn, Chim tới phải trên và Bướm tới trái dưới. Mốc xác nhận một giao điểm.',
scripts:[
[2,['flag'],S('Cao',85),S('Gặp',0),S('Bận',0)],
[1,['click'],['if',E(V('Bận'),0),[S('Cao',M(125,V('Cao'))),['send','Đặt']]]],
[2,['click'],['if',E(V('Bận'),0),[S('Bận',1),['together','Bắt đầu']]]],
[2,['receive','Bắt đầu'],S('Gặp',0),['send','Đặt'],['send','Tâm'],S('Gặp',1),['say','Giao điểm (0,0)'],['send','Đổi làn'],S('Bận',0)],
[0,['receive','Đặt'],['go',-160,M(0,V('Cao'))]],
[1,['receive','Đặt'],['go',160,V('Cao')]],
[0,['receive','Tâm'],['glide',.8,0,0]],
[1,['receive','Tâm'],['glide',.8,0,0]],
[0,['receive','Đổi làn'],['glide',.8,160,V('Cao')]],
[1,['receive','Đổi làn'],['glide',.8,-160,M(0,V('Cao'))]]
],
gestures:[T([H(2),D(2.5)],{Cao:85,Gặp:1,x:160,y:85,other:-160,otherY:-85}),T([H(1),H(2),D(2.5)],{Cao:40,Gặp:1,x:160,y:40,other:-160,otherY:-40}),T([H(2),D(.15),H(2),D(2.5)],{Gặp:1,Bận:0,x:160,y:85,other:-160,otherY:-85})],
bug:s=>bad(s,r=>r[0]==='glide'&&r[2]===160,['glide',.8,160,M(0,V('Cao'))]),criteria:['Chọn độ cao đối xứng của hai bạn','Hai bạn tới tâm cùng lúc, mốc xác nhận gặp','Sau tâm đi chéo đổi làn, không chồng lượt','Đổi làn hụt · sai độ cao','Đích Chim lấy -Cao thay Cao.'],hint:'Giao điểm mới:Đổi mốc sang x=20 rồi sửa hai đường tới đó.'
},
{
id:'S029',bg:'khu-vuon',positions:[[-90,-135],[170,-130],[-90,-60],[90,-60],[0,60]],sizes:[20,24,65,65,65],layers:[5,1,2,3,4],pen:true,vars:['Đã','Dài','Chọn','Đầu'],hiddenVars:['Chọn','Đầu'],lists:{Dãy:[]},
guide:'Chạm ba hoa theo thứ tự tùy chọn. Hoa đầu đặt Ong vào tâm, hai hoa sau nối nét từ tâm trước. Chạm lại hoa đã chọn không thêm lượt. Đủ ba hoa, Ong về tâm hoa đầu và hiện tổng độ dài từng đoạn. Bướm xóa lượt.',
scripts:[
[1,['flag'],['send','Mới']],
[1,['click'],['send','Mới']],
[0,['receive','Mới'],['clear'],['up'],['penColor','#e8b044'],['width',3],['go',-90,-135],S('Đã',0),S('Dài',0),['wipe','Dãy']],
[2,['click'],S('Chọn','Hoa'),['send','Nối']],
[3,['click'],S('Chọn','Hoa phải'),['send','Nối']],
[4,['click'],S('Chọn','Hoa trên'),['send','Nối']],
[0,['receive','Nối'],['if',and(L(V('Đã'),3),not(['contains',V('Chọn'),'Dãy'])),[['either',E(V('Đã'),0),[S('Đầu',V('Chọn')),['goMouse',V('Chọn')],['down']],[C('Dài',['distance',V('Chọn')]),['goMouse',V('Chọn')]]],['push',V('Chọn'),'Dãy'],C('Đã',1),['if',E(V('Đã'),3),[C('Dài',['distance',V('Đầu')]),['goMouse',V('Đầu')],['up']]]]]]
],
gestures:[T([H(2),H(3),H(4)],{Đã:3,Dài:480,x:-90,y:-60,penLength:480}),T([H(2),H(2),H(3)],{Đã:2,Dài:180,x:90,y:-60,penLength:180}),T([H(3),H(4),H(2)],{Đã:3,Dài:480,x:90,y:-60,penLength:480}),T([H(2),H(3),H(4),H(1)],{Đã:0,Dài:0,x:-90,y:-135,penLength:0})],
bug:s=>bad(s,r=>r[0]==='goMouse'&&r[1]?.[1]==='Đầu',['go',0,-60]),criteria:['Chạm ba hoa khác nhau, nhớ hoa chọn đầu tiên','Ong nối các tâm bằng nét thật và cộng khoảng cách từng đoạn','Khép về tâm đầu, chu vi 180+150+150=480, xóa lượt','Vườn hở · về sai tâm','Đổi đích về x=0 thay tâm đầu.'],hint:'Tam giác mới:Kéo tâm hoa trên trong trình sửa, kiểm chu vi mới.',printCompact:true
},
{
id:'S064',bg:'bien-dao',altBg:'duoi-bien',positions:[[-120,35],[120,-95],[0,110]],sizes:[28,28,65],vars:[],
guide:'Bấm Cá: cá lặn, phông đổi thành đáy biển, Rùa chào. Bấm Phao: cá trở về mặt biển. Cờ xanh bắt đầu ở trên mặt biển.',
scripts:[
[0,['flag'],['back','Ngày'],['go',-120,35]],
[0,['click'],['glide',.6,-120,-70],['back','Đêm'],['send','Chào']],
[1,['receive','Chào'],['say','Chào Cá dưới biển!']],
[2,['click'],['back','Ngày'],['send','Lên']],
[0,['receive','Lên'],['go',-120,35]]
],
gestures:[T([H(0),D(1)],{back:2,y:-70,say:'Chào Cá dưới biển!'}),T([H(0),D(1),H(2)],{back:1,y:35}),T([H(2),H(0),D(1)],{back:2,y:-70})],
bug:s=>bad(s,r=>r[0]==='back'&&r[1]==='Đêm',['back','Ngày']),criteria:['Cá lặn thật xuống dưới','Phông chuyển sang đáy biển và Rùa chào','Phao đưa Cá về mặt biển, thử lại được','Lặn sai cảnh · giữ mặt biển','Đổi phông Ngày thay Đêm khi lặn.'],hint:'Lặn sâu:Thử y=-110 rồi đưa Cá về chỗ cũ.'
},
{
id:'S065',bg:'nui-rung',altBg:'bien-dao',positions:[[-145,-65],[145,-65],[0,0]],sizes:[28,28,90],vars:[],
guide:'Vé có hai mặt xanh Vườn và vàng Biển. Bấm vé lật mặt, phông đổi tới điểm đến tương ứng. Bạn nhỏ và Rô-bốt dùng cùng vé; bấm lại để trở về.',
scripts:[
[2,['flag'],['wear','Một'],['back','Ngày']],
[2,['click'],['nextCostume'],['either',E(['costume', 'number'],2),[['back','Đêm'],['say','Biển']],[['back','Ngày'],['say','Vườn']]]]
],
gestures:[T([H(2)],{thirdWear:2,back:2,say:'Biển'}),T([H(2),H(2)],{thirdWear:1,back:1,say:'Vườn'}),T([H(2),H(2),H(2)],{thirdWear:2,back:2,say:'Biển'})],
bug:s=>bad(s,r=>r[0]==='back'&&r[1]==='Đêm',['back','Ngày']),criteria:['Lật mặt vé thật mỗi lần bấm','Màu và tên khớp điểm đến','Đổi đúng hai phông và quay lại được','Vé nhầm cảnh · màu không khớp','Giữ phông Vườn khi vé Biển.'],hint:'Thêm điểm đến:Vẽ mặt vé thứ ba và thêm cảnh.'
},
{
id:'S070',bg:'dong-co',positions:[[-140,-45],[145,-45],[0,-95],[0,90]],sizes:[28,28,70,55],vars:['Bận'],hiddenVars:[],guide:'Bấm cửa trăng: trời tối, Cú kể câu chuyện, Chim kể tiếp, rồi trời sáng và sách khép. Bấm lại giữa lúc kể không mở lượt mới. Bấm cửa trăng lần nữa khi bình minh để thử lại.',
scripts:[
[3,['flag'],S('Bận',0),['back','Ngày']],
[3,['click'],['if',E(V('Bận'),0),[S('Bận',1),['together','Chuyện']]]],
[3,['receive','Chuyện'],['back','Đêm'],['send','Kể'],['back','Ngày'],['send','Khép'],S('Bận',0)],
[0,['receive','Kể'],['say','Đêm có trăng sáng.'],['wait',1.2],['say','']],
[1,['receive','Khép'],['say','Bình minh rồi!'],['wait',.7]],
[2,['flag'],['wear','Hai']],
[2,['receive','Kể'],['wear','Một']],
[2,['receive','Khép'],['wear','Hai']]
],
gestures:[T([H(3),D(3)],{back:1,thirdWear:2,Bận:0}),T([H(3),D(.25)],{back:2,thirdWear:1,Bận:1}),T([H(3),D(.25),H(3),D(3)],{back:1,thirdWear:2})],
bug:s=>bad(s,r=>r[0]==='back'&&r[1]==='Ngày'&&r===s[2][4],['back','Đêm']),criteria:['Cửa trăng mở cảnh đêm thật','Lời kể xen giữa hai lần chuyển cảnh, không chồng lượt','Bình minh đóng sách','Câu chuyện chưa sáng · đêm kéo dài','Dùng phông Đêm khi kết thúc chuyện.'],hint:'Kể dài:Đổi thời gian kể thành 2 giây và kiểm sách.'
},
{
id:'S079',bg:'san-khau-nhac',positions:[[-105,0],[155,-40],[0,-110]],sizes:[36,28,65],layers:[2,1,4],vars:['Đeo'],
guide:'Kéo mặt nạ vào gần tâm Thỏ trong 35 bước: Thỏ đổi trang phục, nói như vai Cáo. Kéo mặt nạ ra xa thì Thỏ trở lại và nói lời thật. Không dùng âm thanh; lời thoại và dáng giúp nhận biết vai.',
scripts:[
[2,['flag'],S('Đeo',0),['go',0,-110]],
[2,['click'],['until',not(['pressed']),[['goMouse','_mouse_']]],['either',L(['distance','Thỏ'],35),[S('Đeo',1),['go',-105,0]],[S('Đeo',0),['go',0,-110]]],['send','Vai']],
[0,['flag'],['wear','Một']],
[0,['receive','Vai'],['either',E(V('Đeo'),1),[['wear','Hai'],['say','Gừ, ta là Cáo!']],[['wear','Một'],['say','Mình là Thỏ.']]]],
[1,['click'],['say','Nhìn mặt nạ để đoán vai.']]
],
gestures:[T([{drag:[[0,-110],[-45,-55],[-105,0]],startActor:2}],{Đeo:1,wear:2,thirdX:-105,thirdY:0,say:'Gừ, ta là Cáo!'}),T([{drag:[[0,-110],[40,-70],[100,0]],startActor:2}],{Đeo:0,wear:1,thirdX:0,thirdY:-110,say:'Mình là Thỏ.'}),T([{drag:[[0,-110],[-45,-55],[-105,0]],startActor:2},{drag:[[-105,0],[-25,-60],[0,-110]],startActor:2}],{Đeo:0,wear:1,thirdX:0,thirdY:-110})],
bug:s=>bad(s,r=>r[0]==='<'&&r[2]===35,G(['distance','Thỏ'],35),'condition'),criteria:['Mặt nạ đi theo chuột và đo khoảng cách tới Thỏ','Đeo đổi trang phục và lời thoại có nội dung khác','Tháo trả đúng vai, không phụ thuộc loa','Mặt nạ ngược · xa mới đeo','Đổi < thành > ở điều kiện khoảng cách.'],hint:'Vùng chạm:Đổi ngưỡng 35 thành 20 rồi thử gần/xa.'
},
{
id:'S092',bg:'lop-hoc',positions:[[-175,-80],[170,-80],[0,-110],[-130,65],[0,65],[130,65]],sizes:[25,25,70,95,95,95],vars:['Người','Báo'],lists:{Dãy:[]},visibleLists:{Dãy:[150,130,180,80]},
guide:'Ba thẻ: Mai mang sách, Nam mang bút, Bạn ấy giúp lớp. Bấm thẻ đầu hoặc thứ hai để nhắc tên; chỉ được đặt câu Bạn ấy sau khi nhắc đúng một người. Lá thư đọc lời nhắn hoàn chỉnh. Nếu nhắc cả hai tên thì đại từ mơ hồ, phải xóa bằng Bạn nhỏ và thử lại.',
scripts:[
[0,['flag'],['send','Xóa']],
[0,['click'],['send','Xóa']],
[2,['receive','Xóa'],S('Người',''),S('Báo','Chọn tên'),['wipe','Dãy'],['wear','Một'],['say','']],
[3,['click'],['if',and(L(['length','Dãy'],2),not(['contains','Mai mang sách','Dãy'])),[['push','Mai mang sách','Dãy'],['either',E(V('Người'),''),[S('Người','Mai')],[S('Người','Mơ hồ')]]]]],
[4,['click'],['if',and(L(['length','Dãy'],2),not(['contains','Nam mang bút','Dãy'])),[['push','Nam mang bút','Dãy'],['either',E(V('Người'),''),[S('Người','Nam')],[S('Người','Mơ hồ')]]]]],
[5,['click'],['either',or(E(V('Người'),'Mai'),E(V('Người'),'Nam')),[['if',not(['contains','Bạn ấy giúp lớp','Dãy']),[['push','Bạn ấy giúp lớp','Dãy'],S('Báo',J('Bạn ấy = ',V('Người')))]]],[S('Báo','Thiếu hoặc mơ hồ')]]],
[2,['click'],['either',and(E(['length','Dãy'],2),or(E(V('Người'),'Mai'),E(V('Người'),'Nam'))),[['wear','Hai'],['say',J('Đọc: ',V('Người'))]],[['say','Hãy sắp lại câu']]]],
[1,['click'],['say','Tên đứng trước đại từ.']]
],
gestures:[T([H(5),H(2)],{Người:'',Báo:'Thiếu hoặc mơ hồ',list:'',thirdWear:1,say:'Hãy sắp lại câu'}),T([H(3),H(5),H(2)],{Người:'Mai',Báo:'Bạn ấy = Mai',list:'Mai mang sách,Bạn ấy giúp lớp',thirdWear:2,say:'Đọc: Mai'}),T([H(4),H(5),H(2)],{Người:'Nam',Báo:'Bạn ấy = Nam',list:'Nam mang bút,Bạn ấy giúp lớp',thirdWear:2}),T([H(3),H(4),H(5),H(2)],{Người:'Mơ hồ',Báo:'Thiếu hoặc mơ hồ',list:'Mai mang sách,Nam mang bút',thirdWear:1})],
bug:s=>bad(s,r=>r[0]==='hoặc'&&r[1]?.[2]==='Mai',or(E(V('Người'),''),E(V('Người'),'Nam')),'condition'),criteria:['Thẻ tên ghi danh sách theo thứ tự, không lặp','Đại từ chỉ hợp lệ khi đã nhắc đúng một người','Mở thư nếu lời nhắn rõ; xóa được để sửa','Đại từ vô chủ · nhận câu khi chưa có tên','Điều kiện nhận đại từ cho phép Người trống.'],hint:'Thêm câu:Viết câu mới có đại từ em, quy định người được nhắc trước.',printCompact:true
},{
id:'S121',bg:'san-khau-nhac',positions:[[0,65],[-155,-60],[155,-80]],sizes:[70,30,65],vars:['Mức'],
guide:'Không cần loa. Kéo Nốt nhạc xuống ít nhất 30 bước rồi thả: tín hiệu nhỏ đi 20%, sau đó về đúng cao độ cũ (y=65). Mức thấp nhất 20%. Vuốt ngược không giảm. Bấm Sách để trở về 100%.',
scripts:[
[0,['flag'],S('Mức',100),['size',70],['go',0,65]],
[0,['click'],['until',not(['pressed']),[['sety',['my']]]],['if',L(['height'],35),[S('Mức',M(V('Mức'),20)),['if',L(V('Mức'),20),[S('Mức',20)]]]],['go',0,65],['size',A(20,X(.5,V('Mức')))]],
[2,['click'],S('Mức',100),['send','Mới']],
[0,['receive','Mới'],['size',70],['go',0,65]]
],
gestures:[T([{drag:[[0,65],[0,25],[0,-30]],startActor:0}],{Mức:80,size:60,y:65}),T([{drag:[[0,65],[0,100],[0,130]],startActor:0}],{Mức:100,size:70,y:65}),T(Array.from({length:5},()=>({drag:[[0,65],[0,25],[0,-30]],startActor:0})),{Mức:20,size:30,y:65}),T([{drag:[[0,65],[0,25],[0,-30]],startActor:0},H(2)],{Mức:100,size:70,y:65})],
bug:s=>bad(s,r=>r[0]==='-'&&r[2]===20,A(V('Mức'),20)),criteria:['Vuốt xuống đủ 30 bước mới giảm tín hiệu','Giảm 20% mỗi lần, giới hạn nhỏ nhất 20%','Hình nhỏ đi mà trở về y=65; Sách đặt lại','Thì thầm sai · mức tăng','Thay phép trừ 20 bằng cộng 20.'],hint:'Tín hiệu nhẹ:Đổi mức giảm thành 10%, vẫn giữ giới hạn.',printCompact:true
},
{
id:'S130',bg:'ao-sen',positions:[[-110,45],[110,45],[-110,-75],[110,-75],[0,-130]],sizes:[31,31,75,75,80],vars:['Ếch bật','Cá bật','Lượt sáng','Bận'],hiddenVars:['Bận'],
guide:'Bấm Lá Ếch hoặc Lá Cá đổi sáng/tắt. Bấm nút Vòng, chạy hai lượt tín hiệu nhìn thấy (không phát âm). Chỉ bạn có lá bật nháy sáng theo mỗi lượt; Lượt sáng đếm tổng số lần hai bạn phát tín hiệu. Bấm lại khi hết vòng để thử tổ hợp khác.',
scripts:[
[4,['flag'],S('Ếch bật',0),S('Cá bật',0),S('Lượt sáng',0),S('Bận',0)],
[2,['flag'],['wear','Một']],
[3,['flag'],['wear','Một']],
[2,['click'],S('Ếch bật',M(1,V('Ếch bật'))),['nextCostume']],
[3,['click'],S('Cá bật',M(1,V('Cá bật'))),['nextCostume']],
[4,['click'],['if',E(V('Bận'),0),[S('Bận',1),['together','Vòng']]]],
[4,['receive','Vòng'],S('Lượt sáng',0),['repeat',2,[['send','Nháy'],['wait',.2]]],S('Bận',0)],
[0,['receive','Nháy'],['if',E(V('Ếch bật'),1),[['effect','brightness',35],C('Lượt sáng',1),['wait',.3],['effect','brightness',0]]]],
[1,['receive','Nháy'],['if',E(V('Cá bật'),1),[['effect','brightness',35],C('Lượt sáng',1),['wait',.3],['effect','brightness',0]]]]
],
gestures:[T([H(2),H(4),D(2)],{'Ếch bật':1,'Cá bật':0,'Lượt sáng':2,thirdWear:2,fourthWear:1,Bận:0}),T([H(2),H(3),H(4),D(2)],{'Lượt sáng':4,thirdWear:2,fourthWear:2}),T([H(2),H(2),H(3),H(4),D(2)],{'Lượt sáng':2,thirdWear:1,fourthWear:2}),T([H(4),D(2)],{'Lượt sáng':0})],
bug:s=>bad(s,r=>r[0]==='='&&r[1]?.[1]==='Ếch bật',E(V('Ếch bật'),0),'condition'),criteria:['Hai lá bật tắt độc lập, đổi mặt thật','Vòng hai lượt, chỉ bạn được bật sáng mới nháy','Đếm đúng tất cả lượt sáng, không phụ thuộc âm','Ao nhầm lá · Ếch sáng khi tắt','Đảo điều kiện Ếch bật bằng 1 thành bằng 0.'],hint:'Vòng dài:Thử ba lượt tín hiệu và dự đoán tổng.',printCompact:true
},
{
id:'S131',bg:'san-khau-nhac',positions:[[-150,20],[175,-135],[-85,105],[-85,-85],[60,-85]],sizes:[30,24,100,80,80],vars:['Nửa','Thêm'],hiddenVars:['Thêm'],pen:true,lists:{Dãy:[]},visibleLists:{Dãy:[365,10,106,250]},
guide:'Bấm thẻ ½ hay 1 để xếp vào dãy trái sang phải. Thẻ ½ chiếm 30 bước, 1 chiếm 60 bước. Nốt nhạc vạch đoạn thật và dừng ở cuối dãy; dãy chỉ có tối đa 4 phách (8 nửa). Nút Tổng phách cho biết tổng; Bạn nhỏ xóa và làm lại.',
scripts:[
[1,['flag'],['send','Xóa']],
[1,['click'],['send','Xóa']],
[0,['receive','Xóa'],['clear'],['up'],['go',-150,20],S('Nửa',0),['wipe','Dãy']],
[3,['click'],S('Thêm',1),['send','Xếp']],
[4,['click'],S('Thêm',2),['send','Xếp']],
[0,['receive','Xếp'],['either',not(G(A(V('Nửa'),V('Thêm')),8)),[C('Nửa',V('Thêm')),['push',['/',V('Thêm'),2],'Dãy'],['width',4],['down'],['dx',X(30,V('Thêm'))],['up']],[['say','Vượt 4 phách']]]],
[2,['click'],['say',J('Tổng phách = ',['/',V('Nửa'),2])]]
],
gestures:[T([H(3),H(3),H(4),H(2)],{Nửa:4,x:-30,penLength:120,list:'0.5,0.5,1',say:'Tổng phách = 2'}),T([H(4),H(3),H(2)],{Nửa:3,x:-60,penLength:90,list:'1,0.5',say:'Tổng phách = 1.5'}),T([H(4),H(4),H(4),H(3),H(4)],{Nửa:7,x:60,penLength:210,list:'1,1,1,0.5',say:'Vượt 4 phách'}),T([H(3),H(4),H(1)],{Nửa:0,x:-150,penLength:0,list:''})],
bug:s=>bad(s,r=>r[0]==='dx'&&Array.isArray(r[1]),['dx',60]),criteria:['Ghép thẻ nửa và nguyên theo thứ tự chọn','Hai thẻ nửa bằng một phách, độ dài tương ứng','Không vượt 4 phách; vạch nhịp và dãy xóa được','Độ dài sai · mọi thẻ đều dài 60','Thay 30 nhân Thêm bằng 60.'],hint:'Ô nhịp khác:Giới hạn 3 phách, dự đoán các cách xếp.',printCompact:true
},
{
id:'S132',bg:'san-khau-nhac',positions:[[-115,-40],[115,-40],[0,-125]],sizes:[33,33,75],upright:false,vars:['Số phách','Phách','Nhảy','Xoay','Bận'],hiddenVars:['Bận'],
guide:'Bấm Thỏ chọn vòng 4 hoặc 6 phách. Bấm Trống chạy vòng tín hiệu thị giác. Thỏ nhảy lên xuống ở phách lẻ, Rùa xoay 90° ở phách chẵn. Hết vòng cả hai cùng chào. Không cần loa.',
scripts:[
[2,['flag'],S('Số phách',4),S('Bận',0),S('Phách',0),S('Nhảy',0),S('Xoay',0)],
[0,['flag'],['sety',-40]],
[1,['flag'],['dir',90]],
[0,['click'],['if',E(V('Bận'),0),[S('Số phách',M(10,V('Số phách')))]]],
[2,['click'],['if',E(V('Bận'),0),[S('Bận',1),['together','Điệu']]]],
[2,['receive','Điệu'],S('Phách',0),S('Nhảy',0),S('Xoay',0),['repeat',V('Số phách'),[C('Phách',1),['either',E(['mod',V('Phách'),2],1),[['send','Lẻ']],[['send','Chẵn']]]]],['send','Chào'],S('Bận',0)],
[0,['receive','Lẻ'],C('Nhảy',1),['sety',-10],['wait',.35],['sety',-40]],
[1,['receive','Chẵn'],C('Xoay',1),['turn',90]],
[0,['receive','Chào'],['say','Chào!']],
[1,['receive','Chào'],['say','Chào!']]
],
gestures:[T([H(2),D(3)],{'Số phách':4,Phách:4,Nhảy:2,Xoay:2,y:-40,otherDir:-90,Bận:0,say:'Chào!'}),T([H(0),H(2),D(4)],{'Số phách':6,Phách:6,Nhảy:3,Xoay:3,y:-40,otherDir:0,Bận:0}),T([H(2),D(.15),H(2),D(3)],{Phách:4,Nhảy:2,Xoay:2,Bận:0})],
bug:s=>bad(s,r=>r[0]==='='&&r[1]?.[0]==='mod',E(['mod',V('Phách'),2],2),'condition'),criteria:['Chọn 4 hoặc 6 phách','Thỏ nhảy lẻ, Rùa xoay chẵn đúng lượt','Chào cùng lúc và không khởi động chồng','Điệu thiếu · không nhảy phách lẻ','Đổi điều kiện dư 1 thành dư 2.'],hint:'Điệu tám:Cài 8 phách và dự đoán góc Rùa.',printCompact:true
},
{
id:'S136',bg:'san-khau-nhac',positions:[[-155,-110],[155,-110],[-80,-12],[80,-12]],sizes:[29,35,80,80],vars:['Số phách','Phách','Trầm','Cao','Cùng','Bận'],hiddenVars:['Bận'],lists:{Dãy:[]},visibleLists:{Dãy:[345,8,125,100]},
guide:'Bạn nhỏ chọn 6, 8, 10, 12 phách. Bấm Nốt nhạc chạy mô phỏng tín hiệu; trống Trầm sáng ở bội 3, trống Cao sáng ở bội 2. Phách cả hai cùng sáng được ghi vào Dãy. Không phát âm. Quan sát khi chỉ một trống sáng.',
scripts:[
[0,['flag'],S('Số phách',6),S('Phách',0),S('Bận',0),S('Cùng',0),S('Trầm',0),S('Cao',0),['wipe','Dãy']],
[0,['click'],['if',E(V('Bận'),0),[S('Số phách',A(6,['mod',M(A(V('Số phách'),2),6),8]))]]],
[1,['click'],['if',E(V('Bận'),0),[S('Bận',1),['together','Nhịp']]]],
[1,['receive','Nhịp'],S('Phách',0),S('Trầm',0),S('Cao',0),S('Cùng',0),['wipe','Dãy'],['repeat',V('Số phách'),[C('Phách',1),['send','Đèn'],['if',and(E(['mod',V('Phách'),2],0),E(['mod',V('Phách'),3],0)),[C('Cùng',1),['push',V('Phách'),'Dãy']]],['wait',.23]]],S('Bận',0)],
[2,['flag'],['wear','Một']],
[3,['flag'],['wear','Một']],
[2,['receive','Đèn'],['either',E(['mod',V('Phách'),3],0),[['wear','Hai'],C('Trầm',1)],[['wear','Một']]]],
[3,['receive','Đèn'],['either',E(['mod',V('Phách'),2],0),[['wear','Hai'],C('Cao',1)],[['wear','Một']]]]
],
gestures:[T([H(1),D(3)],{'Số phách':6,Phách:6,Trầm:2,Cao:3,Cùng:1,list:'6',thirdWear:2,fourthWear:2}),T([H(0),H(1),D(4)],{'Số phách':8,Trầm:2,Cao:4,Cùng:1,thirdWear:1,fourthWear:2,list:'6'}),T([H(0),H(0),H(0),H(1),D(5)],{'Số phách':12,Phách:12,Trầm:4,Cao:6,Cùng:2,list:'6,12',thirdWear:2,fourthWear:2}),T([H(0),H(0),H(1),D(4)],{'Số phách':10,Trầm:3,Cao:5,Cùng:1,list:'6'})],
bug:s=>bad(s,r=>r[0]==='mod'&&r[2]===3,['mod',V('Phách'),2]),criteria:['Lựa chọn số phách 6/8/10/12','Hai trống sáng theo hai chu kỳ độc lập 3 và 2','Ghi đúng phách cùng sáng (6,12), có bộ đếm','Trống lệch chu kỳ · ghi nhầm phách chung','Đổi một phép lấy dư 3 thành lấy dư 2.'],hint:'Chu kỳ mới:Đổi trống Trầm thành chu kỳ 4 và dự đoán lúc gặp.',printCompact:true
},
{
id:'S165',bg:'khu-vuon',positions:[[0,-45],[-150,-100],[0,0]],sizes:[12,30,100],layers:[3,2,1],pen:true,guide:'Chọn chấm trái hoặc phải trên lá. Bút vẽ gân đứng từ y=-35 đến 35, quay về tâm rồi rẽ tới chấm đã chọn. Chọn lại thì xóa nét trước. Cờ xanh xóa.',
scripts:[
[0,['flag'],['clear']],
[2,['click'],['send','Gân']],
[0,['receive','Gân'],['clear'],['penColor','#244c3e'],['width',3],['go',0,-35],['down'],['go',0,35],['go',0,0],['go',['mx'],15],['up']]
],
gestures:[T([P(-45,15,'Lá nhánh')],{x:-45,y:15,lines:3,penLength:152.4341649}),T([P(45,15,'Lá nhánh')],{x:45,y:15,lines:3,penLength:152.4341649}),T([P(-45,15,'Lá nhánh'),P(45,15,'Lá nhánh')],{x:45,y:15,lines:3,penLength:152.4341649})],
bug:s=>bad(s,r=>r[0]==='go'&&r[1]?.[0]==='mx',['go',0,15]),criteria:['Chọn chấm ở hai phía lá','Gân chính từ -35 tới 35, quay về tâm rồi rẽ','Nét dừng mép đúng chấm trái hoặc phải, vẽ lại','Gân lá thiếu · nhánh dọc','Đổi x chuột thành 0.'],hint:'Lá rộng:Thêm một chấm xa tâm hơn rồi thử.'
},
{
id:'S166',bg:'san-truong',positions:[[-60,-35],[-160,-100],[0,-92],[0,70]],sizes:[12,27,105,100],layers:[4,1,2,3],pen:true,
guide:'Chọn một trong hai chấm đỉnh trên bảng đỉnh. Bút nối chân trái (-60,-35) tới đúng đỉnh chạm rồi về chân phải (60,-35). Mái mới thay mái cũ; cờ xanh xóa.',
scripts:[
[0,['flag'],['clear']],
[3,['click'],['send','Mái']],
[0,['receive','Mái'],['clear'],['penColor','#28536f'],['width',3],['go',-60,-35],['down'],['go',['mx'],['my']],['go',60,-35],['up']]
],
gestures:[T([P(-30,50,'Bảng đỉnh')],{x:60,y:-35,lines:2,maxY:50,penLength:213.93296591799918}),T([P(30,90,'Bảng đỉnh')],{x:60,y:-35,lines:2,maxY:90,penLength:282.57881932931804}),T([P(-30,50,'Bảng đỉnh'),P(30,90,'Bảng đỉnh')],{x:60,y:-35,lines:2,maxY:90,penLength:282.57881932931804})],
bug:s=>bad(s,r=>r[0]==='go'&&r[1]?.[0]==='mx',['go',['mx'],20]),criteria:['Chọn đúng điểm đỉnh trong hai lựa chọn','Nối hai chân về cùng điểm cao đã chọn','Hai nét chạm chân hai bên, xóa mái cũ trước khi vẽ','Mái thấp · đỉnh không theo chạm','Đổi y chuột thành 20.'],hint:'Mái lệch:Đặt thêm lựa chọn đỉnh lệch sang trái.'
},
{
id:'S167',bg:'dong-co',positions:[[-120,-65],[-120,-25],[150,-100]],sizes:[14,15,45],pen:true,
guide:'Giữ chuột và kéo từ Bút vẽ; Bút phụ đi cùng x nhưng cao hơn 40 bước tại mọi thời điểm. Vẽ thêm từ vị trí dừng bằng cách kéo tiếp. Cờ xanh xóa nét, giữ vị trí hai bút. Chọn đường gấp khúc và đường thẳng.',
scripts:[
[0,['flag'],['clear'],['down']],
[0,['click'],['until',not(['pressed']),[['goMouse','_mouse_'],['send','Nét']]]],
[1,['receive','Nét'],['down'],['go',['ofX','x position','Bút vẽ'],A(['ofX','y position','Bút vẽ'],40)]]
],
gestures:[T([{drag:[[-120,-65],[-80,-65],[-40,-65],[0,-65],[-120,-65]],startActor:0}],{x:-120,y:-65,other:-120,otherY:-25,penLength:480}),T([{drag:[[-120,-65],[-120,-35],[-120,-5],[-120,-65]],startActor:0}],{x:-120,y:-65,other:-120,otherY:-25,penLength:240}),T([{drag:[[-120,-65],[-80,-65],[-80,-45],[-20,-45],[-20,-65],[-120,-65]],startActor:0}],{x:-120,y:-65,other:-120,otherY:-25,penLength:480})],
bug:s=>bad(s,r=>r[0]==='+'&&r[2]===40,A(['my'],20)),criteria:['Hai bút đi theo con trỏ khi giữ chuột','Bút phụ luôn cao hơn 40 trên cả đường đổi hướng','Hai nét song song cùng độ dài, nhả chuột thì dừng','Nét đôi sát · cách 20 thay vì 40','Đổi cộng 40 thành cộng 20.'],hint:'Cặp nét xa:Điều chỉnh độ lệch thành 60.'
},
{
id:'S196',bg:'duong-pho',positions:[[-80,-65],[-170,-130],[165,-115],[155,100],[-155,-10]],sizes:[12,25,25,76,76],pen:true,vars:['Rộng','Chéo','Cạnh','ChéoN','Báo','Bận','i','X1','Y1','X2','Y2','Dài','Bên'],hiddenVars:['i','X1','Y1','X2','Y2','Dài','Bên','ChéoN','Bận'],lists:{X:[-80,80,80,-80,-80],Y:[-65,-65,95,95,-65]},
guide:'Chọn độ rộng 20 hoặc 40. Chọn Tim vuông/chéo, bấm Xe để vẽ tim qua bốn góc. Nếu hai cạnh là đường chéo thì tim tự cắt, không được tạo mép. Nếu tim hợp lệ, vẽ hai hình vuông kín đồng tâm: cạnh trong 160 trừ Rộng, cạnh ngoài 160 cộng Rộng. Vạch đích báo kết quả.',
scripts:[
[0,['flag'],S('Rộng',20),S('Chéo',0),S('Cạnh',0),S('Bận',0),S('Báo','Chọn đường'),['clear']],
[3,['click'],['if',E(V('Bận'),0),[S('Rộng',M(60,V('Rộng')))]]],
[4,['flag'],['wear','Một']],
[4,['click'],['if',E(V('Bận'),0),[S('Chéo',M(1,V('Chéo'))),['nextCostume']]]],
[1,['click'],['if',E(V('Bận'),0),[S('Bận',1),['together','Vẽ']]]],
[0,['receive','Vẽ'],['clear'],['up'],S('Cạnh',0),S('ChéoN',0),['replace',2,A(-65,X(160,V('Chéo'))),'Y'],['replace',3,M(95,X(160,V('Chéo'))),'Y'],S('i',1),['penColor','#e7ad35'],['width',4],['go',I(1,'X'),I(1,'Y')],['down'],['repeat',4,[S('X1',I(V('i'),'X')),S('Y1',I(V('i'),'Y')),C('i',1),S('X2',I(V('i'),'X')),S('Y2',I(V('i'),'Y')),['if',and(not(E(V('X1'),V('X2'))),not(E(V('Y1'),V('Y2')))),[C('ChéoN',1)]],['go',V('X2'),V('Y2')],C('Cạnh',1)]],['up'],['either',E(V('ChéoN'),2),[S('Báo','Tự cắt')],[S('Báo','Khép kín'),['penColor','#315a79'],S('Bên',-1),['repeat',2,[S('Dài',A(160,X(V('Bên'),V('Rộng')))),['go',['/',M(0,V('Dài')),2],M(15,['/',V('Dài'),2])],['dir',90],['down'],['repeat',4,[['move',V('Dài')],['turn',-90]]],['up'],S('Bên',1)]]]],['go',I(1,'X'),I(1,'Y')],['send','Báo'],S('Bận',0)],
[2,['receive','Báo'],['say',V('Báo')]]
],
gestures:[T([H(1),D(3)],{Rộng:20,Chéo:0,Cạnh:4,ChéoN:0,Báo:'Khép kín',Bận:0,x:-80,y:-65,lines:12,penLength:1920,minY:-75,maxY:105,maxX:90}),T([H(3),H(1),D(3)],{Rộng:40,Chéo:0,Cạnh:4,Báo:'Khép kín',lines:12,penLength:1920,minY:-85,maxY:115,maxX:100}),T([H(4),H(1),D(3)],{Rộng:20,Chéo:1,Cạnh:4,ChéoN:2,Báo:'Tự cắt',lines:4,penLength:772.54833996}),T([H(4),H(4),H(1),D(3)],{Rộng:20,Chéo:0,Báo:'Khép kín',lines:12,penLength:1920})],
bug:s=>bad(s,r=>r[0]==='set'&&r[1]==='Dài',S('Dài',160)),criteria:['Chọn hai kiểu tim đường và hai độ rộng','Đếm cạnh chéo, loại tim tự cắt trước khi vẽ mép','Hai mép kín đồng tâm, cạnh lệch đối xứng theo Rộng','Mép trùng tim · bỏ độ rộng','Đặt cạnh mép bằng 160 thay vì cộng/trừ Rộng.'],hint:'Đường rộng:Thử 30 bước và đo khoảng cách giữa hai mép.',printCompact:true
},
{
id:'S197',bg:'ao-sen',positions:[[0,20],[170,-120],[-70,-25],[70,-25],[-70,-25],[70,-25],[0,-25]],sizes:[15,25,70,70,1,1,1],layers:[6,3,5,5,1,2,7],vars:['R1','R2','Gặp','X gặp','Chạm A','Chạm B','Bước'],hiddenVars:['Chạm A','Chạm B','Bước'],
guide:'Chạm điểm A, chạm điểm B khi muốn. Hai gợn tròn lớn thêm tối đa 10 bước bán kính mỗi nhịp thị giác. Hai tâm cách 140; nhịp cuối cùng chia đều phần còn thiếu để tổng hai bán kính chạm đúng 140, kể cả khi chạm lệch nhịp. Bút đánh dấu điểm x=-70+R1 trên đường nối tâm. Bấm Cá xóa lượt. Chạm lặp không làm đặt lại vòng đang nở.',
scripts:[
[1,['flag'],['send','Xóa']],
[1,['click'],['send','Xóa']],
[0,['receive','Xóa'],S('R1',0),S('R2',0),S('Chạm A',0),S('Chạm B',0),S('Gặp',0),S('X gặp',0),['hide'],['send','Vòng']],
[2,['click'],['if',E(V('Gặp'),0),[S('Chạm A',1)]]],
[3,['click'],['if',E(V('Gặp'),0),[S('Chạm B',1)]]],
[0,['flag'],['loop',[['wait',.42],['if',E(V('Gặp'),0),[S('Bước',10),['if',and(and(E(V('Chạm A'),1),E(V('Chạm B'),1)),G(A(V('R1'),V('R2')),120)),[S('Bước',['/',M(140,A(V('R1'),V('R2'))),2])]],['if',and(E(V('Chạm A'),1),L(V('R1'),140)),[C('R1',V('Bước'))]],['if',and(E(V('Chạm B'),1),L(V('R2'),140)),[C('R2',V('Bước'))]],['if',and(and(E(V('Chạm A'),1),E(V('Chạm B'),1)),not(L(A(V('R1'),V('R2')),140))),[S('Gặp',1),S('X gặp',A(-70,V('R1'))),['go',V('X gặp'),-25],['show'],['say','Gặp đầu tiên']]],['send','Vòng']]]]]],
[4,['receive','Vòng'],['either',G(V('R1'),0),[['size',X(2,V('R1'))],['show']],[['hide']]]],
[5,['receive','Vòng'],['either',G(V('R2'),0),[['size',X(2,V('R2'))],['show']],[['hide']]]],
[6,['receive','Vòng'],['either',E(V('Gặp'),1),[['go',V('X gặp'),-25],['size',100],['show']],[['hide']]]]
],
gestures:[T([H(2),{waitVar:{R1:40}},H(3),D(5)],{R1:90,R2:50,Gặp:1,'X gặp':20,x:20,y:-25,visible:1,fifthVisible:1,fifthSize:180,sixthSize:100,seventhX:20,seventhVisible:1}),T([H(3),{waitVar:{R2:60}},H(2),D(5)],{R1:40,R2:100,Gặp:1,'X gặp':-30,x:-30,y:-25,visible:1,seventhX:-30,seventhVisible:1,fifthSize:80,sixthSize:200}),T([H(2),{waitVar:{R1:50}},H(3),D(5)],{R1:95,R2:45,Gặp:1,'X gặp':25,seventhX:25,seventhVisible:1,fifthSize:190,sixthSize:90}),T([H(2),{waitVar:{R1:140}},H(3),D(.9)],{R1:140,R2:0,Gặp:1,'X gặp':70,seventhX:70,seventhVisible:1,fifthSize:280}),T([H(2),D(.9),H(2),D(.9)],{R2:0,Gặp:0,visible:0}),T([H(2),H(3),D(5),H(1)],{R1:0,R2:0,Gặp:0,visible:0,fifthVisible:0,seventhVisible:0})],
bug:s=>bad(s,r=>r[0]==='<'&&r[2]===140&&r[1]?.[0]==='+',L(A(V('R1'),V('R2')),120),'condition'),criteria:['Hai điểm chạm độc lập khởi động gợn tròn thật','Tăng tối đa 10, chia phần còn lại ở nhịp tiếp xúc','Tính giao lần đầu theo tổng bán kính và đặt dấu tại điểm tiếp xúc','Gặp sớm · tổng bán kính 120','Thay ngưỡng 140 bằng 120, dấu xuất hiện khi hai vòng còn cách nhau.'],hint:'Hai tâm gần:Đổi tâm thành ±60, sửa cả ngưỡng tăng và ngưỡng giao.',printCompact:true
}
,{
id:'S240',bg:'ao-sen',positions:[[-170,-125],[170,-125],[0,-20],[145,25],[0,70]],sizes:[25,26,100,100,100],layers:[3,3,1,3,4],vars:['Bình nhỏ','Còn','Lần đầy','Bận'],hiddenVars:['Bận'],lists:{Dãy:[]},visibleLists:{Dãy:[8,90,130,122]},
guide:'Bình lớn chứa 11 đơn vị. Bấm bình nhỏ chọn cỡ 2, 3, 4. Bấm Ếch đong lần lượt từng bình đầy; mỗi lần rót đợi một nhịp và vạch nước hạ theo lượng còn. Dừng ngay khi còn ít hơn cỡ bình; ghi các lần rót và nước còn. Cá xóa lượt.',
scripts:[
[0,['flag'],S('Bình nhỏ',2),S('Bận',0),['send','Xóa']],
[1,['click'],['if',E(V('Bận'),0),[['send','Xóa']]]],
[3,['flag'],['wear','Một']],
[3,['click'],['if',E(V('Bận'),0),[S('Bình nhỏ',A(2,['mod',M(V('Bình nhỏ'),1),3])),['nextCostume']]]],
[0,['receive','Xóa'],S('Còn',11),S('Lần đầy',0),['wipe','Dãy'],['say',''],['send','Mực']],
[0,['click'],['if',E(V('Bận'),0),[S('Bận',1),['together','Đong']]]],
[0,['receive','Đong'],['send','Xóa'],['until',L(V('Còn'),V('Bình nhỏ')),[C('Còn',M(0,V('Bình nhỏ'))),C('Lần đầy',1),['push',V('Còn'),'Dãy'],['send','Mực'],['wait',.25]]],['say',J('Còn ',V('Còn'))],S('Bận',0)],
[4,['receive','Mực'],['sety',A(-90,X(14,V('Còn')))]]
],
gestures:[T([H(0),D(3)],{'Bình nhỏ':2,Còn:1,'Lần đầy':5,list:'9,7,5,3,1',fifthY:-76,Bận:0}),T([H(3),H(0),D(2.5)],{'Bình nhỏ':3,Còn:2,'Lần đầy':3,list:'8,5,2',fifthY:-62,fourthWear:2}),T([H(3),H(3),H(0),D(2.5)],{'Bình nhỏ':4,Còn:3,'Lần đầy':2,list:'7,3',fifthY:-48,fourthWear:3}),T([H(0),D(3),H(1)],{Còn:11,'Lần đầy':0,list:'',fifthY:64})],
bug:s=>bad(s,r=>r[0]==='<'&&r[1]?.[1]==='Còn',L(V('Còn'),A(V('Bình nhỏ'),2)),'condition'),criteria:['Chọn cỡ bình nhỏ; đặt lại lượng ban đầu','Lặp rót đầy, trừ đúng cỡ và hạ mực theo lượng còn','Dừng dưới cỡ bình; số lần đầy và dư đúng','Đong thiếu · dừng khi còn đủ một bình','So Còn với Bình nhỏ cộng 2 thay vì Bình nhỏ.'],hint:'Bình lớn khác:Thử 17 đơn vị và đo lại số lần đầy.',printCompact:true
},
{
id:'S241',bg:'thu-vien',positions:[[-165,-100],[165,-105],[0,-65],[0,105]],sizes:[28,27,72,95],vars:['Trang cuối','Một chữ','Hai chữ','Ba chữ','Tổng chữ','i'],hiddenVars:['i'],lists:{Trang:[9,10,99,100,123],Dãy:[]},visibleLists:{Dãy:[308,150,160,108]},varPositions:{'Trang cuối':[6,6],'Một chữ':[6,34],'Hai chữ':[6,62],'Ba chữ':[6,90],'Tổng chữ':[6,118]},
guide:'Bấm thẻ Trang cuối chọn 9,10,99,100,123. Bấm Bạn nhỏ: đếm số trang 1 chữ số (tối đa 9), 2 chữ số (tối đa 90), 3 chữ số (trên 99). Sách mở, Dãy ghi ba nhóm và Cú báo tổng chữ số cần in. Đổi trang cuối và tính lại, không đếm từng chữ số thủ công.',
scripts:[
[0,['flag'],S('i',1),S('Trang cuối',9),S('Một chữ',0),S('Hai chữ',0),S('Ba chữ',0),S('Tổng chữ',0),['wipe','Dãy']],
[3,['click'],S('i',A(1,['mod',V('i'),5])),S('Trang cuối',I(V('i'),'Trang')),['send','Chờ']],
[2,['flag'],['wear','Một']],
[2,['receive','Chờ'],['wear','Một']],
[1,['click'],['send','Tính']],
[0,['receive','Tính'],S('Một chữ',V('Trang cuối')),['if',G(V('Một chữ'),9),[S('Một chữ',9)]],S('Hai chữ',0),S('Ba chữ',0),['if',G(V('Trang cuối'),9),[S('Hai chữ',M(V('Trang cuối'),9))]],['if',G(V('Trang cuối'),99),[S('Hai chữ',90),S('Ba chữ',M(V('Trang cuối'),99))]],S('Tổng chữ',A(A(V('Một chữ'),X(2,V('Hai chữ'))),X(3,V('Ba chữ')))),['wipe','Dãy'],['push',J('1 chữ: ',V('Một chữ')),'Dãy'],['push',J('2 chữ: ',V('Hai chữ')),'Dãy'],['push',J('3 chữ: ',V('Ba chữ')),'Dãy'],['say',J('Tổng ',V('Tổng chữ'))],['send','Mở']],
[2,['receive','Mở'],['wear','Hai']]
],
gestures:[T([H(3),H(1)],{'Trang cuối':10,'Một chữ':9,'Hai chữ':1,'Ba chữ':0,'Tổng chữ':11,list:'1 chữ: 9,2 chữ: 1,3 chữ: 0',thirdWear:2}),T([H(1)],{'Trang cuối':9,'Một chữ':9,'Hai chữ':0,'Ba chữ':0,'Tổng chữ':9}),T([H(3),H(3),H(1)],{'Trang cuối':99,'Một chữ':9,'Hai chữ':90,'Ba chữ':0,'Tổng chữ':189}),T([H(3),H(3),H(3),H(1)],{'Trang cuối':100,'Một chữ':9,'Hai chữ':90,'Ba chữ':1,'Tổng chữ':192}),T([H(3),H(3),H(3),H(3),H(1)],{'Trang cuối':123,'Một chữ':9,'Hai chữ':90,'Ba chữ':24,'Tổng chữ':261})],
bug:s=>bad(s,r=>r[0]==='×'&&r[1]===2,X(1,V('Hai chữ'))),criteria:['Chọn được mốc trang sát biên 9/10,99/100','Tách đúng số trang mỗi độ dài chữ số','Nhân số trang theo chữ số, cộng đủ ba nhóm','Trang hai chữ thiếu · nhân 1','Đổi hệ số nhóm hai chữ số từ 2 thành 1.'],hint:'Thêm nhóm:Thử trang 1000 rồi thêm nhóm bốn chữ số.',printCompact:true
},
{
id:'S242',bg:'lop-hoc',positions:[[-90,-80],[55,-125],[-165,35],[170,-125]],sizes:[12,27,100,75],layers:[4,2,3,3],pen:true,vars:['Cạnh','Lớp','Ô','i','Bận'],hiddenVars:['i','Bận'],lists:{Dãy:[]},visibleLists:{Dãy:[335,100,130,145]},varPositions:{Cạnh:[6,6],Lớp:[6,34],Ô:[6,62]},
guide:'Bấm thẻ Cạnh để chọn 2,3,4,5. Bấm Rô-bốt: mỗi lớp k thêm hàng trên gồm k ô và cột phải gồm k-1 ô, không trùng góc; Bút vẽ từng ô vuông cạnh 28. Ô đếm tổng; Dãy ghi 1,3,5,7,9 theo lớp. Nút Xóa dọn nét.',
scripts:[
[0,['flag'],S('Cạnh',2),S('Bận',0),['send','Xóa']],
[2,['click'],['if',E(V('Bận'),0),[S('Cạnh',A(2,['mod',M(V('Cạnh'),1),4]))]]],
[3,['click'],['if',E(V('Bận'),0),[['send','Xóa']]]],
[0,['receive','Xóa'],['clear'],['up'],S('Ô',0),S('Lớp',0),['wipe','Dãy'],['go',-90,-80]],
[1,['click'],['if',E(V('Bận'),0),[S('Bận',1),['together','Lưới']]]],
[0,['receive','Lưới'],['send','Xóa'],['penColor','#315b7c'],['width',4],['repeat',V('Cạnh'),[C('Lớp',1),S('i',0),['repeat',M(X(2,V('Lớp')),1),[['either',L(V('i'),V('Lớp')),[['go',A(-90,X(28,V('i'))),A(-80,X(28,M(V('Lớp'),1)))]],[['go',A(-90,X(28,M(V('Lớp'),1))),A(-80,X(28,M(V('i'),V('Lớp'))))]]],['send','Ô vuông'],C('Ô',1),C('i',1)]],['push',M(X(2,V('Lớp')),1),'Dãy'],['penHue','color',20]]],S('Bận',0)],
[0,['receive','Ô vuông'],['dir',90],['down'],['repeat',4,[['move',28],['turn',-90]]],['up']]
],
gestures:[T([H(1),D(2)],{Cạnh:2,Lớp:2,Ô:4,list:'1,3',lines:16,penLength:448}),T([H(2),H(1),D(3)],{Cạnh:3,Lớp:3,Ô:9,list:'1,3,5',lines:36,penLength:1008}),T([H(2),H(2),H(2),H(1),D(4)],{Cạnh:5,Lớp:5,Ô:25,list:'1,3,5,7,9',lines:100,penLength:2800}),T([H(1),D(2),H(3)],{Ô:0,Lớp:0,list:'',penLength:0})],
bug:s=>{const path=findPath(s,r=>r[0]==='repeat'&&r[1]?.[0]==='-'&&r[1]?.[2]===1);const row=path.reduce((a,i)=>a[i],s);return {path,kind:'variable',wrong:['repeat',X(2,V('Lớp')),row[2]]}},criteria:['Chọn cạnh từ 2 đến 5, xóa lưới cũ','Mỗi viền thêm 2k-1 ô không trùng góc','Vẽ thật đủ ô, tổng k² và dãy số lẻ đúng','Viền trùng góc · lặp 2k','Bỏ trừ 1 trong số ô của lớp.'],hint:'Cạnh sáu:Thêm n=6 và kiểm 1+3+…+11.',printCompact:true
},
{
id:'S248',bg:'ao-sen',positions:[[-175,-125],[52,-140],[0,-15],[-145,35],[145,35],[0,-30]],sizes:[26,26,100,100,100,100],layers:[3,3,1,3,3,4],vars:['Vào','Ra','Nước','Tổng vào','Tổng ra','Tràn','Cạn','Phút','Thực ra','Bận'],hiddenVars:['Thực ra','Bận'],varPositions:{Vào:[6,6],Ra:[6,34],Nước:[180,6],'Tổng vào':[180,34],'Tổng ra':[180,62],Tràn:[6,62],Cạn:[6,90],Phút:[180,90]},lists:{Dãy:[]},visibleLists:{Dãy:[326,190,148,125]},
guide:'Bể tối đa 12, có 6 đơn vị ban đầu. Bấm hai van chọn tốc độ vào/ra 1 hoặc 5 mỗi phút. Bấm Ếch chạy 6 phút: tính nước ròng, nếu trên 12 cộng tràn, nếu dưới 0 giảm lượng ra thực tế còn đủ để bể cạn. Ghi số phút chạm 0, tổng vào/ra và mực thật. Cá xóa lượt.',
scripts:[
[0,['flag'],S('Vào',5),S('Ra',1),S('Bận',0),['send','Xóa']],
[3,['flag'],['wear','Hai']],
[4,['flag'],['wear','Một']],
[3,['click'],['if',E(V('Bận'),0),[S('Vào',M(6,V('Vào'))),['nextCostume']]]],
[4,['click'],['if',E(V('Bận'),0),[S('Ra',M(6,V('Ra'))),['nextCostume']]]],
[1,['click'],['if',E(V('Bận'),0),[['send','Xóa']]]],
[0,['receive','Xóa'],S('Nước',6),S('Tổng vào',0),S('Tổng ra',0),S('Tràn',0),S('Cạn',0),S('Phút',0),['wipe','Dãy'],['send','Mực']],
[0,['click'],['if',E(V('Bận'),0),[S('Bận',1),['together','Chạy']]]],
[0,['receive','Chạy'],['send','Xóa'],['repeat',6,[C('Phút',1),C('Tổng vào',V('Vào')),C('Nước',V('Vào')),S('Thực ra',V('Ra')),['if',L(V('Nước'),V('Thực ra')),[S('Thực ra',V('Nước'))]],C('Tổng ra',V('Thực ra')),C('Nước',M(0,V('Thực ra'))),['if',G(V('Nước'),12),[C('Tràn',M(V('Nước'),12)),S('Nước',12)]],['if',E(V('Nước'),0),[C('Cạn',1)]],['push',J(J('Phút ',V('Phút')),J(': ',V('Nước'))),'Dãy'],['send','Mực'],['wait',.25]]],S('Bận',0)],
[5,['receive','Mực'],['sety',A(-85,X(12,V('Nước')))]]
],
gestures:[T([H(0),D(3)],{Vào:5,Ra:1,Nước:12,'Tổng vào':30,'Tổng ra':6,Tràn:18,Cạn:0,Phút:6,sixthY:59,list:'Phút 1: 10,Phút 2: 12,Phút 3: 12,Phút 4: 12,Phút 5: 12,Phút 6: 12'}),T([H(3),H(4),H(0),D(3)],{Vào:1,Ra:5,Nước:0,'Tổng vào':6,'Tổng ra':12,Tràn:0,Cạn:5,sixthY:-85}),T([H(4),H(0),D(3)],{Vào:5,Ra:5,Nước:6,'Tổng vào':30,'Tổng ra':30,Tràn:0,Cạn:0,sixthY:-13}),T([H(0),{waitVar:{Phút:6}},D(.5),H(1)],{Nước:6,Tràn:0,Cạn:0,Phút:0,list:'',sixthY:-13})],
bug:s=>bad(s,r=>r[0]==='set'&&r[1]==='Nước'&&r[2]===12,S('Nước',13)),criteria:['Hai van đổi riêng mức 1/5, bể ban đầu 6','Tính lượng vào/ra thật theo từng phút, chặn 0 và 12','Ghi đúng tràn, phút cạn và mực nước theo 6 phút','Bể vượt sức chứa · chặn ở 13','Đổi giá trị chặn Nước từ 12 thành 13.'],hint:'Bể rộng hơn:Đổi sức chứa 15 và dự đoán lượng tràn mới.',printCompact:true
},
{
id:'S249',bg:'thu-vien',positions:[[-155,-110],[0,-125],[65,-110],[-125,75],[115,90]],sizes:[26,27,70,100,75],vars:['Đầu','Cuối','Trang','Đảo','N','Số đẹp','i','Bận'],hiddenVars:['N','i','Bận'],lists:{DauL:[1,90,100],CuoiL:[12,120,145],Dãy:[]},visibleLists:{Dãy:[333,115,135,165]},varPositions:{Đầu:[6,6],Cuối:[6,34],Trang:[145,6],Đảo:[145,34],'Số đẹp':[6,62]},
guide:'Bấm thẻ Đoạn trang chọn 1–12, 90–120 hoặc 100–145. Bấm Bạn nhỏ: mỗi trang tách chữ số cuối bằng chia dư 10, ghép dần vào Đảo, bỏ chữ số cuối khỏi N. Nếu Đảo=Trang thì ghi vào Dãy. Cú báo số trang đẹp, Sách mở. Xóa bằng nút Xóa để làm lại.',
scripts:[
[0,['flag'],S('i',1),S('Đầu',1),S('Cuối',12),S('Bận',0),['send','Xóa']],
[3,['click'],['if',E(V('Bận'),0),[S('i',A(1,['mod',V('i'),3])),S('Đầu',I(V('i'),'DauL')),S('Cuối',I(V('i'),'CuoiL')),['send','Xóa']]]],
[4,['click'],['if',E(V('Bận'),0),[['send','Xóa']]]],
[0,['receive','Xóa'],['wipe','Dãy'],S('Số đẹp',0),S('Trang',V('Đầu')),S('Đảo',0),['say',''],['send','Khép']],
[2,['receive','Khép'],['wear','Một']],
[2,['receive','Mở'],['wear','Hai']],
[1,['click'],['if',E(V('Bận'),0),[S('Bận',1),['together','Đếm']]]],
[0,['receive','Đếm'],['send','Xóa'],['repeat',A(M(V('Cuối'),V('Đầu')),1),[S('N',V('Trang')),S('Đảo',0),['until',E(V('N'),0),[S('Đảo',A(X(10,V('Đảo')),['mod',V('N'),10])),S('N',['/',M(V('N'),['mod',V('N'),10]),10])]],['if',E(V('Đảo'),V('Trang')),[['push',V('Trang'),'Dãy'],C('Số đẹp',1)]],C('Trang',1)]],C('Trang',-1),['say',J('Số đẹp: ',V('Số đẹp'))],['send','Mở'],S('Bận',0)]
],
gestures:[T([H(3),H(1),D(3)],{Đầu:90,Cuối:120,Trang:120,Đảo:21,'Số đẹp':3,list:'99,101,111',thirdWear:2}),T([H(1),D(2)],{Đầu:1,Cuối:12,Trang:12,Đảo:21,'Số đẹp':10,list:'1,2,3,4,5,6,7,8,9,11'}),T([H(3),H(3),H(1),D(4)],{Đầu:100,Cuối:145,Trang:145,Đảo:541,'Số đẹp':5,list:'101,111,121,131,141'}),T([H(3),H(1),D(3),H(4)],{'Số đẹp':0,list:'',Trang:90,Đảo:0,thirdWear:1})],
bug:s=>bad(s,r=>r[0]==='set'&&r[1]==='Đảo'&&r[2]?.[0]==='+',S('Đảo',A(V('Đảo'),['mod',V('N'),10]))),criteria:['Chọn đúng đoạn trang có biên đầu/cuối','Tách chữ số cuối và đảo bằng nhân 10; xét từng trang','Ghi đúng trang đối xứng, không lặp, xóa được','Đảo số thành tổng chữ số · bỏ nhân 10','Bỏ phép nhân 10 khi ghép chữ số vào Đảo.'],hint:'Đoạn dài:Thử 950–1050 và tìm số trang đẹp qua biên 1000.',printCompact:true
},
{
id:'S288',bg:'bien-dao',positions:[[-80,-60],[-170,-125],[0,30],[145,-125]],sizes:[25,24,55,100],vars:['Gió','Dòng','Nhịp','Đảo','Ngược','Bên','Bận','N'],hiddenVars:['Bên','Bận','N'],lists:{Dãy:[]},visibleLists:{Dãy:[335,7,135,150]},varPositions:{Gió:[6,6],Dòng:[6,34],Nhịp:[145,6],Đảo:[145,34],Ngược:[6,62]},
guide:'Bấm Cá chọn gió khởi đầu +35 hoặc -35; bấm thẻ Nhịp chọn 6 hoặc 10. Bấm thuyền bắt đầu x=-80, mỗi nhịp đi 25 cộng Dòng. Khi qua khác phía phao x=0 thì đảo Dòng một lần (đúng x=0 chưa tính). Ngược đếm bước lùi, Dãy ghi x thuyền. Thử đổi gió và số nhịp.',
scripts:[
[0,['flag'],S('Gió',35),S('Nhịp',10),S('Bận',0),S('Đảo',0),S('Ngược',0),S('Dòng',35),['wipe','Dãy'],['go',-80,-60]],
[1,['click'],['if',E(V('Bận'),0),[S('Gió',X(-1,V('Gió')))]]],
[3,['click'],['if',E(V('Bận'),0),[S('Nhịp',M(16,V('Nhịp')))]]],
[0,['click'],['if',E(V('Bận'),0),[S('Bận',1),['together','Đi']]]],
[0,['receive','Đi'],['go',-80,-60],S('Dòng',V('Gió')),S('Bên',-1),S('Đảo',0),S('Ngược',0),S('N',0),['wipe','Dãy'],['repeat',V('Nhịp'),[S('N',A(25,V('Dòng'))),['dx',V('N')],['if',L(V('N'),0),[C('Ngược',1)]],['if',L(X(['pos'],V('Bên')),0),[S('Bên',X(-1,V('Bên'))),S('Dòng',X(-1,V('Dòng'))),C('Đảo',1)]],['push',['pos'],'Dãy'],['wait',.2]]],S('Bận',0)]
],
gestures:[T([H(0),D(3)],{Gió:35,Nhịp:10,Dòng:-35,Đảo:3,Ngược:7,x:30,list:'-20,40,30,20,10,0,-10,50,40,30'}),T([H(3),H(0),D(2.4)],{Gió:35,Nhịp:6,Dòng:-35,Đảo:1,Ngược:4,x:0,list:'-20,40,30,20,10,0'}),T([H(1),H(0),D(3)],{Gió:-35,Đảo:0,Ngược:10,x:-180,list:'-90,-100,-110,-120,-130,-140,-150,-160,-170,-180'}),T([H(0),D(.2),H(0),D(3)],{Đảo:3,Ngược:7,x:30,Bận:0})],
bug:s=>bad(s,r=>r[0]==='<'&&r[1]?.[0]==='×',['not',G(X(['pos'],V('Bên')),0)],'condition'),criteria:['Chọn gió và số nhịp độc lập','Tính bước 25 + Dòng, chỉ đảo khi đổi phía thật','Ghi tọa độ và đếm bước ngược, không đếm x=0 thành vượt','Đảo sớm · tính x=0 là qua phao','Đổi so sánh tích <0 thành ≤0.'],hint:'Dòng mạnh:Thử độ lớn của gió 40 và đo lượt lùi.',printCompact:true
},
{
id:'S289',bg:'san-truong',positions:[[0,-130],[-155,-90],[-120,90],[150,100]],sizes:[23,27,66,92],vars:['Bước','x đầu','x sau','Đoán','Sai','Giai','Bước đo'],hiddenVars:['Giai'],varPositions:{Bước:[6,6],'x đầu':[145,6],'x sau':[285,6],Đoán:[6,34],Sai:[145,34],'Bước đo':[285,34]},
guide:'Bấm thẻ Bước chọn 40/70. Bấm Bóng lấy mẫu: x đầu=-120 ở y90, sau 1 giây Bóng tới y=0; hệ thống ghi x sau và bước thực. Kéo Bạn nhỏ dọc hàng y=-130 để dự đoán x Bóng tại y=-90 ở giây kế. Bấm Thỏ: Thỏ chạy tới dự đoán, Bóng chạy tiếp cùng bước, đo Sai là khoảng cách thật theo x. Bấm Bóng để thử lại.',
scripts:[
[2,['flag'],S('Bước',40),S('Giai',0),S('Sai',0),S('Đoán',0),S('Bước đo',0),['go',-120,90],['send','Đặt']],
[3,['click'],['if',or(E(V('Giai'),0),E(V('Giai'),4)),[S('Bước',M(110,V('Bước')))]]],
[2,['click'],['if',or(E(V('Giai'),0),E(V('Giai'),4)),[S('Giai',1),['together','Đo']]]],
[2,['receive','Đo'],['go',-120,90],['send','Đặt'],S('x đầu',['pos']),['glide',1,A(['pos'],V('Bước')),0],S('x sau',['pos']),S('Bước đo',M(V('x sau'),V('x đầu'))),S('Sai',0),S('Giai',2)],
[0,['receive','Đặt'],['go',0,-130],S('Đoán',0)],
[1,['receive','Đặt'],['go',-155,-90]],
[0,['click'],['if',E(V('Giai'),2),[['until',not(['pressed']),[['x',['mx']]]],S('Đoán',['pos'])]]],
[1,['click'],['if',E(V('Giai'),2),[S('Giai',3),['together','Đón']]]],
[1,['receive','Đón'],['glide',1,V('Đoán'),-90]],
[2,['receive','Đón'],['glide',1,A(V('x sau'),V('Bước đo')),-90],S('Sai',abs(M(['pos'],V('Đoán')))),S('Giai',4),['say',J('Lệch ',V('Sai'))]]
],
gestures:[T([H(2),D(1.6),{drag:[[0,-130],[-20,-130],[-40,-130]],startActor:0},H(1),D(1.6)],{Bước:40,'x đầu':-120,'x sau':-80,'Bước đo':40,Đoán:-40,Sai:0,thirdX:-40,other:-40,thirdY:-90,otherY:-90,Giai:4}),T([H(2),D(1.6),{drag:[[0,-130],[20,-130],[40,-130]],startActor:0},H(1),D(1.6)],{Bước:40,Đoán:40,Sai:80,thirdX:-40,other:40}),T([H(3),H(2),D(1.6),{drag:[[0,-130],[10,-130],[20,-130]],startActor:0},H(1),D(1.6)],{Bước:70,'x sau':-50,'Bước đo':70,Đoán:20,Sai:0,thirdX:20,other:20}),T([H(1),D(.5)],{Giai:0,Sai:0})],
bug:s=>bad(s,r=>r[0]==='glide'&&r[3]===-90&&r[2]?.[0]==='+',['glide',1,V('x sau'),-90]),criteria:['Đo hai vị trí bóng thật để suy ra bước','Kéo Bạn nhỏ dự đoán x đón; Thỏ chạy theo dự đoán','Bóng đi tiếp cùng bước và đo sai lệch thật','Dự đoán hụt · bóng đứng ở x sau','Bỏ cộng bước khi bóng đi tới hàng đón.'],hint:'Gió khác:Cho bóng đổi tốc độ ở mẫu thứ hai và thử dự đoán lại.',printCompact:true
},
{
id:'S290',bg:'lop-hoc',positions:[[-30,-120],[-150,-125],[0,15],[145,-125]],sizes:[27,30,78,95],vars:['Tốc','Phút','Tới','Nhận','Chờ','Dài nhất','Bận'],hiddenVars:['Bận'],lists:{Dãy:[]},visibleLists:{Dãy:[335,100,133,155]},varPositions:{Tốc:[6,6],Phút:[6,34],Tới:[145,6],Nhận:[145,34],Chờ:[6,62],'Dài nhất':[145,62]},
guide:'Bấm thẻ Tốc cho 1 hoặc 2 thư tới mỗi phút mô phỏng. Bấm Đồng hồ bắt đầu 6 phút (1 giây/phút). Thư vẫn tới đều dù không bấm nhận. Bấm Bạn nhỏ mỗi lần chỉ xử lý 1 thư đang chờ, không nhận khi rỗng. Dài nhất nhớ đỉnh hàng chờ kể cả sau khi đã xử lý.',
scripts:[
[1,['flag'],S('Tốc',1),S('Bận',0),['send','Xóa']],
[3,['click'],['if',E(V('Bận'),0),[S('Tốc',M(3,V('Tốc')))]]],
[1,['receive','Xóa'],S('Phút',0),S('Tới',0),S('Nhận',0),S('Chờ',0),S('Dài nhất',0),['wipe','Dãy'],['send','Báo']],
[1,['click'],['if',E(V('Bận'),0),[S('Bận',1),['together','Giờ']]]],
[1,['receive','Giờ'],['send','Xóa'],['repeat',6,[['wait',1],C('Phút',1),C('Tới',V('Tốc')),C('Chờ',V('Tốc')),['if',G(V('Chờ'),V('Dài nhất')),[S('Dài nhất',V('Chờ'))]],['push',V('Chờ'),'Dãy'],['send','Báo']]],S('Bận',0)],
[0,['click'],['if',G(V('Chờ'),0),[C('Chờ',-1),C('Nhận',1),['send','Báo']]]],
[2,['receive','Báo'],['say',J('Chờ: ',V('Chờ'))],['either',E(V('Chờ'),0),[['wear','Hai']],[['wear','Một']]]]
],
gestures:[T([H(3),H(1),D(7.5)],{Tốc:2,Phút:6,Tới:12,Nhận:0,Chờ:12,'Dài nhất':12,list:'2,4,6,8,10,12',Bận:0}),T([H(1),D(7.5)],{Tốc:1,Phút:6,Tới:6,Nhận:0,Chờ:6,'Dài nhất':6,list:'1,2,3,4,5,6',Bận:0}),T([H(1),{waitVar:{Phút:1}},H(0),{waitVar:{Phút:2}},H(0),D(5)],{Tới:6,Nhận:2,Chờ:4,'Dài nhất':4,list:'1,1,1,2,3,4'}),T([H(3),H(1),{waitVar:{Phút:1}},H(0),{waitVar:{Phút:2}},H(0),D(5)],{Tốc:2,Tới:12,Nhận:2,Chờ:10,'Dài nhất':10,list:'2,3,4,6,8,10'}),T([H(0),H(1),{waitVar:{Phút:6}},D(.4),H(0),H(0)],{Tới:6,Nhận:2,Chờ:4,'Dài nhất':6})],
bug:s=>bad(s,r=>r[0]==='add'&&r[1]==='Chờ'&&r[2]?.[1]==='Tốc',C('Chờ',1)),criteria:['Chọn tốc độ thư tới mỗi phút; đồng hồ độc lập','Bấm nhận một thư khi có thư, không nhận rỗng','Chờ=Tới−Nhận và giữ đỉnh dù nhận bớt','Hàng chờ sai · tốc 2 vẫn chỉ thêm 1','Thay cộng Tốc thành cộng 1.'],hint:'Ca nhanh:Thử tốc 3, tìm nhịp nhận đủ để hàng không tăng.',printCompact:true
},
{
id:'S298',bg:'cho-que',positions:[[-160,75],[0,15],[-170,-20],[0,85],[135,85],[0,-115],[170,-35]],sizes:[22,28,55,88,85,100,90],layers:[3,3,6,3,3,1,4],vars:['Tên','Phí','Tuyến','Sai tên','Sai phí','Sai tuyến','Đạt','Sẵn','Báo'],hiddenVars:['Sẵn','Phí','Tuyến'],varPositions:{Tên:[6,6],'Sai tên':[145,6],'Sai phí':[300,6],'Sai tuyến':[6,34],Đạt:[160,34],Báo:[285,34]},
guide:'Bấm Bạn đổi tên Mai/Lạ; bấm Tem đổi phí 3/2; bấm Tuyến đổi A/B. Kéo Lá thư tới tâm Rô-bốt trong 35 bước. Kiểm theo thứ tự: tên phải Mai, phí đủ 3, tuyến A; chỉ ghi lý do sai đầu tiên, đưa thư tới một khay và tăng đúng một bộ đếm. Nút Thư mới đưa thư về nguồn, giữ thống kê. Thư đã vào khay không nhận lần nữa; thả ngoài quầy trả về.',
scripts:[
[1,['flag'],S('Tên','Mai'),S('Phí',3),S('Tuyến','A'),S('Sai tên',0),S('Sai phí',0),S('Sai tuyến',0),S('Đạt',0),['send','Mới']],
[0,['click'],['if',E(V('Sẵn'),1),[['either',E(V('Tên'),'Mai'),[S('Tên','Lạ')],[S('Tên','Mai')]]]]],
[3,['flag'],['wear','Một']],
[3,['click'],['if',E(V('Sẵn'),1),[S('Phí',M(5,V('Phí'))),['nextCostume']]]],
[4,['flag'],['wear','Một']],
[4,['click'],['if',E(V('Sẵn'),1),[['either',E(V('Tuyến'),'A'),[S('Tuyến','B')],[S('Tuyến','A')]],['nextCostume']]]],
[6,['click'],['send','Mới']],
[2,['receive','Mới'],S('Sẵn',1),S('Báo','Chờ thư'),['go',-170,-20]],
[2,['click'],['if',E(V('Sẵn'),1),[['until',not(['pressed']),[['goMouse','_mouse_']]],['either',L(['distance','Rô-bốt'],35),[S('Sẵn',0),['either',not(E(V('Tên'),'Mai')),[C('Sai tên',1),S('Báo','Sai tên'),['go',-135,-106]],[['either',L(V('Phí'),3),[C('Sai phí',1),S('Báo','Sai phí'),['go',-45,-106]],[['either',not(E(V('Tuyến'),'A')),[C('Sai tuyến',1),S('Báo','Sai tuyến'),['go',45,-106]],[C('Đạt',1),S('Báo','Đạt'),['go',135,-106]]]]]]],S('Sẵn',0)],[['go',-170,-20],S('Báo','Ngoài quầy')]]]]]
],
gestures:[T([H(0),H(3),H(4),{drag:[[-170,-20],[-80,0],[0,15]],startActor:2}],{'Sai tên':1,'Sai phí':0,'Sai tuyến':0,Đạt:0,Báo:'Sai tên',thirdX:-135,thirdY:-106,Sẵn:0}),T([H(3),H(4),{drag:[[-170,-20],[-80,0],[0,15]],startActor:2}],{'Sai tên':0,'Sai phí':1,'Sai tuyến':0,Đạt:0,Báo:'Sai phí',thirdX:-45}),T([H(4),{drag:[[-170,-20],[-80,0],[0,15]],startActor:2}],{'Sai tên':0,'Sai phí':0,'Sai tuyến':1,Đạt:0,Báo:'Sai tuyến',thirdX:45}),T([{drag:[[-170,-20],[-80,0],[0,15]],startActor:2},{drag:[[135,-106],[60,-60],[0,15]],startActor:2}],{Đạt:1,'Sai tên':0,'Sai phí':0,'Sai tuyến':0,Báo:'Đạt',thirdX:135,thirdY:-106}),T([{drag:[[-170,-20],[-80,0],[0,15]],startActor:2},H(6),H(3),{drag:[[-170,-20],[-80,0],[0,15]],startActor:2}],{Đạt:1,'Sai phí':1,Báo:'Sai phí',thirdX:-45}),T([{drag:[[-170,-20],[-100,-40],[-80,-60]],startActor:2}],{Đạt:0,'Sai tên':0,Báo:'Ngoài quầy',thirdX:-170,thirdY:-20,Sẵn:1})],
bug:s=>bad(s,r=>r[0]==='not'&&r[1]?.[0]==='='&&r[1][1]?.[1]==='Tên',E(V('Tên'),'Mai'),'condition'),criteria:['Chọn tên, phí, tuyến; kéo tới đúng vùng nhận','Kiểm ba điều kiện theo thứ tự, chỉ lấy lỗi đầu','Ghi đúng một khay, giữ thống kê và chặn lặp','Lọc sai thứ tự · tên lạ được qua','Đảo điều kiện sai tên làm thư tên lạ qua bước đầu.'],hint:'Thêm loại thư:Cho tên Nam được nhận theo tuyến B và sửa thứ tự kiểm.',printCompact:true
},
{
id:'S299',bg:'khu-vuon',positions:[[-120,-60],[48,105],[50,-67],[150,-125],[-155,-125]],sizes:[30,22,30,90,90],vars:['Giờ','Hao','Dự báo','Ngày','Dùng','Hoãn','Lịch đều','Tiết kiệm','i','R','Bận'],hiddenVars:['i','R','Bận'],lists:{GioL:[6,12,17],HaoL:[1,3,2],MuaL:[0,1,0,1,0,0,0,0,0,0,1,0,1,0,1],Dãy:[]},visibleLists:{Dãy:[335,54,135,152]},varPositions:{Giờ:[6,6],Hao:[6,34],'Dự báo':[130,6],Ngày:[130,34],Dùng:[6,62],Hoãn:[130,62],'Lịch đều':[6,90],'Tiết kiệm':[130,90]},
guide:'Bấm Mặt Trời chọn giờ 6/12/17, hao tương ứng 1/3/2. Bấm Dự báo chọn A=0 (2 ngày sắp mưa), B=1 (khô cả 5 ngày), C=2 (3 ngày sắp mưa). Cây cần 4 đơn vị ròng/ngày: nếu sắp mưa đủ thì hoãn, nếu không tưới 4+Hao. Bấm Mầm chạy 5 ngày; giọt đổi kích cỡ khi tưới hoặc ẩn khi hoãn. So Dùng với lịch đều (tưới đủ 5 ngày cùng giờ). Lịch đều cho biết chênh lệch.',
scripts:[
[0,['flag'],S('i',1),S('Giờ',6),S('Hao',1),S('Dự báo',0),S('Bận',0),S('Dùng',0),S('Hoãn',0),S('Ngày',0),S('Lịch đều',25),S('Tiết kiệm',0),['wipe','Dãy']],
[1,['click'],['if',E(V('Bận'),0),[S('i',A(1,['mod',V('i'),3])),S('Giờ',I(V('i'),'GioL')),S('Hao',I(V('i'),'HaoL'))]]],
[3,['click'],['if',E(V('Bận'),0),[S('Dự báo',['mod',A(V('Dự báo'),1),3]),['nextCostume']]]],
[3,['flag'],['wear','Một']],
[0,['click'],['if',E(V('Bận'),0),[S('Bận',1),['together','Lịch']]]],
[0,['receive','Lịch'],['size',30],S('Dùng',0),S('Hoãn',0),S('Ngày',0),S('Lịch đều',X(5,A(4,V('Hao')))),S('Tiết kiệm',0),['wipe','Dãy'],['repeat',5,[C('Ngày',1),S('R',I(A(X(5,V('Dự báo')),V('Ngày')),'MuaL')),['either',E(V('R'),1),[C('Hoãn',1),['push',J(J(V('Ngày'),': '),'hoãn'),'Dãy']],[C('Dùng',A(4,V('Hao'))),['push',J(J(V('Ngày'),': tưới '),A(4,V('Hao'))),'Dãy']]],['send','Nước'],['grow',5],['wait',.2]]],S('Tiết kiệm',M(V('Lịch đều'),V('Dùng'))),S('Bận',0)],
[2,['receive','Nước'],['either',E(V('R'),1),[['hide']],[['show'],['size',X(10,A(4,V('Hao')))]]]],
[4,['click'],['if',E(V('Bận'),0),[['say',J('Tiết kiệm ',V('Tiết kiệm'))]]]]
],
gestures:[T([H(0),D(2.5),H(4)],{Giờ:6,Hao:1,'Dự báo':0,Ngày:5,Dùng:15,Hoãn:2,'Lịch đều':25,'Tiết kiệm':10,list:'1: tưới 5,2: hoãn,3: tưới 5,4: hoãn,5: tưới 5',size:55,thirdVisible:1,thirdSize:50,say:'Tiết kiệm 10'}),T([H(1),H(0),D(2.5)],{Giờ:12,Hao:3,Dùng:21,Hoãn:2,'Lịch đều':35,'Tiết kiệm':14,thirdSize:70}),T([H(1),H(1),H(3),H(0),D(2.5)],{Giờ:17,Hao:2,'Dự báo':1,Dùng:30,Hoãn:0,'Lịch đều':30,'Tiết kiệm':0,thirdSize:60}),T([H(3),H(3),H(0),D(2.5)],{'Dự báo':2,Dùng:10,Hoãn:3,'Lịch đều':25,'Tiết kiệm':15,thirdVisible:0,list:'1: hoãn,2: tưới 5,3: hoãn,4: tưới 5,5: hoãn'})],
bug:s=>bad(s,r=>r[0]==='='&&r[1]?.[1]==='R',E(V('R'),0),'condition'),criteria:['Chọn giờ để tính hao và chọn chuỗi dự báo','Mỗi ngày sắp mưa thì hoãn, nếu khô tưới 4+Hao','Ghi 5 ngày, so tổng với lịch đều, giọt và cây đổi thật','Tưới ngược lịch · mưa tưới khô hoãn','Đảo điều kiện R=1 thành R=0.'],hint:'Tuần bảy ngày:Thêm hai ngày và so lại lịch tưới.',printCompact:true
}
,
{
id:'S317',bg:'bien-dao',positions:[[-150,-65],[145,-65],[-75,65],[75,65]],sizes:[26,28,90,90],vars:['Lượt'],
guide:'Bấm phao đỏ để Cá sang thuyền. Phao xanh làm mất một lượt; 3 lượt sai thì không cứu được Cá. Cờ xanh bắt đầu lại.',
scripts:[
[0,['flag'],S('Lượt',3),['go',-150,-65]],
[2,['click'],['if',G(V('Lượt'),0),[['send','Cứu']]]],
[3,['click'],['if',G(V('Lượt'),0),[C('Lượt',-1)]]],
[0,['receive','Cứu'],['glide',.5,145,-65]]
],
gestures:[T([H(3)],{Lượt:2,x:-150}),T([H(2),D(1)],{Lượt:3,x:145}),T([H(3),H(3),H(3),H(2),D(1)],{Lượt:0,x:-150}),T([H(3),H(2),D(1)],{Lượt:2,x:145})],
bug:s=>bad(s,r=>r[0]==='add'&&r[1]==='Lượt',C('Lượt',1)),criteria:['Cờ xanh có 3 lượt và Cá ở bờ','Bấm đúng phao đỏ, Cá về thuyền','Sai mất lượt; hết lượt không cứu','Sai phao · tăng lượt','Thay trừ 1 thành cộng 1.'],hint:'Hai lần sai:Thử bấm hai phao xanh rồi phao đỏ.'
},
{
id:'S327',bg:'ao-sen',positions:[[-130,5],[150,-125],[-100,-40]],sizes:[26,26,100],layers:[4,3,1],vars:['Bên','Mốc'],lists:{Lệch:[-60,60]},
guide:'Ếch bấm để đổi bên đứng (1 trái, 2 phải). Lá mỗi lần bấm trượt 50 bước nếu Ếch đứng bên ngược chiều nghiêng; lá đổi nghiêng sau mỗi nhịp. Đứng cùng chiều thì Ếch rơi, Mốc 5; Mốc 4 là tới bờ. Cờ xanh đặt lại; Cá chờ ở bờ.',
scripts:[
[0,['flag'],S('Bên',1),S('Mốc',0),['go',-130,5]],
[0,['click'],S('Bên',M(3,V('Bên'))),['dx',I(V('Bên'),'Lệch')]],
[2,['flag'],['go',-100,-40],['wear','Một']],
[2,['click'],['if',L(V('Mốc'),4),[['either',E(V('Bên'),['costume','number']),[['dx',50],C('Mốc',1),['nextCostume'],['send','Trượt']],[['send','Rơi']]]]]],
[0,['receive','Trượt'],['dx',50]],
[0,['receive','Rơi'],['sety',-90],S('Mốc',5)]
],
gestures:[T([H(2)],{Bên:1,thirdWear:2,Mốc:1,x:-80,thirdX:-50}),T([H(0),H(2)],{Bên:2,Mốc:5,y:-90,thirdX:-100}),T([H(2),H(0),H(2),H(0),H(2),H(0),H(2)],{Mốc:4,x:130,thirdX:100,y:5}),T([H(2),H(2)],{Mốc:5,y:-90,thirdX:-50})],
bug:s=>bad(s,r=>r[0]==='='&&r[1]?.[1]==='Bên',not(E(V('Bên'),['costume','number'])),'condition'),criteria:['Đổi bên đứng thật','Chỉ trượt khi đứng ngược chiều nghiêng','Lá đổi nghiêng, 4 nhịp hoặc rơi','Lá nghiêng · chọn cùng chiều','Đảo điều kiện bên chống nghiêng.'],hint:'Nghiêng mạnh:Thử góc 25 độ.'
},
{
id:'S346',bg:'khu-vuon',positions:[[0,-125],[177,-125],[-120,5],[0,5],[120,5],[82,-125]],sizes:[27,28,100,100,100,85],vars:['Bó','Cần đỏ','Cần vàng','Cần tím','Đỏ','Vàng','Tím','Thừa','Thiếu','Đủ','Thừa đỏ','Thừa vàng','Thừa tím'],hiddenVars:['Thừa đỏ','Thừa vàng','Thừa tím'],varPositions:{Bó:[6,6],'Cần đỏ':[6,34],'Cần vàng':[145,34],'Cần tím':[285,34],Đỏ:[6,62],Vàng:[145,62],Tím:[285,62],Thừa:[6,90],Thiếu:[145,90],Đủ:[285,90]},lists:{Dãy:[]},visibleLists:{Dãy:[6,225,195,116]},
guide:'Bấm Bướm đổi bó A (2 đỏ,1 vàng,1 tím) hoặc B (1 đỏ,2 vàng,2 tím). Bấm từng bông để lấy, không vượt hạn màu; nếu đã đủ màu thì tăng Thừa nhưng không lấy thêm. Ong kiểm số thiếu/thừa riêng từng màu. Xóa giỏ giữ mẫu bó.',
scripts:[
[1,['flag'],S('Bó',1),S('Cần đỏ',2),S('Cần vàng',1),S('Cần tím',1),['send','Xóa']],
[1,['click'],S('Bó',M(3,V('Bó'))),S('Cần đỏ',M(3,V('Bó'))),S('Cần vàng',V('Bó')),S('Cần tím',V('Bó')),['send','Xóa']],
[5,['click'],['send','Xóa']],
[0,['receive','Xóa'],S('Đỏ',0),S('Vàng',0),S('Tím',0),S('Thừa',0),S('Thừa đỏ',0),S('Thừa vàng',0),S('Thừa tím',0),S('Thiếu',A(A(V('Cần đỏ'),V('Cần vàng')),V('Cần tím'))),S('Đủ',0),['wipe','Dãy'],['say','']],
[2,['click'],['either',L(V('Đỏ'),V('Cần đỏ')),[C('Đỏ',1),C('Thiếu',-1)],[C('Thừa',1),C('Thừa đỏ',1)]]],
[3,['click'],['either',L(V('Vàng'),V('Cần vàng')),[C('Vàng',1),C('Thiếu',-1)],[C('Thừa',1),C('Thừa vàng',1)]]],
[4,['click'],['either',L(V('Tím'),V('Cần tím')),[C('Tím',1),C('Thiếu',-1)],[C('Thừa',1),C('Thừa tím',1)]]],
[0,['click'],['wipe','Dãy'],['push',J(J('Đỏ thiếu ',M(V('Cần đỏ'),V('Đỏ'))),J(' / thừa ',V('Thừa đỏ'))),'Dãy'],['push',J(J('Vàng thiếu ',M(V('Cần vàng'),V('Vàng'))),J(' / thừa ',V('Thừa vàng'))),'Dãy'],['push',J(J('Tím thiếu ',M(V('Cần tím'),V('Tím'))),J(' / thừa ',V('Thừa tím'))),'Dãy'],['either',E(V('Thiếu'),0),[S('Đủ',1),['say','Đủ bó']],[S('Đủ',0),['say',J('Thiếu ',V('Thiếu'))]]]]
],
gestures:[T([H(2),H(2),H(2),H(3),H(4),H(0)],{Bó:1,Đỏ:2,Vàng:1,Tím:1,Thừa:1,Thiếu:0,Đủ:1,list:'Đỏ thiếu 0 / thừa 1,Vàng thiếu 0 / thừa 0,Tím thiếu 0 / thừa 0'}),T([H(2),H(4),H(0)],{Đỏ:1,Vàng:0,Tím:1,Thiếu:2,Đủ:0,list:'Đỏ thiếu 1 / thừa 0,Vàng thiếu 1 / thừa 0,Tím thiếu 0 / thừa 0'}),T([H(1),H(2),H(3),H(3),H(4),H(4),H(0)],{Bó:2,Đỏ:1,Vàng:2,Tím:2,Thiếu:0,Đủ:1,Thừa:0}),T([H(2),H(0),H(5),H(0)],{Đỏ:0,Vàng:0,Tím:0,Thiếu:4,Thừa:0,Đủ:0})],
bug:s=>bad(s,r=>r[0]==='<'&&r[1]?.[1]==='Đỏ',not(G(V('Đỏ'),V('Cần đỏ'))),'condition'),criteria:['Đổi đúng hai công thức bó, xóa số lượng','Mỗi màu có giới hạn độc lập, không lấy thừa','Tính thiếu từng màu, tổng và phát hiện đủ bó','Hái quá giới hạn đỏ','Thay nhỏ hơn thành nhỏ hơn hoặc bằng.'],hint:'Bó C:Thử số lượng 3,2,1.',printCompact:true
},
{
id:'S347',bg:'lop-hoc',positions:[[-170,-123],[62,-135],[-30,65],[-30,-38],[-30,0]],sizes:[25,28,100,100,100],layers:[4,4,3,3,1],vars:['Trên','Dưới','Đầu','Dài','Hướng','i','j','Vị trí','Đúng','Liền','Gốc','X0'],hiddenVars:['i','j','Vị trí','Liền','Gốc','X0'],varPositions:{Trên:[6,6],Dưới:[145,6],Đúng:[280,6],Đầu:[6,34],Dài:[145,34],Hướng:[280,34]},lists:{SoA:[1,1,2],SoB:[2,2,1],Dich:[1,1,2,2,2,1],Dãy:[]},visibleLists:{Dãy:[350,178,126,165]},
guide:'Kéo hàng trên hoặc dưới sang phải ít nhất 40 bước để xoay vòng ba số; kéo phải lần nữa để đổi tiếp. Đọc phép tính ngay bên dưới từng số. Bấm Rô-bốt để đánh dấu sáu ô, tìm chuỗi đúng liên tiếp dài nhất theo hàng hoặc cột (hòa ưu tiên hàng trên), xóa đúng chuỗi đó trên bảng Dãy. Thẻ số đặt hai hàng lại.',
scripts:[
[0,['flag'],['send','Xóa']],
[0,['click'],['send','Xóa']],[0,['receive','Xóa'],S('Trên',0),S('Dưới',0),['send','Đổi'],['wipe','Dãy'],S('Dài',0),S('Đúng',0)],
[2,['receive','Đổi'],['wear',A(V('Trên'),1)]],
[3,['receive','Đổi'],['wear',A(V('Dưới'),1)]],
[2,['click'],S('X0',['mx']),['until',not(['pressed']),[['x',A(-30,M(['mx'],V('X0')))]]],['if',G(['pos'],9),[S('Trên',['mod',A(V('Trên'),1),3])]],['x',-30],['send','Đổi']],
[3,['click'],S('X0',['mx']),['until',not(['pressed']),[['x',A(-30,M(['mx'],V('X0')))]]],['if',G(['pos'],9),[S('Dưới',['mod',A(V('Dưới'),1),3])]],['x',-30],['send','Đổi']],
[1,['click'],['wipe','Dãy'],S('Đúng',0),S('i',1),['repeat',6,[['either',L(V('i'),4),[S('Vị trí',I(A(1,['mod',A(M(V('i'),1),V('Trên')),3]),'SoA'))],[S('Vị trí',I(A(1,['mod',A(M(V('i'),4),V('Dưới')),3]),'SoB'))]],['either',E(V('Vị trí'),I(V('i'),'Dich')),[['push',1,'Dãy'],C('Đúng',1)],[['push',0,'Dãy']]],C('i',1)]],
 S('Dài',0),S('Đầu',0),S('Hướng','Hàng'),S('i',1),['repeat',2,[S('Liền',0),['repeat',3,[['either',E(I(V('i'),'Dãy'),1),[C('Liền',1),['if',G(V('Liền'),V('Dài')),[S('Dài',V('Liền')),S('Đầu',A(M(V('i'),V('Liền')),1))]]],[S('Liền',0)]],C('i',1)]]]],
 S('i',1),['repeat',3,[['if',and(E(I(V('i'),'Dãy'),1),E(I(A(V('i'),3),'Dãy'),1)),[['if',L(V('Dài'),2),[S('Dài',2),S('Đầu',V('i')),S('Hướng','Cột')]]]],C('i',1)]],
 S('i',V('Đầu')),['repeat',V('Dài'),[['replace',V('i'),'Xóa','Dãy'],['either',E(V('Hướng'),'Cột'),[C('i',3)],[C('i',1)]]]]]
],
gestures:[T([{drag:[[-70,65],[0,65],[20,65]],startActor:2},{drag:[[-70,-38],[0,-38],[20,-38]],startActor:3},H(1)],{Trên:1,Dưới:1,Đúng:2,Dài:2,Đầu:1,Hướng:'Cột',list:'Xóa,0,0,Xóa,0,0'}),T([H(1)],{Trên:0,Dưới:0,Đúng:6,Dài:3,Đầu:1,Hướng:'Hàng',list:'Xóa,Xóa,Xóa,1,1,1'}),T([{drag:[[-70,65],[0,65],[20,65]],startActor:2},{drag:[[-70,-38],[0,-38],[20,-38]],startActor:3},{drag:[[-70,-38],[0,-38],[20,-38]],startActor:3},H(1)],{Trên:1,Dưới:2,Đúng:2,Dài:1,Đầu:1,Hướng:'Hàng',list:'Xóa,0,0,0,1,0'}),T([{drag:[[-70,65],[0,65],[20,65]],startActor:2},H(0),H(1)],{Trên:0,Dưới:0,Đúng:6,Dài:3})],
bug:s=>bad(s,r=>r[0]==='<'&&r[1]?.[1]==='Dài',L(V('Dài'),1),'condition'),criteria:['Kéo hai hàng độc lập, xoay vòng số','Tính đúng từng ô với kết quả phép tính','Quét liên tiếp cả hàng và cột, đánh dấu đúng chuỗi dài nhất','Bỏ chuỗi dọc dài hơn','Chỉ xét cột khi dài hàng <1 thay vì <2.'],hint:'Thêm hàng ba:Thêm kết quả đích và quét cột ba ô.',printCompact:true,printBreak:{7:4},printSplit:8
},
{
id:'S348',bg:'duong-pho',positions:[[-175,-77],[-135,45],[-175,-32],[-155,-135],[0,-135],[155,-135]],sizes:[25,24,55,94,94,94],layers:[4,3,5,3,3,3],vars:['Nặng','Tuyến','Bước','Còn','A còn','B còn','Đã giao','A xong','B xong','Bận','i','Phí','Mốc'],hiddenVars:['i','Phí','Mốc','Bận'],varPositions:{Nặng:[6,6],Tuyến:[145,6],Bước:[280,6],Còn:[6,34],'A còn':[145,34],'B còn':[280,34],'Đã giao':[6,62],'A xong':[6,90],'B xong':[145,90]},lists:{XA:[-55,65,175],YA:[0,30,-77],CA:[4,2,4],XB:[-100,-35,35,105,175],YB:[-65,-30,-65,-30,-77],CB:[1,1,1,1,1],Dãy:[]},visibleLists:{Dãy:[326,65,146,124]},
guide:'Bấm Nặng chọn thư 1/3, chọn A ba bước dốc (4,2,4 phí nền) hoặc B năm bước phẳng (mỗi bước 1). Bấm Bạn nhỏ giao với 18 năng lượng, mỗi bước trả phí nền + trọng lượng. Thiếu năng lượng thì dừng trước bước, thư vẫn chưa tới đích. Đi cả hai tuyến cùng trọng lượng để so.',
scripts:[
[0,['flag'],S('Nặng',1),S('Tuyến',1),S('Bận',0),['send','Xóa']],
[3,['flag'],['wear','Một']],
[3,['click'],['if',E(V('Bận'),0),[S('Nặng',M(4,V('Nặng'))),['nextCostume'],['send','Xóa']]]],
[4,['click'],['if',E(V('Bận'),0),[S('Tuyến',1)]]],
[5,['click'],['if',E(V('Bận'),0),[S('Tuyến',2)]]],
[0,['receive','Xóa'],S('A còn','—'),S('B còn','—'),S('A xong',0),S('B xong',0),S('Còn',18),S('Đã giao',0),S('Bước',0),['wipe','Dãy'],['go',-175,-77],['send','Mang']],
[0,['click'],['if',E(V('Bận'),0),[S('Bận',1),['together','Đi']]]],
[0,['receive','Đi'],S('Còn',18),S('Bước',0),S('Đã giao',0),['wipe','Dãy'],['go',-175,-77],['send','Mang'],S('i',1),S('Mốc',3),['if',E(V('Tuyến'),2),[S('Mốc',5)]],['repeat',V('Mốc'),[['either',E(V('Tuyến'),1),[S('Phí',A(I(V('i'),'CA'),V('Nặng')))], [S('Phí',A(I(V('i'),'CB'),V('Nặng')))]],['if',not(L(V('Còn'),V('Phí'))),[C('Còn',M(0,V('Phí'))),C('Bước',1),['either',E(V('Tuyến'),1),[['glide',.25,I(V('i'),'XA'),I(V('i'),'YA')]],[['glide',.25,I(V('i'),'XB'),I(V('i'),'YB')]]],['send','Mang'],['push',V('Còn'),'Dãy'],C('i',1)]]]],['if',E(V('Bước'),V('Mốc')),[S('Đã giao',1)]],['either',E(V('Tuyến'),1),[S('A còn',V('Còn')),S('A xong',V('Đã giao'))],[S('B còn',V('Còn')),S('B xong',V('Đã giao'))]],['either',E(V('Đã giao'),1),[['say','Đã tới']],[['say','Hết sức trước bước']]],S('Bận',0)],
[2,['receive','Mang'],['go', ['ofX','x position','Bạn nhỏ'],A(['ofY','y position','Bạn nhỏ'],42)]]
],
gestures:[T([H(4),H(0),D(2),H(5),H(0),D(2.8)],{Nặng:1,Tuyến:2,Bước:5,Còn:8,'A còn':5,'B còn':8,'Đã giao':1,'A xong':1,'B xong':1,list:'16,14,12,10,8',x:175,y:-77,thirdX:175,thirdY:-35}),T([H(3),H(4),H(0),D(2)],{Nặng:3,Tuyến:1,Bước:2,Còn:6,'A còn':6,'Đã giao':0,x:65,y:30,list:'11,6'}),T([H(3),H(5),H(0),D(2.5)],{Nặng:3,Tuyến:2,Bước:4,Còn:2,'B còn':2,'Đã giao':0,x:105,y:-30}),T([H(4),H(0),D(2),H(3)],{Nặng:3,'A còn':'—','B còn':'—',Bước:0,Còn:18,x:-175})],
bug:s=>bad(s,r=>r[0]==='set'&&r[1]==='Phí'&&r[2]?.[1]?.[2]==='CA',S('Phí',I(V('i'),'CA'))),criteria:['Chọn trọng lượng, giữ so sánh cùng loại thư','Mỗi bước trả phí trước khi đi thật, dừng khi không đủ','Ghi năng lượng riêng và có tới đích hay không','Phí A quên thư nặng','Bỏ cộng Nặng ở phí tuyến A.'],hint:'Pin 24:Thử 24 năng lượng và phân tích tuyến nào tới.',printCompact:true,printBreak:{7:10},printSplit:8
}
,
{
id:'S366',bg:'lop-hoc',positions:[[-165,-100],[165,-100],[90,40]],sizes:[27,29,100],vars:[],
guide:'Nhìn thẻ sáng, đợi tắt rồi chọn lại vị trí trong hàng. Hàng có 2 thẻ, đúng mới tăng lên 3 và 4 thẻ. Chọn sai không tăng số; không được chọn lúc đang sáng. Cờ xanh chơi lại.',
scripts:[
[2,['flag'],['wear','Một'],['wait',.8],['wear','Hai']],
[2,['click'],['if',E(['round',['/', ['mx'],60]],['/', ['costume','number'],2]),[['nextCostume'],['wait',.8],['nextCostume']]]]
],
gestures:[T([D(1),P(60,40,'Dãy thẻ'),D(1),P(120,40,'Dãy thẻ'),D(1),P(180,40,'Dãy thẻ'),D(1)],{thirdWear:8}),T([D(1),P(0,40,'Dãy thẻ')],{thirdWear:2}),T([D(1),P(60,40,'Dãy thẻ'),D(1),P(0,40,'Dãy thẻ')],{thirdWear:4}),T([P(60,40,'Dãy thẻ'),D(1)],{thirdWear:2})],
bug:s=>bad(s,r=>r[0]==='='&&r[2]?.[0]==='/',E(['round',['/', ['mx'],60]],1),'condition'),criteria:['Nhìn thẻ sáng, chọn khi đã tắt','Đúng mới tăng từ 2 lên 3 rồi 4 thẻ','Sai không tăng, đúng hết báo hoàn thành','Luôn chọn ô đầu','So với 1 thay vì số thứ tự màn.'],hint:'Thay thứ tự sáng:Đổi các mặt thẻ và điều kiện tương ứng.'
},
{
id:'S384',bg:'thanh-pho-dem',positions:[[-165,-112],[165,-112],[0,-95],[0,35]],sizes:[28,28,60,100],vars:['Dài','Đúng','Vị trí','Pha','Chọn','i','Kỷ lục'],hiddenVars:['i','Chọn','Pha'],varPositions:{Dài:[6,6],Đúng:[145,6],'Vị trí':[285,6],'Kỷ lục':[6,34]},lists:{Mẫu:[1,3,2,1,2,3]},
guide:'Bấm Cửa trăng xem dãy 2 đèn đầu, từng ô sáng rồi tắt. Sau khi hết dãy, bấm các ô A/B/C theo thứ tự. Đúng hết thì kỷ lục tăng và lượt sau có thêm một đèn; sai thì phải xem lại cùng mức. Không nhận bấm lúc đang chiếu.',
scripts:[
[3,['flag'],S('Dài',2),S('Đúng',0),S('Kỷ lục',0),S('Pha',0),['wear','Bốn']],
[2,['click'],['if',E(V('Pha'),0),[S('Pha',1),['together','Chiếu']]]],
[3,['receive','Chiếu'],S('Vị trí',1),S('Đúng',0),S('i',1),['repeat',V('Dài'),[['wear',I(V('i'),'Mẫu')],['wait',.45],['wear','Bốn'],['wait',.25],C('i',1)]],S('Pha',2)],
[3,['click'],['if',E(V('Pha'),2),[S('Chọn',['round',A(2,['/', ['mx'],100])]),['either',E(V('Chọn'),I(V('Vị trí'),'Mẫu')),[C('Đúng',1),C('Vị trí',1),['if',G(V('Vị trí'),V('Dài')),[S('Kỷ lục',V('Dài')),['if',L(V('Dài'),6),[C('Dài',1)]],S('Pha',0)]]],[S('Pha',0),['say','Xem lại']]]]]]
],
gestures:[T([H(2),D(1.8),P(-100,35,'Bộ đèn'),P(100,35,'Bộ đèn')],{Dài:3,Đúng:2,'Kỷ lục':2,Pha:0,'Vị trí':3,fourthWear:4}),T([H(2),D(1.8),P(0,35,'Bộ đèn')],{Dài:2,Đúng:0,'Kỷ lục':0,Pha:0}),T([H(2),D(1.8),P(-100,35,'Bộ đèn'),P(100,35,'Bộ đèn'),H(2),D(2.6),P(-100,35,'Bộ đèn'),P(100,35,'Bộ đèn'),P(0,35,'Bộ đèn')],{Dài:4,Đúng:3,'Kỷ lục':3,Pha:0}),T([H(2),D(.2),P(100,35,'Bộ đèn'),D(1.8)],{Dài:2,Đúng:0,Pha:2,'Vị trí':1})],
bug:s=>bad(s,r=>r[0]==='='&&r[1]?.[1]==='Chọn',E(V('Chọn'),I(1,'Mẫu')),'condition'),criteria:['Đèn chỉ sáng theo thứ tự, tắt giữa nhịp','Nhớ đúng từng ô, không nhận lúc chiếu','Hoàn tất tăng chiều dài; sai xem lại','Luôn so với ô đầu','Thay vị trí hiện tại bằng 1.'],hint:'Dãy mới:Đổi Mẫu, thử hai lượt.'
},
{
id:'S385',bg:'san-truong',positions:[[-75,-130],[75,-130],[0,-12]],sizes:[27,27,100],layers:[4,4,1],vars:['Tầng','Mốc','Thỏ','Rùa'],hiddenVars:['Mốc'],varPositions:{Tầng:[6,6],Thỏ:[145,6],Rùa:[285,6]},
guide:'Bấm Thỏ leo 40 bước, bấm Rùa leo 30 bước. Ba tầng lần lượt y=-50,30,110. Ai tới mốc trước thì dẫn tầng; cả hai chuyển tới mốc, người về sau xuất phát cao hơn 20 bước ở tầng kế. Tầng hiện 4 nghĩa là đã hết ba tầng, dừng. Cờ xanh đua lại.',
scripts:[
[0,['flag'],S('Tầng',1),S('Mốc',-50),S('Thỏ',0),S('Rùa',0),['go',-75,-130]],
[1,['flag'],['go',75,-130]],
[0,['click'],['if',L(V('Tầng'),4),[['dy',40],['if',not(L(['height'],V('Mốc'))),[['sety',V('Mốc')],C('Thỏ',1),['send','Bù Rùa'],['send','Tầng']]]]]],
[1,['click'],['if',L(V('Tầng'),4),[['dy',30],['if',not(L(['height'],V('Mốc'))),[['sety',V('Mốc')],C('Rùa',1),['send','Bù Thỏ'],['send','Tầng']]]]]],
[0,['receive','Bù Thỏ'],['sety',A(V('Mốc'),X(20,L(V('Tầng'),3)))]],
[1,['receive','Bù Rùa'],['sety',A(V('Mốc'),X(20,L(V('Tầng'),3)))]],
[2,['receive','Tầng'],C('Tầng',1),C('Mốc',80)]
],
gestures:[T([H(0),H(0),D(.5)],{Tầng:2,Mốc:30,Thỏ:1,Rùa:0,y:-50,otherY:-30}),T([H(1),H(1),H(1),D(.5)],{Tầng:2,Thỏ:0,Rùa:1,y:-30,otherY:-50}),T([H(0),H(0),D(.5),H(1),H(1),D(.5),H(0),H(0),D(.5),H(1)],{Tầng:4,Thỏ:2,Rùa:1,y:110,otherY:110}),T([H(0),H(1)],{Tầng:1,y:-90,otherY:-100,Thỏ:0,Rùa:0})],
bug:s=>({path:[5,...findPath(s[5],r=>r[0]==='×'&&r[1]===20)],kind:'variable',wrong:X(0,L(V('Tầng'),3))}),criteria:['Hai bạn leo thật theo lượt bấm','Ai tới trước được tính đúng một tầng','Người về sau xuất phát cao 20, dừng tầng 3','Bù bước sai · không cộng 20','Bỏ 20 bước cho người về sau.'],hint:'Tầng cao:Đổi mỗi tầng 100 bước.'
},
{
id:'S386',bg:'san-truong',positions:[[-175,-112],[175,-112],[-125,35],[0,35],[125,35]],sizes:[27,35,100,100,100],upright:false,vars:['Góc','Thông','Qua','Bận'],hiddenVars:['Bận'],varPositions:{Góc:[6,6],Thông:[145,6],Qua:[285,6]},
guide:'Bấm cửa A để quay trục +90°, bấm cửa B quay ngược; cửa C đi theo A. A và C quay cùng chiều, B quay ngược chiều. Chỉ khi ba khe nằm ngang mới mở khóa và Bạn đi qua. Bấm Bạn khi còn dọc thì bị chặn; đang đi qua thì khóa thao tác quay. Cờ xanh đặt lại.',
scripts:[
[0,['flag'],S('Góc',0),S('Thông',0),S('Qua',0),S('Bận',0),['go',-175,-112],['send','Quay']],
[0,['click'],['if',E(V('Bận'),0),[['either',E(V('Thông'),1),[S('Bận',1),['glide',.3,-175,35],['glide',.8,175,35],['glide',.3,175,-112],S('Qua',1),S('Bận',0),['say','Thông đường']],[['say','Chưa thẳng']]]]]],
[2,['click'],['if',E(V('Bận'),0),[C('Góc',90),['send','Quay']]]],
[3,['click'],['if',E(V('Bận'),0),[C('Góc',-90),['send','Quay']]]],
[2,['receive','Quay'],['dir',V('Góc')]],
[3,['receive','Quay'],['dir',X(-1,V('Góc'))]],
[4,['receive','Quay'],['dir',V('Góc')]],
[1,['receive','Quay'],['either',E(['mod',V('Góc'),180],90),[S('Thông',1),['hide']],[S('Thông',0),['show']]]]
],
gestures:[T([H(2),H(0),D(1.9)],{Góc:90,thirdDir:90,fourthDir:-90,fifthDir:90,Thông:1,otherVisible:0,Qua:1,x:175}),T([H(3)],{Góc:-90,thirdDir:-90,fourthDir:90,fifthDir:-90,Thông:1}),T([H(2),H(2),H(0)],{Góc:180,thirdDir:180,fourthDir:180,fifthDir:180,Thông:0,otherVisible:1,Qua:0,x:-175}),T([H(2),H(0),D(.1),H(3),D(1.9)],{Góc:90,Thông:1,Qua:1,x:175,Bận:0})],
bug:s=>bad(s,r=>r[0]==='dir'&&r[1]?.[0]==='×',['dir',V('Góc')]),criteria:['Quay theo hai chiều','Ba cửa quay thật, B ngược A/C','Chỉ mở lối khi khe ngang, Bạn đi qua','Cửa giữa quay sai chiều','Bỏ nhân -1 tại cửa giữa.'],hint:'Thêm cửa:Thử cửa D ngược chiều C.'
},
{
id:'S390',bg:'lop-hoc',positions:[[-170,80],[170,-110],[-155,-104],[0,-125]],sizes:[30,27,100,95],vars:['Màn','Đã khôi phục','Sai','Khuyết','Chọn','Pha','i','Vị trí'],hiddenVars:['i','Pha','Vị trí'],varPositions:{Màn:[6,6],'Đã khôi phục':[145,6],Sai:[285,6],Khuyết:[6,34],Chọn:[145,34]},lists:{Mẫu:[3,1,4,2,5],Dãy:[]},visibleLists:{Dãy:[160,90,170,160]},
guide:'Bấm Xem dãy: ghi nhớ 5 số trong 1 giây rồi ô khuyết biến mất. Màn 1 khuyết ô 2; màn 2 khuyết ô 1 và 4; màn 3 khuyết ô 3 và 5. Bấm thẻ chọn số 1–5, bấm Bạn để điền ô ? đầu tiên. Sai không thay dãy, đúng hết mở màn sau; không xóa khi chưa khôi phục.',
scripts:[
[1,['flag'],S('Màn',1),S('Đã khôi phục',0),S('Sai',0),S('Khuyết',0),S('Chọn',1),S('Pha',0),['wipe','Dãy']],
[2,['flag'],['wear','Một']],
[2,['click'],S('Chọn',A(1,['mod',V('Chọn'),5])),['nextCostume']],
[3,['click'],['if',and(E(V('Pha'),0),L(V('Màn'),4)),[S('Pha',1),['together','Xem']]]],
[1,['receive','Xem'],S('i',1),['wipe','Dãy'],['repeat',5,[['push',I(V('i'),'Mẫu'),'Dãy'],C('i',1)]],['wait',1],S('Khuyết',1),['either',E(V('Màn'),1),[['replace',2,'?','Dãy']],[S('Khuyết',2),['either',E(V('Màn'),2),[['replace',1,'?','Dãy'],['replace',4,'?','Dãy']],[['replace',3,'?','Dãy'],['replace',5,'?','Dãy']]]]],S('Pha',2)],
[1,['click'],['if',E(V('Pha'),2),[S('Vị trí',['itemnum','?','Dãy']),['either',E(V('Chọn'),I(V('Vị trí'),'Mẫu')),[['replace',V('Vị trí'),V('Chọn'),'Dãy'],C('Đã khôi phục',1),C('Khuyết',-1),['if',E(V('Khuyết'),0),[C('Màn',1),S('Pha',0),['say','Khôi phục đủ']]]],[C('Sai',1),['say','Chưa đúng']]]]]],
[0,['click'],['send','Báo']],
[1,['receive','Báo'],['say',J('Còn khuyết ',V('Khuyết'))]]
],
gestures:[T([H(3),D(1.5),H(1),H(3),D(1.5),H(2),H(2),H(1),H(2),H(2),H(2),H(2),H(1)],{Màn:3,'Đã khôi phục':3,Sai:0,Khuyết:0,Pha:0,list:'3,1,4,2,5'}),T([H(3),D(1.5),H(2),H(1),H(3)],{Màn:1,'Đã khôi phục':0,Sai:1,Khuyết:1,Pha:2,list:'3,?,4,2,5'}),T([H(3),D(1.5),H(1),H(3),D(1.5)],{Màn:2,'Đã khôi phục':1,Khuyết:2,list:'?,1,4,?,5'}),T([H(3),D(1.5),H(1),H(1)],{Màn:2,'Đã khôi phục':1,Sai:0,Khuyết:0,list:'3,1,4,2,5'}),T([H(3),D(1.5),H(1),H(3),D(1.5),H(2),H(2),H(1),H(2),H(2),H(2),H(2),H(1),H(3),D(1.5),H(2),H(2),H(1),H(2),H(1),H(3)],{Màn:4,'Đã khôi phục':5,Sai:0,Khuyết:0,Pha:0,list:'3,1,4,2,5',thirdWear:5})],
bug:s=>bad(s,r=>r[0]==='itemnum'&&r[1]==='?',['itemnum',1,'Dãy']),criteria:['Hiện đủ dãy rồi làm khuyết theo màn','Tìm vị trí khuyết đầu tiên, so đúng số','Khôi phục toàn màn mới tăng cấp, sai không ghi đè','Điền nhầm ô · tìm số 1','Tìm ô chứa 1 thay vì dấu ?.'],hint:'Màn 4:Thử ba ô khuyết cùng lúc.',printCompact:true
}

,
{
id:'S428',bg:'dong-co',positions:[[-150,-105],[-150,-48],[150,-110],[0,12]],sizes:[27,25,70,100],layers:[3,4,3,1],pen:true,vars:['Tuyến','Dài','Thẳng','Chênh','i'],hiddenVars:['i'],lists:{XA:[-120,-60,0,60,120],YA:[-48,32,57,32,-48],YB:[-48,7,32,7,-48],DA:[0,100,65,65,100],DB:[0,81.394,65,65,81.394]},varPositions:{Tuyến:[6,6],Dài:[145,6],Thẳng:[285,6],Chênh:[6,34]},
guide:'Bấm Bạn nhỏ để đổi đường cong cao/thấp. Bấm Thước: Bút đi qua năm mốc trên đường cong, cộng độ dài giữa các mốc theo số đo từng đoạn (đã đo trước). Sau đó vẽ đường thẳng nối hai đầu để so. Đường cong cao dài hơn; số đo là gần đúng theo đoạn gấp khúc.',
scripts:[[0,['flag'],S('Tuyến',1),['send','Đổi']],[0,['click'],S('Tuyến',M(3,V('Tuyến'))),['send','Đổi']],[3,['receive','Đổi'],['wear',V('Tuyến')]],[2,['click'],['send','Đo']],[1,['receive','Đo'],['clear'],['up'],['go',-120,-48],S('Dài',0),S('i',2),['penColor','#236d96'],['width',3],['down'],['repeat',4,[['either',E(V('Tuyến'),1),[['go',I(V('i'),'XA'),I(V('i'),'YA')],C('Dài',I(V('i'),'DA'))],[['go',I(V('i'),'XA'),I(V('i'),'YB')],C('Dài',I(V('i'),'DB'))]],C('i',1)]],['up'],S('Dài',['round',V('Dài')]),S('Thẳng',240),S('Chênh',M(V('Dài'),V('Thẳng'))),['penColor','#d59036'],['down'],['go',-120,-48],['up']]],
gestures:[T([H(2)],{Tuyến:1,Dài:330,Thẳng:240,Chênh:90,penLength:570}),T([H(0),H(2)],{Tuyến:2,Dài:293,Thẳng:240,Chênh:53}),T([H(2),H(0),H(2)],{Tuyến:2,Dài:293,Thẳng:240,Chênh:53,x:-150})],bug:s=>bad(s,r=>r[0]==='set'&&r[1]==='Thẳng',S('Thẳng',200)),criteria:['Chọn đường cong cao hoặc thấp','Cộng đúng khoảng cách giữa bốn đoạn liên tiếp','Vẽ dây nối hai đầu, so phần dài hơn','Dây nối bị đo sai','Đặt đường thẳng 200 thay vì 240.'],hint:'Đường nhiều mốc:Thêm mốc giữa hai đoạn để đo sát đường cong.',printCompact:true
},
{
id:'S429',bg:'lop-hoc',positions:[[-145,-40],[170,-115],[-5,-120],[110,10]],sizes:[36,26,90,100],vars:['Giờ A','Giờ B','Lệch','Ngày','A','B','Tổng'],hiddenVars:['Tổng'],varPositions:{'Giờ A':[6,6],'Giờ B':[145,6],Lệch:[285,6],Ngày:[6,34],A:[145,34],B:[285,34]},lists:{Tên:['Hà Nội','Tokyo','London'],Múi:[7,9,0]},
guide:'Bấm Đồng hồ A chọn thành phố xuất phát, bấm Đồng hồ B chọn thành phố đích; Mốc tăng giờ A 6 giờ theo vòng 24. Bạn nhỏ tính giờ địa phương B bằng hiệu múi giờ: Hà Nội +7, Tokyo +9, London +0 (giả định giờ chuẩn). Ngày -1/0/1 là hôm trước/cùng ngày/hôm sau. Hai đồng hồ hiện tên và số giờ.',
scripts:[[1,['flag'],S('A',1),S('B',2),S('Giờ A',22),['send','Tính']],[0,['click'],S('A',A(1,['mod',V('A'),3])),['send','Tính']],[3,['click'],S('B',A(1,['mod',V('B'),3])),['send','Tính']],[2,['click'],S('Giờ A',['mod',A(V('Giờ A'),6),24]),['send','Tính']],[1,['receive','Tính'],S('Lệch',M(I(V('B'),'Múi'),I(V('A'),'Múi'))),S('Tổng',A(V('Giờ A'),V('Lệch'))),S('Ngày',['math','floor',['/',V('Tổng'),24]]),S('Giờ B',['mod',V('Tổng'),24]),['send','Hiện']],[0,['receive','Hiện'],['say',J(I(V('A'),'Tên'),J(' · ',V('Giờ A')))]],[3,['receive','Hiện'],['say',J(I(V('B'),'Tên'),J(' · ',V('Giờ B')))]]],
gestures:[T([H(2),H(2),H(2),H(2)],{'Giờ A':22,'Giờ B':0,Lệch:2,Ngày:1,A:1,B:2}),T([H(2),H(3)],{'Giờ A':4,'Giờ B':21,Lệch:-7,Ngày:-1,B:3}),T([H(0),H(2)],{'Giờ A':4,'Giờ B':4,Lệch:0,Ngày:0,A:2,B:2}),T([H(3)],{'Giờ A':22,'Giờ B':15,Lệch:-7,Ngày:0})],
bug:s=>bad(s,r=>r[0]==='set'&&r[1]==='Lệch',S('Lệch',M(I(V('A'),'Múi'),I(V('B'),'Múi')))),criteria:['Chọn độc lập hai địa điểm và giờ A','Tính hiệu múi giờ có dấu','Chuẩn hóa giờ 0–23 và đổi ngày đúng','Đổi ngược múi giờ','Lấy múi A trừ B thay B trừ A.'],hint:'Múi mới:Thêm Sydney +10 giờ chuẩn và thử sang ngày.',printCompact:true
},
{
id:'S439',bg:'lop-hoc',positions:[[-165,-110],[160,-80],[-140,15],[0,-100]],sizes:[28,36,100,100],vars:['Điện','Dưới','Vượt','Tiền thấp','Tiền cao','Tổng','Vạch','Đã tính'],hiddenVars:['Đã tính'],lists:{Dãy:[]},visibleLists:{Dãy:[300,79,166,116]},varPositions:{Điện:[6,6],Dưới:[145,6],Vượt:[285,6],'Tiền thấp':[6,34],'Tiền cao':[145,34],Tổng:[285,34],Vạch:[6,62]},
guide:'Bấm Công tắc quay mức 0/4/8/12/16 kWh. Bấm thẻ đổi ngưỡng 8 hoặc 12; giá minh họa 2 nghìn/kWh dưới ngưỡng, 3 nghìn phần vượt. Bấm Bạn nhỏ lập hóa đơn, ghi hai dòng tiền riêng và tổng. Đèn sáng theo mức dùng. Hóa đơn cũ được xóa khi đổi mức.',
scripts:[[0,['flag'],S('Điện',0),S('Vạch',8),['send','Xóa']],[2,['flag'],['wear','Một']],[2,['click'],S('Điện',['mod',A(V('Điện'),4),20]),['nextCostume'],['send','Xóa']],[3,['click'],S('Vạch',M(20,V('Vạch'))),['nextCostume'],['send','Xóa']],[3,['flag'],['wear','Một']],[1,['receive','Xóa'],['effect','brightness',X(3,V('Điện'))],S('Dưới',0),S('Vượt',0),S('Tiền thấp',0),S('Tiền cao',0),S('Tổng',0),S('Đã tính',0),['wipe','Dãy']],[0,['click'],S('Dưới',V('Điện')),['if',G(V('Điện'),V('Vạch')),[S('Dưới',V('Vạch'))]],S('Vượt',M(V('Điện'),V('Dưới'))),S('Tiền thấp',X(2,V('Dưới'))),S('Tiền cao',X(3,V('Vượt'))),S('Tổng',A(V('Tiền thấp'),V('Tiền cao'))),['wipe','Dãy'],['push',J('Thấp: ',V('Tiền thấp')),'Dãy'],['push',J('Cao: ',V('Tiền cao')),'Dãy'],['push',J('Tổng: ',V('Tổng')),'Dãy'],S('Đã tính',1)]],
gestures:[T([H(2),H(2),H(2),H(0)],{Điện:12,Dưới:8,Vượt:4,'Tiền thấp':16,'Tiền cao':12,Tổng:28,list:'Thấp: 16,Cao: 12,Tổng: 28',otherBrightness:36}),T([H(2),H(2),H(0)],{Điện:8,Dưới:8,Vượt:0,Tổng:16}),T([H(2),H(2),H(2),H(3),H(0)],{Điện:12,Vạch:12,Dưới:12,Vượt:0,Tổng:24}),T([H(0)],{Điện:0,Tổng:0,list:'Thấp: 0,Cao: 0,Tổng: 0'}),T([H(2),H(0),H(2)],{Điện:8,'Đã tính':0,list:''})],
bug:s=>bad(s,r=>r[0]==='set'&&r[1]==='Tiền cao'&&Array.isArray(r[2]),S('Tiền cao',X(2,V('Vượt')))),criteria:['Chọn mức dùng và ngưỡng','Chia đúng hai phần tại vạch, tính tiền riêng','Hóa đơn mới thay cũ; đèn sáng theo lượng dùng','Phần vượt sai giá','Nhân phần vượt với 2 thay vì 3.'],hint:'Giá ba bậc:Thêm ngưỡng 16, phần vượt thứ hai.',printCompact:true
},
{
id:'S440',bg:'khu-vuon',positions:[[-170,-105],[170,-105],[-144,0],[-24,0],[0,-113]],sizes:[26,26,88,88,95],vars:['Bướm','Ếch','Mốc','Đúng','Sai','Giống','Khác','Pha'],hiddenVars:['Pha','Bướm','Ếch'],lists:{B:['Trứng','Sâu','Nhộng','Bướm'],F:['Trứng','Nòng nọc','Nòng nọc có chân','Ếch'],Dãy:[]},visibleLists:{Dãy:[302,71,170,160]},varPositions:{Mốc:[6,6],Đúng:[145,6],Sai:[285,6],Giống:[6,34],Khác:[145,34]},
guide:'Bấm hai thẻ vòng đời để chọn giai đoạn (1 trứng, 2 con non, 3 thay đổi, 4 trưởng thành). Ghép từ mốc 1 đến 4, bấm So để kiểm; sai không tiến. Bướm và Ếch sáng dần theo mốc vừa ghép; bảng ghi tên. Cả hai có giai đoạn cùng tên Trứng (không phải cùng hình dạng), sau đó tên giai đoạn khác; quan sát Nhộng so với Nòng nọc có chân.',
scripts:[[4,['flag'],S('Bướm',1),S('Ếch',1),S('Mốc',1),S('Đúng',0),S('Sai',0),S('Giống',0),S('Khác',0),S('Pha',0),['wipe','Dãy'],['send','Mới']],[2,['receive','Mới'],['wear','Một']],[3,['receive','Mới'],['wear','Một']],[2,['click'],S('Bướm',A(1,['mod',V('Bướm'),4])),['nextCostume']],[3,['click'],S('Ếch',A(1,['mod',V('Ếch'),4])),['nextCostume']],[4,['click'],['if',L(V('Mốc'),5),[['either',and(E(V('Bướm'),V('Mốc')),E(V('Ếch'),V('Mốc'))),[C('Đúng',1),['either',E(I(V('Mốc'),'B'),I(V('Mốc'),'F')),[C('Giống',1)],[C('Khác',1)]],['push',J(I(V('Mốc'),'B'),J(' / ',I(V('Mốc'),'F'))),'Dãy'],S('Pha',V('Mốc')),C('Mốc',1),['send','Lớn']],[C('Sai',1)]]]]],[0,['receive','Lớn'],['effect','brightness',X(8,V('Pha'))]],[1,['receive','Lớn'],['effect','brightness',X(8,V('Pha'))]]],
gestures:[T([H(4),H(2),H(3),H(4),H(2),H(3),H(4),H(2),H(3),H(4)],{Mốc:5,Đúng:4,Sai:0,Giống:1,Khác:3,list:'Trứng / Trứng,Sâu / Nòng nọc,Nhộng / Nòng nọc có chân,Bướm / Ếch'}),T([H(2),H(4)],{Mốc:1,Sai:1,Đúng:0}),T([H(4),H(2),H(4)],{Mốc:2,Đúng:1,Sai:1,Giống:1,Khác:0}),T([H(4),H(2),H(3),H(4)],{Mốc:3,Đúng:2,Giống:1,Khác:1,thirdWear:2,fourthWear:2})],
bug:s=>bad(s,r=>r[0]==='='&&r[1]?.[0]==='item',E(I(V('Mốc'),'B'),I(V('Mốc'),'B')),'condition'),criteria:['Chọn đúng hai giai đoạn tương ứng theo thứ tự','Sai không tiến; tên và hình giai đoạn thay đổi','Đếm đúng một cặp cùng tên và ba cặp khác tên','So tên cùng một loài','So danh sách B với chính B thay vì F.'],hint:'So thêm:Thêm nhận xét con non ăn gì và nơi sống.',printCompact:true
},
{
id:'S441',bg:'san-truong',positions:[[-175,-115],[175,-115],[-140,15],[-20,15],[-50,-105],[65,-105]],sizes:[27,28,100,100,95,100],vars:['Loại','Cân cả','Bì','Sạch','Giấy sạch','Nhựa sạch','Chuyến','Sai'],hiddenVars:[],lists:{Dãy:[]},varPositions:{Loại:[6,6],'Cân cả':[145,6],Bì:[285,6],Sạch:[6,34],'Giấy sạch':[145,34],'Nhựa sạch':[285,34],Chuyến:[6,62],Sai:[145,62]},visibleLists:{Dãy:[310,81,160,136]},
guide:'Bấm Giấy hoặc Bình chọn vật liệu. Bấm thẻ Cân cả đổi 2/5/8 kg; bấm thẻ Bì chọn 1/3 kg. Rô-bốt cân chuyến: nếu cả < bì thì ghi lỗi, không gom; nếu hợp lệ thì lấy cả trừ bì, cộng đúng loại, ghi biên bản. Bạn nhỏ xóa ngày. Mỗi lần bấm là một chuyến mới.',
scripts:[[0,['flag'],S('Loại','Giấy'),S('Cân cả',5),S('Bì',1),['send','Xóa']],[0,['click'],['send','Xóa']],[1,['receive','Xóa'],S('Sạch',0),S('Giấy sạch',0),S('Nhựa sạch',0),S('Chuyến',0),S('Sai',0),['wipe','Dãy']],[2,['click'],S('Loại','Giấy')],[3,['click'],S('Loại','Nhựa')],[4,['flag'],['wear','Một']],[5,['flag'],['wear','Một']],[4,['click'],S('Cân cả',A(2,['mod',A(V('Cân cả'),1),9])),['nextCostume']],[5,['click'],S('Bì',M(4,V('Bì'))),['nextCostume']],[1,['click'],['either',L(V('Cân cả'),V('Bì')),[C('Sai',1),['say','Cân lại']],[S('Sạch',M(V('Cân cả'),V('Bì'))),['either',E(V('Loại'),'Giấy'),[C('Giấy sạch',V('Sạch'))],[C('Nhựa sạch',V('Sạch'))]],C('Chuyến',1),['push',J(V('Loại'),J(': ',V('Sạch'))),'Dãy'],['say',J('Sạch ',V('Sạch'))]]]]],
gestures:[T([H(2),H(1),H(3),H(4),H(5),H(1)],{Loại:'Nhựa','Cân cả':8,Bì:3,Sạch:5,'Giấy sạch':4,'Nhựa sạch':5,Chuyến:2,Sai:0,list:'Giấy: 4,Nhựa: 5'}),T([H(4),H(4),H(5),H(1)],{'Cân cả':2,Bì:3,Chuyến:0,Sai:1,list:''}),T([H(1),H(1)],{'Giấy sạch':8,Chuyến:2,list:'Giấy: 4,Giấy: 4'}),T([H(1),H(0)],{Chuyến:0,'Giấy sạch':0,'Nhựa sạch':0,list:''})],
bug:s=>bad(s,r=>r[0]==='set'&&r[1]==='Sạch'&&Array.isArray(r[2]),S('Sạch',V('Cân cả'))),criteria:['Chọn loại, cân cả và bì riêng','Trừ bì trước khi cộng theo loại, bỏ chuyến cân sai','Ghi từng chuyến và xóa ngày khi cần','Gom luôn khối lượng thùng','Gán Sạch bằng Cân cả.'],hint:'Thêm vật liệu:Thêm kim loại, dùng cân riêng.',printCompact:true
},
{
id:'S466',bg:'san-truong',positions:[[-80,-80],[165,-115],[0,0],[0,-130]],sizes:[22,25,100,65],layers:[4,3,1,2],vars:[],
guide:'Bấm một ô trong sân 3×3 (cột từ trái, hàng từ dưới). Xe đến đúng tâm ô. Tọa độ x và y là 80 nhân chỉ số cột/hàng tính từ tâm. Cờ xanh đưa xe về ô trái dưới.',
scripts:[[0,['flag'],['go',-80,-80]],[2,['click'],['send','Đến']],[0,['receive','Đến'],['go',X(80,['round',['/', ['mx'],80]]),X(80,['round',['/', ['my'],80]])]]],
gestures:[T([P(64,-70,'Trường học')],{x:80,y:-80}),T([P(-65,-10,'Trường học')],{x:-80,y:0}),T([P(9,78,'Trường học')],{x:0,y:80}),T([P(15,12,'Trường học')],{x:0,y:0})],
bug:s=>bad(s,r=>r[0]==='go'&&Array.isArray(r[1]),['go',X(80,['round',['/', ['my'],80]]),X(80,['round',['/', ['mx'],80]])]),
criteria:['Đọc vị trí bấm thành hàng và cột','Đổi số ô thành tọa độ tâm','Xe đi đúng cả hai trục','Hoán đổi hàng cột','Lấy Hàng tính x, Cột tính y.'],hint:'Thêm ô:Đổi sân thành 4×4 ô, cạnh 60.'
},
{
id:'S467',bg:'bien-dao',positions:[[-165,-110],[165,-110],[0,-60],[0,10]],sizes:[27,26,55,100],layers:[3,3,4,1],vars:['Bước','Chờ'],guide:'Bấm Cá đổi bước sóng 20/40. Bấm Phao thả từ y=-60, cứ 0,4 giây lên một bước. Chỉ ghi lần đầu đi cao hơn vạch y=0; số nhịp Chờ không tăng tiếp. Bấm cờ xanh làm lại.',
scripts:[[1,['flag'],S('Bước',20),S('Chờ',0)],[1,['click'],S('Bước',M(60,V('Bước')))],[2,['click'],['go',0,-60],S('Chờ',0),['until',G(['height'],0),[['wait',.4],['dy',V('Bước')],C('Chờ',1)]]]],
gestures:[T([H(2),D(2.3)],{Bước:20,Chờ:4,thirdY:20}),T([H(1),H(2),D(1.5)],{Bước:40,Chờ:2,thirdY:20}),T([H(2),{waitVar:{Chờ:1}}],{Chờ:1,thirdY:-40})],
bug:s=>bad(s,r=>r[0]==='>'&&r[2]===0,not(L(['height'],0)),'condition'),criteria:['Thả phao từ cùng vị trí','Đếm từng nhịp cho đến vượt vạch, không chỉ chạm','Dừng sau lần vượt đầu, đổi bước để so','Dừng khi vừa chạm','Đổi >0 thành không <0.'],hint:'Vạch cao:Thử y=20 và so số nhịp.'
},
{
id:'S468',bg:'lop-hoc',positions:[[-175,-115],[175,-115],[-110,10],[90,25]],sizes:[25,29,100,100],vars:['Có','Thiếu'],guide:'Tấm ghép cần 10 chấm. Bấm tấm chấm bên trái đổi số đã có 3/6/8; bấm Cáo tính Thiếu = 10 - Có, tấm bên phải hiện đúng số chấm cần bù. Đổi và kiểm lại.',
scripts:[[2,['flag'],S('Có',3),['wear','Một'],['send','Hiện']],[2,['click'],['nextCostume'],S('Có',I(['costume','number'],'Số')),['send','Hiện']],[3,['receive','Hiện'],S('Thiếu',M(10,V('Có'))),['wear',V('Thiếu')]]],
lists:{Số:[3,6,8]},gestures:[T([H(2)],{Có:6,Thiếu:4,fourthWear:4}),T([D(.4)],{Có:3,Thiếu:7,fourthWear:7}),T([H(2),H(2)],{Có:8,Thiếu:2,fourthWear:2})],
bug:s=>bad(s,r=>r[0]==='set'&&r[1]==='Thiếu'&&Array.isArray(r[2]),S('Thiếu',V('Có'))),criteria:['Đếm số chấm trên thẻ hiện tại','Tính phần bù tới 10','Hiện đúng số chấm còn thiếu','Gán lại số có','Gán Thiếu bằng Có.'],hint:'Tổng 12:Vẽ tấm bù mới và đổi tổng.'
},
{
id:'S479',bg:'lop-hoc',positions:[[-165,-105],[170,-105],[-105,15],[0,-100]],sizes:[28,28,100,100],vars:['Sách','Bạn','Báo'],lists:{Dãy:['Trống','Trống','Trống']},visibleLists:{Dãy:[310,77,152,130]},
guide:'Bấm thẻ Sách chọn A/B/C (1/2/3); bấm thẻ Bạn chọn An/Bình (1/2). Bấm Cú để quét: sách trống thì ghi tên bạn, sách đang do chính bạn giữ thì trả, người khác giữ thì từ chối. Dãy lưu ba sách độc lập bằng số người giữ, không ghi đè người khác.',
scripts:[[0,['flag'],S('Sách',1),S('Bạn',1),['wipe','Dãy'],['repeat',3,[['push','Trống','Dãy']]]],[2,['click'],S('Sách',A(1,['mod',V('Sách'),3]))],[3,['click'],S('Bạn',M(3,V('Bạn')))],[0,['click'],['either',E(I(V('Sách'),'Dãy'),'Trống'),[['replace',V('Sách'),V('Bạn'),'Dãy'],S('Báo','Mượn')],[['either',E(I(V('Sách'),'Dãy'),V('Bạn')),[['replace',V('Sách'),'Trống','Dãy'],S('Báo','Trả')],[S('Báo','Không phải bạn giữ')]]]]]],
gestures:[T([H(0),H(3),H(0)],{Sách:1,Bạn:2,Báo:'Không phải bạn giữ',list:'1,Trống,Trống'}),T([H(0),H(0)],{Báo:'Trả',list:'Trống,Trống,Trống'}),T([H(0),H(2),H(3),H(0)],{Sách:2,Báo:'Mượn',list:'1,2,Trống'}),T([H(2),H(2),H(0)],{Sách:3,list:'Trống,Trống,1'})],
bug:s=>bad(s,r=>r[0]==='='&&r[1]?.[0]==='item'&&r[2]?.[1]==='Bạn',E(1,1),'condition'),criteria:['Chọn sách và bạn độc lập','Tra đúng người giữ bằng số sách','Chỉ đúng người được trả, ba sách không ảnh hưởng nhau','Ai cũng trả được','Bỏ kiểm tra tên người giữ.'],hint:'Bốn cuốn:Thêm sách D và một dòng giữ.'
},
{
id:'S480',bg:'khu-vuon',positions:[[-165,-105],[170,-105],[0,20]],sizes:[28,28,100],vars:['Đầu','Sau','Tổng','Đạt'],lists:{Cân:[2,3,3,4]},guide:'Bốn quả A/B/C/D cân 2/3/3/4 lạng. Chạm một quả rồi quả khác để ghép đúng 6. Hai quả 3 lạng vẫn là hai quả riêng, bấm lại cùng quả không được. Giỏ báo tổng. Sau một đôi, chạm quả mới để bắt đầu đôi tiếp; thử cả A+D và B+C.',
scripts:[[0,['flag'],S('Đầu',0),S('Sau',0),S('Tổng',0),S('Đạt',0)],[2,['click'],S('Sau',A(1,['round',['/',A(['mx'],135),90]])),['either',E(V('Đầu'),0),[S('Đầu',V('Sau')),S('Tổng',I(V('Đầu'),'Cân')),S('Đạt',0)],[['if',not(E(V('Đầu'),V('Sau'))),[S('Tổng',A(I(V('Đầu'),'Cân'),I(V('Sau'),'Cân'))),S('Đạt',E(V('Tổng'),6)),S('Đầu',0)]]]]]],
gestures:[T([P(-45,20,'Quả'),P(45,20,'Quả')],{Tổng:6,Đạt:1,Đầu:0}),T([P(-135,20,'Quả'),P(135,20,'Quả')],{Tổng:6,Đạt:1}),T([P(-45,20,'Quả'),P(-45,20,'Quả')],{Tổng:3,Đạt:0,Đầu:2}),T([P(-135,20,'Quả'),P(-45,20,'Quả')],{Tổng:5,Đạt:0,Đầu:0})],
bug:s=>bad(s,r=>r[0]==='not'&&r[1]?.[1]?.[1]==='Đầu',not(E(I(V('Đầu'),'Cân'),I(V('Sau'),'Cân'))),'condition'),criteria:['Chạm hai quả theo đúng số thứ tự','Cùng cân không có nghĩa là cùng quả','Chấp nhận A+D và B+C; không dùng lại chính quả','Loại nhầm hai quả cùng cân','So cân thay vì số thứ tự quả.'],hint:'Tổng 7:Thử tất cả đôi khác nhau có tổng 7.'
}

];

}
