const cx = 200;
const cy = 200;
const R = 160;

let hourRate = 0;
let minRate = 0;
let secRate = 0;

function update(dt) {
  const now = new Date();
  const h = now.getHours() % 12;
  const m = now.getMinutes();
  const s = now.getSeconds();
  const ms = now.getMilliseconds();

  hourRate = (h + m / 60) / 12;
  minRate = (m + s / 60) / 60;
  secRate = s / 60;
}

function drawHand(rate, length, color, width) {
  const angle = rate * Math.PI * 2 - Math.PI / 2;
  const x = cx + Math.cos(angle) * length;
  const y = cy + Math.sin(angle) * length;
  ctx.strokeStyle = color;
  ctx.lineWidth = width;
  ctx.beginPath();
  ctx.moveTo(cx, cy);
  ctx.lineTo(x, y);
  ctx.stroke();
}

function draw() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  ctx.strokeStyle = "#e8eeff";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(cx, cy, R, 0, Math.PI * 2);
  ctx.stroke();

   for (let i = 0; i < 12; i++) {
    const angle = i / 12 * Math.PI * 2 - Math.PI / 2;
    ctx.fillStyle = "#e8eeff";
    ctx.beginPath();
    ctx.arc(cx + Math.cos(angle) * 145, cy + Math.sin(angle) * 145, 4, 0, Math.PI * 2);
    ctx.fill();
  }

  drawHand(hourRate, 80, "#e8eeff", 6);
  drawHand(minRate, 120, "#e8eeff", 4);
  drawHand(secRate, 140, "#ff6b6b", 2);
}