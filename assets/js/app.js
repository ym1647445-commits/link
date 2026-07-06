const canvas = document.getElementById('stars');
const ctx = canvas.getContext('2d');
let stars = [];
function resize(){ canvas.width = innerWidth; canvas.height = innerHeight; stars = Array.from({length: Math.min(130, Math.floor(innerWidth/8))},()=>({x:Math.random()*canvas.width,y:Math.random()*canvas.height,r:Math.random()*1.8+.3,s:Math.random()*0.45+.12,a:Math.random()})); }
function draw(){ ctx.clearRect(0,0,canvas.width,canvas.height); stars.forEach(p=>{p.y+=p.s; if(p.y>canvas.height){p.y=0;p.x=Math.random()*canvas.width} p.a += .02; ctx.globalAlpha=.35+Math.sin(p.a)*.35; ctx.fillStyle='#fff'; ctx.beginPath(); ctx.arc(p.x,p.y,p.r,0,Math.PI*2); ctx.fill();}); requestAnimationFrame(draw); }
addEventListener('resize', resize); resize(); draw();
const toast = document.getElementById('toast');
document.getElementById('copyMain')?.addEventListener('click', async()=>{ await navigator.clipboard.writeText(location.href); toast.classList.add('show'); setTimeout(()=>toast.classList.remove('show'),1800); });
