"""Tái xuất H167/H194 theo quy tắc nhường người đi bộ, có kiểm trạng thái trung gian."""
from collections import Counter
import json
import re

import d1_120_dot3_build as G
import d1_120_dot3_easy_art as ART
from rewrite_d1_120_dot3_easy import set_fonts


def plans():
    w,x,n,s,k="Người đi bộ","Xe đón","Lượt an toàn","Lượt sai ưu tiên","Đã chốt lối đi bộ"
    def gt(v): return ("gt",v,0)
    def eq(v,n): return ("eq",v,n)
    def via(v): return [("chg",v,-1),("chg",n,1)]
    def test(c, yes, no): return ("ife",c,yes,no)
    reject=[("chg",s,1)]
    base={w:1,x:1,n:0,s:0}
    vehicle=("and",eq(w,0),gt(x))
    result = {
        "D1-120-H167":dict(G.P(
            "hard","Người đi bộ đi trước. Chỉ ghi lượt an toàn nếu thực sự phục vụ một người hoặc một xe.",
            [("1",[test(vehicle,via(x),reject)]),
             ("3",[test(gt(w),via(w),[test(gt(x),via(x),reject)])])],
            2,["1"],["3","3"],done=n,vars=base,
            labels={"1":"Xin cho xe qua","3":"Phục vụ lượt tiếp theo"},bind="atgt",family="uu-tien-co-luot"),
            title="LƯỢT AN TOÀN TRƯỚC CỔNG",
            context="Mô hình có một người đi bộ và một xe chờ. Khi còn người đi bộ, xử lý họ trước. Mời xe quá sớm không làm xe rời hàng và không ghi lượt an toàn. Khi cả hai đã qua, dừng tính điểm."),
        "D1-120-H194":dict(G.P(
            "hard","Người đi bộ qua trước; chốt lối đi bộ đã trống rồi mới xử lý xe chờ.",
            [("1",[test(("and",eq(w,0),("and",gt(x),eq(k,0))),[("set",k,1)],reject)]),
             ("3",[test(gt(w),via(w),
                        [test(("and",gt(x),eq(k,1)),via(x),reject)])])],
            2,["3","3"],["3","1","3"],done=n,vars={**base,k:0},
            labels={"1":"Xác nhận lối đi bộ đã trống","3":"Phục vụ lượt tiếp theo"},bind="atgt",family="uu-tien-va-xac-nhan-loi-trong"),
            title="NHƯỜNG NGƯỜI ĐI BỘ",
            context="Mô hình cổng trường có một người đi bộ và một xe chờ. Đưa người đi bộ qua, xác nhận lối đi bộ đã trống, rồi mới mời xe. Nếu bấm phục vụ lần nữa trước khi xác nhận, xe vẫn phải chờ và không được ghi lượt an toàn."),
    }
    def new(code,mid,title,context,law,keys,goal,edge,ok,vars,labels,lists=None):
        level="hard" if code.startswith("H") else "medium"
        result["D1-120-"+code]=dict(G.P(level,law,keys,goal,list(edge),list(ok),done=n,vars=vars,lists=lists,labels=labels,bind=mid,family="giao-thong-"+code.lower()),title=title,context=context)
    def both(a,b): return ("and",a,b)
    def has(l,v): return ("has",l,v)
    def first(l,v): return ("itemeq",l,"first",v)
    def S(v,x): return ("set",v,x)
    def C(v,x): return ("chg",v,x)
    def Q(l): return ("del",l,"first")
    h="Hàng chờ"
    logs="Thứ tự qua"
    # Đi bộ trước kể cả khi thẻ xe nằm đầu: giữ riêng hai hàng để dễ thử.
    new("M184","atgt","HAI HÀNG TRƯỚC CỔNG",
        "Hàng đi bộ có hai thẻ Lan và Mai; hàng xe có thẻ Xe A. Thử mời xe sớm, sau đó xử lý người đi bộ theo thứ tự đến.",
        "Không lấy thẻ xe khi hàng người đi bộ còn thẻ.",
        [("1",[test(("lengt","Hàng đi bộ",0),[Q("Hàng đi bộ"),C(n,1)],reject)]),
         ("2",[test(both(("leneq","Hàng đi bộ",0),("lengt","Hàng xe",0)),[Q("Hàng xe"),C(n,1)],reject)])],
        3,"2","112",{n:0,s:0},{"1":"Mời người đầu hàng bộ","2":"Mời xe đầu hàng"},
        {"Hàng đi bộ":["Lan","Mai"],"Hàng xe":["Xe A"]})
    new("M185","duong","VẠCH QUA ĐƯỜNG CÓ TÍN HIỆU",
        "Hai nhóm chờ ở một vạch. Bật tín hiệu cho người đi bộ thì xe phải đứng yên. Chỉ đổi tín hiệu sau khi người đi bộ qua.",
        "Lượt bộ cần tín hiệu đi bộ; lượt xe cần tín hiệu xe và không còn người chờ.",
        [("1",[test(both(eq(w,0),("eq","Tín hiệu","Đi bộ")),[S("Tín hiệu","Xe")],reject)]),
         ("2",[test(both(gt(w),("eq","Tín hiệu","Đi bộ")),via(w),reject)]),
         ("3",[test(both(vehicle,("eq","Tín hiệu","Xe")),via(x),reject)])],
        2,"13","213",{**base,"Tín hiệu":"Đi bộ"},{"1":"Đổi tín hiệu","2":"Mời người đi bộ","3":"Mời xe"})
    new("M193","atgt","THẺ CHỜ NGƯỜI VÀ XE",
        "Hai thẻ xếp lẫn trong mô hình, nhưng thẻ Đi bộ đặt đầu nhóm xử lý rồi mới đến Xe. Chọn một loại thẻ, xác nhận đúng thẻ đầu rồi chuyển thẻ sang sổ.",
        "Chọn loại rồi xác nhận; sai loại giữ nguyên hàng và không ghi điểm.",
        [("1",[S("Loại được chọn","Đi bộ")]),("2",[S("Loại được chọn","Xe")]),
         ("3",[test(both(("eq","Loại được chọn","Đi bộ"),first(h,"Đi bộ")),[Q(h),("add",logs,"Đi bộ"),C(n,1)],
                    [test(both(("eq","Loại được chọn","Xe"),both(first(h,"Xe"),("not",has(h,"Đi bộ")))),[Q(h),("add",logs,"Xe"),C(n,1)],reject)])])],
        2,"23","1323",{n:0,s:0,"Loại được chọn":"Chưa chọn"},{"1":"Chọn thẻ đi bộ","2":"Chọn thẻ xe","3":"Xác nhận thẻ đầu"},
        {h:["Đi bộ","Xe"],logs:[]})
    new("M194","duong","QUA VẠCH THEO THẺ",
        "Danh sách có Người đi bộ, Xe A và Xe B. Mỗi thao tác đúng đưa thẻ đầu ra khỏi hàng. Chốt chỉ sau khi đã ghi hai lượt xe và một lượt đi bộ.",
        "Không cho xe rời hàng khi còn người đi bộ; chỉ chốt sổ sau khi hàng rỗng.",
        [("1",[test(first(h,"Người đi bộ"),[Q(h),S("Người đã qua",1)],reject)]),
         ("2",[test(both(eq("Người đã qua",1),("lengt",h,0)),[Q(h),C("Xe đã qua",1)],reject)]),
         ("3",[test(both(("leneq",h,0),both(eq("Người đã qua",1),eq("Xe đã qua",2))),[C(n,1)],reject)])],
        1,"23","1223",{n:0,s:0,"Người đã qua":0,"Xe đã qua":0},{"1":"Mời người đi bộ","2":"Mời xe đang đầu hàng","3":"Chốt sổ"},
        {h:["Người đi bộ","Xe A","Xe B"]})
    new("H185","atgt","NHẬT KÝ NHƯỜNG ĐƯỜNG",
        "Có hai người đi bộ và một xe. Chương trình ghi vào sổ từng lượt đã qua; sau khi hoàn tất, chốt với đúng thứ tự.",
        "Phục vụ người đi bộ trước và kiểm cả đầu, cuối lẫn số dòng sổ khi chốt.",
        [("1",[test(vehicle,via(x)+[("add",logs,"Xe")],reject)]),
         ("3",[test(gt(w),via(w)+[("add",logs,"Đi bộ")],reject)]),
         ("4",[test(both(("leneq",logs,3),both(first(logs,"Đi bộ"),("itemeq",logs,"last","Xe"))),[C(n,1)],reject)])],
        4,"14","3314",{**base,w:2},{"1":"Xin mời xe","3":"Mời người đi bộ","4":"Chốt nhật ký"},{logs:[]})
    new("H186","duong","CẬP NHẬT LƯỢT QUA VẠCH",
        "Bắt đầu có một người đi bộ và một xe. Sau lượt đầu có thêm một người đi bộ đến. Người vừa tới phải được qua trước xe.",
        "Khi có người mới, kiểm lại hàng đi bộ trước khi mời xe. Ca đạt có đúng ba lượt phục vụ.",
        [("1",[test(both(eq(w,0),both(eq("Đã nhận lượt mới",0),gt(x))),[C(w,1),S("Đã nhận lượt mới",1)],reject)]),
         ("2",[test(both(vehicle,eq("Đã nhận lượt mới",1)),via(x),reject)]),
         ("3",[test(gt(w),via(w),reject)])],
        3,"32","3132",{**base,"Đã nhận lượt mới":0},{"1":"Một người đi bộ mới đến","2":"Mời xe","3":"Mời người đi bộ"})
    return result


def run():
    set_fonts()
    src=G.BANK/"data"/G.TOPIC_FILES["01"]
    rows=json.loads(src.read_text())
    catalog=json.loads((G.BANK/"assets"/"assets-catalog.json").read_text())
    assets=G.load_asset_pack(catalog)
    updated={}
    for code,ir in plans().items():
        prev=next(e for e in rows if e["code"]==code)
        mid=ir["bind"]
        assert prev["milestone"]==G.MS[mid]["name"] and prev["level"]==ir["level"]
        raw=G.compile_project(ir,prev["style"],assets)
        ir["core"]=G.V.extract_sb3_core_behavior_fingerprint(raw)
        assert G.verify(ir,assets),G.explain_verify(ir,assets)
        ex,project,starter,_figs,_=G.build_exam({"mid":mid,"topic":"01","level":ir["level"],"ir":ir},int(code[-3:])-(167 if ir["level"]=="hard" else 168),prev["style"],assets,set())
        assert ex["code"]==code
        if code in ("D1-120-H167","D1-120-H194"):
            ex["testRows"].insert(2,["Sau lượt đầu","Bấm 3 một lần","Người đi bộ = 0, Xe đón = 1, Lượt an toàn = 1; chưa hoàn thành"])
        if code=="D1-120-H194":
            ex["testRows"].insert(3,["Chưa xác nhận lối trống","Bấm 3 lần nữa khi chưa bấm 1","Xe đón vẫn bằng 1; không cộng lượt an toàn"])
        # Bộ tạo hình dùng các ảnh chụp trạng thái của ca thử, không dùng kết quả suy đoán.
        figs=list(ART.figures(G,ex,"01"))
        G.write_packages(ex,project,starter,figs,assets)
        updated[code]=ex
    src.write_text(json.dumps([updated.get(ex["code"],ex) for ex in rows],ensure_ascii=False,indent=2)+"\n")
    for name in ("MA_TRAN_DOT3_LO1.md","BANG_DOI_CHIEU_CO_CHE_DOT3.md"):
        file=G.BANK/name
        lines=file.read_text().splitlines()
        for i,line in enumerate(lines):
            m=re.match(r"^\| `(D1-120-[HM]\d{3})` \|",line)
            if not m or m[1] not in updated: continue
            e=updated[m[1]]
            edge,ok=(e["testRows"][j][1] for j in (0,1))
            vals=[f"`{m[1]}`",e["track"],e["milestone"],e["levelLabel"],e["diagramNote"],"Đạt ca VM, kiểm thứ tự độc lập",ok,edge,"Đã đối chiếu toàn kho"] if name.startswith("MA_TRAN") else [f"`{m[1]}`",e["levelLabel"],e["styleLabel"],e["milestone"],e["diagramNote"],edge,ok]
            lines[i]="| "+" | ".join(vals)+" |"
        file.write_text("\n".join(lines)+"\n")

if __name__=="__main__":
    run()
