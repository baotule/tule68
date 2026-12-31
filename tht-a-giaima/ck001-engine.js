/* CK001 – mô hình lời giải tham chiếu; không điều khiển giao thông thật. */
(function(root,factory){const api=factory();if(typeof module==="object"&&module.exports)module.exports=api;else root.CK001=api})(typeof globalThis!=="undefined"?globalThis:this,function(){
"use strict";
const CODE=["g = int(input())","y = int(input())","r = int(input())","t = int(input())","c = g + y + r","p = (t - 1) % c + 1","if p <= g:","    print('XANH')","elif p <= g + y:","    print('VANG')","else:","    print('DO')"];
function validate(d){for(const k of ["g","y","r","t"]){const limit=k==="t"?1000000:1000;if(!Number.isSafeInteger(d[k])||d[k]<1||d[k]>limit)throw Error(k.toUpperCase()+" phải là số nguyên từ 1 đến "+limit+".");}}
function trace(d){validate(d);let s={g:null,y:null,r:null,t:null,c:null,p:null,q:null,color:null,output:null},events=[];
const add=(line,label,caption)=>events.push({...s,line,label,caption});
add(0,"Chuẩn bị","Chọn dữ liệu, dự đoán màu rồi bắt đầu.");
for(const [i,k] of ["g","y","r","t"].entries()){s[k]=d[k];add(i+1,"Đọc "+k.toUpperCase(),"Đọc "+k.toUpperCase()+" = "+d[k]+" giây.");}
s.c=s.g+s.y+s.r;add(5,"Tạo chu kỳ","Một chu kỳ dài "+s.g+" + "+s.y+" + "+s.r+" = "+s.c+" giây.");
s.q=Math.floor((s.t-1)/s.c);s.p=(s.t-1)%s.c+1;add(6,"Quy về vòng","Bỏ "+s.q+" vòng trọn. Giây "+s.t+" ở vị trí "+s.p+" trong chu kỳ.");
if(s.p<=s.g){s.color="XANH";add(7,"So sánh","Vị trí "+s.p+" ≤ "+s.g+": thuộc khoảng xanh.");s.output=s.color;add(8,"In kết quả","In XANH.");}
else{add(7,"So sánh","Vị trí "+s.p+" > "+s.g+": không thuộc khoảng xanh.");if(s.p<=s.g+s.y){s.color="VANG";add(9,"So sánh","Vị trí "+s.p+" ≤ "+(s.g+s.y)+": thuộc khoảng vàng.");s.output=s.color;add(10,"In kết quả","In VANG.");}else{add(9,"So sánh","Vị trí "+s.p+" > "+(s.g+s.y)+": không thuộc khoảng vàng.");s.color="DO";add(11,"Nhánh còn lại","Vị trí nằm trong khoảng đỏ.");s.output=s.color;add(12,"In kết quả","In DO.");}}
return {version:"CK001-v1",input:{...d},events,output:s.output};
}
function oracleSmall(d){let p=1,c=d.g+d.y+d.r;for(let i=1;i<d.t;i++){p++;if(p>c)p=1}return p<=d.g?"XANH":p<=d.g+d.y?"VANG":"DO"}
function oracleRange(d){const c=d.g+d.y+d.r;const k=Math.floor((d.t-1)/c);const t0=k*c;return d.t<=t0+d.g?"XANH":d.t<=t0+d.g+d.y?"VANG":"DO"}
function bug(d){validate(d);let p=d.t%(d.g+d.y+d.r);return {p,output:p<=d.g?"XANH":p<=d.g+d.y?"VANG":"DO"}}
return {CODE,trace,validate,oracleSmall,oracleRange,bug};
});
