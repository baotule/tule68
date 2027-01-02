'use strict';
const assert=require('node:assert/strict'),{spawnSync}=require('node:child_process'),V=require('../core/verifier.js');
const py={
 PY359:'o=0\nfor x in map(int,input().split()):\n    t=o+x\n    if t<=12:\n        if t==5:\n            t+=3\n        o=t\nprint(o)',
 PY360:'d=0\nl=0\nfor c in input():\n    if c=="H":\n        d+=l//3\n        l=0\n    else:\n        l+=1\nd+=l//3\nprint(d)',
 PY369:'n=int(input())\nprint((n-3)//4)',
 PY370:'p=0\nx=0\nk=2\nfor c in input():\n    if c=="U":\n        if x!=0 and k>0:\n            p=p-x\n            k-=1\n            x=0\n    else:\n        x=1\n        if c=="B":\n            x=3\n        p+=x\nprint(p)',
 PY379:'d=0\nfor x in map(int,input().split()):\n    if x==3 or x==6:\n        d+=1\nprint(d)',
 PY380:'a=input().split()\nm=0\nfor j in range(len(a)//2):\n    x=int(a[2*j])\n    y=int(a[2*j+1])\n    if x*y!=x+y and m==0:\n        m=j+1\nprint(m)',
 PY389:'s=input()\nm=""\nk=1\nfor i in range(1,len(s)):\n    if s[i]==s[i-1]:\n        k+=1\n    else:\n        if k>=2:\n            m+=s[i-1]\n        k=1\nif k>=2:\n    m+=s[-1]\nif m=="":\n    m="-"\nprint(m)',
 PY390:'a=0\nb=0\np=""\nfor c in input():\n    if p=="A" and c=="B":\n        a+=1\n    elif p=="B" and c=="A":\n        b+=1\n    p=c\nprint(str(a)+":"+str(b))',
 PY399:'a=input().split()\nd=0\nfor j in range(len(a)//2):\n    x=int(a[2*j])\n    y=int(a[2*j+1])\n    if min(x,y)>=1:\n        if x+y>=10:\n            d+=1\nprint(d)',
 PY400:'a=input().split()\nd=0\nfor j in range(len(a)//2):\n    d+=min(10,int(a[2*j])+int(a[2*j+1]))\nif len(a)%2==1:\n    d+=int(a[-1])\nprint(d)'
};
const n={input:'n'},v=x=>({var:x}),e=(op,left,right)=>({op,left,right}),add=(a,b)=>e('+',a,b),sub=(a,b)=>e('-',a,b),mul=(a,b)=>e('×',a,b),q=(a,b)=>e('/',a,b),mod=(a,b)=>e('%',a,b),ht={id:'h',type:'hat'},s=(id,vr,expr)=>({id,type:'set',var:vr,expr}),say={id:'out',type:'say',var:'kq'},ch=(id,vr,delta)=>({id,type:'change',var:vr,delta}),ifb=(id,left,op,right,body,elseBody)=>({id,type:elseBody?'if_else':'if',left,op,right,body,...(elseBody?{elseBody}:{})}),rp=(id,times,body)=>({id,type:'repeat',times,body}),pose=(id,dir)=>({id,type:'set_pose',x:0,y:0,dir}),turn=(id,angle)=>({id,type:'turn',angle}),move=(id,steps)=>({id,type:'move',steps});
const a=v('a'),b=v('b'),k=v('kq'),i=v('i'),x=v('x'),y=v('y'),l=v('l');
const c=v('c');
const sc={
 SC359:[ht,s('1','kq',mul(n,2)),ifb('2',n,'≥',2,[ch('3','kq',1)]),ifb('4',k,'>',9,[s('5','kq',9)]),say],
 SC360:[ht,s('1','kq',0),ifb('2',n,'≥',6,[s('3','kq',add(q(sub(n,6),12),1))]),say],
 SC369:[ht,s('1','kq',q(add(n,9),6)),say],
 SC370:[ht,s('1','kq',a),say],
 SC379:[ht,s('1','kq',0),ifb('2',n,'≥',3,[s('3','kq',3)]),say],
 SC380:[ht,s('1','kq',0),ifb('2',a,'≥',4,[ifb('3',b,'≥',4,[s('4','kq',1)])]),say],
 SC389:[ht,s('1','kq',0),s('2','i',1),ifb('3',a,'>',1,[rp('4',sub(a,1),[ch('5','i',1),ifb('6',mod(i,2),'=',0,[ch('7','kq',q(add(b,1),2))],[ch('8','kq',q(b,2))])])]),say],
 SC390:[ht,s('1','l',q(add(n,1),2)),s('2','kq',mul(l,add(l,2))),say],
 SC399:[ht,s('1','i',0),s('2','kq',0),rp('3',6,[ch('4','i',1),s('5','x',add(1,mod(i,2))),s('6','y',sub(3,x)),ifb('7',a,'≥',x,[ifb('8',b,'≥',y,[ch('9','a',sub(0,x)),ch('10','b',sub(0,y)),ch('11','kq',1)])])]),say],
 SC400:[ht,s('1','kq',0),ifb('2',a,'>',2,[ifb('3',b,'>',2,[s('4','l',mul(sub(a,2),sub(b,2))),s('5','kq',add(l,q(add(l,1),2)))])]),say]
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
