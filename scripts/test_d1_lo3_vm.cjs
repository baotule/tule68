// Node test for scratch-vm 5.0.300. No browser renderer or network is needed.
const VM = require('scratch-vm');
const Storage = require('scratch-storage').ScratchStorage;
const {execFileSync} = require('node:child_process');
const assert = require('node:assert/strict');
const rows = JSON.parse(execFileSync('python', ['-c', `
import json,sys
sys.path.insert(0,'scripts')
from d1_lo3_cases import trials,accepted
from d1_lo3_plan import plan
def examples(t,l,f,v):
    seq,expected=accepted(t,l,f,v)
    return [(keys,want) for keys,want,_ in trials(t,l,f,v)]+[(seq,dict(expected,Đạt=1))]
print(json.dumps([(code,examples(t,l,f,v)) for code,t,l,f,v,_ in plan()]))
`]));
async function main() {
 let count=0;
 for (const [code, cases] of rows) {
  const vm=new VM();
  vm.attachStorage(new Storage());
  const data=execFileSync('unzip',['-p','tht-d1-120/goi-giao-vien/'+code+'_GiaoVien.zip', code+'_DapAn.sb3']);
  await vm.loadProject(data);
  const rt=vm.runtime;rt.currentStepTime=1000/30;
  const tick=()=>{for(let i=0;i<4;i++) rt._step()};
  const key=k=>{rt.startHats('event_whenkeypressed',{KEY_OPTION:k});tick()};
  const state=()=>Object.fromEntries(Object.values(rt.getTargetForStage().variables).map(v=>[v.name,JSON.stringify(v.value)]));
  vm.greenFlag();tick();
  const initial=state();
  for(const [seq,expected] of cases){
   for(const k of seq)key(k);
   const seen=state();
   for(const [name,val] of Object.entries(expected))
    assert.equal(String(JSON.parse(seen[name])),String(val),code+' '+seq+' '+name);
   key('r');
   assert.deepEqual(state(),initial,code+' reset');
   count++;
  }
  vm.stopAll();vm.clear();
  if(count%50===0)console.log(code,count);
 }
 console.log('scratch-vm',rows.length,'projects,',count,'examples plus resets');
}
main().then(()=>process.exit(0)).catch(e=>{console.error(e);process.exit(1)});
