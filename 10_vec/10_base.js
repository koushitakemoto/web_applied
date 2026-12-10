const canvas = document.getElementById("stage");
const ctx = canvas.getContext("2d");

let last = 0;

function loop(now) {
  const dt = Math.min((now - last) / 1000, 0.033);
  last = now;
  update(dt);
  draw();
  requestAnimationFrame(loop);
}

window.addEventListener("load", () => {
  last = performance.now();
  requestAnimationFrame(loop);
});