'use strict';
// Rebuild from uncached Node execution; browser reads only these computed fixtures.
// All cases are independently verified by verify-core.cjs, not trusted from cache.
const fs=require('node:fs'),path=require('node:path'),V=require('../core/verifier.js');
const map={};
for(const c of V.getAllCases().filter(c=>Number(c.id.slice(2))>=51)){
 map[c.id]={first:c.prediction.testIndex,actual:c.prediction.choices[1],catchTests:c.multiBug?c.bugs.map(b=>b.catchTests):null};
 if(c.vizConfig?.motif==='nav'){
   const p=V.getGuidedProgram(c,c.multiBug?3:1),r=V.runFixture(c,p,0);
   if(!r.pass)throw Error(c.id+' cover demo fixture is not correct');
   map[c.id].path=r.trace.filter(f=>Number.isFinite(f.state?.x)&&Number.isFinite(f.state?.y)).map(f=>[f.state.x,f.state.y,Number(f.state['hướng']||0)]).filter((v,i,a)=>!i||v.some((x,j)=>x!==a[i-1][j]));
 }
}
const text='/* Generated from verified starter and partial programs. Do not edit manually. */\n(function(g){g.ThtLab=g.ThtLab||{};g.ThtLab.PredictionCache='+JSON.stringify(map)+';})(typeof window!=="undefined"?window:globalThis);\n';
const p=path.join(__dirname,'../data/prediction-cache.js');
if(process.argv.includes('--check')){if(fs.readFileSync(p,'utf8')!==text)throw Error('Prediction cache differs from real VM execution');}
else fs.writeFileSync(p,text);
console.log(JSON.stringify({status:'PASS',cached:Object.keys(map).length,mode:process.argv.includes('--check')?'verify':'build'}));
