(()=>{"use strict";
const root=document.documentElement,zh=document.getElementById('zhBtn'),en=document.getElementById('enBtn');let motionUpdate=()=>{};
function setLang(lang){root.lang=lang;zh.setAttribute('aria-pressed',String(lang!=='en'));en.setAttribute('aria-pressed',String(lang==='en'));try{localStorage.setItem('pw-language',lang)}catch(e){}motionUpdate();const search=document.getElementById('archiveSearch');if(search)search.placeholder=lang==='en'?'Search archive':'检索 / Search';}
let saved;try{saved=localStorage.getItem('pw-language')}catch(e){}setLang(saved==='en'?'en':'zh-CN');zh.addEventListener('click',()=>setLang('zh-CN'));en.addEventListener('click',()=>setLang('en'));document.getElementById('year').textContent=new Date().getFullYear();
const canvas=document.querySelector('#wave'),button=document.querySelector('#motion');
if(canvas&&button){const ctx=canvas.getContext('2d');if(ctx){const pref=matchMedia('(prefers-reduced-motion: reduce)');let stopped=pref.matches,visible=true,frame=0,phase=0,last=performance.now();
function motionLabel(){button.setAttribute('aria-pressed',String(stopped));button.textContent=root.lang==='en'?(stopped?'▷ Motion':'Ⅱ Pause'):(stopped?'▷ 开启动画':'Ⅱ 暂停动态')}
motionUpdate=motionLabel;
function bell(x,c,w){return Math.exp(-(((x-c)/w)**2))}function drift(t){return Math.sin(t*.42)*.065+Math.sin(t*.19)*.044}
function spectralField(t){
 const width=canvas.clientWidth,height=canvas.clientHeight,ratio=Math.min(devicePixelRatio,2);
 if(canvas.width!==Math.round(width*ratio)||canvas.height!==Math.round(height*ratio)){canvas.width=Math.round(width*ratio);canvas.height=Math.round(height*ratio)}
 ctx.setTransform(ratio,0,0,ratio,0,0);ctx.clearRect(0,0,width,height);const mid=height*.52;const env=u=>.045+.46*bell(u,.25+drift(t),.09)+.78*bell(u,.52-drift(t)*.6,.12)+.32*bell(u,.79+drift(t)*.4,.07);
 const hue=['#96d0c6','#82b9b6','#7a929e','#cdb293'];
 for(let i=0;i<Math.ceil(width/3.4);i++){const x=i*3.4,u=x/width,energy=env(u),f=(Math.sin(u*193+t*1.1)+Math.sin(u*423-t*.9)*.6+Math.sin(u*71+t*.28)*.8+2.4)/4.8;
 const amp=height*.36*energy*Math.pow(Math.max(0,f),1.2);const asym=.75+.24*Math.sin(u*31+t*.35);
 ctx.strokeStyle='rgba(116,169,170,'+(0.035+energy*.20)+')';ctx.lineWidth=.65;ctx.beginPath();ctx.moveTo(x,mid-amp*asym);ctx.lineTo(x,mid+amp*(1.3-asym*.3));ctx.stroke();
 if(i%6===0&&energy>.24){ctx.fillStyle='rgba(204,183,150,'+(.07+energy*.12)+')';ctx.fillRect(x,mid-amp-4,1,1)}
 }
 for(let k=0;k<5;k++){ctx.beginPath();for(let x=0;x<=width;x+=1.5){const u=x/width,a=height*.19*env(u),v=Math.sin(u*46+k*.77+t*.38)*.64+Math.sin(u*112+k*1.3-t*.33)*.32+Math.sin(u*245+t*.77+k*1.2)*.13;const y=mid+a*v+k*1.6-3;x===0?ctx.moveTo(x,y):ctx.lineTo(x,y)}ctx.strokeStyle=k===0?'rgba(173,226,215,.8)':k===4?'rgba(210,181,145,.18)':'rgba(119,160,170,.23)';ctx.lineWidth=k===0?1.15:.6;ctx.stroke()}
 ctx.strokeStyle='rgba(167,198,191,.09)';ctx.beginPath();ctx.moveTo(0,mid);ctx.lineTo(width,mid);ctx.stroke();
}
function draw(now){if(!canvas.clientWidth||!canvas.clientHeight)return;if(!stopped&&visible)phase+=Math.min(.05,Math.max(0,(now-last)/1000));last=now;spectralField(phase);if(!stopped&&visible)frame=requestAnimationFrame(draw)}
function update(){motionLabel();cancelAnimationFrame(frame);last=performance.now();draw(last)}

button.addEventListener('click',()=>{stopped=!stopped;update()});if('IntersectionObserver' in window)new IntersectionObserver(e=>{visible=e[0].isIntersecting;cancelAnimationFrame(frame);last=performance.now();if(visible)draw(last)}).observe(canvas);if(pref.addEventListener)pref.addEventListener('change',()=>{stopped=pref.matches;update()});else if(pref.addListener)pref.addListener(()=>{stopped=pref.matches;update()});window.addEventListener('resize',()=>{cancelAnimationFrame(frame);draw(performance.now())});update();}else button.hidden=true}
const search=document.querySelector('#archiveSearch'),rows=[...document.querySelectorAll('.record')],buttons=[...document.querySelectorAll('.filter')];if(search){let category='all';function apply(){let q=search.value.trim().toLowerCase(),n=0;for(const row of rows){row.hidden=!(category==='all'||row.dataset.category===category)||!!(q&&!row.dataset.search.includes(q));if(!row.hidden)n++}document.querySelector('#recordCount').textContent=n+' / '+rows.length}function choose(cat){category=cat;buttons.forEach(b=>{b.classList.toggle('active',b.dataset.cat===cat);b.setAttribute('aria-pressed',String(b.dataset.cat===cat))});apply()}buttons.forEach(b=>b.addEventListener('click',()=>choose(b.dataset.cat)));search.addEventListener('input',apply);function routeArchive(){let hash=location.hash.slice(1);const aliases={creation:'performance',conference:'research',installation:'installation',lectures:'education'};if(aliases[hash]){search.value='';choose(aliases[hash]);document.querySelector('.filterbar').scrollIntoView({block:'start'});return}if(hash==='gallery'){choose('all');document.querySelector('.filterbar').scrollIntoView();return}const target=document.getElementById(hash);if(target&&target.classList.contains('record')){search.value='';choose('all');target.querySelector('details').open=true;target.scrollIntoView({block:'start'})}}apply();routeArchive();window.addEventListener('hashchange',routeArchive);}
if(document.getElementById('top')){const aliases={building:'research',shcdyna:'lab',imsspiece:'lab',archive:'works','about-page':'profile'};function oldHash(){let id=aliases[location.hash.slice(1)];if(id)document.getElementById(id)?.scrollIntoView({block:'start'})}oldHash();window.addEventListener('hashchange',oldHash)}
})();