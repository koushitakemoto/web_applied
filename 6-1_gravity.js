const canvas=document.getElementById("stage");
const ctx=canvas.getContext("2d");

const GRAVITY=2000;

const player={x:80,y:20,w:32,h:32,vy:0};

function update(dt){
    player.vy=player.vy+GRAVITY*dt;
    player.y=player.y+player.vy*dt;
}

function draw(){
    ctx.clearRect(0,0,canvas.width,canvas.height);
    ctx.fillStyle="#7ef5e1"
    ctx.fillRect(player.x,player.y,player.w,player.h);

    ctx.fillStyle="#e8eeff";
    ctx.font="14px monospace";
    ctx.fillText("vy="+player.vy.toFixed(0),10,20);
}

let last=performance.now();

function loop(now){
    const dt=(now-last)/1000;
    last=now;
    update(dt);
    draw();
    requestAnimationFrame(loop);
}

requestAnimationFrame(loop);