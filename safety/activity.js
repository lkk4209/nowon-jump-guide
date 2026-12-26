for(const [code,d] of Object.entries(window.jumpNewLocales)){
 activityUI[code]=d.activityUI;ruleTranslations[code]=d.rules;facilityNames[code]=d.names;safetyLabels[code]={intro:d.safety.intro,stop:d.safety.stop,close:d.safety.close};skyHarness[code]=d.safety.harness;skyRules[code]=d.skyRules;skyCourse[code]=d.skyCourse;
}

const key=document.body.dataset.activity,params=new URLSearchParams(location.search);
let language=params.get('lang');try{language=language||localStorage.getItem('jumpLang');}catch{}if(!activityUI[language])language='ko';
const indices={sky:[0,1,2,3],net:[0,1,2,3],arena:[4,5,0,3],interactive:[4,0,6,7],super:[8,0,1,9],jump:[10,11,0,1],valoClimb:[12,13,14,15]};
const focusIndex={sky:0,net:0,arena:5,interactive:6,super:8,jump:11,valoClimb:13};
function closeEducation(){let saved;try{saved=JSON.parse(sessionStorage.getItem('jumpSafetyReturn')||'null');}catch{}const home=new URL('../',location.href);if(saved&&params.get('from')==='guide'&&history.length>1){try{const u=new URL(saved.url);if(u.origin===home.origin&&u.pathname===home.pathname){history.back();return;}}catch{}}location.assign(home);}
function render(){
 const u=activityUI[language],s=safetyLabels[language],a=JSON.parse(JSON.stringify(activities[key]));
 a.photo=facilityPhotos[key];
 if(language!=='ko'){a.name=facilityNames[language][key];a.title=a.name+'<br><span>'+u[0]+'</span>';a.intro=s.intro;a.focus=ruleTranslations[language][focusIndex[key]];a.rules=indices[key].map((idx,i)=>[u[0]+' '+(i+1),ruleTranslations[language][idx],a.rules[i][2]]);}
 if(key==='sky'){a.intro=skyHarness[language];a.focus=skyRules[language][0];a.rules=skyRules[language].map((text,i)=>[language==='ko'?activities.sky.rules[i][0]:u[0]+' '+(i+1),text,activities.sky.rules[i][2]]);}
 document.documentElement.lang=language;document.title=a.name+' · JUMP';
 const brand='<div class="brand"><img src="logo.png" alt="JUMP"><span>JUMP</span></div>';
 const languageMenu='<select id="language" aria-label="Language">'+Object.entries({ko:'한국어',en:'English',ja:'日本語',zh:'简体中文','zh-Hant':'繁體中文',vi:'Tiếng Việt',th:'ไทย',id:'Bahasa Indonesia',mn:'Монгол',es:'Español',pt:'Português',it:'Italiano',fr:'Français',ar:'العربية',ru:'Русский',fil:'Filipino'}).map(([code,label])=>'<option value="'+code+'" '+(code===language?'selected':'')+'>'+label+'</option>').join('')+'</select>';
 const footer='<footer>NOWON JUMP · <a href="tel:029792008">02-979-2008</a><br>'+u[10]+'</footer>';


 document.querySelector('#app').innerHTML=`<header>${brand}<div class="header-actions">${languageMenu}<button class="close" id="closePreview">✕ ${s.close}</button></div></header><main class="wrap"><section class="hero ${key==='sky'?'':'hero-no-photo'}"><div class="hero-copy"><div class="eyebrow">${a.en} / SAFETY GUIDE</div><p class="activity">${a.name}</p><h1>${a.title}</h1><p>${a.intro}</p><span class="tag">${u[10]}</span></div>${key==='sky'?`<img class="photo" src="${a.photo}" alt="${a.name}">`:''}</section><nav class="nav" aria-label="${u[0]}"><a href="#rules">${u[0]}</a><a href="#help">${u[1]}</a><a href="#check">${u[2]}</a></nav><div class="focus"><div class="focus-icon">${icon(a.icon)}</div><div><small>REMEMBER THIS</small><p>${a.focus}</p></div></div><section id="rules"><h2><small>01 / SAFETY RULES</small>${u[3]}</h2><div class="rules">${a.rules.map((r,i)=>`<article class="rule"><div class="rule-top"><span class="number">${i+1}</span>${icon(r[2])}</div><h3>${r[0]}</h3><p>${r[1]}</p></article>`).join('')}</div></section><section class="help" id="help"><h2>${u[4]}</h2><p>${s.stop}</p><div class="help-steps"><span>${u[5]}</span><span>${u[6]}</span><span>${u[7]}</span></div></section><section id="check"><label class="confirm"><input type="checkbox" id="confirm"><span>${u[8]}</span></label><button class="done" id="done" disabled>${u[9]}</button><p id="status" role="status"></p></section><nav class="switcher" aria-label="JUMP">${Object.entries(activities).map(([k,a])=>`<a href="${k}.html?lang=${language}" ${k===key?'aria-current="page"':''}>${facilityNames[language][k]}</a>`).join('')}</nav>${footer}</main>`;
 document.querySelector('#confirm').onchange=e=>{document.querySelector('#done').disabled=!e.target.checked;document.querySelector('#status').textContent='';};
 document.querySelector('#done').onclick=closeEducation;
 document.querySelectorAll('.nav a').forEach(link=>link.onclick=e=>{e.preventDefault();document.querySelector(link.getAttribute('href')).scrollIntoView({behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'instant':'smooth'});});
 
if(key==='sky'){
 const c=skyCourse[language],section=document.createElement('section');section.id='course';section.innerHTML=`<h2><small>02 / WEEKEND GUIDE</small>${c[0]}</h2><p class="section-note">${c[1]}</p><div class="sky-tier"><button type="button" data-tier="under" aria-pressed="true">${c[2]}</button><button type="button" data-tier="over" aria-pressed="false">${c[3]}</button></div><div class="sky-floors" aria-live="polite"></div><p class="sky-zip">${c[4]}</p><p class="sky-note">${c[5]}</p>`;document.querySelector('#rules').after(section);
 const paint=tier=>{section.querySelector('.sky-floors').innerHTML=[1,2,3].map(n=>`<span class="${tier==='over'||n===1?'selected':''}">${n}F</span>`).join('');section.querySelectorAll('[data-tier]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.tier===tier));};section.querySelectorAll('[data-tier]').forEach(b=>b.onclick=()=>paint(b.dataset.tier));paint('under');
}

 document.getElementById('closePreview').onclick=closeEducation;
 document.querySelectorAll('.switcher a').forEach(link=>link.onclick=e=>{e.preventDefault();const url=new URL(link.href);if(params.get('from')==='guide')url.searchParams.set('from','guide');location.replace(url);});
 document.getElementById('language').onchange=e=>{language=e.target.value;try{localStorage.setItem('jumpLang',language);}catch{}const url=new URL(location.href);url.searchParams.set('lang',language);history.replaceState(history.state,'',url);render();};
}
document.addEventListener('keydown',e=>{if(e.key==='Escape')closeEducation();});render();
