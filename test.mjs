import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const file = name => readFileSync(new URL(name, import.meta.url));
const html = file('index.html').toString();
const stage = file('stage.js').toString();
const player = file('cinema/player.js').toString();
const frames = [...html.matchAll(/data-frame="(\d+)"/g)].map(m => Number(m[1]));
assert.deepEqual(frames, [0, 132, 332, 618]);
assert.match(html, /id="seek"[^>]+max="959"/);
assert.ok(Number(html.match(/data-still="(\d+)"/)[1]) < 960);
assert.match(player, /import\('\.\/paper\.js'\)/);
assert.ok(file('cinema/paper.js').length > 0 && file('cinema/THREE-LICENSE.txt').length > 0);
const textures = new Map();
let size = 0;
for (const name of ['town','props','head']) {
  const img = file(name+'.png');
  assert.equal(img.toString('hex', 0, 8), '89504e470d0a1a0a');
  textures.set(name, [img.readUInt32BE(16), img.readUInt32BE(20)]);
  size += img.length;
}
assert.equal(size, Number(html.match(/data-bytes="(\d+)"/)[1]));
let pieces = 0;
for (const [,name,x,y,w,h] of stage.matchAll(/piece\('[^']+',(\w+),(\d+),(\d+),(\d+),(\d+)\)/g)) {
  const [width,height] = textures.get(name);
  assert.ok(+x + +w <= width && +y + +h <= height, name+' 图集裁切越界');
  pieces++;
}
assert.equal(pieces,14);
console.log('4 个章节、960 帧时间轴与 14 处图集裁切范围均通过');
