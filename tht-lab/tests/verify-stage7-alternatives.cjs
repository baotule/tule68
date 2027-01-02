'use strict';
const assert=require('node:assert/strict'),{spawnSync}=require('node:child_process'),V=require('../core/verifier.js');
const py={
 PY259:'a=input().split()\nused=0\nd=0\nfor x in a:\n    if used+int(x)<=10:\n        used+=int(x)\n        d+=1\nprint(d)',
 PY260:'a=input().split()\nk=41\nfor i in range(len(a)-1):\n    k=min(k,int(a[i])+int(a[i+1]))\nprint(k)',
 PY269:'n=int(input())\nv=n//7\no=n-v*7\nprint(str(v)+":"+str(o))',
 PY270:'p=""\nd=0\nfor c in input():\n    if p!="" and p!=c:\n        d+=1\n    p=c\nprint(d)',
 PY279:'a,b,c=map(int,input().split())\nd=0\nfor i in range(b,b+c):\n    if i<a:\n        d+=1\nprint(d)',
 PY280:'d=0\nk=0\nr=0\nfor x in map(int,input().split()):\n    k+=1\n    if x>=5:\n        d+=1\n    if d==2:\n        r=k\n        break\nprint(r)',
 PY289:'n=int(input())\nd=0\nfor i in range(1,n+1):\n    for j in range(1,i):\n        if i%2!=j%2:\n            d+=1\nprint(d)',
 PY290:'a,b=map(int,input().split())\nd=0\nfor i in range(a):\n    for j in range(b):\n        if (i+j+2)%3==0:\n            if not (i>0 and i<a-1 and j>0 and j<b-1):\n                d+=1\nprint(d)',
 PY299:'s=input()\nok=0\nif len(s)>=3:\n    t=0\n    for c in s:\n        t+=int(c)\n    if (t-int(s[-1]))%10==int(s[-1]):\n        ok=1\nprint(ok)',
 PY300:'a=input().split()\nd=0\nfor i in range(len(a)):\n    if a[i][0]=="A" and len(a[i])>=2:\n        ok=1\n        for j in range(i):\n            if a[j]==a[i]:\n                ok=0\n        d+=ok\nprint(d)'
};
const n={input:'n'},v=x=>({var:x}),e=(op,left,right)=>({op,left,right}),add=(a,b)=>e('+',a,b),sub=(a,b)=>e('-',a,b),mul=(a,b)=>e('×',a,b),q=(a,b)=>e('/',a,b),mod=(a,b)=>e('%',a,b),ht={id:'h',type:'hat'},s=(id,vr,expr)=>({id,type:'set',var:vr,expr}),say={id:'out',type:'say',var:'kq'},ch=(id,vr,delta)=>({id,type:'change',var:vr,delta}),ifb=(id,left,op,right,body,elseBody)=>({id,type:elseBody?'if_else':'if',left,op,right,body,...(elseBody?{elseBody}:{})}),rp=(id,times,body)=>({id,type:'repeat',times,body}),pose=(id,dir)=>({id,type:'set_pose',x:0,y:0,dir}),turn=(id,angle)=>({id,type:'turn',angle}),move=(id,steps)=>({id,type:'move',steps});
const a=v('a'),b=v('b'),k=v('kq'),i=v('i'),x=v('x'),y=v('y'),l=v('l');
const sc={
 SC259:[ht,s('1','kq',sub(a,mul(2,b))),ifb('2',k,'<',0,[s('3','kq',0)]),say],
 SC260:[ht,s('1','kq',q(add(n,6),4)),ifb('2',k,'>',3,[s('3','kq',3)]),say],
 SC269:[ht,s('1','kq',mul(n,2)),say],
 SC270:[ht,s('1','kq',0),s('2','i',a),rp('3',b,[ifb('4',i,'>',0,[ifb('5',mod(i,3),'=',0,[ch('6','kq',1)])]),ch('7','i',1)]),say],
 SC279:[ht,s('1','kq',q(add(n,2),3)),say],
 SC280:[ht,s('1','kq',q(n,5)),say],
 SC289:[ht,s('1','kq',mul(a,b)),ifb('2',a,'>',2,[ifb('3',b,'>',2,[ch('4','kq',sub(0,mul(sub(a,2),sub(b,2))))])]),say],
 SC290:[ht,s('1','kq',sub(add(mul(a,b),1),add(a,b))),say],
 SC299:[ht,s('1','kq',add(q(n,11),1)),say],
 SC300:[ht,s('1','kq',0),s('2','i',10),rp('3',sub(n,9),[ifb('4',mod(i,2),'=',0,[ifb('5',add(q(i,10),mod(i,10)),'≥',5,[ch('6','kq',1)])]),ch('7','i',1)]),say]
};
const jobs=[];let checked=0;
for(const [id,program] of [...Object.entries(sc),...Object.entries(py)]){
 const c=V.getCaseById(id);assert(c?.multiBug,id);
 for(let j=0;j<c.tests.length;j++){const r=V.runFixture(c,program,j);assert(r.pass,id+' '+j+' '+r.error+' '+r.out+' vs '+r.expected);checked++;if(c.kind==='Python')jobs.push({code:program,input:c.inputSpec.format(c.tests[j][0])+'\n',want:String(r.expected)})}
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
const result=spawnSync('python3',['-c',script],{input:JSON.stringify(jobs),encoding:'utf8',timeout:15000});assert.equal(result.status,0,result.stderr);assert.deepEqual(JSON.parse(result.stdout),jobs.map(j=>j.want));console.log(JSON.stringify({alternativeBosses:20,fixtureChecks:checked,cpythonAlternativeChecks:jobs.length,status:'PASS'}));
