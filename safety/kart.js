(()=>{'use strict';
for(const [code,d] of Object.entries(window.jumpNewLocales))kartCopy[code]=d.kart;
const params=new URLSearchParams(location.search);
let language=params.get('lang');try{language=language||localStorage.getItem('jumpLang');}catch{}
if(!kartCopy[language])language='ko';
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function close(){
 let saved;try{saved=JSON.parse(sessionStorage.getItem('jumpSafetyReturn')||'null');}catch{}
 if(saved){try{const url=new URL(saved.url);const home=new URL('../',location.href);if(url.origin===home.origin&&url.pathname===home.pathname&&params.get('from')==='guide'&&history.length>1){history.back();return;}}catch{}}
 location.assign(new URL('../',location.href));
}
function render(){
 const c=kartCopy[language];document.documentElement.lang=language;document.title=c.name+' · JUMP';document.getElementById('language').value=language;document.getElementById('closeEducation').textContent='✕ '+c.close;
 const ids=['ready','drive','flags','emergency'];
 document.getElementById('content').innerHTML=`<section class="hero"><div class="tag">BEFORE YOU RACE</div><p class="activity-name">${esc(c.name)}</p><h1>${esc(c.title)}</h1><p>${esc(c.intro)}</p><img class="mascot" src="kart.png" alt="JUMP"><div class="pills">${c.cards.map(x=>`<span>${esc(x[0])}</span>`).join('')}</div></section><nav>${c.nav.map((s,i)=>`<a href="#${ids[i]}">${esc(s)}</a>`).join('')}</nav><section id="ready"><h2><small>01 / GET READY</small>${esc(c.ready)}</h2><div class="grid">${c.cards.map((x,i)=>`<article class="card"><div class="icon" aria-hidden="true">0${i+1}</div><div class="num">CHECK 0${i+1}</div><h3>${esc(x[0])}</h3><p>${esc(x[1])}</p></article>`).join('')}</div></section><section id="drive"><h2><small>02 / KART CONTROLS</small>${esc(c.controls)}</h2><div class="panel"><p>${esc(c.orientation)}</p><div class="pedals"><div class="pedal"><div class="pedal-shape" aria-hidden="true"></div>${esc(c.pedals[0])}<b>${esc(c.pedals[1])}</b></div><div class="pedal right"><div class="pedal-shape" aria-hidden="true"></div>${esc(c.pedals[2])}<b>${esc(c.pedals[3])}</b></div></div><div class="warning">${esc(c.warning)}</div></div><div class="panel" style="margin-top:14px"><h3>${esc(c.distance)}</h3><p>${esc(c.driving)}</p></div></section><section id="flags"><h2><small>03 / FLAG SIGNALS</small>${esc(c.flagsTitle)}</h2><p>${esc(c.flagHint)}</p><div class="flaglist">${c.flags.map((f,i)=>`<details><summary><span aria-hidden="true" class="flag ${i===4?'checkered':''}" style="--c:${['#20a76c','#f4ca36','#3b82e8','#e2584b','white'][i]}"></span><span><strong>${esc(f[0])}</strong><br>${esc(f[1])}</span></summary><p class="flagtext">${esc(f[2])}</p></details>`).join('')}</div></section><section class="emergency" id="emergency"><h2>${esc(c.emergency)}</h2><div class="steps">${c.steps.map(s=>`<span>${esc(s)}</span>`).join(' → ')}</div><p>${esc(c.emergencyText)}</p></section><label class="checkline"><input type="checkbox" id="confirm"><span>${esc(c.confirm)}</span></label><button class="finish" id="finish" disabled>${esc(c.done)}</button><footer>${esc(c.review)}<br>${esc(c.footer)} <a href="tel:029792008">02-979-2008</a></footer>`;
 document.querySelectorAll('nav a').forEach(a=>a.onclick=e=>{e.preventDefault();document.querySelector(a.getAttribute('href')).scrollIntoView({behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'instant':'smooth'});});
 document.getElementById('confirm').onchange=e=>document.getElementById('finish').disabled=!e.target.checked;
 document.getElementById('finish').onclick=close;
}
document.getElementById('closeEducation').onclick=close;
document.getElementById('language').onchange=e=>{language=e.target.value;try{localStorage.setItem('jumpLang',language);}catch{}const url=new URL(location.href);url.searchParams.set('lang',language);history.replaceState(history.state,'',url);render();};
document.addEventListener('keydown',e=>{if(e.key==='Escape')close();});render();
})();
