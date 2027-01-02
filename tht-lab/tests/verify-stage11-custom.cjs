'use strict';
// Deterministic extra inputs, independent CPython execution of the winning user program.
// Every allowed input is compared with the descriptor's independent oracle.
const assert=require('node:assert/strict'),{spawnSync}=require('node:child_process'),V=require('../core/verifier.js');
const all=V.getAllCases(),stage=all.filter(c=>Number(c.id.slice(2))>=451&&Number(c.id.slice(2))<=500);
let seed=31578;const rand=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/2**32);
const ints=[...Array.from({length:81},(_,i)=>i-30),99,100,101,200,255,500,999,1000,1200,10000,100000];
function samples(c){
 const x=c.tests[0][0],s=new Set(c.tests.map(t=>c.inputSpec.format(t[0])));
 if(typeof x==='number') for(const a of ints)s.add(String(a));
 else if(Array.isArray(x)){
  for(let i=0;i<1200;i++)s.add(Array.from({length:x.length},()=>ints[Math.floor(rand()*ints.length)]).join(' '));
  for(let i=0;i<1600;i++){const len=1+Math.floor(rand()*8);s.add(Array.from({length:len},()=>Math.floor(rand()*21)-10).join(' '));}
  if(x.length===2||x.length===3){for(let a=0;a<=10;a++)for(let b=0;b<=10;b++){if(x.length===2)s.add([a,b].join(' '));else for(let c=0;c<=10;c++)s.add([a,b,c].join(' '));}}
  for(let len=1;len<=8;len++)for(const a of [-9,-5,-1,0,1,2,5,9,10,20,99])s.add(Array(len).fill(a).join(' '));
  for(const a of [-20,-10,-1,0,1,2,3,4,5,7,8,9,10,12,15,20,25,30])for(const b of [-20,-1,0,1,2,3,5,7,8,9,10,15,20,25,30])s.add((x.length===2?[a,b]:[a,b,0]).join(' '));
 }else{
  const chars=[...new Set(c.tests.map(t=>t[0]).join(''))];
  // Exercise tokenization and exact delimiters, not just random character noise.
  if(c.tests.some(t=>typeof t[0]==='string'&&t[0].includes(' '))){
    const tokens=[...new Set(c.tests.flatMap(t=>t[0].split(' ')))];
    for(let j=0;j<480;j++)s.add(Array.from({length:1+Math.floor(rand()*5)},()=>tokens[Math.floor(rand()*tokens.length)]).join(' '));
  }
  if(c.tests.some(t=>typeof t[0]==='string'&&t[0].includes('.'))){
    for(let a=0;a<60;a++)for(const b of ['00','01','05','9','10','99',''])s.add(String(a)+'.'+b);
  }
  if(c.tests.some(t=>typeof t[0]==='string'&&t[0].includes('X'))){
    for(let a=0;a<20;a++)for(const b of ['', '0','01','123','9'])s.add(String(a)+'X'+b+'X'+String(a*2));
  }

  if(c.id==='PY431')for(let h=0;h<24;h++)for(let m=0;m<60;m+=7)s.add(h+':'+m);
  if(c.id==='PY440')for(let k=0;k<300;k++)s.add(Array.from({length:1+Math.floor(rand()*3)},()=> 'A'+Math.floor(rand()*10)+',B'+Math.floor(rand()*10)).join('|'));
  if(c.id==='PY375')for(let k=0;k<500;k++){const len=1+Math.floor(rand()*8);const bit=()=>Array.from({length:len},()=>rand()<.5?'0':'1').join('');s.add(bit()+' '+bit());}
  if(c.id==='PY435'||c.id==='PY434'||c.id==='PY436'||c.id==='PY437'||c.id==='PY439')for(let k=0;k<500;k++)s.add(Array.from({length:1+Math.floor(rand()*5)},()=> (c.id==='PY439'&&rand()<.2?'X':(rand()<.5?'A':'B')+':'+Math.floor(rand()*(c.id==='PY435'?100:10)))).join(' '));
  if(c.id==='PY383'||c.id==='PY384')for(let k=0;k<500;k++){const len=1+Math.floor(rand()*5);s.add(Array.from({length:len},()=> (rand()<.5?'A':'B')+(1+Math.floor(rand()*(c.id==='PY383'?9:4)))).join(''));}
  if(['PY453','PY457','PY480','PY490','PY499'].includes(c.id))for(let j=0;j<700;j++)s.add(Array.from({length:1+Math.floor(rand()*6)},()=> (rand()<.5?'A':'B')+Math.floor(rand()*10)).join(' '));
  if(c.id==='PY478')for(let j=0;j<500;j++)s.add(Array.from({length:1+Math.floor(rand()*5)},()=> (rand()<.5?'A':'B')+':'+Math.floor(rand()*10)).join(' '));
  if(c.id==='PY489')for(let j=0;j<500;j++)s.add(Array.from({length:1+Math.floor(rand()*5)},()=> Math.floor(rand()*10)+'-'+Math.floor(rand()*10)).join(' '));
  if(c.id==='PY481')for(let m=0;m<100;m+=3)for(let sec=0;sec<60;sec+=7)s.add(String(m).padStart(2,'0')+':'+String(sec).padStart(2,'0'));
  if(c.id==='PY491')for(let j=0;j<1000;j++)s.add(String(Math.floor(rand()*10000)).padStart(4,'0'));
  if(c.id==='PY487'||c.id==='PY492')for(let j=0;j<500;j++)s.add(Array.from({length:c.id==='PY492'?2:1+Math.floor(rand()*5)},()=> String(Math.floor(rand()*100)).padStart(1+Math.floor(rand()*3),'0')).join(' '));
  for(const ch of chars)for(const n of [1,2,3,4,5,7,11,15,20])s.add(ch.repeat(n));
  for(let j=0;j<600;j++){const n=1+Math.floor(rand()*20);s.add(Array.from({length:n},()=>chars[Math.floor(rand()*chars.length)]).join(''))}
 }
 return [...s];
}
const jobs=[],counts={Scratch:0,Python:0},caught=[];
for(const c of stage){
 const p=V.getGuidedProgram(c,c.multiBug?3:1);let count=0,pythonCount=0;
 for(const raw of samples(c)){
  const q=V.runCustom(c,p,raw);if(!q.valid)continue;const r=q.result;
  assert(r.ok&&r.pass,c.id+' '+JSON.stringify(raw)+' '+JSON.stringify({out:r.out,expected:r.expected,error:r.error}));
  count++;counts[c.kind]++;
  if(c.kind==='Python'&&pythonCount++<200)jobs.push({id:c.id,code:p,input:raw+'\n',want:String(c.oracle(q.input))});
 }
 assert(count>=4,c.id+' too few valid inputs '+count);caught.push([c.id,count]);
}
const script=`import json,sys,io,contextlib
a=json.load(sys.stdin)
out=[]
for j in a:
 sys.stdin=io.StringIO(j['input'])
 b=io.StringIO()
 with contextlib.redirect_stdout(b):exec(j['code'],{})
 out.append(b.getvalue().rstrip("\\n"))
print(json.dumps(out))`;
const p=spawnSync('python3',['-c',script],{input:JSON.stringify(jobs),encoding:'utf8',timeout:30000,maxBuffer:8*1024*1024});assert.equal(p.status,0,p.stderr);const actual=JSON.parse(p.stdout);for(let i=0;i<jobs.length;i++)assert.equal(actual[i],jobs[i].want,jobs[i].id+' '+jobs[i].input);
console.log(JSON.stringify({status:'PASS',cases:stage.length,validCustom:counts,realPython:jobs.length,perCase:caught},null,2));
