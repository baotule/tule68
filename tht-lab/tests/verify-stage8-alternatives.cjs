'use strict';
const assert=require('node:assert/strict'),{spawnSync}=require('node:child_process'),V=require('../core/verifier.js');
const py={
 PY309:'q=12\nd=0\nfor x in map(int,input().split()):\n    if x<=q-3:\n        q=q-x\n        d=d+1\nprint(str(d)+":"+str(q))',
 PY310:'a=input().split()\nt=0\nfor j in range(len(a)//2):\n    x=int(a[2*j])\n    y=int(a[2*j+1])\n    t+=max(x,y)-min(x,y)\nprint(t)',
 PY319:'a=input().split()\ni=0\nwhile int(a[i])!=0:\n    i+=1\nm=i+1\nfor j in range(i+2,len(a)):\n    if int(a[j])>int(a[m]):\n        m=j\nprint(m+1)',
 PY320:'a=input().split()\nd=0\nfor j in range(len(a)):\n    for i in range(j-1):\n        if int(a[i])>int(a[j]):\n            d+=1\nprint(d)',
 PY329:'q=0\nfor c in input():\n    if c=="R":\n        q=max(0,q-1)\n    else:\n        x=1\n        if c=="B":\n            x=2\n        q=min(5,q+x)\nprint(q)',
 PY330:'t=0\nd=0\nfor c in input():\n    if c=="D":\n        if t==2:\n            d+=1\n        t=0\n    elif c=="M":\n        t=1\n    elif t==1:\n        t=2\nprint(d)',
 PY339:'i=0\nd=0\nfor x in map(int,input().split()):\n    if i%2==0:\n        if x>=6:\n            d+=1\n    else:\n        if x>=5:\n            d+=1\n    i+=1\nprint(d)',
 PY340:'a=input().split()\nt=0\nfor i in range(len(a)):\n    x=int(a[i])\n    if x>=0:\n        k=3+2*(i%2)\n        t+=abs(x-k)\nprint(t)',
 PY349:'s=input()\nk=0\nw=1\nfor i in range(len(s)-1):\n    k+=w*int(s[i])\n    w=3-w\nok=0\nif len(s)>=4:\n    if (k-int(s[-1]))%10==0:\n        ok=1\nprint(ok)',
 PY350:'d=0\nfor w in input().split():\n    a=w.split("-")\n    if len(a)==2:\n        if len(a[0])>0 and len(a[1])>0:\n            if a[0][0]>="A" and a[0][0]<="Z" and a[1][-1]>="0" and a[1][-1]<="9":\n                d+=1\nprint(d)'
};
const n={input:'n'},v=x=>({var:x}),e=(op,left,right)=>({op,left,right}),add=(a,b)=>e('+',a,b),sub=(a,b)=>e('-',a,b),mul=(a,b)=>e('×',a,b),q=(a,b)=>e('/',a,b),mod=(a,b)=>e('%',a,b),ht={id:'h',type:'hat'},s=(id,vr,expr)=>({id,type:'set',var:vr,expr}),say={id:'out',type:'say',var:'kq'},ch=(id,vr,delta)=>({id,type:'change',var:vr,delta}),ifb=(id,left,op,right,body,elseBody)=>({id,type:elseBody?'if_else':'if',left,op,right,body,...(elseBody?{elseBody}:{})}),rp=(id,times,body)=>({id,type:'repeat',times,body}),pose=(id,dir)=>({id,type:'set_pose',x:0,y:0,dir}),turn=(id,angle)=>({id,type:'turn',angle}),move=(id,steps)=>({id,type:'move',steps});
const a=v('a'),b=v('b'),k=v('kq'),i=v('i'),x=v('x'),y=v('y'),l=v('l');
const c=v('c');
const sc={
 SC309:[ht,s('1','kq',n),rp('2',2,[ifb('3',k,'≥',2,[ch('4','kq',-2)]),ifb('5',k,'≥',1,[ch('6','kq',-1)])]),ifb('7',k,'≥',2,[ch('8','kq',-2)]),say],
 SC310:[ht,s('1','kq',add(a,b)),say],
 SC319:[ht,s('1','kq',a),ifb('2',b,'>',k,[s('3','kq',b)]),ifb('4',c,'>',k,[s('5','kq',c)]),say],
 SC320:[ht,s('1','kq',0),ifb('2',n,'≥',5,[s('3','kq',4)]),say],
 SC329:[ht,s('1','kq',sub(n,3)),ifb('2',k,'<',0,[s('3','kq',0)]),say],
 SC330:[ht,s('1','kq',q(q(add(n,1),2),3)),say],
 SC339:[ht,s('1','kq',0),ifb('2',n,'>',0,[s('3','kq',q(sub(n,1),3))]),say],
 SC340:[ht,s('1','kq',sub(mul(c,2),add(a,b))),say],
 SC349:[ht,s('1','l',0),ifb('2',mod(n,2),'=',0,[ch('3','l',1)]),ifb('4',mod(q(n,10),2),'=',0,[ch('5','l',1)]),ifb('6',mod(q(n,100),2),'=',0,[ch('7','l',1)]),ifb('8',mod(q(n,1000),2),'=',0,[ch('9','l',1)]),s('10','kq',0),ifb('11',l,'=',2,[s('12','kq',1)]),say],
 SC350:[ht,s('1','kq',0),s('2','i',10),rp('3',2,[rp('4',4,[ifb('5',i,'≤',n,[ch('6','kq',1)]),ch('7','i',1)]),ch('8','i',6)]),say]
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
