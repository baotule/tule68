'use strict';
const assert=require('node:assert/strict'),{spawnSync}=require('node:child_process'),V=require('../core/verifier.js');
const py={
 PY209:'s=input()\nk=0\nw=1\nfor c in s:\n    k+=int(c)*w\n    w*=2\nprint(k)',
 PY210:'s=input()\nk=0\nd=0\nfor c in s:\n    if c=="1":\n        if k>=2:\n            d+=1\n        k=0\n    else:\n        k+=1\nif k>=2:\n    d+=1\nprint(d)',
 PY219:'a=input().split()\nk=0\nd=0\nfor x in a:\n    if int(x)%2==0:\n        k+=1\n    else:\n        if k==2:\n            d+=1\n        k=0\nif k==2:\n    d+=1\nprint(d)',
 PY220:'a=input().split()\ns=0\nv=0\nfor i in range(len(a)):\n    s+=int(a[i])\n    if s==0 and v==0:\n        v=i+1\nprint(v)',
 PY229:'a=input().split()\nk=""\nfor w in a:\n    if len(w)%2!=1:\n        k=k+w[0]\nif len(k)==0:\n    print("-")\nelse:\n    print(k)',
 PY230:'a=input().lower().split()\nd=0\nfor i in range(len(a)):\n    first=1\n    for j in range(i):\n        if a[i]==a[j]:\n            first=0\n    d+=first\nprint(d)',
 PY239:'a=input().split()\nd=0\nfor i in range(6):\n    k=0\n    for j in range(len(a)):\n        if int(a[j])==i:\n            k+=1\n    if k==2:\n        d+=1\nprint(d)',
 PY240:'s=input()\nk=0\nm=0\np=""\nfor c in s:\n    if c==p:\n        k+=1\n    else:\n        k=1\n    p=c\n    m=max(k,m)\nprint(m)',
 PY249:'a=input().split()\nd=0\nfor i in range(len(a)):\n    if len(a[i])==2:\n        ok=1\n        for j in range(i):\n            if a[j]==a[i]:\n                ok=0\n        d+=ok\nprint(d)',
 PY250:'a=input().split()\nd=0\nfor j in range(len(a)//2):\n    if int(a[2*j])+int(a[2*j+1])==10:\n        d+=1\nprint(d)'
};
const n={input:'n'},v=x=>({var:x}),e=(op,left,right)=>({op,left,right}),add=(a,b)=>e('+',a,b),sub=(a,b)=>e('-',a,b),mul=(a,b)=>e('×',a,b),q=(a,b)=>e('/',a,b),mod=(a,b)=>e('%',a,b),ht={id:'h',type:'hat'},s=(id,vr,expr)=>({id,type:'set',var:vr,expr}),say={id:'out',type:'say',var:'kq'},ch=(id,vr,delta)=>({id,type:'change',var:vr,delta}),ifb=(id,left,op,right,body,elseBody)=>({id,type:elseBody?'if_else':'if',left,op,right,body,...(elseBody?{elseBody}:{})}),rp=(id,times,body)=>({id,type:'repeat',times,body}),pose=(id,dir)=>({id,type:'set_pose',x:0,y:0,dir}),turn=(id,angle)=>({id,type:'turn',angle}),move=(id,steps)=>({id,type:'move',steps});
const a=v('a'),b=v('b'),k=v('kq'),i=v('i'),x=v('x'),y=v('y'),l=v('l');
const sc={
 SC209:[ht,s('1','kq',mul(q(n,4),2)),ifb('2',mod(n,4),'>',2,[ch('3','kq',sub(mod(n,4),2))]),say],
 SC210:[ht,s('1','kq',0),ifb('2',mod(a,2),'=',mod(b,2),[ch('3','kq',1)]),ifb('4',mod(q(a,2),2),'=',mod(q(b,2),2),[ch('5','kq',1)]),ifb('6',q(a,4),'=',q(b,4),[ch('7','kq',1)]),say],
 SC219:[ht,pose('1',90),rp('2',n,[move('3',1),ifb('4',x,'=',3,[turn('5',-180)]),ifb('6',x,'=',-3,[turn('7',-180)])]),s('8','kq',x),say],
 SC220:[ht,s('1','l',0),rp('2',5,[ch('3','l',1),{...ifb('4',mod(l,2),'=',1,[ch('5','a',-1),ch('6','b',1)]),logic:'và',condA:{left:mod(l,2),op:'=',right:1},condB:{left:a,op:'>',right:0}},{...ifb('7',mod(l,2),'=',0,[ch('8','b',-1),ch('9','a',1)]),logic:'và',condA:{left:mod(l,2),op:'=',right:0},condB:{left:b,op:'>',right:0}}]),s('10','kq',a),say],
 SC229:[ht,s('1','kq',sub(q(n,2),q(n,10))),say],
 SC230:[ht,s('1','kq',0),s('2','i',2),rp('3',sub(n,2),[ch('4','i',1),ch('5','kq',i),ifb('6',mod(i,2),'=',1,[ch('7','kq',i)])]),say],
 SC239:[ht,s('1','kq',0),s('2','i',0),rp('3',n,[ch('4','i',1),{...ifb('5',i,'=',1,[ch('6','kq',1)]),logic:'hoặc',condA:{left:i,op:'=',right:1},condB:{left:i,op:'=',right:n}}]),say],
 SC240:[ht,pose('1',90),move('2',a),turn('3',270),move('4',b),turn('5',270),move('6',a),turn('7',270),move('8',b),s('9','kq',add(x,y)),say],
 SC249:[ht,pose('1',0),s('2','kq',0),rp('3',n,[move('4',1),ifb('5',y,'=',2,[turn('6',-180),ch('7','kq',1)]),ifb('8',y,'=',-2,[turn('9',-180),ch('10','kq',1)])]),say],
 SC250:[ht,s('1','kq',add(mul(a,b),add(mul(a,2),mul(b,2)))),say]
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
