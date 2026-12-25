const $=s=>document.querySelector(s),all=s=>document.querySelectorAll(s),root=document.documentElement
$('#menu').onclick=()=>{let v=$('.links').classList.toggle('open');$('#menu').setAttribute('aria-expanded',v);$('#menu').textContent=v?'×':'☰';$('#menu').setAttribute('aria-label',v?'Fechar menu':'Abrir menu')}
$('.links').onclick=()=>{if($('.links').classList.contains('open'))$('#menu').click()}
const io=new IntersectionObserver(entries=>entries.forEach(x=>{if(x.isIntersecting){x.target.classList.remove('wait');io.unobserve(x.target)}}),{rootMargin:'0px 0px 70px 0px'})
all('.reveal').forEach(x=>{x.classList.add('wait');io.observe(x)})
all('.step').forEach((el,i)=>el.onclick=()=>{
 all('.step').forEach(b=>{b.classList.toggle('active',b===el);b.setAttribute('aria-pressed',b===el)})
 $('.diagram').dataset.step=i;$('#state').textContent=['Verificando instalação','Sincronizando os mods','Abrindo Lethal Company'][i];$('#stepno').textContent='0'+(i+1)
 $('.meter i').style.width=$('#percent').textContent=el.dataset.pct+'%'
})
$('#share').onclick=async()=>{let url=location.href.split('#')[0];try{await navigator.clipboard.writeText(url);$('#share span').textContent='Link copiado';setTimeout(()=>$('#share span').textContent='Copiar link',2400)}catch{prompt('Copie o link do site',url)}}
$('.hero').addEventListener('pointermove',e=>{if(e.pointerType=='mouse'){let x=e.clientX/innerWidth-.5,y=e.clientY/innerHeight-.5;$('.person').style.setProperty('--x',x*19+'px');$('.person').style.setProperty('--y',y*13+'px');window.orbitPoint=[x,y]}})
fetch('https://api.github.com/repos/LostS0ulDev/bzn-orbita-lc/releases/tags/launcher',{credentials:'omit',referrerPolicy:'no-referrer'}).then(r=>r.json()).then(r=>{
 const rank=s=>s.match(/\d+/g).reduce((v,n)=>v*1000+Number(n),0)
 const a=r.assets.filter(x=>/^BZN-\d+\.\d+\.\d+\.\d+\.exe$/.test(x.name)&&x.state==='uploaded'&&/^sha256:[a-f0-9]{64}$/.test(x.digest)).sort((a,b)=>rank(b.name)-rank(a.name))[0]
 if(!a||rank(a.name)<rank('4.2.0.0'))return
 all('.download').forEach(el=>el.href='https://github.com/LostS0ulDev/bzn-orbita-lc/releases/download/launcher/'+a.name)
 all('.ver').forEach(el=>el.textContent='V'+a.name.slice(4,-4).replace(/\.0$/,''))
 $('.size').textContent=(a.size/1e6).toFixed(2).replace('.',',')+' MB';$('#digest').textContent=a.digest.slice(7).toUpperCase()
}).catch(()=>{})
if(window.WebGL2RenderingContext)import('./space.js').catch(()=>root.classList.remove('webgl'))

const clip=$('video'), film=$('.film'),frame=$('#showcase'),bar=$('.rail div'),time=$('.clock')
let inView=false, timer=0
const stamp=t=>'00:'+String(Math.floor(t||0)).padStart(2,'0')
function track(){
 if(!inView||document.hidden)return
 bar.style.transform='scaleX('+(clip.currentTime/clip.duration||0)+')'
 const txt=stamp(clip.currentTime);if(time.textContent!==txt)time.textContent=txt
 timer=requestAnimationFrame(track)
}
function play(){
 cancelAnimationFrame(timer)
 if(inView&&!document.hidden){clip.muted=true;clip.play().catch(()=>{});track()}
 else clip.pause()
}
new IntersectionObserver(([e])=>{inView=e.isIntersecting;play()},{threshold:0}).observe(clip)
document.addEventListener('visibilitychange',play)
for(const ev of ['pointerdown','touchstart','keydown'])document.addEventListener(ev,()=>{if(inView&&clip.paused)play()},{passive:true})
$('.expand').onclick=async()=>{
 try{
 if(document.fullscreenElement)await document.exitFullscreen()
 else if(film.requestFullscreen)await film.requestFullscreen()
 else if(clip.webkitEnterFullscreen)clip.webkitEnterFullscreen()
 else film.classList.toggle('large')
 }catch{film.classList.toggle('large')}
}
document.addEventListener('fullscreenchange',()=>{$('.expand').setAttribute('aria-label',document.fullscreenElement?'Sair da tela cheia':'Ampliar abertura');play()})
document.addEventListener('keydown',e=>{if(e.key==='Escape')film.classList.remove('large')})
const clamp=n=>Math.max(0,Math.min(1,n))
let ticking=false
const meter=$('.scrollmeter'),art=$('.art'),subject=$('.person img')
function position(){
 ticking=false
 const y=window.scrollY,h=innerHeight,box=frame.getBoundingClientRect()
 meter.style.transform='scaleX('+clamp(y/(document.documentElement.scrollHeight-h))+')'
 if(box.top<h+80&&box.bottom>-50){
  let value=clamp((h-box.top)/(h*.83))
  frame.style.setProperty('--entry',value.toFixed(3))
  frame.style.setProperty('--glide',(box.top*.1).toFixed(1)+'px')
 }
 if(y<h*1.6){art.style.translate='0 '+y*.13+'px';subject.style.translate='0 '+y*.065+'px'}
}
function queue(){if(!ticking){ticking=true;requestAnimationFrame(position)}}
addEventListener('scroll',queue,{passive:true});addEventListener('resize',queue);position()
const title=$('h1')
title.setAttribute('aria-label','Órbita')
title.innerHTML=[...'ÓRBITA.'].map((c,i)=>'<i aria-hidden="true" style="--num:'+i+'">'+c+'</i>').join('')
for(const el of all('.buttons a,.buttons button,.outline')){
 el.addEventListener('pointermove',e=>{
 if(e.pointerType!=='mouse')return
 const r=el.getBoundingClientRect()
 el.style.translate=((e.clientX-r.left-r.width/2)*.075)+'px '+((e.clientY-r.top-r.height/2)*.14)+'px'
 })
 el.addEventListener('pointerleave',()=>el.style.translate='')
}
for(const d of all('details'))d.addEventListener('toggle',()=>{if(d.open)d.querySelector('p').animate([{opacity:0,transform:'translateY(-6px)'},{opacity:1,transform:'none'}],{duration:330,easing:'ease-out'})})
