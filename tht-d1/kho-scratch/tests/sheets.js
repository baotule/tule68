// Mỗi lô in mười bài, ngắt trang giữa các phiếu để phát hiện phiếu tràn.
async function sheets(group, theme, batch) {
  document.querySelector('#segTheme [data-v="' + theme + '"]').click();
  if (document.documentElement.dataset.theme !== theme) throw Error(theme);
  const list = catalog.filter((p) => p.index === group && (batch >= 2 ? p.batch === batch : !(p.batch >= 2)));
  if (!list.length) return [];
  await Promise.all(list.map(ensure));
  const paper = document.querySelector('#paper');
  paper.innerHTML = list
    .flatMap((p) =>
      [false, true].map(
        (teacher) =>
          '<section style="break-before:page">' + worksheet(p, lessons[p.id], teacher) + '</section>',
      ),
    )
    .join('');
  paper.firstChild.style.breakBefore = 'auto';
  for (const def of paper.querySelectorAll('svg [id]')) {
    if (document.getElementById(def.id) !== def) throw Error('Trùng ID trên phiếu ' + def.id);
  }
  for (const node of paper.querySelectorAll('svg [fill], svg [stroke], svg [clip-path]')) {
    for (const attr of node.attributes) {
      const ref = attr.value.match(/^url\(#(.+)\)$/);
      if (ref && !node.ownerSVGElement.contains(document.getElementById(ref[1])))
        throw Error('Tham chiếu ra ngoài SVG ' + ref[1]);
    }
  }
  await document.fonts.ready;
  await Promise.all(
    [...paper.querySelectorAll('svg image')].map((el) => {
      const img = new Image();
      img.src = el.getAttribute('href');
      return img.decode();
    }),
  );
  return list.map((p) => p.id);
}
async function sheetsDot(group, theme) {
  return sheets(group, theme, 2);
}
