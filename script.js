/* ===== APNI BAATEIN YAHAN BADLO ===== */
const C={name:"Noor",me:"Hamza",phone:"923205421126",
letter:"Noor, tum meri zindagi ki woh roshni ho jo andhere din ko bhi khoobsurat bana deti hai. Tum meri sab kuch ho. Naye saal mein meri pehli dua sirf tumhari khushi hai.",
phool:[["🌹","Tumhari muskurahat meri favourite cheez hai."],["🌸","Tumse baat karke sukoon milta hai."],["🌷","Tumhara dil bohat pyara hai."],["🌻","Tum meri zindagi mein roshni laati ho."],["🪷","Tumhari chhoti chhoti baatein yaad rehti hain."],["💐","Tum jaisi ho, mere liye best ho."]],
vaade:["Har mushkil mein tumhare saath khara rahunga.","Tumhari baat dil se sununga.","Tumhe hansane ki koshish kabhi nahi chhorunga."],
last:"Apna bohat khayal rakhna. 🤍"};
/* ==================================== */
const cv=document.getElementById('c'),g=cv.getContext('2d'),m=document.getElementById('m');
let W,H,mode='',ps=[],fw=[],timers=[],ac,song,n=0;
function size(){W=cv.width=innerWidth;H=cv.height=innerHeight;shape(mode)}
/* zarre: text ya dil ki shakal banate hain */
function shape(s){
 mode=s;const o=document.createElement('canvas');o.width=W;o.height=H;const x=o.getContext('2d');let pts=[];
 if(s==='heart'){for(let i=0;i<700;i++){const t=Math.random()*6.283,k=Math.min(W,H*.5)/45*(.75+Math.random()*.25);pts.push([W/2+16*Math.sin(t)**3*k,H*.19-(13*Math.cos(t)-5*Math.cos(2*t)-2*Math.cos(3*t)-Math.cos(4*t))*k])}}
 else if(s){const L=s.split('|'),f=Math.min(W/(Math.max(...L.map(l=>l.length))*.68),H*.13);x.font=`bold ${f}px sans-serif`;x.textAlign='center';L.forEach((l,i)=>x.fillText(l,W/2,H*.16+i*f));
  const d=x.getImageData(0,0,W,H).data;for(let y=0;y<H;y+=4)for(let X=0;X<W;X+=4)if(d[(y*W+X)*4+3]>128)pts.push([X,y])}
 pts.sort(()=>Math.random()-.5);
 const total=Math.max(pts.length,160);
 ps=Array.from({length:total},(_,i)=>{const p=ps[i]||{x:Math.random()*W,y:Math.random()*H,r:Math.random()*1.6+.6};const q=pts[i];p.tx=q?q[0]:Math.random()*W;p.ty=q?q[1]:Math.random()*H;p.on=!!q;return p})
}
function draw(t){
 g.clearRect(0,0,W,H);
 ps.forEach((p,i)=>{p.x+=(p.tx-p.x)*.05;p.y+=(p.ty-p.y)*.05;g.globalAlpha=p.on?1:.3+.3*Math.sin(t/500+i);g.fillStyle=i%3?'#ffd9a0':'#ff8fb1';g.beginPath();g.arc(p.x+Math.sin(t/400+i),p.y,p.r,0,7);g.fill()});
 fw=fw.filter(f=>f.l>0);for(const f of fw){f.x+=f.vx;f.y+=f.vy;f.vy+=.04;f.l-=.012;g.globalAlpha=Math.max(f.l,0);g.fillStyle=f.c;g.fillRect(f.x,f.y,3,3)}
 requestAnimationFrame(draw)
}
function boom(){const x=Math.random()*W,y=Math.random()*H*.5,c=`hsl(${Math.random()*360},100%,72%)`;for(let i=0;i<60;i++){const a=Math.random()*7,v=Math.random()*4;fw.push({x,y,c,l:1,vx:Math.cos(a)*v,vy:Math.sin(a)*v})}}
function play(){if(song)return;ac=new AudioContext();const N=[392,494,587,784,587,494,440,523,659,880,659,523];
 song=setInterval(()=>{const o=ac.createOscillator(),v=ac.createGain(),t=ac.currentTime;o.type='triangle';o.frequency.value=N[n++%12];v.gain.setValueAtTime(.07,t);v.gain.exponentialRampToValueAtTime(.001,t+1.8);o.connect(v).connect(ac.destination);o.start();o.stop(t+1.8)},450)}
function add(tag,txt,cls){const e=document.createElement(tag);e.textContent=txt||'';if(cls)e.className=cls;m.append(e);return e}
function btn(t,f){const b=add('button',t);b.onclick=f;return b}
function every(f,ms){timers.push(setInterval(f,ms))}
function go(i){timers.forEach(clearInterval);timers=[];m.innerHTML='';scrollTo(0,0);pages[i](()=>go(i+1))}
function type(e,s){let i=0;every(()=>{e.textContent=s.slice(0,++i)},40)}
const pages=[
next=>{shape('heart');add('h1','Sirf tumhare liye');add('p','Dil ko roshan karne ke liye button daba kar rakho');
 const b=add('button','🤍 Daba kar rakho'),bar=add('div');bar.id='bar';const i=bar.appendChild(document.createElement('i'));let v=0,h;
 const up=()=>clearInterval(h);
 b.onpointerdown=()=>{play();up();h=setInterval(()=>{i.style.width=(v+=2)+'%';if(v>=100){up();next()}},40);timers.push(h)};
 b.onpointerup=b.onpointerleave=b.onpointercancel=up;b.onclick=e=>{if(!e.detail){play();next()}};b.oncontextmenu=e=>e.preventDefault()},
next=>{shape(C.name.toUpperCase());add('h1','Meri roshni');type(add('div','','card'),C.letter);
 btn('🔊 Meri awaz suno',()=>{new Audio('voice.mp3').play().catch(()=>{add('p','Awaz abhi add nahi hui')})});btn('Aage ➜',next)},
next=>{shape('');add('h1','Tumhara bagh');add('p','Har phool ko chhoo kar dekho');const gr=add('div','','grid'),out=add('div','','card');let seen=new Set,b;
 C.phool.forEach(([f,t],i)=>{const k=document.createElement('button');k.textContent='🌱';k.setAttribute('aria-label','Phool '+(i+1));k.onclick=()=>{k.textContent=f;k.className='on';out.textContent=t;seen.add(i);if(seen.size===C.phool.length)b.hidden=false};gr.append(k)});
 b=btn('Aage ➜',next);b.hidden=true},
next=>{shape('heart');add('h1','Mere vaade');const out=add('div','Tohfa kholo','card');let i=0;
 const b=btn('🎁 Kholo',()=>{if(i<C.vaade.length){out.textContent=C.vaade[i++];boom();if(i===C.vaade.length)b.textContent='Aage ➜';else b.textContent='🎁 Agla vaada'}else next()})},
next=>{let k=3;shape('3');every(()=>{if(--k)shape(String(k));else next()},1100)},
next=>{shape('HAPPY|NEW YEAR|2027');add('h1',C.name+' 🤍');add('div','Yeh saal tumhare liye khushiyon, sukoon aur kamyabi se bhara ho.','card');boom();every(boom,600);btn('Ek aakhri baat ➜',next)},
next=>{shape('heart');add('h1',C.last);add('div','Hamesha tumhara, '+C.me,'card');
 btn('💌 Hamza ko jawab do',()=>open('https://wa.me/'+C.phone+'?text='+encodeURIComponent('Hamza, maine tumhara surprise dekh liya 🤍 '),'_blank'));btn('↻ Dobara dekho',()=>go(0))}
];
onresize=()=>{if(innerWidth!==W)size()};size();go(0);requestAnimationFrame(draw);
