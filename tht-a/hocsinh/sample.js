'use strict';
window.THT_DEMO_ROOM={
  format:'tht-a-phong-lam-bai',version:1,id:'demo-luyen-a',title:'Khởi động cùng Python',code:'LUYEN-A',
  mode:'practice',minutes:35,starts:null,notes:['Mỗi bài đọc dữ liệu từ bàn phím và in kết quả ra màn hình.'],
  tasks:[
    {title:'Hai số của An',story:'An có hai thẻ, mỗi thẻ ghi một số nguyên. Hãy tính tổng hai số để An kiểm tra kết quả.',
      inputDesc:'Một dòng gồm hai số nguyên a và b, cách nhau bởi dấu cách.',outputDesc:'In ra tổng a + b.',
      constraints:'−1000 ≤ a, b ≤ 1000.',points:5,filename:'tong.py',examples:[{input:'4 7',output:'11'},{input:'-3 2',output:'-1'}]},
    {title:'Hàng ghế thư viện',story:'Thư viện có n học sinh. Mỗi hàng xếp được k bạn. Hỏi cần ít nhất bao nhiêu hàng để đủ chỗ cho tất cả?',
      inputDesc:'Một dòng gồm hai số nguyên dương n và k.',outputDesc:'In số hàng ít nhất cần xếp.',
      constraints:'1 ≤ n, k ≤ 10000.',points:5,filename:'hangghe.py',examples:[{input:'11 4',output:'3'},{input:'8 4',output:'2'}]}
  ]
};
