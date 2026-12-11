// 弾：作る・入れる・動かす・描く（足すものの形）（１０-５）
// 持つもの：createBullet・bullets・shootTimer・resetBullets
// 毎回どう変えるか：shoot・updateBullets・collideBullets
// どう描くか：drawBullets

const BULLET_SPEED = 500;
const BULLET_SIZE = 8;
const SHOOT_TIME = 0.25;

function createBullet(cx, cy, angle) {
  return {
    x: cx - BULLET_SIZE / 2,
    y: cy - BULLET_SIZE / 2,
    w: BULLET_SIZE,
    h: BULLET_SIZE,
    vx: Math.cos(angle) * BULLET_SPEED,
    vy: Math.sin(angle) * BULLET_SPEED,
    alive: true
  };
}

let bullets = [];
const POPUP_LIFE = 0.7;
let popups = [];
let shootTimer = 0;

function showScorePopup(enemy) {
  popups.push({
    x: enemy.x + enemy.w / 2,
    y: enemy.y,
    text: "+1",
    life: POPUP_LIFE
  });
}

function resetBullets() {
  bullets = [];
  popups = [];
  shootTimer = 0;
}

function shoot() {
  if (shootTimer > 0) {
    return;
  }
  const pcx = player.x + player.w / 2;
  const pcy = player.y + player.h / 2;
  const tipX = pcx + Math.cos(player.aim) * 28;
  const tipY = pcy + Math.sin(player.aim) * 28;
  const spread = 15 * Math.PI / 180;
  bullets.push(createBullet(tipX, tipY, player.aim - spread));
  bullets.push(createBullet(tipX, tipY, player.aim));
  bullets.push(createBullet(tipX, tipY, player.aim + spread));
  shootTimer = SHOOT_TIME;
}

canvas.addEventListener("pointerdown", () => {
  if (gameState === "play") {
    shoot();
  }
});

function updateBullets(dt) {
  if (shootTimer > 0) {
    shootTimer = shootTimer - dt;
  }
  for (const b of bullets) {
    b.x = b.x + b.vx * dt;
    b.y = b.y + b.vy * dt;
    if (b.x < -20 || b.x > canvas.width + 20 || b.y < -20 || b.y > canvas.height + 20) {
      b.alive = false;
    }
  }
  bullets = bullets.filter((b) => b.alive);
}

function updatePopups(dt) {
  for (const p of popups) {
    p.y = p.y - 40 * dt;
    p.life = p.life - dt;
  }

  popups = popups.filter((p) => p.life > 0);
}

function collideBullets() {
  for (const b of bullets) {
    for (const enemy of enemies) {
      if (b.alive && enemy.alive && aabb(b, enemy)) {
        b.alive = false;
        enemy.alive = false;
        score = score + 1;

        showScorePopup(enemy); 

      }
    }
  }
  enemies = enemies.filter((enemy) => enemy.alive);
}

function drawBullets() {
  ctx.fillStyle = "#ffd166";
  for (const b of bullets) {
    ctx.fillRect(b.x, b.y, b.w, b.h);
  }
  ctx.fillStyle = "#e8eeff";
  ctx.fillText("弾 = " + bullets.length, 10, 60);
}

function drawPopups() {
  ctx.fillStyle = "#ffffff";
  ctx.font = "bold 18px sans-serif";
  ctx.textAlign = "center";

  for (const p of popups) {
    ctx.globalAlpha = p.life / POPUP_LIFE;
    ctx.fillText(p.text, p.x, p.y);
  }

  ctx.globalAlpha = 1;
  ctx.textAlign = "left";
}