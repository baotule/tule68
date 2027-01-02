'use strict';
const assert=require('node:assert/strict'),{spawnSync}=require('node:child_process'),V=require('../core/verifier.js');
const py={
 PY59:'n = int(input())\nprint(((n + 4) // 5) * 7)',
 PY60:'a, b = map(int, input().split())\nt = a + b\nd = t // 24\nprint(100 * d + t - 24 * d)',
 PY69:'a, b = map(int, input().split())\nd = 0\nfor i in range(a, b + 1):\n    if i % 3 == 1 or i % 3 == 2:\n        d += 1\nprint(d)',
 PY70:'n = int(input())\nif n < 5:\n    print(n * 2)\nelse:\n    print(n * 3 - 5)',
 PY79:'s = input()\nd = 0\nfor i in range(1, len(s)):\n    if s[i] == "B" and s[i - 1] == "A":\n        d += 1\nprint(d)',
 PY80:'n = int(input())\ns = 0\nw = 0\nwhile s < n:\n    w += 1\n    s += w + 1\nprint(w)',
 PY89:'s = input()\nd = 0\nfor c in s:\n    d += 2\n    if c == "B":\n        d += 1\nprint(d)',
 PY90:'s = input()\nprev = " "\nw = 0\nl = 0\nfor c in s:\n    if c != " ":\n        l += 1\n        if prev == " ":\n            w += 1\n    prev = c\nprint(100 * w + l)',
 PY99:'n = int(input())\nkq = 0\nif n > 1:\n    kq = 1\nfor i in range(2, n):\n    if n % i == 0:\n        kq = 0\nprint(kq)',
 PY100:'s = input()\ncho = 0\ncap = 0\nfor c in s:\n    if c == "A":\n        cho = cho + 1\n    else:\n        if cho > 0:\n            cap = cap + 1\n            cho = cho - 1\nprint(cap)'
};
const n={input:'n'}, v=x=>({var:x}), e=(op,left,right)=>({op,left,right}), add=(a,b)=>e('+',a,b), sub=(a,b)=>e('-',a,b), mul=(a,b)=>e('×',a,b), q=(a,b)=>e('/',a,b), m=(a,b)=>e('%',a,b);
const ht={id:'h',type:'hat'}, set=(id,vr,expr)=>({id,type:'set',var:vr,expr}), say={id:'end',type:'say',var:'kq'};
const sc={
 SC59:[ht,set('1','kq',q(add(mul(n,7),6),4)),say],
 SC60:[ht,set('1','kq',add(mul(n,3),mul(q(n,4),2))),say],
 SC69:[ht,set('1','kq',add(mul(v('a'),2),mul(v('b'),3))),{id:'2',type:'if',left:v('b'),op:'≥',right:4,body:[{id:'3',type:'change',var:'kq',delta:5}]},say],
 SC70:[ht,set('1','kq',mul(q(add(n,1),2),3)),say],
 SC79:[ht,set('1','kq',add(mul(q(add(n,1),2),2),mul(q(n,2),5))),say],
 SC80:[ht,set('1','kq',add(sub(40,mul(n,3)),mul(q(n,3),2))),say],
 SC89:[ht,set('1','kq',sub(mul(v('a'),v('b')),6)),say],
 SC90:[ht,set('1','kq',add(v('a'),v('b'))),{id:'2',type:'if',left:v('a'),op:'<',right:0,body:[{id:'3',type:'change',var:'kq',delta:mul(v('a'),-2)}]},{id:'4',type:'if',left:v('b'),op:'<',right:0,body:[{id:'5',type:'change',var:'kq',delta:mul(v('b'),-2)}]},say],
 SC99:[ht,set('1','kq',add(mul(q(n,4),7),mul(m(n,4),2))),say],
 SC100:[ht,set('1','kq',q(add(n,1),2)),say]
};
let tests=0;const jobs=[];
for(const [id,prog] of [...Object.entries(sc),...Object.entries(py)]){
 const c=V.getCaseById(id);assert(c&&c.multiBug,id);
 for(let i=0;i<c.tests.length;i++){
  const r=V.runFixture(c,prog,i);assert(r.pass,id+' alternative '+i+' '+r.error+' '+r.out+' vs '+r.expected);tests++;
  if(c.kind==='Python')jobs.push({code:prog,input:c.inputSpec.format(c.tests[i][0])+'\n',want:String(r.expected)});
 }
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
const result=spawnSync('python3',['-c',script],{input:JSON.stringify(jobs),encoding:'utf8',timeout:15000});assert.equal(result.status,0,result.stderr);assert.deepEqual(JSON.parse(result.stdout),jobs.map(j=>j.want));
console.log(JSON.stringify({alternativeBosses:20,fixtureChecks:tests,cpythonAlternativeChecks:jobs.length,status:'PASS'}));
