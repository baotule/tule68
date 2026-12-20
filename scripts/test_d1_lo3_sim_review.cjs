// Ca viết từ đề in trong lần rà, không gọi trình tạo luật hay dữ liệu kiểm của nó.
const VM = require('scratch-vm');
const Storage = require('scratch-storage').ScratchStorage;
const {execFileSync} = require('node:child_process');
const assert = require('node:assert/strict');
const cases = {
  H336: [['3',{Lỗi:1,Tấm:0}], ['213',{Tấm:0,Lỗi:1}], ['3821634',{'Đạt':1,Tấm:1,Giấy:0}]],
  H342: [['22',{Tràn:1,Bể:4}], ['2526',{Bể:3,'Đạt':0}], ['252176',{'Đạt':1,'Tưới':1,'Sổ':1,Bể:0}]],
  H348: [['655',{'Ẩm':2,'Lớp':1}], ['65354',{'Lớp':1,'Đạt':0}], ['653254',{'Lớp':2,'Ẩm':2,'Đạt':1}]],
  H352: [['144436',{Trang:3,Bìa:1,Ghim:0}], ['1444436',{Trang:4,Bìa:2,Ghim:0}], ['144443967',{Ghim:1,'Đạt':1}]],
  H358: [['333',{Điện:5}], ['3531',{Điện:3,Chạy:0}], ['353817',{Điện:0,Chạy:1,'Đạt':1}]],
  H364: [['11123',{A:3,'Ép':0}], ['11182364',{Khô:1,'Đạt':0}], ['1118236694',{Khô:2,'Ép':1,Kiểm:1,'Đạt':1}]],
  H368: [['321594',{Mặn:0,Gói:0,'Đạt':0}], ['3215914',{Mặn:1,Gói:0,'Đạt':0}], ['32159154',{Đậu:1,Mặn:1,Lá:0,'Đạt':1}]],
  H374: [['27',{Pin:1,Soát:0}], ['1724',{Đèn:'Bàn',Bật:1,'Đạt':0}], ['17264',{Đèn:'Sáng',Bật:1,'Đạt':1}]],
  H380: [['21167',{Vàng:1,Dán:0}], ['2113674',{Nhụy:1,Dán:0,'Đạt':0}], ['21136874',{Đỏ:2,Vàng:0,Gập:1,'Đạt':1}]],
  H385: [['253816',{Xem:0,Duyệt:0,In:0}], ['2538125367',{Duyệt:0,In:0,'Đạt':0}], ['25381253867',{Duyệt:1,In:1,'Đạt':1}]],
  H391: [['32854',{Nhạc:1,Lời:0,Nghe:0,'Đạt':0}], ['328524',{Lời:4,Nghe:0,'Đạt':0}], ['3285284',{Kết:1,Lời:4,Nghe:1,'Đạt':1}]],
  H397: [['624',{Mảnh:3,Hoa:0,'Đạt':0}], ['6138324',{Hoa:1,Bền:0,'Đạt':0}], ['61383254',{Hoa:1,Bền:1,'Đạt':1}]],
  H402: [['14',{Cỡ:5,Rõ:3,'Đạt':0}], ['628',{Cỡ:5,Rõ:5,Soát:1,'Đạt':0}], ['136284',{Cỡ:5,Rõ:5,Soát:1,'Đạt':1}]],
  H408: [['93',{Đầu:'A',Lỗi:1,Máy:'Rảnh'}], ['91354',{In:1,Mở:1,'Đạt':0}], ['913524',{In:1,Mở:0,'Đạt':1}]],
  H414: [['225274',{Dùng:2,Giữ:1,Nhầm:1,'Đạt':0}], ['225124',{Nhầm:0,Khóa:0,'Đạt':0}], ['2251274',{Nhầm:0,Khóa:1,'Đạt':1}]],
  H344: [['112354',{Xe:'Dừng','Trên vạch':1}], ['1123514',{Xe:'Dừng','Trên vạch':0}], ['11235134',{Xe:'Đã qua','Trên vạch':0,'Đạt':1}]]
};
async function main(){
 let total=0;
 for(const [id,tc] of Object.entries(cases)){
  const code='D1-120-'+id, vm=new VM();
  vm.attachStorage(new Storage());
  await vm.loadProject(execFileSync('unzip',['-p','tht-d1-120/goi-giao-vien/'+code+'_GiaoVien.zip',code+'_DapAn.sb3']));
  const rt=vm.runtime;rt.currentStepTime=1000/30;
  const tick=()=>{for(let i=0;i<4;i++)rt._step()};
  const key=k=>{rt.startHats('event_whenkeypressed',{KEY_OPTION:k});tick()};
  const state=()=>Object.fromEntries(Object.values(rt.getTargetForStage().variables).map(v=>[v.name,structuredClone(v.value)]));
  vm.greenFlag();tick();
  const initial=state();
  for(const [seq,expected] of tc){
   for(const k of seq)key(k);
   const seen=state();
   for(const [k,v] of Object.entries(expected))assert.equal(String(seen[k]),String(v),code+' '+seq+' '+k);
   key('r');assert.deepEqual(state(),initial,code+' reset '+seq);total++;
  }
  vm.stopAll();vm.clear();
 }
 console.log(total+' ca độc lập và '+total+' lần làm lại trên Scratch VM.');
}
main().then(()=>process.exit(0)).catch(e=>{console.error(e);process.exit(1)});
