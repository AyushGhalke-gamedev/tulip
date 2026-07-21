const messages=["You make ordinary days feel special.","Your smile is my favourite notification.","Every tulip here represents a reason I adore you.","Even from far away, you make me feel close to home.","You are my favourite part of every day.","Somehow, you always make everything feel lighter."];
const careCheck=document.querySelector('.care-check'),messagePop=document.querySelector('.message-pop');
document.querySelector('.love-notification').addEventListener('click',()=>careCheck.classList.add('message-open'));
document.querySelectorAll('.care-answer').forEach(button=>button.addEventListener('click',()=>{
  const isFine=button.dataset.answer==='yes',reply=messagePop.querySelector('.care-reply');
  messagePop.querySelector('.care-actions').classList.add('answered');
  reply.classList.add('typing-now');
  setTimeout(()=>{
    reply.querySelector('h3').textContent=isFine?'I’m glad you are.':'I’m right here with you.';
    reply.classList.remove('typing-now');reply.classList.add('written');messagePop.classList.add('answered');
  },1100);
}));
document.querySelector('.reveal-gift').addEventListener('click',()=>careCheck.classList.add('giving'));
document.querySelector('.accept-roses').addEventListener('click',()=>{
  careCheck.classList.add('closed');
  setTimeout(()=>document.querySelector('.film-loader').classList.add('done'),1500);
});
const garden=document.querySelector('.garden');
const livingCanvas=document.createElement('canvas');livingCanvas.className='living-garden';livingCanvas.setAttribute('aria-label','Living tulips moving in the wind. Click a flower to discover its message.');livingCanvas.tabIndex=0;garden.appendChild(livingCanvas);
const ctx=livingCanvas.getContext('2d',{alpha:true,desynchronized:true}),tulipSprite=new Image();tulipSprite.src='assets/tulip-sprite-optimized.webp';let cw=0,ch=0,dpr=1,hovered=-1;
const livingFlowers=Array.from({length:19},(_,i)=>({x:.015+Math.random()*.97,base:.84+Math.random()*.16,height:.15+Math.random()*.25,phase:Math.random()*6.28,speed:.65+Math.random()*.55,rare:i===14,open:0,target:0})).sort((a,b)=>a.base-b.base);
function resizeLivingGarden(){const r=garden.getBoundingClientRect();dpr=1;cw=Math.round(r.width);ch=Math.round(r.height);livingCanvas.width=cw;livingCanvas.height=ch;livingCanvas.style.width=cw+'px';livingCanvas.style.height=ch+'px';ctx.setTransform(1,0,0,1,0,0)}
function leaf(x,y,side,size,bend){ctx.beginPath();ctx.moveTo(x,y);ctx.quadraticCurveTo(x+side*size*.9+ bend,y-size*.5,x+side*size,y-size*1.25);ctx.quadraticCurveTo(x+side*size*.12,y-size*.72,x,y);ctx.fillStyle='#527554cc';ctx.fill()}
function drawLivingFlower(f,time,index){const baseX=f.x*cw,baseY=f.base*ch,h=f.height*ch;const breeze=Math.sin(time*.0007*f.speed+f.phase)*.028+Math.sin(time*.00019+f.phase)*.018;const gust=Math.pow(Math.max(0,Math.sin(time*.00013)),5)*.035;const angle=breeze+gust,scale=1+f.open*.075,w=h*(2/3)*scale;f.hx=baseX+Math.sin(angle)*h*.82;f.hy=baseY-Math.cos(angle)*h*.86;
  if(tulipSprite.complete&&tulipSprite.naturalWidth){ctx.save();ctx.translate(baseX,baseY);ctx.rotate(angle);ctx.globalAlpha=f.rare?1:.91;ctx.drawImage(tulipSprite,-w/2,-h*scale,w,h*scale);ctx.restore()}f.open+=(f.target-f.open)*.1;
}
let gardenVisible=true,lastGardenFrame=0;function animateLivingGarden(time){requestAnimationFrame(animateLivingGarden);if(!gardenVisible||time-lastGardenFrame<33)return;lastGardenFrame=time;ctx.clearRect(0,0,cw,ch);livingFlowers.forEach((f,i)=>drawLivingFlower(f,time,i))}
function nearestFlower(e){const r=livingCanvas.getBoundingClientRect(),x=e.clientX-r.left,y=e.clientY-r.top;let best=-1,dist=55;livingFlowers.forEach((f,i)=>{const d=Math.hypot(x-f.hx,y-f.hy);if(d<dist){dist=d;best=i}});return best}
livingCanvas.addEventListener('pointermove',e=>{hovered=nearestFlower(e);livingCanvas.style.cursor=hovered<0?'default':'pointer';livingFlowers.forEach((f,i)=>f.target=i===hovered?1:f.target)});livingCanvas.addEventListener('pointerleave',()=>{hovered=-1;livingFlowers.forEach(f=>f.target=0)});livingCanvas.addEventListener('click',e=>{const i=nearestFlower(e);if(i<0)return;const f=livingFlowers[i];f.target=1;if(f.rare){openSecret();return}const b=document.querySelector('.message-bubble'),r=livingCanvas.getBoundingClientRect();b.textContent=messages[i%messages.length];b.style.left=`${Math.min(innerWidth-145,Math.max(145,r.left+f.hx))}px`;b.style.top=`${Math.max(20,r.top+f.hy-70)}px`;b.classList.add('show');clearTimeout(b.timer);b.timer=setTimeout(()=>b.classList.remove('show'),3200)});
new IntersectionObserver(([entry])=>{gardenVisible=entry.isIntersecting},{rootMargin:'100px'}).observe(garden);addEventListener('resize',resizeLivingGarden,{passive:true});resizeLivingGarden();requestAnimationFrame(animateLivingGarden);
for(let i=0;i<9;i++){const mote=document.createElement('i');mote.className='sun-mote';mote.style.cssText=`left:${Math.random()*100}%;top:${15+Math.random()*75}%;--mote-delay:${Math.random()*8}s;--mote-time:${7+Math.random()*7}s`;garden.appendChild(mote)}
document.querySelector('.enter').onclick=()=>document.querySelector('#garden').scrollIntoView({behavior:'smooth'});
const modal=document.querySelector('.secret-modal');function openSecret(){modal.classList.add('open');modal.setAttribute('aria-hidden','false')};function closeSecret(){modal.classList.remove('open');modal.setAttribute('aria-hidden','true')};document.querySelector('.modal-close').onclick=closeSecret;modal.onclick=e=>{if(e.target===modal)closeSecret()};
const observer=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting)e.target.classList.add('visible')}),{threshold:.15});document.querySelectorAll('.reveal').forEach(el=>observer.observe(el));
const grow=document.querySelector('.grow-flower'),seed=document.querySelector('.seed'),ring=document.querySelector('.ring-progress'),label=document.querySelector('.growth-label');let hold,started=0,progress=0,grown=false;const stages=['A conversation','A friendship','Something beautiful','Us 🌷'];
function begin(e){if(grown)return;e.preventDefault();started=performance.now();hold=requestAnimationFrame(tick)}function stop(){if(grown)return;cancelAnimationFrame(hold);progress=0;grow.style.transform='scaleY(0)';ring.style.strokeDashoffset=283;label.textContent='Press & hold'}function tick(now){progress=Math.min(1,(now-started)/3200);grow.style.transform=`scaleY(${progress})`;ring.style.strokeDashoffset=283*(1-progress);label.textContent=stages[Math.min(3,Math.floor(progress*4))];if(progress<1)hold=requestAnimationFrame(tick);else{grown=true;seed.style.opacity=0;label.textContent='Us 🌷'}}seed.addEventListener('pointerdown',begin);['pointerup','pointerleave','pointercancel'].forEach(x=>seed.addEventListener(x,stop));
function showToast(text){const t=document.querySelector('.toast');t.textContent=text;t.classList.add('show');clearTimeout(t.timer);t.timer=setTimeout(()=>t.classList.remove('show'),3000)}
addEventListener('scroll',()=>{const max=document.documentElement.scrollHeight-innerHeight;document.querySelector('.progress span').style.width=`${scrollY/max*100}%`},{passive:true});
let parallaxFrame=false;addEventListener('scroll',()=>{if(parallaxFrame)return;parallaxFrame=true;requestAnimationFrame(()=>{const y=Math.min(scrollY,innerHeight),film=document.querySelector('.garden-film');if(film)film.style.translate=`0 ${y*.12}px`;parallaxFrame=false})},{passive:true});
let audio,playing=false;document.querySelector('.sound-toggle').onclick=()=>{if(!audio){audio=new Audio('https://cdn.pixabay.com/download/audio/2022/03/15/audio_270f49b36c.mp3?filename=forest-with-small-river-birds-and-nature-field-recording-6735.mp3');audio.loop=true;audio.volume=.18}playing?audio.pause():audio.play().catch(()=>showToast('Tap once more to start the garden sounds'));playing=!playing;document.querySelector('.sound-toggle span').textContent=playing?'♫':'♪'};
