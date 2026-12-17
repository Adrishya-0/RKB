// Target: 20 Dec 2026, 00:00 (viewer's local time). Month is 0-based: 11 = December.
var target = new Date(2026, 11, 20, 0, 0, 0).getTime();
var party = false;

function pad(n){ return String(n).padStart(2, "0"); }

function tick(){
  var diff = target - Date.now();
  var force = location.hash === "#preview"; // add #preview to the URL to test the birthday screen
  if (diff <= 0 || force){
    if (!party){ party = true; document.body.classList.add("party"); startConfetti(); }
    return;
  }
  var t = Math.floor(diff / 1000);
  document.getElementById("d").textContent = Math.floor(t / 86400);
  document.getElementById("h").textContent = pad(Math.floor(t % 86400 / 3600));
  document.getElementById("m").textContent = pad(Math.floor(t % 3600 / 60));
  document.getElementById("s").textContent = pad(t % 60);
}
window.addEventListener("hashchange", tick);
setInterval(tick, 1000);
tick();

// Confetti
var cv = document.getElementById("c"), ctx = cv.getContext("2d"), bits = [], running = false;
function size(){ cv.width = innerWidth; cv.height = innerHeight; }
size(); addEventListener("resize", size);

function startConfetti(){
  if (running) return; running = true;
  var cols = ["#f97316","#ec4899","#facc15","#22c55e","#3b82f6","#a855f7"];
  for (var i = 0; i < 160; i++){
    bits.push({x:Math.random()*innerWidth, y:-Math.random()*innerHeight, w:6+Math.random()*6, h:8+Math.random()*8, v:1+Math.random()*3, r:Math.random()*6, s:(Math.random()-.5)*.2, c:cols[i%cols.length]});
  }
  (function loop(){
    ctx.clearRect(0, 0, cv.width, cv.height);
    bits.forEach(function(b){
      b.y += b.v; b.r += b.s; b.x += Math.sin(b.r);
      if (b.y > cv.height){ b.y = -10; b.x = Math.random() * cv.width; }
      ctx.save(); ctx.translate(b.x, b.y); ctx.rotate(b.r);
      ctx.fillStyle = b.c; ctx.fillRect(-b.w/2, -b.h/2, b.w, b.h); ctx.restore();
    });
    requestAnimationFrame(loop);
  })();
}
