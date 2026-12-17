/* Đề ngoài Bảng A: dữ liệu chỉ đọc, kiểm tra và chuẩn hóa trước khi lưu. */
(function (root) {
  'use strict';
  const FORMAT='tht-a-de-ngoai', VERSION=1, MAX_BYTES=2*1024*1024;
  const fail=(message,...args)=>{const error=new Error(message); error.args=args; throw error};
  const object=x=>x!==null&&typeof x==='object'&&!Array.isArray(x);
  const clean=(x,fallback='')=>typeof x==='string'?x:fallback;
  const present=x=>typeof x==='string'&&x.trim()!=='';
  const strings=(x,fallback=[])=>Array.isArray(x)&&x.every(v=>typeof v==='string')?x.slice():fallback.slice();
  const finite=x=>typeof x==='number'&&Number.isFinite(x);
  const copy=x=>JSON.parse(JSON.stringify(x));
  const formatPoints=x=>String(Math.round(x*1000000)/1000000).replace('.',',');
  const internalKey=(year,code)=>{
    const keyApi=root.THTExam||(typeof require==='function'?require('./exam.js'):null);
    return ['@de-ngoai',...keyApi.examKey(year,code)];
  };

  function parse(text,defaults) {
    if (new TextEncoder().encode(text).length>MAX_BYTES) fail('Tệp quá lớn (tối đa 2 MB).');
    let raw;
    try{raw=JSON.parse(text.replace(/^\uFEFF/,''))}catch{fail('Tệp không phải định dạng JSON hợp lệ.')}
    return normalize(raw,defaults);
  }

  function normalize(raw, defaults={}) {
    if(!object(raw)||raw.format!==FORMAT||raw.version!==VERSION||!object(raw.exam))fail('Tệp không đúng định dạng đề của Bảng A.');
    const e=raw.exam;
    if(!present(e.title))fail('Đề thiếu tên.');
    if(!Array.isArray(e.items)||!e.items.length)fail('Đề chưa có bài nào.');
    if(e.items.length>6)fail('Đề chỉ được có tối đa 6 bài.');
    const year=present(e.year)?e.year.trim():defaults.year||'2026-2027';
    const code=present(e.code)?e.code.trim():defaults.code||'NHAP';
    if(year.length>20||year.includes('|'))fail('Năm học không hợp lệ.');
    if(!/^[A-Za-z0-9_-]{1,24}$/.test(code))fail('Mã đề chỉ gồm chữ, số, gạch ngang hoặc gạch dưới.');
    const duration=e.duration===undefined||e.duration===null?60:e.duration;
    if(!Number.isInteger(duration)||duration<1||duration>999)fail('Thời gian làm bài phải từ 1 đến 999 phút.');
    const items=e.items.map((item,i)=>{
      const n=i+1, p=object(item?.problem)?item.problem:{};
      if(!present(p.title))fail('Bài {0} thiếu tên bài.',n);
      if(!present(p.story))fail('Bài {0} thiếu nội dung.',n);
      if(!finite(item.points))fail('Điểm của bài {0} không phải là số.',n);
      if(item.points<0)fail('Điểm của bài {0} không được âm.',n);
      const examples=(p.examples===undefined?[]:p.examples);
      if(!Array.isArray(examples)||!examples.every(x=>object(x)&&typeof x.input==='string'&&typeof x.output==='string'&&(x.explanation===undefined||typeof x.explanation==='string')))fail('Ví dụ của bài {0} không hợp lệ.',n);
      const tests=p.tests===undefined?[]:p.tests;
      if(!Array.isArray(tests)||!tests.every(x=>object(x)&&typeof x.input==='string'&&typeof x.output==='string'))fail('Bộ test của bài {0} không hợp lệ.',n);
      const filename=clean(p.filename,'bai'+n+'.*');
      return {points:item.points,problem:{
        id:present(p.id)?p.id:'DE-NGOAI-'+n, title:p.title, language:clean(p.language,'python'),filename,
        difficulty:['easy','medium','hard'].includes(p.difficulty)?p.difficulty:'medium',
        category:clean(p.category,'thuc-te'),outputType:clean(p.outputType,'number'),largeLimit:p.largeLimit===true,
        story:p.story, requirement:clean(p.requirement),inputDesc:clean(p.inputDesc),outputDesc:clean(p.outputDesc),
        constraints:clean(p.constraints), originalHeading:clean(p.originalHeading),
        subtests:strings(p.subtests), steps:strings(p.steps), solution:clean(p.solution),
        examples:examples.map(x=>({input:x.input,output:x.output,explanation:clean(x.explanation)})),
        tests:tests.map(x=>({input:x.input,output:x.output})),testCount:tests.length,_detailLoaded:true
      }};
    });
    const total=items.reduce((a,b)=>a+b.points,0);
    if(!Number.isFinite(total))fail('Tổng điểm không hợp lệ.');
    const date=clean(e.date),levelLabel=clean(e.levelLabel,'Đề nhập');
    const headerLeft=strings(e.headerLeft,[defaults.orgName||'TRƯỜNG TH HUỲNH NGỌC HUỆ']);
    const headerRight=strings(e.headerRight,[e.title,'NĂM HỌC '+year,(date?'Ngày: '+date+' - ':'')+'Thời gian làm bài: '+duration+' phút']);
    const overview=items.map(({problem,points},i)=>{
      const row=Array.isArray(e.overview)?e.overview[i]:null;
      return {no:i+1,title:problem.title,resultFile:clean(row?.resultFile,problem.filename),points};
    });
    const meta={title:e.title,code,year,date,levelLabel,duration,totalPoints:total,
      scaleDesc:clean(e.scaleDesc,items.map(x=>formatPoints(x.points)).join(' + ')+' = '+formatPoints(total)+' điểm'),
      headerLeft,headerRight,overviewTitle:clean(e.overviewTitle,'Tổng quan về bài thi'),
      overviewColumns:strings(e.overviewColumns,['TT','Tên bài','Tên tệp kết quả','Điểm']).slice(0,4),
      overview,generalRequirementsTitle:clean(e.generalRequirementsTitle,'Yêu cầu chung:'),
      generalRequirements:strings(e.generalRequirements),endLine:clean(e.endLine,'---------- HẾT ----------')
    };
    if(meta.overviewColumns.length!==4)meta.overviewColumns=['TT','Tên bài','Tên tệp kết quả','Điểm'];
    return {...meta,orgName:headerLeft[0]||defaults.orgName||'TRƯỜNG TH HUỲNH NGỌC HUỆ',
      source:'external',localOnly:true,key:internalKey(year,code),items};
  }

  // Mẫu không bao giờ dùng khóa lịch sử hoặc được sửa tại chỗ.
  function sample(data) {
    const exam=normalize(data);
    return {...exam,key:null,source:'sample',createdAt:Date.UTC(2026,11,3),id:'MAU-0312'};
  }
  function omitConstraints(p){
    if(!p.constraints.trim())return true;
    const norm=s=>s.toLowerCase().replace(/[\s.;,:]+/g,'').replace(/[–—]/g,'-');
    const input=norm(p.inputDesc);
    return p.constraints.split(/[\n;]+/).filter(s=>s.trim()).every(s=>{
      if(input.includes(norm(s).replace(/<=/g,'≤')))return true;
      const m=s.match(/^\s*(\d+)\s*(?:<=|≤)\s*([a-z](?:\s*,\s*[a-z])+)\s*(?:<=|≤)\s*(\d+)[.\s]*$/i);
      return !!m&&input.includes(norm('mỗi số từ '+m[1]+' đến '+m[3]))&&input.includes(norm(m[2]));
    });
  }
  const heading=(item,i)=>item.problem.originalHeading||'Câu '+(i+1)+' ('+formatPoints(item.points)+' điểm): '+item.problem.title.toUpperCase();
  const api={FORMAT,VERSION,MAX_BYTES,parse,normalize,sample,internalKey,omitConstraints,heading,formatPoints,copy};
  if(typeof module!=='undefined'&&module.exports)module.exports=api;
  else root.THTExternal=api;
})(globalThis);
