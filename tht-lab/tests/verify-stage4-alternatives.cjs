'use strict';
const assert=require('node:assert/strict'),{spawnSync}=require('node:child_process'),V=require('../core/verifier.js');
const py={
 PY109:'a,b,c = map(int,input().split())\nprint(max(0,a-b-c))',
 PY110:'s=input()\nk=0\nm=0\nfor c in s:\n    if c=="0":\n        k=0\n    else:\n        k+=1\n        m=max(m,k)\nprint(m)',
 PY119:'a,b,c=map(int,input().split())\nif a>b:\n    a,b=b,a\nif b>c:\n    b,c=c,b\nif a>b:\n    a,b=b,a\nprint(b)',
 PY120:'s=input()\nm=1\nk=1\nfor i in range(1,len(s)):\n    if s[i-1]>=s[i]:\n        k=1\n    else:\n        k+=1\n    m=max(m,k)\nprint(m)',
 PY129:'a,b,c=map(int,input().split())\nif a<=b<=c or c<=b<=a:\n    print(1)\nelse:\n    print(0)',
 PY130:'s=input()\nk=0\nd=0\nfor c in s:\n    if c=="R":\n        k+=1\n    else:\n        if k>1:\n            d+=k\n        k=0\nif k>1:\n    d+=k\nprint(d)',
 PY139:'a,b=map(int,input().split())\nd=0\nfor i in range(1,a+1):\n    d+=max(0,b-max(1,5-i)+1)\nprint(d)',
 PY140:'s=input()\nd=0\nfor i in range(1,len(s)):\n    if (int(s[i])+int(s[i-1]))%2==1:\n        d+=1\nprint(d)',
 PY149:'s=input()\nd=0\nk=0\nfor c in s:\n    if int(c)<5:\n        if k==2:\n            d+=1\n        k=0\n    else:\n        k+=1\nif k==2:\n    d+=1\nprint(d)',
 PY150:'s=input()\na=0\nb=0\nd=0\nfor c in s:\n    if c=="A":\n        a+=1\n    else:\n        b+=1\n    if a==b:\n        d+=1\nprint(d)'
};
const n={input:'n'},v=x=>({var:x}),e=(op,left,right)=>({op,left,right}),sum=(a,b)=>e('+',a,b),sub=(a,b)=>e('-',a,b),mul=(a,b)=>e('×',a,b),q=(a,b)=>e('/',a,b),mod=(a,b)=>e('%',a,b),ht={id:'h',type:'hat'},s=(id,vr,expr)=>({id,type:'set',var:vr,expr}),say={id:'out',type:'say',var:'kq'},ch=(id,vr,delta)=>({id,type:'change',var:vr,delta}),ifb=(id,left,op,right,body)=>({id,type:'if',left,op,right,body}),rp=(id,times,body)=>({id,type:'repeat',times,body});
const a=v('a'),b=v('b'),k=v('kq'),j=v('j'),i=v('i');
const sc={
 SC109:[ht,s('1','kq',a),s('2','i',0),rp('3',b,[ch('4','i',1),s('5','kq',sum(k,1)),ifb('6',k,'>',8,[s('7','kq',8)]),ifb('8',mod(i,2),'=',0,[ch('9','kq',-1)])]),say],
 SC110:[ht,s('1','kq',q(n,3)),say],
 SC119:[ht,s('1','kq',sum(sum(a,b),6)),ifb('2',a,'>',b,[ch('3','kq',-2)]),say],
 SC120:[ht,s('1','kq',mul(q(mul(n,2),5),3)),say],
 SC129:[ht,s('1','kq',sub(n,7)),ifb('2',k,'<',0,[s('3','kq',0)]),say],
 SC130:[ht,s('1','kq',sub(q(sum(a,2),3),b)),ifb('2',k,'<',0,[s('3','kq',0)]),say],
 SC139:[ht,s('1','kq',sum(sum(mul(q(sum(n,1),2),2),mul(q(n,2),4)),q(n,3))),say],
 SC140:[ht,s('1','kq',q(sum(a,mul(b,2)),5)),say],
 SC149:[ht,s('1','kq',sum(mul(sub(n,q(n,4)),2),q(sum(n,1),2))),say],
 SC150:[ht,s('1','kq',0),s('2','i',1),rp('3',a,[s('4','j',1),rp('5',b,[{...ifb('6',mod(i,2),'=',1,[ch('7','kq',1)]),logic:'và',condA:{left:mod(i,2),op:'=',right:1},condB:{left:mod(sum(i,j),3),op:'=',right:0}},ch('8','j',1)]),ch('9','i',1)]),say]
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
