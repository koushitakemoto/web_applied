
// 盾の大きさと回転する距離
const SHIELD_SIZE = 24;
const SHIELD_RADIUS = 48;

// 盾を作る
const shield = {
  angle: 0,
  speed: 3.5
};

// ゲーム開始時に盾を初期化する
function resetShield() {
  shield.angle = 0;
}

// 盾の位置を計算する
function getShieldBox() {
  const cx = player.x + player.w / 2;
  const cy = player.y + player.h / 2;

  const x = cx + Math.cos(shield.angle) * SHIELD_RADIUS;
  const y = cy + Math.sin(shield.angle) * SHIELD_RADIUS;

  return {
    x: x - SHIELD_SIZE / 2,
    y: y - SHIELD_SIZE / 2,
    w: SHIELD_SIZE,
    h: SHIELD_SIZE
  };
}

// 盾を回転させる
function updateShield(dt) {
  shield.angle = shield.angle + shield.speed * dt;
}

// 盾と敵の当たり判定
function collideShieldWithEnemies() {
  const box = getShieldBox();

  for (const enemy of enemies) {
    if (enemy.alive && aabb(box, enemy)) {
      enemy.alive = false;
      score = score + 1;
      showScorePopup(enemy);
    }
  }

  // 倒した敵を取り除く
  enemies = enemies.filter((enemy) => enemy.alive);
}

// 盾を描画する
function drawShield() {
  const box = getShieldBox();

  ctx.save();

  ctx.translate(
    box.x + box.w / 2,
    box.y + box.h / 2
  );

  ctx.rotate(shield.angle);

  ctx.fillStyle = "#38bdf8";
  ctx.strokeStyle = "#e0f2fe";
  ctx.lineWidth = 2;

  ctx.beginPath();
  ctx.moveTo(0, -12);
  ctx.lineTo(11, -7);
  ctx.lineTo(9, 5);
  ctx.lineTo(0, 12);
  ctx.lineTo(-9, 5);
  ctx.lineTo(-11, -7);
  ctx.closePath();

  ctx.fill();
  ctx.stroke();

  ctx.restore();
}
