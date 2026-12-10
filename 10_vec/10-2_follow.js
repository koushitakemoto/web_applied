const SPEED = 150;
const dot = { x: 100, y: 200 };
const mouse = { x: 100, y: 200 };

canvas.addEventListener("pointermove", (e) => {
  const rect = canvas.getBoundingClientRect();
  mouse.x = e.clientX - rect.left;
  mouse.y = e.clientY - rect.top;
});

function update(dt) {

  const dx = mouse.x - dot.x;
  const dy = mouse.y - dot.y;
  const dist = Math.hypot(dx, dy);


  if (dist <= SPEED * dt) {
    dot.x = mouse.x;
    dot.y = mouse.y;
    return;
  }

  dot.x = dot.x + dx / dist * SPEED * dt;
  dot.y = dot.y + dy / dist * SPEED * dt;
}

function draw() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  ctx.strokeStyle = "#334155";
  ctx.beginPath();
  ctx.moveTo(dot.x, dot.y);
  ctx.lineTo(mouse.x, mouse.y);
  ctx.stroke();

  ctx.fillStyle = "#7ef5e1";
  ctx.beginPath();
  ctx.arc(dot.x, dot.y, 10, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = "#e8eeff";
  ctx.font = "14px monospace";
  ctx.fillText("距離 = " + Math.hypot(mouse.x - dot.x, mouse.y - dot.y).toFixed(0), 10, 20);
}