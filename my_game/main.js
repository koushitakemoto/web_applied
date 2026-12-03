let gameState = "title";

function resetGame() {
  resetPlayer();
  resetEnemies();
}
 
function startGame() {
  resetGame();
  gameState = "play";
}
 
document.addEventListener("keydown", (e) => {
  if (e.code === "Enter" && (gameState === "title" || gameState === "gameover")) {
    startGame();
  }
  if (e.code === "KeyP") {
    if (gameState === "play") {
      gameState = "pause";
    } else if (gameState === "pause") {
      gameState = "play";
    }
  }
});

function update(dt){
    if (gameState !== "play") {
    return;
  }
    const prevBottom=player.y+player.h;
    updatePlayer(dt);
    updateEnemies(dt);
    collideWithEnemies(prevBottom);
     if (player.hp <= 0) {
    gameState = "gameover";
  }
}

function drawMessage(text, sub) {
  ctx.fillStyle = "#e8eeff";
  ctx.textAlign = "center";
  ctx.font = "32px sans-serif";
  ctx.fillText(text, canvas.width / 2, 150);
  ctx.font = "16px sans-serif";
  ctx.fillText(sub, canvas.width / 2, 190);
  ctx.textAlign = "left";   // ほかの文字のために戻す
  ctx.font = "14px monospace";
}

function draw(){
    ctx.clearRect(0,0,canvas.width,canvas.height);
    drawStage();
     if (gameState === "title") {
    drawMessage("my game", "Enter で始める");
    return;
  }
    drawEnemies();
    drawPlayer();
      if (gameState === "pause") {
    drawMessage("PAUSE", "P でつづける");
  }
    if (gameState === "gameover") {
    drawMessage("GAME OVER", "Enter でもう一度");
  }
}

let last=performance.now();

function loop(now){
    const dt=Math.min((now-last)/1000,0.033);
    last=now;
    update(dt);
    draw();
    requestAnimationFrame(loop);
}

requestAnimationFrame(loop);