(function(){
var acc=document.body.getAttribute('data-accent')||'242,107,29';
document.documentElement.style.setProperty('--acc-a','rgba('+acc+',.55)');
var A={'242,107,29':['#F26B1D','#C94F0C'],'124,58,237':['#7C3AED','#5B21B6'],'16,185,129':['#059669','#065F46']}[acc]||['rgb('+acc+')','rgb('+acc+')'];
document.documentElement.style.setProperty('--acc',A[0]);document.documentElement.style.setProperty('--acc-deep',A[1]);
/* classifica botões: cheio ou contorno */
document.querySelectorAll('a[style*="border-radius:999px"]').forEach(function(b){var st=b.getAttribute('style');if(/background:#(F26B1D|7C3AED|059669)/i.test(st))b.classList.add('btn-solid');else b.classList.add('btn-line')});
/* vídeos abrem dentro da página */
var m=document.createElement('div');m.className='vmodal';m.innerHTML='<div class="vwrap"><button class="vclose" aria-label="Fechar vídeo">×</button><div class="vbox"></div></div>';document.body.appendChild(m);
var box=m.querySelector('.vbox');var fb=document.createElement('a');fb.className='vfall';fb.target='_blank';fb.rel='noopener';fb.textContent='O vídeo não carregou? Assistir no YouTube';m.querySelector('.vwrap').appendChild(fb);
function closeV(){m.classList.remove('open');setTimeout(function(){box.innerHTML=''},300);document.body.style.overflow=''}
m.addEventListener('click',function(e){if(e.target===m||e.target.classList.contains('vclose'))closeV()});
addEventListener('keydown',function(e){if(e.key==='Escape'&&m.classList.contains('open'))closeV()});
document.querySelectorAll('a[href*="youtube.com/watch?v=NONE"],a[href*="youtube.com/watch"]').forEach(function(a){
var id=(a.href.match(/youtu\.be\/([\w-]{6,})/)||a.href.match(/[?&]v=([\w-]{6,})/)||[])[1];if(!id)return;
var th=a.querySelector('[data-picture-slot]');if(th&&!th.querySelector('img')){th.style.backgroundImage='url(https://i.ytimg.com/vi/'+id+'/hqdefault.jpg)';th.style.backgroundSize='cover';th.style.backgroundPosition='center';th.style.color='transparent';th.style.outline='none'}
a.addEventListener('click',function(e){e.preventDefault();var o=location.protocol.indexOf('http')===0?'&origin='+encodeURIComponent(location.origin):'';
box.innerHTML='<iframe src="https://www.youtube.com/embed/'+id+'?autoplay=1&playsinline=1&rel=0'+o+'" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share; fullscreen" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen title="Depoimento em vídeo"></iframe>';
fb.href='https://www.youtube.com/watch?v='+id;m.classList.add('open');document.body.style.overflow='hidden'})});
var reduce=matchMedia('(prefers-reduced-motion:reduce)').matches;
/* nav fixa com blur ao rolar */
var nav=document.querySelector('nav');
if(nav){var nh=nav.offsetHeight;var hs=nav.parentElement;hs.style.paddingTop=(parseFloat(getComputedStyle(hs).paddingTop)+nh)+'px';nav.style.cssText+=';position:fixed;top:16px;left:50%;transform:translateX(-50%);width:calc(100% - 48px);z-index:50;backdrop-filter:blur(14px);background:rgba(20,18,30,.55)';
addEventListener('scroll',function(){nav.classList.toggle('scrolled',scrollY>60)},{passive:true});}
/* menu hambúrguer mobile */
if(nav){var links=nav.querySelector('div');var cta=[].slice.call(nav.querySelectorAll(':scope > a')).pop();
var bt=document.createElement('button');bt.className='mburger';bt.setAttribute('aria-label','Abrir menu');bt.setAttribute('aria-expanded','false');bt.innerHTML='<span></span><span></span>';nav.appendChild(bt);
var mm=document.createElement('div');mm.className='mmenu';var html='<div class="ml">';
var src=links?links.querySelectorAll('a'):[];
if(!src.length){src=[].slice.call(document.querySelectorAll('section')).filter(function(s){return s.querySelector('h2')}).slice(0,6).map(function(s,i){if(!s.id)s.id='sec'+i;var e=s.querySelector('span.mono'),t=(e?e.textContent:s.querySelector('h2').textContent).replace(/[●?]/g,'').trim().toLowerCase();t=t.charAt(0).toUpperCase()+t.slice(1);return {getAttribute:function(){return '#'+s.id},textContent:t}})}
html='<div class="ml">';[].forEach.call(src,function(a,i){var h=a.getAttribute?a.getAttribute('href'):a.href;html+='<a href="'+h+'" style="transition-delay:'+(.18+i*.07)+'s"><small>0'+(i+1)+'</small>'+a.textContent+'</a>'});
html+='</div><div class="mfoot">'+(cta&&cta!==nav.firstElementChild?'<a class="mcta" href="'+cta.getAttribute('href')+'">'+cta.textContent+'</a>':'')+'<p>Técnicas para Concursos · Prof. João Batista</p></div>';
mm.innerHTML=html;document.body.appendChild(mm);
function tog(o){document.body.classList.toggle('menu-open',o);bt.setAttribute('aria-expanded',o?'true':'false');bt.setAttribute('aria-label',o?'Fechar menu':'Abrir menu')}
bt.addEventListener('click',function(){tog(!document.body.classList.contains('menu-open'))});
mm.addEventListener('click',function(e){if(e.target.closest('a'))tog(false)});
addEventListener('keydown',function(e){if(e.key==='Escape')tog(false)});}
/* reveal: títulos, textos e cards */
var sel='section h1,section h2,section h3,section p,section .mono,section [data-picture-slot],section a[style*="border-radius:999px"],section details,section > div > div > div,section > div > div > a';
var els=[].slice.call(document.querySelectorAll(sel)).filter(function(e){return !e.closest('nav')&&!e.parentElement.closest('[data-reveal]')});
els.forEach(function(e,i){e.setAttribute('data-reveal','');e.style.transitionDelay=((i%4)*70)+'ms'});
var io=new IntersectionObserver(function(es){es.forEach(function(x){if(x.isIntersecting){x.target.classList.add('in');io.unobserve(x.target)}})},{threshold:.1,rootMargin:'0px 0px -40px 0px'});
els.forEach(function(e){io.observe(e)});
/* cards com efeito de elevação */
document.querySelectorAll('div[style*="border-radius:18px"],a[href*="youtu"]').forEach(function(c){c.classList.add('lift')});
/* botão de play pulsando */
document.querySelectorAll('.ytcard div[style*="border-radius:50%"]').forEach(function(p){p.classList.add('play-pulse')});
/* faixa de bancas em movimento */
document.querySelectorAll('[data-marquee]').forEach(function(t){t.innerHTML+=t.innerHTML;t.classList.add('mq-track');var w=document.createElement('div');w.className='mq';t.parentNode.insertBefore(w,t);w.appendChild(t)});
/* fundo animado do topo: pontos conectados */
var hero=document.querySelector('section');if(!hero)return;
hero.classList.add('hero-host');var c=document.createElement('canvas');c.className='hero-fx';hero.insertBefore(c,hero.firstChild);
var x=c.getContext('2d'),w,h,p=[],dpr=Math.min(devicePixelRatio||1,2),mx=-999,my=-999;
function rs(){w=hero.offsetWidth;h=hero.offsetHeight;c.width=w*dpr;c.height=h*dpr;x.setTransform(dpr,0,0,dpr,0,0);
p=Array.from({length:Math.min(120,Math.round(w*h/15000))},function(){return{x:Math.random()*w,y:Math.random()*h,vx:(Math.random()-.5)*.35,vy:(Math.random()-.5)*.35}})}
rs();addEventListener('resize',rs);
hero.addEventListener('mousemove',function(e){var r=hero.getBoundingClientRect();mx=e.clientX-r.left;my=e.clientY-r.top});
hero.addEventListener('mouseleave',function(){mx=my=-999});
(function f(){x.clearRect(0,0,w,h);
for(var i=0;i<p.length;i++){var a=p[i];a.x+=a.vx;a.y+=a.vy;if(a.x<0||a.x>w)a.vx*=-1;if(a.y<0||a.y>h)a.vy*=-1;
var dm=(a.x-mx)*(a.x-mx)+(a.y-my)*(a.y-my);if(dm<16000){a.x+=(a.x-mx)*.01;a.y+=(a.y-my)*.01}
x.fillStyle='rgba(255,255,255,.4)';x.fillRect(a.x,a.y,1.7,1.7)}
for(var i=0;i<p.length;i++)for(var j=i+1;j<p.length;j++){var dx=p[i].x-p[j].x,dy=p[i].y-p[j].y,d=dx*dx+dy*dy;
if(d<13000){x.strokeStyle='rgba('+acc+','+(.22*(1-d/13000))+')';x.beginPath();x.moveTo(p[i].x,p[i].y);x.lineTo(p[j].x,p[j].y);x.stroke()}}
if(!reduce)requestAnimationFrame(f)})();
})();
