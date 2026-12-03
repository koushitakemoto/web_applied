const bar = { cx: 200, cy: 200, angle: 0, speed: 1.5 };
const BALL_COUNT = 6;
const BALL_GAP = 22;

function update(dt) {
  bar.angle = bar.angle + bar.speed * dt;
}

function draw() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  ctx.fillStyle = "#64748b";
  ctx.beginPath();
  ctx.arc(bar.cx, bar.cy, 8, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = "#f97316";
  for (let i = 1; i <= BALL_COUNT; i++) {
    const dist = i * BALL_GAP;
    const x = bar.cx + Math.cos(bar.angle) * dist;
    const y = bar.cy + Math.sin(bar.angle) * dist;
    ctx.beginPath();
    ctx.arc(x, y, 9, 0, Math.PI * 2);
    ctx.fill();
  }

  ctx.fillStyle = "#e8eeff";
  ctx.font = "14px monospace";
  ctx.fillText("angle = " + bar.angle.toFixed(2), 10, 20);
}