const GRAVITY=2000;
const JUMP_SPEED=700;
const MOVE_SPEED=240;
const MAX_JUMPS=2;
const FALL_GRAVITY_RATE=2;
const MAX_HP = 3;
const HIT_TIME = 1.5;

const player={x:80,y:20,w:32,h:32,vx:0,vy:0,isGrounded:false,jumpsLeft:MAX_JUMPS,state:"idle",frameIndex:0,frameTimer:0,facing:1, hp: MAX_HP, hitTimer: 0, aim: 0 };

function resetPlayer() {
  player.x = 80;
  player.y = 20;
  player.vx = 0;
  player.vy = 0;
  player.jumpsLeft = MAX_JUMPS;
  player.hp = MAX_HP;
  player.hitTimer = 0;
}

const playerImg=new Image();
playerImg.src="7-3_bird.png";
const FRAME_SIZE=32;
const FRAME_TIME=0.12;

const ANIMS={
    idle:{row:0,count:2},
    run:{row:1,count:4},
    jump:{row:2,count:2},
    fall:{row:3,count:2},
}

const STATE_COLORS={idle:"#7ef5e1",run:"#6dd3ff",jump:"#ffd166",fall:"#ff9999"};

const keys={};
document.addEventListener("keydown",(e)=>{
    keys[e.code]=true;
    if(e.code==="Space"&&player.jumpsLeft>0){
        player.vy=-JUMP_SPEED;
        player.jumpsLeft=player.jumpsLeft-1;
    }
});
document.addEventListener("keyup",(e)=>{
    keys[e.code]=false;
});

function collideWithFloor(){
    if(player.y+player.h>floor.y){
        player.y=floor.y-player.h;
        player.vy=0;
        player.isGrounded=true;
        player.jumpsLeft=MAX_JUMPS;
    }else{
        player.isGrounded=false;
    }
}

function decideState(){
    if(!player.isGrounded){
        if(player.vy<0){
            return "jump";
        }
        return "fall";
    }
    if(player.vx !==0){
        return "run";
    }
    return "idle";
}

function updatePlayer(dt){
    player.vx=0;
    if(keys["ArrowRight"]){
        player.vx=MOVE_SPEED;
    }
    if(keys["ArrowLeft"]){
        player.vx=-MOVE_SPEED;
    }
    player.x=player.x+player.vx*dt;

    if(player.vx>0){
        player.facing=1;
    }
    if(player.vx<0){
        player.facing=-1;
    }
    if (player.x < 0) {
        player.x = 0;
    }
    if (player.x + player.w > canvas.width) {
        player.x = canvas.width - player.w;
    
    }

    const g=player.vy>0?GRAVITY*FALL_GRAVITY_RATE:GRAVITY;
    player.vy=player.vy+g*dt;
    player.y=player.y+player.vy*dt;
    collideWithFloor();

    const newState=decideState();
    if(newState!==player.state){
        player.state=newState;
        player.frameIndex=0;
        player.frameTimer=0;
    }
    player.frameTimer=player.frameTimer+dt;
    if(player.frameTimer>=FRAME_TIME){
        player.frameIndex=(player.frameIndex+1)%ANIMS[player.state].count;
        player.frameTimer=0;
    }
    if (player.hitTimer > 0) {
    player.hitTimer = player.hitTimer - dt;
  }
  const pcx = player.x + player.w / 2;
  const pcy = player.y + player.h / 2;
  player.aim = Math.atan2(mouse.y - pcy, mouse.x - pcx);
}

function drawPlayer(){
    if (player.hitTimer > 0) {
    ctx.globalAlpha = 0.4;
        }
    const sx=player.frameIndex*FRAME_SIZE;
    const sy=ANIMS[player.state].row*FRAME_SIZE;

    ctx.save();
    ctx.translate(player.x+player.w/2,player.y+player.h/2);
    ctx.scale(player.facing,1);
    ctx.drawImage(playerImg,sx,sy,FRAME_SIZE,FRAME_SIZE,-player.w/2,-player.h/2,player.w,player.h);
    ctx.restore();
    ctx.globalAlpha = 1;

    ctx.fillStyle="#e8eeff";
    ctx.font="14px monospace";
    ctx.fillText("vy="+player.vy.toFixed(0)+"   jumpsLeft="+player.jumpsLeft+"   state="+player.state+"   frameIndex="+player.frameIndex+ "   hp = " + player.hp,10,20);
    ctx.fillText("aim = " + Math.round(player.aim * 180 / Math.PI), 10, 80);
}
function drawCannon() {
  ctx.save();
  ctx.translate(player.x + player.w / 2, player.y + player.h / 2);
  ctx.rotate(player.aim);
  ctx.fillStyle = "#ffd166";
  ctx.fillRect(0, -3, 28, 6);
  ctx.restore();
}