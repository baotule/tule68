const fs = require('node:fs'),
  vm = require('node:vm');
const load = (f) => vm.runInThisContext(fs.readFileSync(f, 'utf8'), { filename: f });
for (const f of [
  'zip.js',
  'generator.js',
  'do-hoa/pixar3d/vat-the/index.js',
  'art.js',
  'catalog.js',
  'criteria.js',
  'dot2.js',
  'dot3.js',
])
  load(f);
if (process.env.ROUND_1B) {
  for (const p of catalog.filter((p) => !p.n)) {
    load('data/' + p.id + '.js');
    for (const mode of [0, 1, 2])
      fs.writeFileSync(require('node:path').join(process.argv[2], fileName(p, mode)), pack(p, mode));
  }
  process.exit(0);
}
const picks = (process.env.IDS ? process.env.IDS.split(',').filter(Boolean) : Array.from(process.env.ROUND_ONE ? Object.keys(roundOne) : upgraded)).map(
  (id) => catalog.find((p) => p.id === id),
);
for (const p of picks) {
  load('data/' + p.id + '.js');
  const [chars, bg, altBg] = pixarArt[p.id];
  load('do-hoa/pixar3d/phong-nen/' + bg + '.js');
  if(altBg) load('do-hoa/pixar3d/phong-nen/' + altBg + '.js');
  for (const name of chars)
    if (!objects[name] && !(typeof standIns !== 'undefined' && standIns[name]))
      load('do-hoa/pixar3d/nhan-vat/' + name + '.js');
  if (!pixarReady(p)) throw Error(p.id);
}
for (const p of picks) {
  const modes = process.env.DOT2
    ? [0, 1, 2]
    : process.env.STUDENT
      ? [0]
      : ['S002', 'S059', 'S305'].includes(p.id)
        ? [0]
        : p.id === 'S152'
          ? [0, 1]
          : [1];
  for (const mode of modes)
    fs.writeFileSync(require('node:path').join(process.argv[2], fileName(p, mode)), pack(p, mode));
}

if (process.env.ROUND_ONE) {
  const records = picks.map(({ id }) => ({ id, ...lessons[id].round, tests: lessons[id].tests }));
  fs.writeFileSync(require('node:path').join(process.argv[2], 'round.json'), JSON.stringify(records));
}
