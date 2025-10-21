new Typed('.multiple-text', { strings: ['a Data Analyst','a Front-End Developer'], typeSpeed: 100, backSpeed: 100, backDelay: 1000, loop: true });
const cvs = document.getElementById('particles'); const ctx = cvs.getContext('2d'); let W,H,pts=[];
function resize(){ W=cvs.width=cvs.offsetWidth; H=cvs.height=cvs.offsetHeight; if(!pts.length){ for(let i=0;i<70;i++){ pts.push({x:Math.random()*W,y:Math.random()*H,vx:(Math.random()-0.5)*0.2,vy:(Math.random()-0.5)*0.2,r:1+Math.random()*1.5}); } } }
window.addEventListener('resize',resize); resize();
(function loop(){ ctx.clearRect(0,0,W,H); ctx.fillStyle='rgba(255,255,255,0.6)'; for(const p of pts){ p.x+=p.vx; p.y+=p.vy; if(p.x<0||p.x>W)p.vx*=-1; if(p.y<0||p.y>H)p.vy*=-1; ctx.beginPath(); ctx.arc(p.x,p.y,p.r,0,Math.PI*2); ctx.fill(); } requestAnimationFrame(loop); })();
const form=document.getElementById('contactForm'); const modal=document.getElementById('modal'); const closeModal=document.getElementById('closeModal');
form.addEventListener('submit', ()=> setTimeout(()=> modal.classList.remove('hidden'), 300));
closeModal.addEventListener('click', ()=> modal.classList.add('hidden'));