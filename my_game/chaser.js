const CHASE_SPEED = 90;
const SIGHT = 160;
const CHASER_SIZE = 28;

function createChaser(cx, cy) {
  return { x: cx - CHASER_SIZE / 2, y: cy - CHASER_SIZE / 2, w: CHASER_SIZE, h: CHASER_SIZE, found: false };
}

let chasers = [];

function resetChasers() {
  chasers = [];
  chasers.push(createChaser(560, 200));
}

function updateChasers(dt) {
  const pcx = player.x + player.w / 2;
  const pcy = player.y + player.h / 2;
  for (const c of chasers) {
// 敵の中心からプレイヤーの中心への差 dx・dy を出す（敵の中心は c.x + c.w / 2・c.y + c.h / 2）
    const dx = pcx - (c.x + c.w / 2);
    const dy = pcy - (c.y + c.h / 2);
    // 差の長さ（距離）dist を出す
    const dist = Math.hypot(dx, dy);
    // 気づいたか（c.found）＝ 距離が見える範囲（SIGHT）より小さいか
    c.found = dist < SIGHT;
    // もし 気づいていて、距離が 0 より大きければ
    if (c.found && dist > 0) {
      // 向き（dx ÷ dist、dy ÷ dist）× 追いかける速さ × dt だけ、敵の位置を進める
      c.x = c.x + dx / dist * CHASE_SPEED * dt;
      c.y = c.y + dy / dist * CHASE_SPEED * dt;
    }
}
}

function collideWithChasers() {
  if (player.hitTimer > 0) {
    return;
  }
  for (const c of chasers) {
    if (aabb(player, c)) {
      player.hp = player.hp - 1;
      player.hitTimer = HIT_TIME;
      return;
    }
  }
}

function drawChasers() {
  for (const c of chasers) {
    const cx = c.x + c.w / 2;
    const cy = c.y + c.h / 2;
    ctx.strokeStyle = "#334155";
    ctx.beginPath();
    ctx.arc(cx, cy, SIGHT, 0, Math.PI * 2);
    ctx.stroke();
    if (c.found) {
      ctx.fillStyle = "#c084fc";
    } else {
      ctx.fillStyle = "#64748b";
    }
    ctx.fillRect(c.x, c.y, c.w, c.h);
  }
}