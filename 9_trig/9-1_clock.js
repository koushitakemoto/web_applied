const cx = 200;
const cy = 200;
const R = 160;
let sec = 0;
let angle = 0;

function update(dt) {
    const now = new Date();
    sec = now.getSeconds();
    angle = sec / 60 * Math.PI * 2 - Math.PI / 2;
}

function draw() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  ctx.strokeStyle = "#e8eeff";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(cx, cy, R, 0, Math.PI * 2);
  ctx.stroke();
  const x = cx + Math.cos(angle) * 140;
  const y = cy + Math.sin(angle) * 140;
 
  ctx.strokeStyle = "#ff6b6b";
  ctx.beginPath();
  ctx.moveTo(cx, cy);
  ctx.lineTo(x, y);
  ctx.stroke();
 
  ctx.fillStyle = "#e8eeff";
  ctx.font = "14px monospace";
  ctx.fillText("sec = " + sec, 10, 20);
}