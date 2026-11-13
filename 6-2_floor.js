const canvas=document.getElementById("stage");
const ctx=canvas.getContext("2d");

const GRAVITY=2000;

const player={x:80,y:20,w:32,h:32,vy:0};

const floor={x:0,y:320,w:640,h:40};

function collideWithFloor(){
    if(player.y+player.h>floor.y){
        player.y=floor.y-player.h;
        player.vy=0;
    }
}

function update(dt){
    player.vy=player.vy+GRAVITY*dt;
    player.y=player.y+player.vy*dt;
    collideWithFloor();
}

function draw(){
    ctx.clearRect(0,0,canvas.width,canvas.height);
    ctx.fillStyle="#203060";
    ctx.fillRect(floor.x,floor.y,floor.w,floor.h);
    ctx.fillStyle="#7ef5e1";
    ctx.fillRect(player.x,player.y,player.w,player.h);

    ctx.fillStyle="#e8eeff";
    ctx.font="14px monospace";
    ctx.fillText("vy="+player.vy.toFixed(0),10,20);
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