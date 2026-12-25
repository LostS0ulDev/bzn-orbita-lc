const $=s=>document.querySelector(s),all=s=>document.querySelectorAll(s),root=document.documentElement
let off=matchMedia('(prefers-reduced-motion: reduce)').matches
function pause(){
 root.classList.toggle('paused',off);root.classList.toggle('play',!off);
 $('#motion').title=off?'Ativar animações':'Pausar animações';$('#motion').setAttribute('aria-label',$('#motion').title);window.dispatchEvent(new Event('motionchange'))
}
pause();$('#motion').onclick=()=>{off=!off;pause()}
$('#menu').onclick=()=>{let v=$('.links').classList.toggle('open');$('#menu').setAttribute('aria-expanded',v);$('#menu').textContent=v?'×':'☰';$('#menu').setAttribute('aria-label',v?'Fechar menu':'Abrir menu')}
$('.links').onclick=()=>{if($('.links').classList.contains('open'))$('#menu').click()}
const io=new IntersectionObserver(entries=>entries.forEach(x=>{if(x.isIntersecting){x.target.classList.remove('wait');io.unobserve(x.target)}}),{rootMargin:'0px 0px 70px 0px'})
all('.reveal').forEach(x=>{if(!off)x.classList.add('wait');io.observe(x)})
$('.watch').onclick=()=>{$('dialog').showModal();$('video').currentTime=0;$('video').play().catch(()=>{})}
$('dialog').onclose=()=>$('video').pause()
$('dialog').onclick=e=>{if(e.target===$('dialog'))$('dialog').close()}
all('.step').forEach((el,i)=>el.onclick=()=>{
 all('.step').forEach(b=>{b.classList.toggle('active',b===el);b.setAttribute('aria-pressed',b===el)})
 $('#state').textContent=['Verificando instalação','Sincronizando os mods','Abrindo Lethal Company'][i];$('#stepno').textContent='0'+(i+1)
 $('.meter i').style.width=$('#percent').textContent=el.dataset.pct+'%'
})
$('#share').onclick=async()=>{let url=location.href.split('#')[0];try{await navigator.clipboard.writeText(url);$('#share span').textContent='Link copiado';setTimeout(()=>$('#share span').textContent='Copiar link',2400)}catch{prompt('Copie o link do site',url)}}
$('.hero').addEventListener('pointermove',e=>{if(!off&&e.pointerType=='mouse'){let x=e.clientX/innerWidth-.5,y=e.clientY/innerHeight-.5;$('.person').style.setProperty('--x',x*19+'px');$('.person').style.setProperty('--y',y*13+'px');window.orbitPoint=[x,y]}})
fetch('https://api.github.com/repos/LostS0ulDev/bzn-orbita-lc/releases/tags/launcher',{credentials:'omit',referrerPolicy:'no-referrer'}).then(r=>r.json()).then(r=>{
 const rank=s=>s.match(/\d+/g).reduce((v,n)=>v*1000+Number(n),0)
 const a=r.assets.filter(x=>/^BZN-\d+\.\d+\.\d+\.\d+\.exe$/.test(x.name)&&x.state==='uploaded'&&/^sha256:[a-f0-9]{64}$/.test(x.digest)).sort((a,b)=>rank(b.name)-rank(a.name))[0]
 if(!a||rank(a.name)<rank('4.2.0.0'))return
 all('.download').forEach(el=>el.href='https://github.com/LostS0ulDev/bzn-orbita-lc/releases/download/launcher/'+a.name)
 all('.ver').forEach(el=>el.textContent='V'+a.name.slice(4,-4).replace(/\.0$/,''))
 $('.size').textContent=(a.size/1e6).toFixed(2).replace('.',',')+' MB';$('#digest').textContent=a.digest.slice(7).toUpperCase()
}).catch(()=>{})
if(window.WebGL2RenderingContext)import('./space.js').catch(()=>root.classList.remove('webgl'))
