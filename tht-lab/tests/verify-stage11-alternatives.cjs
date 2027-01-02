'use strict';
const assert=require('node:assert/strict'),{spawnSync}=require('node:child_process'),V=require('../core/verifier.js');
const py={
 PY459:'a=input().split()\nd=0\nfor i in range(len(a)//2):\n    x=int(a[2*i])\n    y=int(a[2*i+1])\n    if x>=0:\n        if y>=x+2:\n            d+=1\nprint(d)',
 PY460:'s=input()\nr=0\nfor i in range(len(s)-2):\n    w=s[i]+s[i+1]+s[i+2]\n    if w=="DDB" or w=="DBD" or w=="BDD":\n        r=i+1\n        break\nprint(r)',
 PY469:'a=input().split()\nr=0\nfor i in range(len(a)):\n    l=0\n    for j in range(i):\n        l+=int(a[j])\n    t=0\n    for j in range(i+1,len(a)):\n        t+=int(a[j])\n    if l==t:\n        r=i+1\n        break\nprint(r)',
 PY470:'a=input().split()\nr=0\nfor j in range(len(a)):\n    for i in range(j-2):\n        if int(a[i])==9-int(a[j]):\n            r+=j-i\nprint(r)',
 PY479:'left=8\nd=0\nfor x in map(int,input().split()):\n    if x>0:\n        if x<=left:\n            left-=x\n            d+=1\nprint(d)',
 PY480:'p=""\nd=0\nfor w in input().split():\n    if p!="":\n        if w[0]==p[0]:\n            if int(w[1])>=5 and int(p[1])>=5 and w!=p:\n                d+=1\n    p=w\nprint(d)',
 PY489:'r=0\nfor w in input().split():\n    x=int(w[0])\n    y=int(w[2])\n    if x<y and y<=x+4:\n        r+=y-x\nprint(r)',
 PY490:'a=input().split()\nr=0\nfor d in range(9,3,-1):\n    for j in range(len(a)-1,-1,-1):\n        if a[j]=="A"+str(d):\n            r=j+1\n            break\n    if r!=0:\n        break\nprint(r)',
 PY499:'p=""\nt=0\nfor w in input().split():\n    if p=="":\n        p=w\n    else:\n        d=int(p[1])+int(w[1])\n        if p[0]==w[0]:\n            if d>=8:\n                t+=d\n        p=""\nprint(t)',
 PY500:'d=0\nright=0\nwrong=0\nfor c in input():\n    if c=="D":\n        right+=1\n    elif c=="S":\n        wrong+=1\n    else:\n        if wrong>0 and 2*right-wrong>=3:\n            d+=1\n        right=0\n        wrong=0\nprint(d)'
};
const n={input:'n'},v=x=>({var:x}),e=(op,left,right)=>({op,left,right}),add=(a,b)=>e('+',a,b),sub=(a,b)=>e('-',a,b),mul=(a,b)=>e('×',a,b),q=(a,b)=>e('/',a,b),mod=(a,b)=>e('%',a,b),ht={id:'h',type:'hat'},s=(id,vr,expr)=>({id,type:'set',var:vr,expr}),say={id:'out',type:'say',var:'kq'},ch=(id,vr,delta)=>({id,type:'change',var:vr,delta}),ifb=(id,left,op,right,body,elseBody)=>({id,type:elseBody?'if_else':'if',left,op,right,body,...(elseBody?{elseBody}:{})}),rp=(id,times,body)=>({id,type:'repeat',times,body}),pose=(id,dir)=>({id,type:'set_pose',x:0,y:0,dir}),turn=(id,angle)=>({id,type:'turn',angle}),move=(id,steps)=>({id,type:'move',steps});
const a=v('a'),b=v('b'),k=v('kq'),i=v('i'),x=v('x'),y=v('y'),l=v('l');
const c=v('c'),old=v('old'),temp=v('temp'),qv=v('q'),d=v('d');
const sc={
 SC459:[ht,s('1','x',0),s('2','i',0),s('3','kq',0),rp('4',n,[ch('5','i',1),ch('6','x',sub(mul(3,mod(i,2)),1)),ifb('7',mod(x,3),'=',0,[ch('8','kq',1)])]),say],
 SC460:[ht,s('1','l',n),s('2','i',0),s('3','kq',0),rp('4',6,[ch('5','i',1),s('6','temp',add(1,mod(i,2))),ifb('7',sub(l,temp),'≥',0,[ch('8','l',sub(0,temp)),ch('9','kq',i)])]),say],
 SC469:[ht,s('1','x',1),s('2','i',0),s('3','kq',0),rp('4',n,[ifb('5',mod(i,2),'=',0,[ch('6','x',x)],[ch('7','x',3)]),ch('8','kq',x),ch('9','i',1)]),say],
 SC470:[ht,s('1','kq',n),ifb('2',n,'>',0,[ifb('3',mod(n,2),'=',0,[ch('4','kq',-1)])]),say],
 SC479:[ht,s('1','kq',mul(q(n,2),2)),ifb('2',k,'>',4,[s('3','kq',4)]),say],
 SC480:[ht,s('1','i',0),s('2','kq',0),rp('3',n,[ch('4','i',1),ifb('5',mod(q(add(i,1),2),2),'=',1,[ifb('6',mod(q(i,3),2),'=',1,[ch('7','kq',1)])])]),say],
 SC489:[ht,s('1','l',n),s('2','i',0),s('3','d',0),rp('4',4,[ch('5','i',1),ifb('6',sub(l,i),'>',0,[ch('7','l',sub(0,i)),ch('8','d',1)])]),s('9','kq',add(mul(d,100),l)),say],
 SC490:[ht,s('1','x',0),s('2','y',0),rp('3',n,[ch('4','x',2),ch('5','y',1)]),s('6','kq',add(x,y)),say],
 SC499:[ht,s('1','kq',0),s('2','i',a),rp('3',a,[s('4','j',b),rp('5',b,[ifb('6',mul(i,v('j')),'≥',4,[ifb('7',mod(add(i,v('j')),2),'=',0,[ch('8','kq',1)])]),ch('9','j',-1)]),ch('10','i',-1)]),say],
 SC500:[ht,s('1','l',a),s('2','i',0),s('3','d',0),rp('4',b,[ch('5','i',1),ifb('6',mod(i,2),'=',1,[ch('7','l',3)],[ch('8','l',-2)]),ifb('9',l,'>',8,[s('10','l',8)]),ifb('11',l,'<',0,[s('12','l',0)]),ifb('13',l,'>',5,[ch('14','d',1)])]),s('15','kq',add(mul(d,100),l)),say]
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
