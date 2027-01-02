'use strict';
const assert=require('node:assert/strict'),{spawnSync}=require('node:child_process'),V=require('../core/verifier.js');
const py={
 PY409:'s=input()\nd=0\nfor i in range(1,len(s)):\n    p=s[i-1]+s[i]\n    if p=="EW" or p=="WE":\n        d+=1\nprint(d)',
 PY410:'s=input()\np=0\nfor i in range(len(s)):\n    if s[i]=="E":\n        p+=2\n    else:\n        p+=1\n    if i>0 and s[i]!=s[i-1]:\n        p+=3\nprint(p)',
 PY419:'st=0\nd=0\nfor x in map(int,input().split()):\n    old=st\n    if x>=7:\n        st=1\n    elif x<=4:\n        st=0\n    if old==0 and st==1:\n        d+=1\nprint(d)',
 PY420:'d=0\nl=0\nfor x in map(int,input().split()):\n    if x<8:\n        d+=l//3\n        l=0\n    else:\n        l+=1\nd+=l//3\nprint(d)',
 PY429:'a=input().split()\nd=0\nfor i in range(len(a)):\n    for j in range(i+1,len(a)):\n        x=int(a[i])\n        y=int(a[j])\n        if (x==2 and y==6) or (x==6 and y==2):\n            d+=1\nprint(d)',
 PY430:'n=int(input())\nd=0\nfor a in range(1,7):\n    for b in range(a+1,7):\n        c=n-a-b\n        if c>b and c<=6:\n            d+=1\nprint(d)',
 PY439:'t=0\nfor w in input().split():\n    if w=="X":\n        break\n    a,b=w.split(":")\n    if a=="A":\n        t+=int(b)\nprint(t)',
 PY440:'d=0\nfor w in input().split("|"):\n    x,y=w.split(",")\n    a=int(x[1])\n    b=int(y[1])\n    if a>=2:\n        if b>=5-a:\n            d+=1\nprint(d)',
 PY449:'a=input().split()\nd=0\nfor j in range(len(a)):\n    for i in range(j-1):\n        if int(a[i])==10-int(a[j]):\n            d+=1\nprint(d)',
 PY450:'m="-"\nfor w in input().split():\n    if len(w)>=3:\n        for c in w:\n            if c in "0123456789":\n                m=w\n                break\n        if m!="-":\n            break\nprint(m)'
};
const n={input:'n'},v=x=>({var:x}),e=(op,left,right)=>({op,left,right}),add=(a,b)=>e('+',a,b),sub=(a,b)=>e('-',a,b),mul=(a,b)=>e('×',a,b),q=(a,b)=>e('/',a,b),mod=(a,b)=>e('%',a,b),ht={id:'h',type:'hat'},s=(id,vr,expr)=>({id,type:'set',var:vr,expr}),say={id:'out',type:'say',var:'kq'},ch=(id,vr,delta)=>({id,type:'change',var:vr,delta}),ifb=(id,left,op,right,body,elseBody)=>({id,type:elseBody?'if_else':'if',left,op,right,body,...(elseBody?{elseBody}:{})}),rp=(id,times,body)=>({id,type:'repeat',times,body}),pose=(id,dir)=>({id,type:'set_pose',x:0,y:0,dir}),turn=(id,angle)=>({id,type:'turn',angle}),move=(id,steps)=>({id,type:'move',steps});
const a=v('a'),b=v('b'),k=v('kq'),i=v('i'),x=v('x'),y=v('y'),l=v('l');
const c=v('c'),old=v('old'),temp=v('temp'),qv=v('q'),d=v('d');
const sc={
 SC409:[ht,s('1','kq',add(a,2)),ifb('2',c,'=',1,[ifb('3',b,'<',k,[s('4','kq',b)])]),say],
 SC410:[ht,s('1','kq',0),ifb('2',mod(a,4),'=',0,[s('3','kq',q(b,2))],[ifb('4',mod(a,4),'=',2,[s('5','kq',q(add(b,1),2))])]),say],
 SC419:[ht,s('1','temp',a),s('2','q',0),s('3','kq',0),rp('4',b,[s('5','old',qv),ifb('6',qv,'=',0,[ch('7','temp',2)],[ch('8','temp',-1)]),ifb('9',temp,'≥',6,[s('10','q',1)],[ifb('11',temp,'≤',3,[s('12','q',0)])]),ifb('13',qv,'>',old,[ch('14','kq',1)])]),say],
 SC420:[ht,s('1','l',n),s('2','d',0),rp('3',3,[ifb('4',l,'>',7,[s('5','l',10),ch('6','d',1)],[ch('7','l',3)]),ch('8','l',-2)]),s('9','kq',add(mul(d,100),l)),say],
 SC429:[ht,s('1','kq',0),s('2','i',0),rp('3',6,[ch('4','i',1),ifb('5',mul(i,i),'≥',a,[ifb('6',mul(i,i),'≤',b,[ch('7','kq',1)])])]),say],
 SC430:[ht,s('1','kq',0),s('2','i',0),rp('3',4,[ch('4','i',1),s('5','j',i),rp('6',sub(5,i),[ch('7','j',1),s('8','l',sub(sub(n,i),v('j'))),ifb('9',l,'>',v('j'),[ifb('10',l,'≤',6,[ch('11','kq',1)])])])]),say],
 SC439:[ht,s('1','kq',0),ifb('2',b,'=',add(a,1),[ifb('3',mod(a,10),'<',9,[s('4','kq',1)])]),say],
 SC440:[ht,s('1','kq',0),s('2','i',0),rp('3',2,[ch('4','i',1),s('5','j',0),rp('6',5,[ch('7','j',1),ifb('8',v('j'),'≠',3,[ifb('9',add(mul(i,10),v('j')),'≤',n,[ch('10','kq',1)])])])]),say],
 SC449:[ht,s('1','kq',0),s('2','i',0),rp('3',3,[ch('4','i',1),s('5','j',i),rp('6',sub(4,i),[ch('7','j',1),s('8','l',v('j')),rp('9',sub(5,v('j')),[ch('10','l',1),ifb('11',add(add(i,v('j')),l),'≤',n,[ch('12','kq',1)])])])]),say],
 SC450:[ht,s('1','kq',0),s('2','i',0),rp('3',4,[ch('4','i',1),ifb('5',add(mul(i,2),1),'≥',n,[ch('6','kq',1)])]),say]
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
