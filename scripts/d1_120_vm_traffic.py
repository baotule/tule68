"""Kiểm luật ưu tiên theo trạng thái trung gian, độc lập với số mẫu từ bộ sinh."""

def test_school_gate_order(load_vm):
    w,x,n,s="Người đi bộ","Xe đón","Lượt an toàn","Lượt sai ưu tiên"
    def launch(code,da=False):
        v=load_vm("D1-120-"+code)
        v.click_flag()
        if da: v.press_key("space")
        return v
    def press(v,*steps):
        for key in steps: v.press_key(str(key))
    def snapshot(v,*keys):
        return [v.vars[k] for k in keys]

    v=launch("H167",True)
    press(v,1)
    assert snapshot(v,w,x,n,s)==[1,1,0,1], v.vars
    press(v,"q","space",3)
    assert snapshot(v,w,x,n,s)==[0,1,1,0], v.vars
    press(v,1)
    assert snapshot(v,w,x,n,"Trạng thái")==[0,0,2,"Hoàn thành"],v.vars

    v=launch("H194")
    press(v,3)
    assert snapshot(v,w,x,n,"Đã chốt lối đi bộ")==[0,1,1,0],v.vars
    press(v,3)
    assert snapshot(v,w,x,n,s,"Trạng thái")==[0,1,1,1,"Đang chạy"],v.vars
    press(v,1)
    assert snapshot(v,x,n,"Đã chốt lối đi bộ")==[1,1,1],v.vars
    press(v,3)
    assert snapshot(v,w,x,n,"Trạng thái")==[0,0,2,"Hoàn thành"],v.vars
    press(v,"r")
    assert snapshot(v,w,x,n,s,"Đã chốt lối đi bộ")==[1,1,0,0,0],v.vars

    v=launch("H185",True)
    press(v,3,1)
    assert snapshot(v,w,x,n,s)==[1,1,1,1],v.vars
    press(v,3,1)
    assert v.lists["Thứ tự qua"]==["Đi bộ","Đi bộ","Xe"],v.lists
    press(v,4)
    assert v.vars["Trạng thái"]=="Hoàn thành",v.vars

    v=launch("H186")
    press(v,3,1,2)
    assert snapshot(v,w,x,n,s)==[1,1,1,1],v.vars
    press(v,3,2)
    assert snapshot(v,w,x,n,"Trạng thái")==[0,0,3,"Hoàn thành"],v.vars

    v=launch("M184",True)
    press(v,2,1)
    assert v.lists["Hàng đi bộ"]==["Mai"] and v.lists["Hàng xe"]==["Xe A"],v.lists
    press(v,1,2)
    assert v.vars["Trạng thái"]=="Hoàn thành",v.vars

    v=launch("M185")
    press(v,1,3)
    assert snapshot(v,w,x,n,"Tín hiệu")==[1,1,0,"Đi bộ"],v.vars
    press(v,2,1,3)
    assert snapshot(v,w,x,n,"Trạng thái")==[0,0,2,"Hoàn thành"],v.vars

    v=launch("M193")
    press(v,2,3)
    assert v.lists["Hàng chờ"]==["Đi bộ","Xe"] and v.lists["Thứ tự qua"]==[],v.lists
    press(v,1,3,2,3)
    assert v.lists["Thứ tự qua"]==["Đi bộ","Xe"],v.lists

    v=launch("M194",True)
    press(v,2,1,3)
    assert v.lists["Hàng chờ"]==["Xe A","Xe B"] and v.vars["Trạng thái"]!="Hoàn thành",(v.lists,v.vars)
    press(v,2,2,3)
    assert snapshot(v,"Người đã qua","Xe đã qua","Trạng thái")==[1,2,"Hoàn thành"],v.vars
    print("PASS: 8 đề giao thông, thứ tự xử lý và trạng thái trung gian.")
