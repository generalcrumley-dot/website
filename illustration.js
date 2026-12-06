const canvas = document.querySelector('canvas');
const ctx = canvas.getContext('2d');

function project(x, y, z) {
  return [548 + 0.94 * x - 0.71 * y, 478 + 0.36 * x + 0.41 * y - z];
}

function face(points, fill) {
  const projected = points.map(point => project(...point));
  ctx.beginPath();
  projected.forEach(([x, y], i) => i ? ctx.lineTo(x, y) : ctx.moveTo(x, y));
  ctx.closePath();
  ctx.fillStyle = fill;
  ctx.fill();
  ctx.strokeStyle = '#243a34';
  ctx.lineWidth = 1.3;
  ctx.stroke();
}

function cuboid(x, y, z, width, depth, height, colors) {
  const right = x + width;
  const front = y + depth;
  const top = z + height;
  face([[right,y,z],[right,front,z],[right,front,top],[right,y,top]], colors[0]);
  face([[x,front,z],[right,front,z],[right,front,top],[x,front,top]], colors[1]);
  face([[x,y,top],[right,y,top],[right,front,top],[x,front,top]], colors[2]);
}

ctx.save();
ctx.translate(560, 550);
ctx.scale(1, 0.34);
const shadow = ctx.createRadialGradient(0, 0, 0, 0, 0, 395);
shadow.addColorStop(0, '#254d3a54');
shadow.addColorStop(1, '#254d3a00');
ctx.fillStyle = shadow;
ctx.fillRect(-395, -395, 790, 790);
ctx.restore();

const steel = ['#263d36', '#3e5750', '#576f64'];
for (const x of [-242, 202]) {
  cuboid(x, -131, 0, 36, 262, 26, steel);
  cuboid(x, -20, 26, 36, 40, 185, steel);
  cuboid(x, -108, 202, 36, 216, 28, steel);
}
cuboid(-207, -15, 108, 409, 30, 30, steel);
cuboid(-306, -156, 226, 612, 312, 37, ['#785133', '#a06a41', '#dba572']);

ctx.save();
const corners = [[-306,-156,263],[306,-156,263],[306,156,263],[-306,156,263]];
ctx.beginPath();
corners.map(point => project(...point)).forEach(([x, y], i) => i ? ctx.lineTo(x, y) : ctx.moveTo(x, y));
ctx.closePath();
ctx.clip();
for (let i = 0; i < 105; i++) {
  const depth = -156 + i * 3.02;
  const start = project(-306, depth, 263);
  const middle = project(0, depth + 4 * Math.sin(i * 1.36), 263);
  const finish = project(306, depth, 263);
  ctx.beginPath();
  ctx.moveTo(...start);
  ctx.quadraticCurveTo(...middle, ...finish);
  ctx.strokeStyle = i % 4 === 0 ? '#ffebbb69' : '#6d3f2125';
  ctx.lineWidth = i % 5 === 0 ? 2 : 1;
  ctx.stroke();
}
ctx.restore();
