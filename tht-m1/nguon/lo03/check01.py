"""Kiểm chuyên đề 01; chạy python check01.py hoặc python check01.py --build."""
from itertools import combinations as C, permutations as P, product
from pathlib import Path
import json,sys
rows=[]; checks=[]
B='Bảng suy luận'; X='Xếp thứ tự'; T='Ai nói thật, ai nói dối'; K='Người luôn nói thật và người luôn nói dối'
level='Cơ bản'
def one(xs):
    s=set(xs)
    assert len(s)==1,s
    return s.pop()
def add(kind, mech, stem, ans, solution, check, choices=None):
    ident=f'M1-L03-01-{len(rows)+1:03}'
    opts=dict(zip('ABCD',choices or ()))
    key=next((k for k,v in opts.items() if v==str(ans)),str(ans))
    rows.append(dict(id=ident, phan='I' if opts else 'III', chuyenDe='01', dangBai=kind,mucDo=level,deBai=stem,phuongAn=opts,dapAn=key,loiGiai=solution,hinh='',nguon='Tự soạn · M1 lô 03',trangThai='Sẵn sàng',coChe=mech))
    checks.append(check)

add(B,'Hai dấu hiệu chỉ kéo theo một chiều, không suy ngược',
'Ở góc cây xanh, hễ nhóm nào tưới cây thì cũng lau lá. Chỉ nhóm đã lau lá mới được gắn ngôi sao. Nhóm Mầm được gắn ngôi sao. Có thể kết luận gì về hai việc tưới cây và lau lá của nhóm Mầm?', 'Chắc chắn đã lau lá, chưa biết có tưới cây không',
'Có sao thì nhóm phải đã lau lá. Thông tin về tưới cây chỉ nói nhóm tưới thì có lau lá. Một nhóm lau lá mà không tưới cây vẫn đúng quy tắc, nên chưa kết luận được đã tưới hay chưa.',
lambda:(lambda states:'Chắc chắn đã lau lá, chưa biết có tưới cây không' if {l for t,l in states}=={1} and {t for t,l in states}=={0,1} else 'Khác')([(t,l) for t,l in product((0,1),repeat=2) if l==1 and t<=l]),['Chắc chắn đã tưới cây nhưng không lau lá','Chắc chắn đã lau lá, chưa biết có tưới cây không','Chắc chắn đã làm cả hai việc','Chắc chắn không làm việc nào'])
add(X,'Đếm số vị trí kẹp giữa hai khối ở hai đầu',
'Năm bức tranh xếp cạnh nhau. Tranh biển ở ngay bên trái tranh rừng; hai tranh ấy chiếm hai chỗ ngoài cùng bên trái. Tranh phố ở ngay bên phải tranh núi; hai tranh ấy chiếm hai chỗ ngoài cùng bên phải. Bức còn lại là tranh sông. Tranh nào đứng giữa tranh rừng và tranh núi?','Tranh sông',
'Hai chỗ đầu là biển rồi rừng. Hai chỗ cuối là núi rồi phố. Chỉ còn chỗ thứ ba, dành cho tranh sông, đúng giữa rừng và núi.',
lambda:one(p[2] for p in P(('Tranh biển','Tranh rừng','Tranh phố','Tranh núi','Tranh sông')) if p[:2]==('Tranh biển','Tranh rừng') and p[-2:]==('Tranh núi','Tranh phố')),['Tranh biển','Tranh phố','Tranh sông','Tranh rừng'])
add(B,'Dùng số bóng đã thấy để xác định nhóm có thể chứa bóng bị che',
'Ba khay có 2, 3 và 4 ô. Mỗi ô được đặt một quả bóng trắng hoặc đen. Hai khay 2 ô và 3 ô đã nhìn rõ, chỉ có bóng trắng. Khay 4 ô có đúng 3 quả trắng nhìn thấy, quả còn lại bị che. Biết cả ba khay có đúng một quả đen. Quả bị che màu gì?','Đen',
'Không quả nào trong hai khay đầu là đen. Ba quả nhìn thấy ở khay cuối cũng trắng. Chỉ còn quả bị che có thể là quả đen duy nhất.',
lambda:one('Đen' if q[-1] else 'Trắng' for q in product((0,1),repeat=9) if sum(q)==1 and not any(q[:-1])),['Trắng','Xám','Đen','Không xác định'])
add(X,'Thứ tự tương đối còn nguyên khi xóa một phần tử',
'Trên bảng, thứ tự các hình từ trái sang phải là tròn, sao, vuông, tam giác, trái tim. Cô lấy hình sao và hình tam giác ra, không đổi thứ tự các hình còn lại. Hình nào ngay bên phải hình tròn?', 'Hình vuông',
'Bỏ sao và tam giác thì còn tròn, vuông, trái tim theo thứ tự cũ. Vì vậy hình vuông trở thành hình ngay bên phải hình tròn.',
lambda:[x for x in ('Hình tròn','Hình sao','Hình vuông','Hình tam giác','Hình trái tim') if x not in ('Hình sao','Hình tam giác')][1],['Hình vuông','Hình sao','Hình tam giác','Hình trái tim'])
add(B,'Hai điều kiện cùng đúng, loại các hàng chỉ thỏa một điều kiện',
'Bốn bạn đăng ký làm hướng dẫn viên. An có thẻ xanh và đi được buổi sáng; Bình có thẻ đỏ và đi được buổi sáng; Chi có thẻ đỏ và đi được buổi chiều; Dung có thẻ xanh và đi được buổi chiều. Cần chọn bạn có thẻ đỏ nhưng không đi được buổi sáng. Nên chọn ai?', 'Chi',
'Có thẻ đỏ thì chỉ xét Bình hoặc Chi. Bình đi được buổi sáng nên không phù hợp yêu cầu thứ hai. Chi có thẻ đỏ và đi buổi chiều, vậy chọn Chi.',
lambda:one(n for n,c,s in [('An',0,1),('Bình',1,1),('Chi',1,0),('Dung',0,0)] if c and not s),['An','Chi','Bình','Dung'])
add(T,'Duy nhất một dự đoán sai và hai người nói cùng một dự đoán',
'An và Bình cùng dự đoán hộp giấy còn kéo. Chi dự đoán hộp không còn kéo. Ba dự đoán đã được kiểm tra: đúng hai dự đoán là đúng. Dự đoán của ai sai?', 'Chi',
'Hai dự đoán về việc còn kéo của An và Bình giống nhau nên cùng đúng hoặc cùng sai. Nếu cả hai sai thì không thể có hai dự đoán đúng. Vậy An và Bình đúng, Chi sai.',
lambda:one(('An','Bình','Chi')[v.index(False)] for b in (True,False) if sum(v:=(b,b,not b))==2),['An','Bình','Chi','Không ai'])
add(B,'Hai lựa chọn loại trừ nhau, chọn cái còn lại khi một không thể',
'Ở thư viện, mỗi buổi trực nhóm chỉ làm đúng một việc: trả sách lên kệ hoặc dán nhãn sách. Buổi sáng không có nhãn để dán. Nhóm Sóc trực buổi sáng. Nhóm Sóc làm việc nào?', 'Trả sách lên kệ',
'Mỗi buổi có đúng một trong hai việc. Dán nhãn không thể làm ở buổi sáng vì thiếu nhãn. Nhóm Sóc phải trả sách lên kệ.',
lambda:one(v for v in ('Trả sách lên kệ','Dán nhãn sách') if v!='Dán nhãn sách'),['Cả hai việc','Dán nhãn sách','Trả sách lên kệ','Không làm việc gì'])
add(X,'Vị trí nhận ra nhờ cùng thứ tự khi đọc từ hai đầu',
'Một giá có bảy ngăn từ trái sang phải. Ngăn sách khoa học đứng thứ tư kể từ bên trái. Kể từ bên phải, ngăn đó đứng thứ mấy?',4,
'Từ trái đến ngăn khoa học có ba ngăn đứng trước nó. Bảy ngăn còn lại tính cả ngăn này và ba ngăn phía phải. Đếm từ phải qua ba ngăn rồi mới tới ngăn khoa học, nên nó đứng thứ tư.',
lambda:list(reversed(range(1,8))).index(4)+1,['3','4','5','7'])
add(B,'Tách vé theo cặp thuộc tính một-và-chỉ-một',
'Trên mỗi vé có đúng một hình (tròn hoặc vuông) và đúng một màu (đỏ, xanh hoặc vàng). Cô giữ lại các vé có đúng một trong hai dấu hiệu: hình vuông, màu đỏ. Vé nào cô giữ lại?', 'Tròn đỏ',
'Vé tròn đỏ không vuông nhưng có màu đỏ nên đủ đúng một dấu hiệu. Vé vuông đỏ có cả hai và hai vé tròn xanh, tròn vàng không có dấu nào, nên đều không giữ.',
lambda:one(shape+' '+color for shape,color in [('Tròn','xanh'),('Vuông','đỏ'),('Tròn','đỏ'),('Tròn','vàng')] if (shape=='Vuông')+(color=='đỏ')==1),['Tròn xanh','Vuông đỏ','Tròn đỏ','Tròn vàng'])
add(X,'Đổi chỗ hai đầu, điểm giữa đứng yên',
'Ba chiếc cốc xếp thành hàng, lần lượt là cam, trắng, tím. Đổi chỗ cốc cam và cốc tím. Sau đó cốc màu nào ở ngay bên trái cốc trắng?', 'Tím',
'Cốc trắng ở giữa và không được đổi. Đổi cốc hai đầu làm thứ tự trở thành tím, trắng, cam. Cốc tím nằm ngay bên trái cốc trắng.',
lambda:tuple(reversed(('Cam','Trắng','Tím')))[0],['Cam','Trắng','Tím','Không có cốc'])
add(B,'Suy dấu của vật duy nhất không xuất hiện trong một nhóm đã xác nhận',
'Bốn thùng từ 1 đến 4, mỗi thùng chứa bánh hoặc kẹo, không trộn hai loại. Thùng 1 và 2 đều chứa bánh. Có đúng một thùng bánh không nằm trong cặp 1, 2. Biết thùng 4 chứa kẹo. Thùng bánh không nằm trong cặp 1, 2 là thùng nào?',3,
'Ngoài cặp 1, 2 chỉ còn thùng 3 và 4. Thùng 4 là kẹo nên không phải thùng bánh được hỏi. Vậy thùng 3 chứa bánh.',
lambda:one(i for i,b in enumerate(p,1) if i not in (1,2) and b) if (p:=one(v for v in product((0,1),repeat=4) if v[:2]==(1,1) and sum(v[2:])==1 and v[3]==0)) else 0)
add(X,'Xếp theo hai chiều điểm nhìn khác nhau',
'Bốn tấm tranh treo thành một cột. Tranh lá đứng ngay phía dưới tranh hoa. Tranh cầu vồng đứng ngay phía trên tranh hoa. Tranh mặt trời ở trên cùng. Đếm từ dưới lên, tranh hoa đứng thứ mấy?',2,
'Từ trên xuống đã có mặt trời ở đầu, tiếp theo là cầu vồng, hoa rồi lá. Đếm từ dưới lên bắt đầu bằng lá, sau đó là hoa. Tranh hoa đứng thứ hai.',
lambda:one(tuple(reversed(p)).index('hoa')+1 for p in P(('mặt trời','cầu vồng','hoa','lá')) if p[0]=='mặt trời' and p.index('cầu vồng')+1==p.index('hoa')==p.index('lá')-1))
add(B,'Tìm người bị thiếu trong danh sách tên đã đủ các phần khác',
'Có năm bạn An, Bình, Chi, Dung, Hà. Mỗi bạn chỉ nhận một việc: một bạn giữ trống, hai bạn vỗ tay và hai bạn hát. An và Hà vỗ tay. Bình và Dung hát. Ai giữ trống?', 'Chi',
'Bốn người đã có việc là An, Hà, Bình và Dung. Người còn lại trong danh sách là Chi. Chỗ giữ trống duy nhất thuộc về Chi.',
lambda:one(set(('An','Bình','Chi','Dung','Hà'))-{'An','Hà','Bình','Dung'}))
add(T,'Đếm số lần dự đoán đúng trên các vật không đổi',
'Trên bàn có một quả táo xanh và hai quả táo đỏ. An nói có hai quả xanh. Bình nói có nhiều quả đỏ hơn quả xanh. Chi nói cả ba quả đều có cùng màu. Có bao nhiêu lời nói đúng?',1,
'An sai vì chỉ có một quả xanh. Bình đúng vì hai quả đỏ nhiều hơn một quả xanh. Chi sai vì có hai màu. Vậy đúng một lời.',
lambda:sum((['x','đ','đ'].count('x')==2,['x','đ','đ'].count('đ')>1,len(set('xđđ'))==1)))
add(B,'Tìm lỗi duy nhất ở phần chung của hai lần quan sát',
'An có ba phiếu ghi A, B và C, đúng một phiếu bị nhòe. Khi nhìn hai phiếu A và B, An thấy có một phiếu nhòe. Khi nhìn hai phiếu B và C, An cũng thấy có một phiếu nhòe. Phiếu nào bị nhòe?', 'B',
'Phiếu nhòe phải nằm trong nhóm A, B và cũng phải nằm trong nhóm B, C. Hai nhóm chỉ có chung phiếu B. Do chỉ có một phiếu nhòe, đó phải là B.',
lambda:one(x for x in 'ABC' if x in 'AB' and x in 'BC'))
add(B,'Suy số mặt đang úp qua thao tác lật đồng thời',
'Mai có ba thẻ, mỗi thẻ có một mặt đỏ và một mặt xanh. Lúc đầu mặt trên lần lượt là đỏ, xanh, xanh. Mai lật cả ba thẻ lên mặt còn lại, rồi lật riêng thẻ thứ hai thêm một lần. Cuối cùng nhìn từ trên xuống thấy mấy mặt đỏ?',1,
'Lật cả ba thẻ thì nhìn thấy xanh, đỏ, đỏ. Lật lại thẻ thứ hai thì nó về mặt xanh, nên cuối cùng là xanh, xanh, đỏ. Chỉ còn một mặt đỏ.',
lambda:(lambda q:sum(x^1^(i==1) for i,x in enumerate(q)))((1,0,0)))
add(X,'Xác định duy nhất thứ tự khi một quan hệ trước/sau bị phủ định',
'Ba tiết học hôm nay là Toán, Nhạc và Vẽ, mỗi tiết học một lần. Vẽ đứng cuối. Nhạc không đứng trước Toán. Tiết thứ hai là tiết gì?', 'Nhạc',
'Vẽ ở tiết ba. Nhạc và Toán chiếm hai tiết đầu. Nhạc không được ở trước Toán nên Toán ở tiết một, Nhạc ở tiết hai.',
lambda:one(p[1] for p in P(('Toán','Nhạc','Vẽ')) if p[2]=='Vẽ' and p.index('Nhạc')>p.index('Toán')))

def flush():
    path=Path(__file__).with_name('01.json')
    if '--build' in sys.argv: path.write_text(json.dumps(rows,ensure_ascii=False,indent=2)+'\n')
    saved=json.loads(path.read_text())
    assert len(saved)==len(rows),(len(saved),len(rows))
    for q,check in zip(saved,checks):
        assert (q['phuongAn'].get(q['dapAn']) if q['phan']=='I' else q['dapAn'])==str(check()),q['id']
    print(f'Đã tính và đối chiếu {len(saved)} đáp án chuyên đề 01.')
level='Khá'
add(B,'Chọn mẫu sau khi bỏ tập bị loại từ hai quy tắc trái chiều',
'Giá có bốn ngăn: 1 gần cửa sổ nhất rồi đến 2, 3, 4. Ngăn sách truyện phải ở gần cửa sổ hơn ngăn khoa học. Ngăn khoa học mang số chẵn. Nếu ngăn khoa học là 4 thì ngăn truyện bắt buộc là 2. Biết ngăn truyện không phải ngăn 2. Ngăn truyện mang số mấy?',1,
'Khoa học có thể là ngăn 2 hoặc 4. Trường hợp 4 buộc truyện ở 2, trái với dữ kiện, nên khoa học ở ngăn 2. Truyện ở gần cửa sổ hơn, chỉ còn ngăn 1.',
lambda:one(t for t,k in P(range(1,5),2) if t<k and k%2==0 and (k!=4 or t==2) and t!=2),['2','4','1','3'])
add(X,'Thực hiện đồng thời hai phép đổi chỗ rồi xác định vị trí theo khoảng cách',
'Hàng năm ghế từ trái sang phải là ghế 1 đến 5, đang có An, Bình, Chi, Dung, Hà ngồi đúng theo thứ tự đó. An đổi chỗ với Hà; Bình đổi chỗ với Dung. Bây giờ ai ngồi cách Chi đúng hai ghế theo hướng sang phải? Ví dụ từ ghế 2 đến ghế 4 là cách hai ghế.', 'An',
'Sau hai lần đổi, thứ tự thành Hà, Dung, Chi, Bình, An. Chi vẫn ở ghế 3. Đi hai ghế sang phải tới ghế 5, nơi An đang ngồi.',
lambda:list(reversed(['An','Bình','Chi','Dung','Hà']))[2+2],['Bình','Dung','An','Hà'])
add(T,'Gộp cặp phán đoán đối lập để tìm mệnh đề thứ ba đúng',
'Vật trong túi là một quả bóng có đúng một màu: đỏ, xanh hoặc vàng. An đoán bóng đỏ. Bình đoán bóng không đỏ. Chi đoán bóng xanh. Biết đúng hai bạn đoán đúng. Bóng màu gì?', 'Xanh',
'Giữa An và Bình luôn có đúng một người đúng vì họ dự đoán trái nhau. Muốn có đủ hai người đúng, Chi phải đúng. Bóng màu xanh.',
lambda:one(c for c in ('Đỏ','Xanh','Vàng') if sum((c=='Đỏ',c!='Đỏ',c=='Xanh'))==2),['Đỏ','Vàng','Xanh','Không xác định'])
add(B,'Chọn câu hỏi duy nhất phân biệt trọn các khả năng trong một lượt',
'Một bạn giấu đúng một trong bốn vật: bút đỏ, bút xanh, tẩy đỏ, thước đỏ. Mai đã hỏi “Vật có màu đỏ không?” và được trả lời “Có”. Mai chỉ được hỏi thêm một câu, câu trả lời có hoặc không. Cách nào giúp Mai chắc chắn biết đúng vật sau một câu hỏi?', 'Không có cách nào',
'Còn ba vật: bút đỏ, tẩy đỏ, thước đỏ. Một câu có/không chỉ chia chúng thành tối đa hai nhóm. Ít nhất một nhóm chứa hai vật trở lên, nên với câu trả lời ứng với nhóm đó, Mai chưa phân biệt được. Vì vậy không có cách nào chắc chắn.',
lambda:one(['Không có cách nào'] if all(len({a,b,c})<3 for a,b,c in product((0,1),repeat=3)) else ['Có cách']),['Hỏi có phải bút đỏ không','Không có cách nào','Hỏi có phải tẩy đỏ không','Hỏi có phải thước đỏ không'])
add(B,'Suy ngược điều kiện do hai con đường dẫn đến cùng kết quả',
'Máy đóng dấu một phiếu nếu phiếu màu đỏ hoặc có hình tròn (có cả hai cũng đóng). Phiếu của Mai không được đóng dấu. Bắt buộc phải đúng điều nào?', 'Phiếu không đỏ và không có hình tròn',
'Nếu phiếu đỏ thì máy đã đóng. Nếu phiếu có hình tròn, máy cũng đã đóng. Không được đóng dấu nghĩa là cả hai điều kiện đều không có.',
lambda:one('Phiếu không đỏ và không có hình tròn' if not r and not t else 'Khác' for r,t in product((0,1),repeat=2) if not(r or t)),['Phiếu không đỏ và không có hình tròn','Phiếu đỏ nhưng không có hình tròn','Phiếu không đỏ nhưng có hình tròn','Phiếu đỏ và có hình tròn'])
add(X,'Theo dõi hai lần đổi khoảng cách từ một vật không di chuyển',
'Từ đầu hàng, có bốn người đứng trước Mai và ba người đứng sau Mai. Hai người đứng sau Mai chuyển lên đứng ngay trước Mai. Sau đó một người hiện ở trước Mai rời hẳn khỏi hàng. Mai đứng thứ mấy từ đầu hàng?',6,
'Lúc đầu có bốn người trước Mai. Hai bạn chuyển lên làm số người trước Mai tăng thành sáu. Một người trước Mai đi khỏi làm còn năm người trước Mai. Vì thế Mai đứng thứ sáu.',
lambda:4+2-1+1,['5','4','6','7'])
add(B,'Tách kết quả tiền định ở hai đầu rồi suy theo ràng buộc tương thích',
'Có bốn nhãn màu đỏ, xanh, vàng, tím, mỗi nhãn dán lên một hộp riêng trong bốn hộp 1 đến 4. Hộp 1 dán nhãn đỏ. Hộp 4 không dán màu vàng hoặc tím. Nhãn vàng được dán vào hộp có số nhỏ hơn hộp tím. Hộp 3 mang nhãn màu gì?', 'Tím',
'Hộp 4 không vàng hoặc tím, lại không thể đỏ vì hộp 1 đã đỏ, nên là xanh. Hai hộp 2 và 3 dành cho vàng và tím; vàng ở hộp số nhỏ hơn, nên hộp 3 tím.',
lambda:one(p[2] for p in P(('Đỏ','Xanh','Vàng','Tím')) if p[0]=='Đỏ' and p[3] not in ('Vàng','Tím') and p.index('Vàng')<p.index('Tím')),['Vàng','Xanh','Tím','Đỏ'])
add(B,'Dùng điều kiện có người chọn cả hai để suy cách chọn của từng người',
'Có ba bạn An, Bình, Chi và hai gian hàng đọc sách, tô màu. Mỗi bạn đi ít nhất một gian và đúng một bạn đi cả hai gian. An và Bình đều đi gian đọc sách. Chi không đi gian đọc sách. An không đi tô màu. Ai đi cả hai gian?', 'Bình',
'Chi không đọc sách nên chỉ có thể tô màu. An không tô màu nên chỉ đọc sách. Vẫn phải có một người đi cả hai gian, nên người đó là Bình.',
lambda:one(('An','Bình','Chi')[p.index(3)] for p in product((1,2,3),repeat=3) if p.count(3)==1 and p[0]&1 and p[1]&1 and not p[2]&1 and not p[0]&2))
add(X,'Suy vị trí vật từ hai lần vượt và một lần trả lại thứ tự',
'Bốn hình trên bảng từ trái sang phải là lá, hoa, mây, quả. Đổi chỗ lá với hoa, rồi đổi chỗ mây với lá. Cuối cùng đổi vị trí của lá với hình đang ngay bên trái lá. Hình lá ở vị trí thứ mấy từ trái?',2,
'Đổi lần đầu được hoa, lá, mây, quả. Lần hai được hoa, mây, lá, quả. Hình ngay bên trái lá là mây; đổi hai hình này được hoa, lá, mây, quả. Lá ở vị trí thứ hai.',
lambda:(lambda p:(p.__setitem__(slice(0,2),p[0:2][::-1]),p.__setitem__(slice(1,3),p[1:3][::-1]),p.__setitem__(slice(1,3),p[1:3][::-1]),p.index('lá')+1)[-1])(['lá','hoa','mây','quả']))
add(B,'Đọc thông tin thất lạc bằng cách đối chiếu tổng số vào và ra',
'Có ba bàn cùng điểm danh: bàn Một có 5 bạn, bàn Hai có 4 bạn, bàn Ba có 6 bạn. Ba danh sách của các bàn không trùng tên. Sau giờ nghỉ, một bạn chuyển từ bàn Ba sang bàn Hai, một bạn khác chuyển từ bàn Một sang bàn Ba. Bàn nào giữ nguyên số bạn?', 'Bàn Ba',
'Bàn Ba mất một bạn nhưng nhận lại một bạn từ bàn Một nên số người vẫn là 6. Bàn Hai thêm một người, bàn Một mất một người. Chỉ bàn Ba không đổi số lượng.',
lambda:one(n for n,a,b in zip(('Bàn Một','Bàn Hai','Bàn Ba'),(5,4,6),(5-1,4+1,6-1+1)) if a==b))
add(K,'Dùng một sự thật để kết luận về vai người nói',
'Có hai rối: một luôn nói thật và một luôn nói dối. Rối Gỗ nói về chính mình: “Tớ luôn nói thật.” Rối Vải nói về rối Gỗ: “Bạn ấy luôn nói dối.” Rối Vải cũng nói rằng hình vuông có ba cạnh. Rối nào luôn nói thật?', 'Rối Gỗ',
'“Hình vuông có ba cạnh” là câu sai, vì hình vuông có bốn cạnh. Rối Vải nói câu đó nên là rối luôn nói dối. Chỉ còn rối Gỗ là rối luôn nói thật. Câu của Gỗ đúng, còn câu Vải nhận xét về Gỗ sai, nên cũng khớp.',
lambda:one('Rối Gỗ' if g else 'Rối Vải' for g,v in P((0,1)) if v==(4==3) and v==(not g)))
level='Nâng cao'
add(B,'Chuỗi điều kiện có một nhánh buộc tạo mâu thuẫn và nhánh còn lại',
'Đội Mây được mang theo đúng hai trong bốn vật: kéo, hồ, thước, bút. Mang kéo thì phải mang hồ. Mang hồ thì không được mang thước. Mang bút thì phải mang thước. Đội biết mình sẽ không mang bút. Đội phải mang hai vật nào?', 'Kéo và hồ',
'Không mang bút thì chỉ còn kéo, hồ, thước. Nếu có kéo, cần thêm hồ. Nếu không có kéo, buộc chọn hồ và thước để đủ hai vật, nhưng cặp đó bị cấm. Vì vậy chỉ kéo và hồ được, đúng đủ hai vật.',
lambda:one(' và '.join(s).capitalize() for s in C(('kéo','hồ','thước','bút'),2) if 'bút' not in s and ('kéo' not in s or 'hồ' in s) and not {'hồ','thước'}<=set(s)),['Hồ và thước','Kéo và thước','Kéo và hồ','Bút và thước'])
add(B,'Kết hợp các hàng có cùng số dấu với cột có dấu độc nhất',
'Ba thẻ 1, 2, 3, mỗi thẻ có thể có dấu chấm đỏ, chấm xanh, cả hai hoặc không có dấu. Thẻ 1 và 2 có cùng số dấu. Thẻ 2 và 3 có cùng dấu đỏ: hoặc cả hai có đỏ, hoặc cả hai không có đỏ. Chỉ một thẻ có chấm đỏ, và có đúng hai thẻ có chấm xanh. Thẻ nào không có dấu nào?', 'Không có thẻ nào',
'Thẻ 2 và 3 không thể cùng có đỏ vì chỉ có một thẻ đỏ, nên đỏ nằm ở thẻ 1. Thẻ 1 có ít nhất một dấu; thẻ 2 không đỏ mà phải có số dấu bằng thẻ 1, nên thẻ 2 có xanh và thẻ 1 không có xanh. Để đủ hai thẻ có xanh, thẻ 3 có xanh. Vậy không thẻ nào không có dấu.',
lambda:one('Không có thẻ nào' if all(r[i]+x[i] for i in range(3)) else 'Thẻ '+str(next(i+1 for i in range(3) if r[i]+x[i]==0)) for r,x in product(product((0,1),repeat=3),repeat=2) if sum(r)==1 and sum(x)==2 and r[1]==r[2] and r[0]+x[0]==r[1]+x[1]),['Thẻ 1','Thẻ 2','Thẻ 3','Không có thẻ nào'])
add(X,'Đếm ít nhất các lượt đổi chỗ liền kề bằng cặp bị ngược',
'Bốn cuốn sổ mang số 1 đến 4 đang xếp từ trái sang phải theo thứ tự 3, 1, 4, 2. Mỗi lần chỉ được đổi chỗ hai cuốn đứng cạnh nhau. Cần ít nhất mấy lần để được thứ tự 1, 2, 3, 4?',3,
'Ban đầu có ba cặp đứng ngược: 3 trước 1, 3 trước 2, 4 trước 2. Mỗi lần đổi hai cuốn cạnh nhau chỉ sửa được một cặp như vậy, nên cần ít nhất ba lần. Đổi 3 với 1, rồi đổi 4 với 2, rồi đổi 3 với 2 là vừa đủ.',
lambda:sum(a>b for a,b in C([3,1,4,2],2)),['4','2','3','5'])
add(T,'Lập bảng số dự đoán đúng theo từng khả năng của vị trí giấu vật',
'Bốn khay 1, 2, 3, 4 chỉ có đúng một khay chứa giấy màu. An đoán ở khay 1 hoặc 2. Bình đoán ở khay 2 hoặc 3. Chi đoán ở khay 3 hoặc 4. Dung đoán ở khay 2. Biết đúng ba lời đoán. Giấy ở khay số mấy?',2,
'Khay 1 chỉ làm An đúng; khay 3 làm Bình và Chi đúng; khay 4 chỉ làm Chi đúng. Nếu ở khay 2 thì An, Bình và Dung đúng. Chỉ khay 2 phù hợp ba lời đúng.',
lambda:one(k for k in range(1,5) if sum((k in (1,2),k in (2,3),k in (3,4),k==2))==3),['2','4','1','3'])
add(B,'Loại vật xuất hiện ở túi khác để tìm vật xuất hiện hai lần cùng túi',
'Trên bàn có ba túi. Túi số 1 đựng hai vật giống nhau. Túi số 2 và túi số 3 mỗi túi đựng hai vật khác nhau. Sáu vật gồm đúng hai bút, hai thước và hai tẩy. Biết túi số 2 có bút và túi số 3 có tẩy. Túi số 1 đựng hai vật gì?', 'Hai thước',
'Nếu túi 1 có hai bút thì túi 2 không thể có bút. Nếu túi 1 có hai tẩy thì túi 3 không thể có tẩy. Chỉ còn khả năng túi 1 có hai thước. Hai túi còn lại mỗi túi có một bút và một tẩy, nên cách đó làm được.',
lambda:one('Hai '+p[0] for p in set(P(('bút','bút','thước','thước','tẩy','tẩy'))) if p[0]==p[1] and p[2]!=p[3] and p[4]!=p[5] and 'bút' in p[2:4] and 'tẩy' in p[4:]),['Hai bút','Hai thước','Hai tẩy','Không xác định'])
add(X,'Xác định thứ tự theo tin chưa đầy đủ rồi chứng minh phần không đổi',
'Năm bạn An, Bình, Chi, Dung, Hà xếp hàng. An đứng trước cả Chi và Dung. Bình đứng ngay trước Dung. Hà đứng sau Dung. Chi không ở vị trí thứ hai. Ai chắc chắn đứng đầu?', 'An',
'Chi, Dung đều có An đứng trước nên không thể đứng đầu. Hà đứng sau Dung. Nếu Bình đứng đầu, Dung sẽ ở thứ hai, nhưng An phải đứng trước Dung và vị trí thứ nhất đã bị Bình chiếm. Vậy An đứng đầu. Thứ tự An, Bình, Dung, Chi, Hà là một cách thỏa.',
lambda:one(p[0] for p in P(('An','Bình','Chi','Dung','Hà')) if p.index('An')<min(p.index('Chi'),p.index('Dung')) and p.index('Bình')+1==p.index('Dung')<p.index('Hà') and p[1]!='Chi'),['Bình','Hà','Chi','An'])
add(B,'Hai người buộc dùng trọn hai lựa chọn giống nhau',
'Ba bạn mỗi bạn chọn một hộp khác nhau từ hộp 1 đến 4. An chỉ có thể chọn hộp 1 hoặc 2. Bình chỉ có thể chọn hộp 1 hoặc 2. Chi chỉ có thể chọn hộp 2, 3 hoặc 4. Nếu hộp 4 không được ai chọn, ai chắc chắn chọn hộp 3?', 'Chi',
'An và Bình đều bị giới hạn ở hộp 1 hoặc 2, lại không thể chọn cùng hộp, nên họ chiếm cả 1 và 2. Chi không thể chọn 2 nữa và đề cho hộp 4 không được chọn, nên Chi phải chọn hộp 3.',
lambda:one(('An','Bình','Chi')[p.index(3)] for p in P(range(1,5),3) if p[0] in (1,2) and p[1] in (1,2) and p[2] in (2,3,4) and 4 not in p),['An','Bình','Chi','Không ai'])
add(K,'Ràng buộc phản hồi đúng-sai theo định hướng của chuỗi nhận xét',
'Ba rối An, Bình, Chi mỗi rối hoặc luôn nói thật hoặc luôn nói dối. An nói: “Bình luôn nói dối.” Bình nói: “Chi luôn nói dối.” Chi nói: “An luôn nói dối.” Cần bỏ đúng một câu nói để còn ít nhất một cách xác định kiểu nói của cả ba phù hợp hai câu giữ lại. Bỏ câu của ai thì có thể làm được?', 'Bỏ câu của ai cũng được',
'Mỗi câu yêu cầu người nói và người bị nhắc đến khác kiểu nói: thật thì chỉ đúng người dối; dối thì người kia thật. Cả ba mối nối tạo vòng ba rối, nhưng bỏ một mối nối thì còn một hàng ba rối. Cho rối giữa nói thật và hai rối hai đầu nói dối sẽ thỏa. Rối giữa là ai tùy câu bị bỏ, nên bỏ câu nào cũng được.',
lambda:one(['Bỏ câu của ai cũng được'] if all(any(all(t[i]!=t[(i+1)%3] for i in range(3) if i!=drop) for t in product((0,1),repeat=3)) for drop in range(3)) else ['Chỉ An']),['Chỉ An','Chỉ Bình','Chỉ Chi','Bỏ câu của ai cũng được'])
add(B,'Bảng hai chiều buộc một ô qua tổng hàng trong trường hợp duy nhất',
'Ba bạn An, Bình, Chi mỗi bạn cầm một lá cờ khác màu: đỏ, xanh, vàng. Mỗi bạn hoặc nâng hoặc hạ cờ của mình. Có đúng hai bạn nâng cờ. Cờ đỏ hạ thấp. Bình nâng cờ xanh. An không cầm cờ đỏ. Ai nâng cờ vàng?', 'An',
'Bình đã cầm cờ xanh. An không đỏ nên phải cầm vàng, Chi cầm đỏ. Cờ của Chi hạ thấp. Cần hai bạn nâng cờ nên ngoài Bình, An phải nâng cờ vàng.',
lambda:one(('An','Bình','Chi')[p.index('v')] for p in P('đxv') for u in product((0,1),repeat=3) if sum(u)==2 and u[p.index('đ')]==0 and p[1]=='x' and u[1] and p[0]!='đ' and u[p.index('v')]),['Chi','Bình','An','Không có ai'])
add(X,'Đảo thứ tự hai dòng rồi khôi phục vị trí ẩn bằng đọc ngược quy trình',
'Sáu tấm hình khác nhau xếp thành một hàng. Từ hàng đó, Mai lấy lần lượt hình ngoài cùng bên trái rồi hình ngoài cùng bên phải, cứ lặp lại đến hết. Sau mỗi lần lấy, Mai đặt hình mới lên trên chồng. Cuối cùng chồng hình từ trên xuống là cá, lá, mèo, hoa, bướm, chim. Hỏi hình nào ban đầu đứng thứ tư từ trái?', 'Hình cá',
'Đọc chồng từ dưới lên để tìm thứ tự lấy: chim, bướm, hoa, mèo, lá, cá. Vị trí từ trái của các hình bị lấy lần lượt là 1, 6, 2, 5, 3, 4. Lần lấy cuối là vị trí thứ tư, tức hình cá.',
lambda:one('Hình '+p[3] for p in P(('cá','lá','mèo','hoa','bướm','chim')) if tuple(p[i] for i in (3,2,4,1,5,0))==('cá','lá','mèo','hoa','bướm','chim')),['Hình hoa','Hình cá','Hình mèo','Hình lá'])
add(B,'Tách hai lượt chọn và theo dõi người bắt buộc đổi hình',
'An, Bình, Chi, Dung chơi hai lượt. Mỗi lượt, mỗi bạn chọn một huy hiệu hình tròn hoặc vuông. Lượt đầu có đúng một người chọn vuông trong cặp An–Bình và đúng một người chọn vuông trong cặp Chi–Dung. Lượt sau chỉ một người chọn vuông và người đó phải từng chọn tròn ở lượt đầu. Biết Chi chọn hai hình khác nhau ở hai lượt. Có bao nhiêu cách chọn của cả nhóm qua hai lượt?',6,
'Nếu Chi chọn vuông ở lượt đầu, có hai cách chọn người vuông trong cặp An–Bình. Lượt sau Chi chắc chắn đổi sang tròn và người vuông được chọn trong hai bạn từng chọn tròn. Có 2 × 2 = 4 cách. Nếu Chi chọn tròn ở lượt đầu, Dung chọn vuông; vẫn có hai cách ở cặp An–Bình. Lượt sau Chi phải đổi sang vuông và đó cũng là người vuông duy nhất. Thêm 2 × 1 = 2 cách, tổng 6.',
lambda:sum(p[0]+p[1]==1 and p[2]+p[3]==1 and sum(q)==1 and all(not(x and y) for x,y in zip(p,q)) and p[2]!=q[2] for p,q in product(product((0,1),repeat=4),repeat=2)))
add(X,'Đếm lịch xếp có một khối cố định và một người không được vào cực phải',
'Bốn bạn An, Bình, Chi, Dung đứng thành một hàng. An phải đứng ngay trước Bình; Chi không đứng cuối. Có bao nhiêu cách xếp?',4,
'Gộp An–Bình thành một khối đúng thứ tự. Xếp khối này, Chi và Dung có sáu cách. Nếu Chi đứng cuối thì hai phần còn lại đổi chỗ được hai cách; cả hai đều bị loại. Còn 6 − 2 = 4 cách.',
lambda:sum(p.index('A')+1==p.index('B') and p[-1]!='C' for p in P('ABCD')))
add(T,'Dùng số dự đoán sai của hai nhận xét phụ để xác định hai dữ kiện',
'Chiếc hộp chứa đúng một loại đồ: hoặc bút, hoặc thước; và hộp có nhãn đỏ hoặc xanh. Có bốn dự đoán: An đoán “có bút”; Bình đoán “nhãn đỏ”; Chi đoán “có bút và nhãn đỏ”; Dung đoán “có thước và nhãn xanh”. Biết đúng một dự đoán đúng, và đó không phải dự đoán của Dung. Hỏi có bao nhiêu khả năng về loại đồ và màu nhãn?',2,
'Nếu có bút và nhãn đỏ thì có ba người đúng. Nếu có thước và nhãn xanh thì chỉ Dung đúng, nhưng bị loại. Còn bút–xanh (chỉ An đúng) và thước–đỏ (chỉ Bình đúng), nên có hai khả năng.',
lambda:sum(sum((b,r,b and r,not b and not r))==1 and (b or r) for b,r in product((0,1),repeat=2)))
add(B,'Tìm giao của hai quy tắc chọn vật bằng tách trường hợp theo một màu',
'Mỗi bạn vào phòng chọn đúng hai trong năm thẻ khác nhau: đỏ, cam, vàng, xanh, tím. Bạn đặt một thẻ vào túi trái, thẻ kia vào túi phải. Nếu có đỏ thì đỏ phải ở túi trái. Nếu có xanh thì xanh phải ở túi phải. Nếu có tím thì không được chọn vàng. Hỏi có bao nhiêu cách đặt mà trong hai thẻ có đúng một trong hai màu đỏ và xanh?',6,
'Nếu có đỏ và không có xanh, đỏ ở trái, thẻ còn lại bên phải là cam, vàng hoặc tím: ba cách. Nếu có xanh và không có đỏ, xanh ở phải, thẻ ở trái cũng có ba lựa chọn đó. Không trường hợp nào đồng thời lấy tím và vàng vì đã có một thẻ đỏ hoặc xanh. Vậy có 3 + 3 = 6 cách.',
lambda:sum((l=='đ' or l=='x' or t=='đ' or t=='x') and sum(k in 'đx' for k in (l,t))==1 and t!='đ' and l!='x' and set((l,t))!=set('tv') for l,t in P('đcvxt',2)))
add(B,'Giới hạn số thay thẻ bằng cả số thẻ đỏ lẫn điều kiện chung màu',
'Sáu bạn An, Bình, Chi, Dung, Hà, Linh đang mang thẻ theo thứ tự đỏ, đỏ, đỏ, xanh, xanh, xanh. Cô muốn cả nhóm còn đúng một thẻ đỏ và An với Dung có thẻ cùng màu. Mỗi lần đổi màu thẻ của một bạn (đỏ thành xanh hoặc ngược lại). Cần ít nhất mấy lần đổi?',2,
'Để giảm từ ba thẻ đỏ còn một thẻ đỏ, cần ít nhất hai lần đổi vì một lần chỉ giảm tối đa một thẻ đỏ. Đổi thẻ của An và Chi sang xanh thì chỉ Bình có thẻ đỏ; An và Dung đều xanh. Do hai lần đã làm được nên đây là số ít nhất.',
lambda:min(sum(a!=b for a,b in zip('đđđxxx',p)) for p in product('đx',repeat=6) if p.count('đ')==1 and p[0]==p[3]))
add(X,'Chứng minh số lượt đổi bất kỳ tối thiểu cho một vòng bốn người',
'Bốn bạn An, Bình, Chi, Dung đứng từ trái sang phải theo thứ tự đó. Mỗi lượt có thể đổi chỗ bất kỳ hai bạn. Muốn hàng thành Bình, Chi, Dung, An, cần ít nhất bao nhiêu lượt?',3,
'Cả bốn vị trí đều cần đổi. Nếu chỉ dùng hai lượt thì phải đổi hai cặp không chung người để chạm đủ bốn vị trí. Khi đó hai người trong mỗi cặp chỉ đổi chỗ cho nhau, nhưng thứ tự cần có chuyển cả bốn bạn theo vòng và không cặp nào đổi chỗ cho nhau. Vậy ít nhất ba lượt. Đổi An lần lượt với Bình, Chi, Dung thì đạt trong ba lượt.',
lambda:distance(('A','B','C','D'),('B','C','D','A')))
add(B,'Bắt buộc một người tham gia do hai điều kiện tổng hợp',
'Bốn bạn An, Bình, Chi, Dung có thể chọn hoặc không chọn vào đội múa. Đúng hai người được chọn. Nếu Chi được chọn thì Bình cũng phải được chọn. Trong An và Dung, có đúng một bạn được chọn. Có bao nhiêu cặp có thể được chọn?',2,
'Nếu Chi được chọn thì Bình cũng được chọn, đã đủ hai người mà không có An hay Dung, trái yêu cầu. Vậy Chi không được chọn. Do chỉ một trong An và Dung được chọn và vẫn cần hai người, Bình là người thứ hai. Hai cặp là An với Bình hoặc Dung với Bình.',
lambda:sum(len(s&set('AD'))==1 and ('C' not in s or 'B' in s) for s in map(set,C('ABCD',2))))
def distance(start,end):
    seen={start}
    fringe=[start]
    n=0
    while end not in seen:
        new=[]
        for x in fringe:
            for i,j in C(range(len(x)),2):
                p=list(x);p[i],p[j]=p[j],p[i];p=tuple(p)
                if p not in seen:
                    seen.add(p);new.append(p)
        assert new
        fringe=new;n+=1
    return n
if __name__=='__main__':
    from collections import Counter
    assert len(rows)==45
    assert Counter(q['mucDo'] for q in rows)=={'Cơ bản':17,'Khá':11,'Nâng cao':17}
    assert Counter(q['mucDo'] for q in rows if q['phan']=='I')=={'Cơ bản':10,'Khá':7,'Nâng cao':10}
    flush()
