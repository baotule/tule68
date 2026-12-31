(function(root){
'use strict';
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const txt=(x,y,v,size=16,color='#214b61',anchor='start',weight=700)=>`<text x="${x}" y="${y}" text-anchor="${anchor}" fill="${color}" font-size="${size}" font-weight="${weight}">${esc(v)}</text>`;
const rect=(x,y,w,h,fill,stroke='none',r=0)=>`<rect x="${x}" y="${y}" width="${Math.max(0,w)}" height="${Math.max(0,h)}" rx="${r}" fill="${fill}" stroke="${stroke}"/>`;
const frame=(line,title,detail,vars,svg)=>({line,title,detail,vars,svg});
const fix=(input,output,why)=>({input,output,why});
const bg=(title,sub)=>rect(0,0,640,320,'#eef5fa','none',20)+txt(24,30,title,20)+txt(24,51,sub,13,'#4b6b82');
const palCode=`S = input().strip()
max_len = 1
for i in range(len(S)):
    for r0 in [i,i+1]:
        l = i
        r = r0
        while l>=0 and r<len(S) and S[l]==S[r]:
            length = r-l+1
            if length > max_len:
                max_len = length
            l -= 1
            r += 1
print(max_len)`;
function palScene(S,l,r,bestL,bestR,maxLen,i,r0,stage){
 const n=S.length,lo=Math.max(0,Math.min(n-1,l)),hi=Math.max(0,Math.min(n-1,r));let indices=[];
 if(n<=10)indices=Array.from({length:n},(_,j)=>j);
 else if(hi-lo<9){const start=Math.max(0,Math.min(lo-1,n-10));indices=Array.from({length:10},(_,j)=>start+j);}
 else{const a=Math.max(0,Math.min(lo-1,n-4)),b=Math.max(a+4,Math.min(hi-2,n-4));indices=[...Array.from({length:4},(_,j)=>a+j),-1,...Array.from({length:4},(_,j)=>b+j).filter(v=>v<n)];}
 let s=bg('Dải hoa văn soi gương','Hai ký tự ở hai đầu phải giống nhau; đoạn phải liên tiếp.');
 if(stage==='done')s+=txt(24,74,`Đoạn đối xứng đã chọn: vị trí ${bestL+1}–${bestR+1}`,13,'#49718a');
 else s+=txt(24,74,i<0?'Chưa xét tâm':r0===i?`Tâm lẻ tại vị trí ${i+1}`:`Tâm chẵn giữa ${i+1} và ${i+2}`,13,'#49718a');
 s+=txt(616,74,n>10?'Cửa sổ ký tự · chỉ số thật':'Toàn bộ xâu',12,'#49718a','end');
 const positions={};
 indices.forEach((j,k)=>{const x=24+k*59;if(j<0){s+=txt(x+24,117,'…',22,'#7a98a8','middle');return;}positions[j]=x+24;
  const active=(j===l||j===r)&&stage!=='start',inBest=j>=bestL&&j<=bestR,checked=stage==='match'&&j>=l&&j<=r,failed=stage==='stop'&&active;
  const fill=failed?'#f7dada':active&&stage!=='done'?'#f8df9a':inBest?'#bfe9d9':checked?'#d7e9fa':'#fff';
  s+=rect(x,83,48,47,fill,failed?'#b86a68':active?'#b88220':inBest?'#4b9c84':'#b4ccd8',9)+txt(x+24,113,S[j],22,'#234a63','middle',800)+txt(x+24,145,j+1,11,'#55788b','middle');
 });
 if(stage==='match'&&positions[l]!==undefined&&positions[r]!==undefined){const x=positions[l],y=positions[r];const path=l===r?`M ${x-9} 159 Q ${x} 171 ${x+9} 159`:`M ${x} 154 Q ${(x+y)/2} 176 ${y} 154`;
 s+=`<path class="cross-highlight" data-draw="true" pathLength="1" d="${path}" fill="none" stroke="#1b9c87" stroke-width="3" stroke-linecap="round"/>`;}
 s+=rect(24,183,288,65,'#dceefa','none',12)+txt(38,202,stage==='done'?'HAI ĐẦU ĐOẠN ĐÃ CHỌN':'ĐANG SO HAI ĐẦU',11,'#51738c')+txt(38,227,stage!=='start'&&l>=0&&r<n&&l<=r?`[${l+1}…${r+1}]  ${S[l]} / ${S[r]}`:'Ngoài biên hoặc chưa xét',17,'#235c83');
 s+=rect(326,183,290,65,'#d8efe6','none',12)+txt(340,202,'KỶ LỤC ĐỘ DÀI',11,'#557c72')+txt(340,229,maxLen,24,'#176c5d')+txt(603,229,`Vị trí ${bestL+1}–${bestR+1}`,12,'#347467','end');
 s+=rect(24,263,592,38,'#fff','#c2d8e3',10);
 const status=stage==='done'?'Đoạn dài nhất đã kiểm qua mọi tâm.':stage==='match'?'Khớp nhau → mở rộng hai đầu thêm một vị trí.':stage==='stop'?'Sai màu/chữ hoặc quá biên → dừng tâm này.':'Bắt đầu với mỗi chữ là một đoạn đối xứng dài 1.';
 s+=txt(37,287,status,14,'#39677e');
 return s;
}
const XK010={
 metric:{key:'max_len',label:'Độ dài kỷ lục'},
 hook:'Mở rộng hoa văn quanh từng tâm như soi gương; phân biệt tâm một chữ và tâm nằm giữa hai chữ.',
 concept:[{title:'Đoạn phải liên tiếp',text:'Không được bỏ qua ký tự giữa đoạn. Hai đầu so từng cặp, rồi tiến ra ngoài.'},{title:'Hai kiểu tâm',text:'Đoạn lẻ có một chữ ở giữa (aba); đoạn chẵn có tâm giữa hai chữ (abba). Phải xét cả hai.'},{title:'Dừng đúng lúc',text:'Nếu hai chữ không giống nhau hoặc vượt biên thì không thể mở rộng đoạn đó thêm.'}],
 strategy:[{title:'Khởi tạo',formula:'max_len = 1',text:'Một ký tự tự nó là đoạn đối xứng.'},{title:'Thử hai tâm',formula:'for r0 in [i,i+1]: l = i; r = r0',text:'Mỗi vị trí i cho một tâm lẻ và một tâm chẵn. Tâm chẵn sau chữ cuối sẽ dừng vì ngoài biên.'},{title:'Mở rộng và lấy kỷ lục',formula:'while l>=0 and r<len(S) and S[l]==S[r]:',text:'Độ dài đoạn đang khớp là r−l+1. Cập nhật nếu dài hơn, rồi l−=1, r+=1 cho tới khi không khớp.'}],
 python:palCode,parse(raw){const s=String(raw).replace(/\r?\n$/,'');if(s.length<1||s.length>1000||/[^a-z]/.test(s))throw Error('Xâu phải có 1–1000 chữ cái thường a–z, không có dấu cách.');return s;},
 trace(S){const n=S.length;let max_len=1,bestL=0,bestR=0,frames=[],checked=0,lastShown=0,lastRecord=1,stride=Math.max(1,Math.ceil(n/12)),milestone=Math.max(1,Math.ceil(n/12));
 frames.push(frame(2,'Bắt đầu độ dài 1','Mỗi chữ là một đoạn đối xứng. Sẽ xét đủ hai tâm tại mỗi vị trí.',{max_len},palScene(S,0,0,bestL,bestR,max_len,-1,-1,'start')));
 for(let i=0;i<n;i++)for(const r0 of [i,i+1]){
  let l=i,r=r0,k=0;const sample=n<=12||i<2||i===n-1||i===Math.floor(n/2)||i%stride===0;
  while(l>=0&&r<n&&S[l]===S[r]){
   const length=r-l+1,updated=length>max_len;checked++;k++;
   if(updated){max_len=length;bestL=l;bestR=r;}
   const last=!(l-1>=0&&r+1<n&&S[l-1]===S[r+1]);
   if(n<=12||sample&&(k<=2||last)||updated&&max_len>=lastRecord+milestone){
    const gap=checked-lastShown-1,detail=(gap>0?`Đã thực hiện ${gap} lần mở rộng hợp lệ giữa các khung (gộp hiển thị). `:'')+`Hai đầu ${l+1}, ${r+1} đều là ${S[l]}; đoạn đối xứng dài ${length}.`+(updated?' Cập nhật kỷ lục.':' Không vượt kỷ lục.');
    frames.push(frame(updated?10:8,updated?'Cập nhật độ dài':'Hai đầu khớp nhau',detail,{i,r0,l,r,length,max_len,bestL,bestR},palScene(S,l,r,bestL,bestR,max_len,i,r0,'match')));lastShown=checked;lastRecord=max_len;
   }
   l--;r++;
  }
  if(sample&&(n<=12||k===0||i===n-1)){const gap=checked-lastShown,reason=l<0||r>=n?'Đã chạm biên xâu.':`Hai chữ ${S[l]} và ${S[r]} khác nhau.`;frames.push(frame(7,'Dừng mở rộng',(gap>0?`Đã thực hiện thêm ${gap} lần mở rộng hợp lệ (gộp hiển thị). `:'')+reason+' Chuyển sang tâm kế tiếp.',{i,r0,l,r,max_len,bestL,bestR},palScene(S,l,r,bestL,bestR,max_len,i,r0,'stop')));lastShown=checked;lastRecord=max_len;}
 }
 const output=String(max_len);frames.push(frame(13,'Kết luận',`Đã xét đủ ${2*n} tâm và ${checked} lần mở rộng hợp lệ. Đoạn dài nhất ở vị trí ${bestL+1}–${bestR+1}, độ dài ${max_len}.`,{max_len,bestL,bestR,'Số tâm':2*n,'Lần mở rộng':checked,output},palScene(S,bestL,bestR,bestL,bestR,max_len,-1,-1,'done')));return {output,frames};},
 quiz:[{prompt:'Đoạn abcba có tâm lẻ tại chữ gì?',answer:'c',why:'Chữ c đứng giữa đoạn abcba.'},{prompt:'Khi mở rộng hết abcba, độ dài đoạn là bao nhiêu?',answer:'5',why:'Hai cặp a–a, b–b và chữ c giữa tạo 5 chữ.'},{prompt:'Đáp số ví dụ 1?',answer:'5',why:'abcba là đoạn liên tiếp đối xứng dài nhất.'}],
 mistake:{wrong:'Chỉ xét tâm lẻ l=i, r=i; bỏ trường hợp r=i+1.',why:'Đoạn chẵn không có chữ duy nhất ở giữa. Ví dụ noon đối xứng qua giữa hai chữ o, chỉ xét tâm lẻ sẽ bỏ lỡ.',input:'mnoonpq',wrongOutput:'1'},
 challenge:{input:'abccbaq',output:'6',why:'Đoạn abccba đối xứng chẵn qua giữa hai chữ c, chữ q cuối không mở rộng được.'},
 tests:[fix('xabcbayz','5','Ví dụ gốc.'),fix('mnoonpq','4','Ví dụ gốc.'),fix('a','1','Một chữ.'),fix('ab','1','Hai chữ khác.'),fix('aa','2','Tâm chẵn.'),fix('abba','4','Đối xứng chẵn toàn xâu.'),fix('abcde','1','Không có cặp giống nhau.'),fix('a'.repeat(1000),'1000','Giới hạn, tất cả giống nhau.'),fix('ab'.repeat(500),'999','Giới hạn, đối xứng lẻ gần toàn xâu.'),fix('a'.repeat(499)+'bc'+'a'.repeat(499),'499','Giới hạn, hai đoạn giống nhau tách bởi b c.') ]
};
const cubeCode=`N = int(input())
loi = N-2
mat = loi*loi
son1 = 6*mat
khongson = loi*loi*loi
print(son1)
print(khongson)`;
// Affine polygon tiling: three visible faces. For large N, intervals [1], [2..N−1], [N]
// have equal screen bands but carry true multiplicities, so the diagram is explicitly compressed.
function bands(n,exact){return exact?Array.from({length:n},(_,i)=>({lo:i+1,hi:i+1})):[{lo:1,hi:1},...(n>2?[{lo:2,hi:n-1}]:[]),{lo:n,hi:n}];}
function face(origin,u,v,parts,n,stage,colors,id){
 const m=parts.length,point=(a,b)=>[origin[0]+u[0]*a+v[0]*b,origin[1]+u[1]*a+v[1]*b],P=pts=>pts.map(p=>p.join(',')).join(' ');let s='';
 for(let i=0;i<m;i++)for(let j=0;j<m;j++){const a=parts[i],b=parts[j],center=a.lo>1&&a.hi<n&&b.lo>1&&b.hi<n,count=BigInt(a.hi-a.lo+1)*BigInt(b.hi-b.lo+1);
  const pts=[point(j/m,i/m),point((j+1)/m,i/m),point((j+1)/m,(i+1)/m),point(j/m,(i+1)/m)];
  s+=`<polygon points="${P(pts)}" fill="${stage>=2?(center?colors[1]:colors[2]):colors[0]}" stroke="#efc0b0" stroke-width="0.9" data-face="${id}" data-area="${count}" data-single="${center}"/>`;
 }
 if(stage>=2&&n>2){const a=parts.length===n?1/n:1/m,b=1-a,pts=[point(a,a),point(b,a),point(b,b),point(a,b)];s+=`<path class="cross-highlight" data-draw="true" pathLength="1" d="M ${pts.map(p=>p.join(' ')).join(' L ')} Z" fill="none" stroke="#ffe1a5" stroke-width="2.5" stroke-linejoin="round"/>`;}
 return s;
}
function cubeScene(N,loi,mat,son1,khongson,stage){
 const exact=N<=6,parts=bands(N,exact);
 let s=bg('Khối gỗ sơn đỏ và cắt nhỏ',exact?'Lưới từng ô thật trên 3 mặt nhìn thấy; cả 6 mặt được sơn.':'Lưới gộp 1 | N−2 | 1 trên mỗi chiều; không theo tỉ lệ.');
 const colors=[['#ac484a','#de7468','#9d6662'],['#d87569','#ef9883','#b08071'],['#8d3940','#bd645b','#875f58']];
 s+=face([44,121],[154,0],[0,140],parts,N,stage,colors[0],'front');
 s+=face([44,121],[154,0],[62,-44],parts,N,stage,colors[1],'top');
 s+=face([198,121],[62,-44],[0,140],parts,N,stage,colors[2],'side');
 if(!exact){s+=txt(121,186,stage>=2?String(mat):'N × N',String(mat).length>10?12:16,'#fff','middle',800);}
 s+=txt(24,279,'Ba mặt nhìn thấy; ba mặt khuất tương tự.',12,'#52738b');
 s+=txt(24,297,stage>=2?'Vùng có viền vàng: đúng một mặt đỏ.':'Mọi mặt ngoài đều sơn đỏ.',12,'#53788c');
 s+=rect(300,66,316,236,'#fff','#c1d7e2',13);
 s+=txt(314,87,'CẠNH PHẦN LÕI',11,'#53758b')+txt(600,87,stage>=1?loi:'…',17,'#275a73','end',800);
 if(stage>=4&&loi>0){const m=loi<=4?loi:1,core=bands(m,true);
  s+=face([319,120],[55,0],[0,47],core,m,0,['#d9b77a','#d9b77a','#bea068'],'wood-front');
  s+=face([319,120],[55,0],[23,-16],core,m,0,['#f0d4a3','#f0d4a3','#cfba86'],'wood-top');
  s+=face([374,120],[23,-16],[0,47],core,m,0,['#ba975f','#ba975f','#b1945b'],'wood-side');
  s+=txt(411,124,loi<=4?'Lõi mộc từng khối':'Ký hiệu khối lõi gộp',12,'#5f786a')+txt(411,143,`${loi} × ${loi} × ${loi}`,loi>99999?10:13,'#49685c')+txt(411,160,'Không chạm mặt sơn',12,'#5f786a');
 }else if(stage>=4)s+=txt(314,139,'Không có lõi (N=2).',16,'#6d6555');
 else s+=txt(314,139,'Lõi sẽ được tách sau.',14,'#6b7e88');
 function field(y,label,value,color){return rect(312,y,292,42,color,'none',8)+txt(322,y+13,label,11,'#4f6e7e')+txt(594,y+33,value,String(value).length>17?12:String(value).length>12?15:19,'#255470','end',800);}
 s+=field(170,'SỐ KHỐI ĐỎ ĐÚNG 1 MẶT',stage>=3?son1:'…','#fae3dc');
 s+=field(218,'SỐ KHỐI KHÔNG SƠN',stage>=4?khongson:'…','#e8ebd9');
 s+=txt(312,282,stage>=2?`6 mặt × (${loi} × ${loi})`:'Mỗi mặt bỏ các hàng/cột sát cạnh.',11,'#536e7e');
 return s;
}
const LH022={
 metric:{key:'son1',label:'Khối sơn đúng 1 mặt'},
 hook:'Bóc các cạnh và góc đã dính nhiều mặt sơn, rồi đếm vùng giữa mặt ngoài và khối lõi mộc.',
 concept:[{title:'Cạnh và góc không tính vào đúng 1 mặt',text:'Khối nhỏ ở góc có 3 mặt sơn; ở cạnh (không là góc) có 2 mặt sơn.'},{title:'Vùng giữa mỗi mặt',text:'Bỏ một lớp ở mỗi phía, vùng giữa mặt là hình vuông cạnh N−2. Mỗi khối trong đó chỉ chạm đúng một mặt ngoài.'},{title:'Lõi gỗ mộc',text:'Bỏ lớp ngoài quanh cả 6 mặt, phần còn lại là lập phương cạnh N−2 và không dính sơn.'}],
 strategy:[{title:'Cạnh bên trong',formula:'loi = N-2',text:'Bỏ một lớp ở đầu và cuối theo mỗi chiều. N=2 thì lõi bằng 0.'},{title:'Đếm đúng một mặt đỏ',formula:'mat = loi*loi; son1 = 6*mat',text:'Trên một mặt chỉ đếm vùng giữa. Sáu vùng giữa không chồng lên nhau, vì đã bỏ cạnh/góc.'},{title:'Đếm khối lõi',formula:'khongson = loi*loi*loi',text:'Cạnh lõi là loi, nhân ba chiều. Số khối có thể rất lớn, Python int giữ chính xác.'}],
 python:cubeCode,parse(raw){const s=String(raw).trim();if(!/^\d+$/.test(s))throw Error('Nhập một số nguyên N.');const n=Number(s);if(!Number.isSafeInteger(n)||n<2||n>10000000)throw Error('N phải từ 2 đến 10^7.');return n;},
 trace(N){const loi=N-2,mat=loi*loi,son1=6*mat,khongson=(BigInt(loi)**3n).toString(),output=String(son1)+'\n'+khongson;
 const make=(line,title,detail,stage,vars)=>frame(line,title,detail,{N,...vars},cubeScene(N,loi,mat,son1,khongson,stage));
 return {output,frames:[
 make(1,'Sơn đỏ cả sáu mặt',`Khối cạnh ${N}; các khối nhỏ đơn vị được cắt sau khi sơn. Ba mặt khuất giống ba mặt đang nhìn.`,0,{son1:'Chưa tính'}),
 make(2,'Bỏ hai lớp biên',`Theo mỗi chiều, bỏ lớp đầu và lớp cuối: loi = ${N}−2 = ${loi}.`,1,{loi,son1:'Chưa tính'}),
 make(3,'Đếm vùng giữa một mặt',`${loi} × ${loi} = ${mat} khối chỉ thuộc mặt đó, không ở cạnh hay góc.`,2,{loi,mat,son1:'Chưa tính'}),
 make(4,'Cộng cả sáu mặt',`Sáu vùng giữa không trùng nhau: 6 × ${mat} = ${son1} khối sơn đúng 1 mặt.`,3,{loi,mat,son1}),
 make(5,'Tách khối lõi',`Khối lõi cạnh ${loi}, có ${khongson} khối không sơn. ${loi===0?'N=2 nên không còn lõi.':'Ba chiều đều nằm bên trong.'}`,4,{loi,mat,son1,khongson}),
 make(7,'In hai dòng kết quả',`Dòng 1: ${son1}. Dòng 2: ${khongson}.`,4,{son1,khongson,output})]};
 },
 quiz:[{prompt:'Khối N=3, cạnh lớp lõi là bao nhiêu?',answer:'1',why:'3−2=1.'},{prompt:'Số khối sơn đúng một mặt?',answer:'6',why:'Mỗi mặt giữa có 1×1 khối; sáu mặt cho 6.'},{prompt:'Có bao nhiêu khối không sơn?',answer:'1',why:'Lõi cạnh 1 gồm 1×1×1=1 khối.'}],
 mistake:{wrong:'son1 = 6*N*N',why:'Đếm cả ô góc/cạnh trên các mặt làm lẫn khối sơn 2–3 mặt, thậm chí tính một khối nhiều lần. Chỉ lấy vùng giữa cạnh N−2.',input:'3',wrongOutput:'54\n1'},
 challenge:{input:'5',output:'54\n27',why:'Lõi cạnh 3. Sáu mặt ×9 khối giữa =54; lõi 3×3×3=27.'},
 tests:[fix('3','6\n1','Ví dụ gốc.'),fix('4','24\n8','Ví dụ gốc.'),fix('2','0\n0','Toàn bộ 8 khối là góc.'),fix('5','54\n27','Lõi cạnh 3.'),fix('6','96\n64','Lõi cạnh 4.'),fix('10','384\n512','Bảng gộp dải lớn.'),fix('100','57624\n941192','Giới hạn subtest 1.'),fix('1000','5976024\n994011992','Lõi lớn.'),fix('10000000','599999760000024\n999999400000119999992','Giới hạn cực đại, giữ chính xác số lớn.'),fix('9999999','599999640000054\n999999100000269999973','Cạnh lớn lẻ.') ]
};
const lessons={XK010,LH022};if(typeof module==='object')module.exports=lessons;else Object.assign(root.GMDT_LESSONS ||= {},lessons);
})(globalThis);
