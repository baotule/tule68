'use strict';
const assert=require('node:assert/strict'),{spawnSync}=require('node:child_process'),V=require('../core/verifier.js');
const py={
 PY159:'a=input().split()\nd=0\nfor i in range(len(a)):\n    if int(a[i])>0:\n        if i==0:\n            d+=1\n        elif int(a[i-1])<=0:\n            d+=1\nprint(d)',
 PY160:'a=input().split()\nm=max(map(int,a))\nfor i in range(len(a)):\n    if int(a[i])==m:\n        print(i+1)\n        break',
 PY169:'a=input().split()\nok=1\ni=1\nwhile i<len(a) and int(a[i])>=int(a[i-1]):\n    i+=1\nwhile i<len(a):\n    if int(a[i])>int(a[i-1]):\n        ok=0\n    i+=1\nprint(ok)',
 PY170:'a=input().split()\nk=0\nm=0\nfor x in a:\n    if int(x)<5:\n        k=0\n    else:\n        k+=1\n        if k>m:\n            m=k\nprint(m)',
 PY179:'a=input().split()\nd=0\nfor i in range(len(a)):\n    for j in range(len(a)):\n        if j>i and int(a[i])+int(a[j])==10:\n            d+=1\nprint(d)',
 PY180:'a=input().split()\nd=0\nfor x in a:\n    t=0\n    for y in a:\n        if int(x)==int(y):\n            t+=1\n    if t==1:\n        d+=1\nprint(d)',
 PY189:'a=input().split()\nt=0\nvi=0\nfor i in range(len(a)):\n    t+=int(a[i])\n    if t<0 and vi==0:\n        vi=i+1\nprint(vi)',
 PY190:'a=input().split()\nd=0\nfor x in a:\n    for y in a:\n        if int(x)==int(y):\n            d+=1\nprint((d-len(a))//2)',
 PY199:'d=-1\ns=0\nfor x in map(int,input().split()):\n    if s<10:\n        s+=x\n        if s>=10:\n            d=s-10\nprint(d)',
 PY200:'a=input().split()\nd=0\nfor i in range(-5,6):\n    t=0\n    for x in a:\n        if int(x)==i:\n            t+=1\n    if t>1:\n        d+=1\nprint(d)'
};
const n={input:'n'},v=x=>({var:x}),e=(op,left,right)=>({op,left,right}),add=(a,b)=>e('+',a,b),sub=(a,b)=>e('-',a,b),mul=(a,b)=>e('×',a,b),q=(a,b)=>e('/',a,b),mod=(a,b)=>e('%',a,b),ht={id:'h',type:'hat'},s=(id,vr,expr)=>({id,type:'set',var:vr,expr}),say={id:'out',type:'say',var:'kq'},ch=(id,vr,delta)=>({id,type:'change',var:vr,delta}),ifb=(id,left,op,right,body)=>({id,type:'if',left,op,right,body}),rp=(id,times,body)=>({id,type:'repeat',times,body}),pose=(id,dir)=>({id,type:'set_pose',x:0,y:0,dir}),turn=(id,angle)=>({id,type:'turn',angle}),move=(id,steps)=>({id,type:'move',steps});
const a=v('a'),b=v('b'),k=v('kq'),i=v('i'),j=v('j'),x=v('x'),y=v('y');
const sc={
 SC159:[ht,pose('1',90),move('2',n),turn('3',270),move('4',2),move('5',n),s('6','kq',add(x,y)),say],
 SC160:[ht,pose('1',90),rp('2',n,[move('3',1),move('4',1),turn('5',270)]),s('6','kq',x),say],
 SC169:[ht,s('1','kq',sub(add(a,mul(b,2)),q(b,3))),say],
 SC170:[ht,pose('1',90),rp('2',n,[move('3',2),ifb('4',x,'≥',4,[move('5',-1)])]),s('6','kq',x),say],
 SC179:[ht,s('1','kq',q(mul(n,sub(n,1)),2)),say],
 SC180:[ht,s('1','kq',0),s('2','i',0),rp('3',a,[ch('4','i',1),ifb('5',mod(b,i),'=',0,[ifb('6',q(b,i),'≤',a,[ch('7','kq',1)])])]),say],
 SC189:[ht,s('1','kq',n),rp('2',4,[s('3','kq',add(k,2)),ifb('4',k,'>',4,[s('5','kq',sub(k,3))])]),say],
 SC190:[ht,pose('1',90),s('2','kq',0),rp('3',n,[move('4',2),move('5',-1),ifb('6',mod(x,2),'=',0,[ch('7','kq',1)])]),say],
 SC199:[ht,pose('1',90),s('2','kq',0),rp('3',n,[move('4',1),move('5',1),turn('6',270),move('7',1),turn('8',-270),ifb('9',mod(x,4),'=',0,[ifb('10',y,'≥',1,[ch('11','kq',1)])])]),say],
 SC200:[ht,s('1','kq',sub(add(mul(a,2),mul(b,2)),4)),say]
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
