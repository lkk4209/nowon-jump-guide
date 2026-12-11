(()=>{'use strict';
const installCopy={
ko:['홈 화면 추가','JUMP를 홈 화면에 추가하세요','아이폰: Safari에서 공유 버튼 → ‘홈 화면에 추가’ → ‘추가’를 선택하세요. 공유 메뉴에 없으면 ‘더 보기’에서 찾아보세요.','안드로이드: Chrome 메뉴(⋮) → ‘앱 설치’ 또는 ‘홈 화면에 추가’를 선택하세요.','카카오톡 등 앱 안에서 열었다면 먼저 Safari 또는 Chrome으로 열어 주세요.','설치하기','이미 홈 화면 앱으로 실행 중입니다.','사이트 주소 복사','닫기'],
en:['Add to home','Add JUMP to your home screen','iPhone: In Safari, tap Share → Add to Home Screen → Add. If needed, find it under More.','Android: Open the Chrome menu (⋮) → Install app or Add to Home screen.','If you opened this inside a messaging app, open it in Safari or Chrome first.','Install app','You are already using the home-screen app.','Copy link','Close'],
ja:['ホームに追加','JUMPをホーム画面に追加','iPhone：Safariの共有 →「ホーム画面に追加」→「追加」。見つからない場合は「その他」を確認してください。','Android：Chromeのメニュー（⋮）→「アプリをインストール」または「ホーム画面に追加」。','メッセージアプリ内で開いた場合は、先にSafariまたはChromeで開いてください。','インストール','ホーム画面アプリとして起動しています。','URLコピー','閉じる'],
zh:['添加到主屏幕','将JUMP添加到主屏幕','iPhone：在Safari中点共享 → 添加到主屏幕 → 添加。找不到时请查看“更多”。','安卓：Chrome菜单（⋮）→ 安装应用或添加到主屏幕。','如果在聊天应用内打开，请先用Safari或Chrome打开。','安装应用','当前已在主屏幕应用中运行。','复制链接','关闭'],
'zh-Hant':['加入主畫面','將JUMP加入主畫面','iPhone：在Safari中點分享 → 加入主畫面 → 新增。找不到時請查看「更多」。','Android：Chrome選單（⋮）→ 安裝應用程式或加入主畫面。','若在聊天應用程式內開啟，請先以Safari或Chrome開啟。','安裝應用程式','目前已在主畫面應用程式中執行。','複製連結','關閉'],
vi:['Thêm vào màn hình','Thêm JUMP vào màn hình chính','iPhone: Trong Safari, chọn Chia sẻ → Thêm vào MH chính → Thêm. Nếu chưa thấy, tìm trong mục Thêm.','Android: Menu Chrome (⋮) → Cài đặt ứng dụng hoặc Thêm vào màn hình chính.','Nếu mở trong ứng dụng nhắn tin, hãy mở bằng Safari hoặc Chrome trước.','Cài đặt','Bạn đang dùng ứng dụng từ màn hình chính.','Sao chép liên kết','Đóng'],
th:['เพิ่มหน้าจอหลัก','เพิ่ม JUMP ลงในหน้าจอหลัก','iPhone: ใน Safari แตะแชร์ → เพิ่มไปยังหน้าจอโฮม → เพิ่ม หากไม่พบให้ดูที่เพิ่มเติม','Android: เมนู Chrome (⋮) → ติดตั้งแอป หรือ เพิ่มลงในหน้าจอหลัก','หากเปิดในแอปแชต ให้เปิดด้วย Safari หรือ Chrome ก่อน','ติดตั้งแอป','กำลังใช้งานแอปจากหน้าจอหลักอยู่แล้ว','คัดลอกลิงก์','ปิด'],
id:['Tambah ke beranda','Tambahkan JUMP ke layar utama','iPhone: Di Safari, ketuk Bagikan → Tambahkan ke Layar Utama → Tambah. Jika belum ada, cari di Lainnya.','Android: Menu Chrome (⋮) → Instal aplikasi atau Tambahkan ke layar utama.','Jika dibuka dalam aplikasi chat, buka dengan Safari atau Chrome terlebih dahulu.','Instal aplikasi','Anda sudah memakai aplikasi dari layar utama.','Salin tautan','Tutup'],
mn:['Нүүр дэлгэцэд нэмэх','JUMP-ийг нүүр дэлгэцэд нэмээрэй','iPhone: Safari дээр Хуваалцах → Нүүр дэлгэцэд нэмэх → Нэмэх. Харагдахгүй бол Бусад хэсгийг шалгана уу.','Android: Chrome цэс (⋮) → Апп суулгах эсвэл Нүүр дэлгэцэд нэмэх.','Чат апп дотор нээсэн бол эхлээд Safari эсвэл Chrome-оор нээнэ үү.','Апп суулгах','Нүүр дэлгэцийн аппыг ашиглаж байна.','Холбоос хуулах','Хаах']};
Object.assign(installCopy,window.jumpExtraInstall||{});
let promptEvent=null,stopRestore=()=>{};const button=document.getElementById('installApp'),dialog=document.getElementById('installHelp');
function currentLang(){return typeof lang==='string'&&installCopy[lang]?lang:'ko';}
function label(){const c=installCopy[currentLang()];if(!button.querySelector('.jump-install-primary')||button.textContent!=='InstallAdd to Home')button.innerHTML='<span class="jump-install-primary">Install</span><span class="jump-install-secondary">Add to Home</span>';button.setAttribute('aria-label',c[1]);button.title=c[1];}
new MutationObserver(label).observe(button,{childList:true,characterData:true,subtree:true});label();
addEventListener('beforeinstallprompt',e=>{e.preventDefault();promptEvent=e;});
addEventListener('appinstalled',()=>{promptEvent=null;if(dialog.open)showInstall();});
function showInstall(){
 const c=installCopy[currentLang()];const standalone=matchMedia('(display-mode: standalone)').matches||navigator.standalone;
 document.getElementById('installHelpTitle').textContent=c[1];document.getElementById('installHelpText').textContent=standalone?c[6]:c[2]+'\n\n'+c[3]+'\n\n'+c[4];
 document.getElementById('installAddress').value=new URL('./',location.href).href;
 document.getElementById('installCopyAddress').textContent=c[7];document.getElementById('installCopyStatus').textContent='';dialog.querySelector('form button').textContent=c[8];
 let native=document.getElementById('nativeInstall');if(!native){native=document.createElement('button');native.type='button';native.id='nativeInstall';dialog.insertBefore(native,document.getElementById('installHelpText'));}
 native.textContent=c[5];native.hidden=!promptEvent||!!standalone;native.onclick=async()=>{if(!promptEvent)return;const event=promptEvent;promptEvent=null;native.hidden=true;await event.prompt();await event.userChoice;};
 const width=Math.min(innerWidth,document.documentElement.clientWidth);dialog.style.width=Math.min(420,width-28)+'px';dialog.style.maxWidth=dialog.style.width;dialog.style.maxHeight='calc(100dvh - 32px)';dialog.style.overflowY='auto';dialog.style.left='50%';dialog.style.top='50%';dialog.style.transform='translate(-50%,-50%)';if(!dialog.open)dialog.showModal();
}
const fullPageSafety=new Set(['sky','kart','laser','net','arena','interactive','super','jump','valoClimb','glider','climb']);
// Capture prevents the legacy copy-link dialog from replacing the install guide.
button.addEventListener('click',e=>{e.preventDefault();e.stopImmediatePropagation();showInstall();},true);
document.addEventListener('click',e=>{
 const trigger=e.target.closest('[data-safety-key]');if(!trigger||!fullPageSafety.has(trigger.dataset.safetyKey))return;
 e.preventDefault();e.stopImmediatePropagation();
 stopRestore();
 const source={key:trigger.dataset.safetyKey,url:location.href,y:scrollY,strip:document.getElementById('activity')?.scrollLeft||0};
 const list=trigger.closest('.facility-list');if(list)source.strip=list.scrollLeft;
 try{sessionStorage.setItem('jumpSafetyReturn',JSON.stringify(source));}catch{}
 const url=new URL('safety/'+trigger.dataset.safetyKey+'.html',location.href);url.searchParams.set('lang',currentLang());url.searchParams.set('from','guide');url.searchParams.set('v','20261209-10');location.assign(url);
},true);
function restore(){
 let saved;try{saved=JSON.parse(sessionStorage.getItem('jumpSafetyReturn')||'null');}catch{}if(!saved||saved.url!==location.href)return;
 try{const selected=localStorage.getItem('jumpLang');if(selected&&document.getElementById('lang').value!==selected){document.getElementById('lang').value=selected;document.getElementById('lang').dispatchEvent(new Event('change'));}}catch{}
 let attempts=0,stopped=false,timer;stopRestore=()=>{stopped=true;clearTimeout(timer);try{sessionStorage.removeItem('jumpSafetyReturn');}catch{}};
 const apply=()=>{if(stopped)return;const trigger=document.querySelector('[data-safety-key="'+(fullPageSafety.has(saved.key)?saved.key:'kart')+'"]');const list=trigger?.closest('.facility-list');if(list)list.scrollLeft=saved.strip;scrollTo({top:saved.y,behavior:'instant'});if(++attempts<16)timer=setTimeout(apply,125);else{trigger?.focus({preventScroll:true});stopRestore();}};apply();
}
for(const name of ['pointerdown','keydown','wheel','touchstart'])addEventListener(name,()=>stopRestore(),{capture:true,passive:true});
addEventListener('pageshow',restore);
})();

// Published consent forms for all 13 visitor languages.
(()=>{
Object.assign(consentLinks,{
  "zh-Hant": "https://docs.google.com/forms/d/e/1FAIpQLSeI7Ju6PKoH6zgTe03ctMB-tHxTe-BAK0kFou5NAvT8tjTwHA/viewform",
  "th": "https://docs.google.com/forms/d/e/1FAIpQLSelfI1LLfLJzHmk-yuC2Y3ETqLR7Qbikrs9SxjzvPzEPK04NA/viewform",
  "id": "https://docs.google.com/forms/d/e/1FAIpQLSfo2GNW82skaKTwASUW59oyavZl8TAJkfTEZTRnjDGXy4E00Q/viewform",
  "mn": "https://docs.google.com/forms/d/e/1FAIpQLScjHlv_kuMRW2beJXdp9kge-BVTpKFlu2R6C_srBjCsPZL0sg/viewform",
  "es": "https://docs.google.com/forms/d/e/1FAIpQLSckUG7tIFNVOj25JZ6xMP3BPSggYqqaqOtM31Nv9wIFevn1lA/viewform",
  "pt": "https://docs.google.com/forms/d/e/1FAIpQLSeyGqcik4_RCzkMN95MWLB2ntpdKwIHxXlkjvm_MegdbF9cRQ/viewform",
  "it": "https://docs.google.com/forms/d/e/1FAIpQLSe1ulnzPNAlJ_tCBjNO38nY3fHPpCLxgbjptumPNpdg_yKPMg/viewform",
  "fr": "https://docs.google.com/forms/d/e/1FAIpQLScHFCRTmNvySA8RWoae4k-_XhmcXmOHP2vph79VQUGuId_Avw/viewform"
});
Object.assign(formNames,{
  "ko": "한국어",
  "en": "English",
  "ja": "日本語",
  "zh": "简体中文",
  "zh-Hant": "繁體中文",
  "vi": "Tiếng Việt",
  "th": "ไทย",
  "id": "Bahasa Indonesia",
  "mn": "Монгол",
  "es": "Español",
  "pt": "Português",
  "it": "Italiano",
  "fr": "Français"
});
updateGuideUI();
})();

// Keep the activity safety guides within reach above emergency help.
(()=>{
const labels={ko:'안전교육',en:'Safety training',ja:'安全教育',zh:'安全教育','zh-Hant':'安全教育',vi:'Hướng dẫn an toàn',th:'คำแนะนำความปลอดภัย',id:'Panduan keselamatan',mn:'Аюулгүй ажиллагаа',es:'Guía de seguridad',pt:'Guia de segurança',it:'Guida alla sicurezza',fr:'Consignes de sécurité'};
const style=document.createElement('style');
style.textContent='.jump-safety-launch{position:fixed;right:16px;bottom:70px;z-index:25;display:inline-flex;align-items:center;justify-content:center;gap:7px;min-height:44px;max-width:calc(100vw - 32px);padding:10px 16px;border:2px solid #d6106b;border-radius:30px;background:#d6106b;color:#fff;box-shadow:0 3px 15px #0002;font:700 13px system-ui;text-decoration:none;text-align:center;cursor:pointer}.jump-safety-launch svg{width:19px;height:19px;flex-shrink:0;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}.jump-safety-launch:focus-visible{outline:3px solid #307fe2;outline-offset:3px}#facilities{scroll-margin-top:82px}';
document.head.append(style);
const link=document.createElement('a');link.className='jump-safety-launch';link.href='#facilities';
link.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2 3 6v6c0 5 9 10 9 10s9-5 9-10V6z"/><path d="m8 12 3 3 5-6"/></svg><span></span>';
function label(){link.querySelector('span').textContent=labels[document.documentElement.lang]||labels.en;}
new MutationObserver(label).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});label();
link.addEventListener('click',event=>{const section=document.getElementById('facilities');if(!section)return;event.preventDefault();section.scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth',block:'start'});const heading=section.querySelector('h2');if(heading){if(!heading.hasAttribute('tabindex'))heading.tabIndex=-1;heading.focus({preventScroll:true});}});
document.body.append(link);
})();
(()=>{'use strict';
const installCopy={
ko:['홈 화면 추가','JUMP를 홈 화면에 추가하세요','아이폰: Safari에서 공유 버튼 → ‘홈 화면에 추가’ → ‘추가’를 선택하세요. 공유 메뉴에 없으면 ‘더 보기’에서 찾아보세요.','안드로이드: Chrome 메뉴(⋮) → ‘앱 설치’ 또는 ‘홈 화면에 추가’를 선택하세요.','카카오톡 등 앱 안에서 열었다면 먼저 Safari 또는 Chrome으로 열어 주세요.','설치하기','이미 홈 화면 앱으로 실행 중입니다.','사이트 주소 복사','닫기'],
en:['Add to home','Add JUMP to your home screen','iPhone: In Safari, tap Share → Add to Home Screen → Add. If needed, find it under More.','Android: Open the Chrome menu (⋮) → Install app or Add to Home screen.','If you opened this inside a messaging app, open it in Safari or Chrome first.','Install app','You are already using the home-screen app.','Copy link','Close'],
ja:['ホームに追加','JUMPをホーム画面に追加','iPhone：Safariの共有 →「ホーム画面に追加」→「追加」。見つからない場合は「その他」を確認してください。','Android：Chromeのメニュー（⋮）→「アプリをインストール」または「ホーム画面に追加」。','メッセージアプリ内で開いた場合は、先にSafariまたはChromeで開いてください。','インストール','ホーム画面アプリとして起動しています。','URLコピー','閉じる'],
zh:['添加到主屏幕','将JUMP添加到主屏幕','iPhone：在Safari中点共享 → 添加到主屏幕 → 添加。找不到时请查看“更多”。','安卓：Chrome菜单（⋮）→ 安装应用或添加到主屏幕。','如果在聊天应用内打开，请先用Safari或Chrome打开。','安装应用','当前已在主屏幕应用中运行。','复制链接','关闭'],
'zh-Hant':['加入主畫面','將JUMP加入主畫面','iPhone：在Safari中點分享 → 加入主畫面 → 新增。找不到時請查看「更多」。','Android：Chrome選單（⋮）→ 安裝應用程式或加入主畫面。','若在聊天應用程式內開啟，請先以Safari或Chrome開啟。','安裝應用程式','目前已在主畫面應用程式中執行。','複製連結','關閉'],
vi:['Thêm vào màn hình','Thêm JUMP vào màn hình chính','iPhone: Trong Safari, chọn Chia sẻ → Thêm vào MH chính → Thêm. Nếu chưa thấy, tìm trong mục Thêm.','Android: Menu Chrome (⋮) → Cài đặt ứng dụng hoặc Thêm vào màn hình chính.','Nếu mở trong ứng dụng nhắn tin, hãy mở bằng Safari hoặc Chrome trước.','Cài đặt','Bạn đang dùng ứng dụng từ màn hình chính.','Sao chép liên kết','Đóng'],
th:['เพิ่มหน้าจอหลัก','เพิ่ม JUMP ลงในหน้าจอหลัก','iPhone: ใน Safari แตะแชร์ → เพิ่มไปยังหน้าจอโฮม → เพิ่ม หากไม่พบให้ดูที่เพิ่มเติม','Android: เมนู Chrome (⋮) → ติดตั้งแอป หรือ เพิ่มลงในหน้าจอหลัก','หากเปิดในแอปแชต ให้เปิดด้วย Safari หรือ Chrome ก่อน','ติดตั้งแอป','กำลังใช้งานแอปจากหน้าจอหลักอยู่แล้ว','คัดลอกลิงก์','ปิด'],
id:['Tambah ke beranda','Tambahkan JUMP ke layar utama','iPhone: Di Safari, ketuk Bagikan → Tambahkan ke Layar Utama → Tambah. Jika belum ada, cari di Lainnya.','Android: Menu Chrome (⋮) → Instal aplikasi atau Tambahkan ke layar utama.','Jika dibuka dalam aplikasi chat, buka dengan Safari atau Chrome terlebih dahulu.','Instal aplikasi','Anda sudah memakai aplikasi dari layar utama.','Salin tautan','Tutup'],
mn:['Нүүр дэлгэцэд нэмэх','JUMP-ийг нүүр дэлгэцэд нэмээрэй','iPhone: Safari дээр Хуваалцах → Нүүр дэлгэцэд нэмэх → Нэмэх. Харагдахгүй бол Бусад хэсгийг шалгана уу.','Android: Chrome цэс (⋮) → Апп суулгах эсвэл Нүүр дэлгэцэд нэмэх.','Чат апп дотор нээсэн бол эхлээд Safari эсвэл Chrome-оор нээнэ үү.','Апп суулгах','Нүүр дэлгэцийн аппыг ашиглаж байна.','Холбоос хуулах','Хаах']};
Object.assign(installCopy,window.jumpExtraInstall||{});
let promptEvent=null,stopRestore=()=>{};const button=document.getElementById('installApp'),dialog=document.getElementById('installHelp');
function currentLang(){return typeof lang==='string'&&installCopy[lang]?lang:'ko';}
function label(){const c=installCopy[currentLang()];if(button.textContent!==c[0])button.textContent=c[0];}
new MutationObserver(label).observe(button,{childList:true,characterData:true,subtree:true});label();
addEventListener('beforeinstallprompt',e=>{e.preventDefault();promptEvent=e;});
addEventListener('appinstalled',()=>{promptEvent=null;if(dialog.open)showInstall();});
function showInstall(){
 const c=installCopy[currentLang()];const standalone=matchMedia('(display-mode: standalone)').matches||navigator.standalone;
 document.getElementById('installHelpTitle').textContent=c[1];document.getElementById('installHelpText').textContent=standalone?c[6]:c[2]+'\n\n'+c[3]+'\n\n'+c[4];
 document.getElementById('installAddress').value=new URL('./',location.href).href;
 document.getElementById('installCopyAddress').textContent=c[7];document.getElementById('installCopyStatus').textContent='';dialog.querySelector('form button').textContent=c[8];
 let native=document.getElementById('nativeInstall');if(!native){native=document.createElement('button');native.type='button';native.id='nativeInstall';dialog.insertBefore(native,document.getElementById('installHelpText'));}
 native.textContent=c[5];native.hidden=!promptEvent||!!standalone;native.onclick=async()=>{if(!promptEvent)return;const event=promptEvent;promptEvent=null;native.hidden=true;await event.prompt();await event.userChoice;};
 const width=Math.min(innerWidth,document.documentElement.clientWidth);dialog.style.width=Math.min(420,width-28)+'px';dialog.style.maxWidth=dialog.style.width;dialog.style.maxHeight='calc(100dvh - 32px)';dialog.style.overflowY='auto';dialog.style.left='50%';dialog.style.top='50%';dialog.style.transform='translate(-50%,-50%)';if(!dialog.open)dialog.showModal();
}
const fullPageSafety=new Set(['sky','kart','laser','net','arena','interactive','super','jump','valoClimb','glider','climb']);
// Capture prevents the legacy copy-link dialog from replacing the install guide.
button.addEventListener('click',e=>{e.preventDefault();e.stopImmediatePropagation();showInstall();},true);
document.addEventListener('click',e=>{
 const trigger=e.target.closest('[data-safety-key]');if(!trigger||!fullPageSafety.has(trigger.dataset.safetyKey))return;
 e.preventDefault();e.stopImmediatePropagation();
 stopRestore();
 const source={key:trigger.dataset.safetyKey,url:location.href,y:scrollY,strip:document.getElementById('activity')?.scrollLeft||0};
 const list=trigger.closest('.facility-list');if(list)source.strip=list.scrollLeft;
 try{sessionStorage.setItem('jumpSafetyReturn',JSON.stringify(source));}catch{}
 const url=new URL('safety/'+trigger.dataset.safetyKey+'.html',location.href);url.searchParams.set('lang',currentLang());url.searchParams.set('from','guide');url.searchParams.set('v','20261209-10');location.assign(url);
},true);
function restore(){
 let saved;try{saved=JSON.parse(sessionStorage.getItem('jumpSafetyReturn')||'null');}catch{}if(!saved||saved.url!==location.href)return;
 try{const selected=localStorage.getItem('jumpLang');if(selected&&document.getElementById('lang').value!==selected){document.getElementById('lang').value=selected;document.getElementById('lang').dispatchEvent(new Event('change'));}}catch{}
 let attempts=0,stopped=false,timer;stopRestore=()=>{stopped=true;clearTimeout(timer);try{sessionStorage.removeItem('jumpSafetyReturn');}catch{}};
 const apply=()=>{if(stopped)return;const trigger=document.querySelector('[data-safety-key="'+(fullPageSafety.has(saved.key)?saved.key:'kart')+'"]');const list=trigger?.closest('.facility-list');if(list)list.scrollLeft=saved.strip;scrollTo({top:saved.y,behavior:'instant'});if(++attempts<16)timer=setTimeout(apply,125);else{trigger?.focus({preventScroll:true});stopRestore();}};apply();
}
for(const name of ['pointerdown','keydown','wheel','touchstart'])addEventListener(name,()=>stopRestore(),{capture:true,passive:true});
addEventListener('pageshow',restore);
})();

// Published consent forms for all 13 visitor languages.
(()=>{
Object.assign(consentLinks,{
  "zh-Hant": "https://docs.google.com/forms/d/e/1FAIpQLSeI7Ju6PKoH6zgTe03ctMB-tHxTe-BAK0kFou5NAvT8tjTwHA/viewform",
  "th": "https://docs.google.com/forms/d/e/1FAIpQLSelfI1LLfLJzHmk-yuC2Y3ETqLR7Qbikrs9SxjzvPzEPK04NA/viewform",
  "id": "https://docs.google.com/forms/d/e/1FAIpQLSfo2GNW82skaKTwASUW59oyavZl8TAJkfTEZTRnjDGXy4E00Q/viewform",
  "mn": "https://docs.google.com/forms/d/e/1FAIpQLScjHlv_kuMRW2beJXdp9kge-BVTpKFlu2R6C_srBjCsPZL0sg/viewform",
  "es": "https://docs.google.com/forms/d/e/1FAIpQLSckUG7tIFNVOj25JZ6xMP3BPSggYqqaqOtM31Nv9wIFevn1lA/viewform",
  "pt": "https://docs.google.com/forms/d/e/1FAIpQLSeyGqcik4_RCzkMN95MWLB2ntpdKwIHxXlkjvm_MegdbF9cRQ/viewform",
  "it": "https://docs.google.com/forms/d/e/1FAIpQLSe1ulnzPNAlJ_tCBjNO38nY3fHPpCLxgbjptumPNpdg_yKPMg/viewform",
  "fr": "https://docs.google.com/forms/d/e/1FAIpQLScHFCRTmNvySA8RWoae4k-_XhmcXmOHP2vph79VQUGuId_Avw/viewform"
});
Object.assign(formNames,{
  "ko": "한국어",
  "en": "English",
  "ja": "日本語",
  "zh": "简体中文",
  "zh-Hant": "繁體中文",
  "vi": "Tiếng Việt",
  "th": "ไทย",
  "id": "Bahasa Indonesia",
  "mn": "Монгол",
  "es": "Español",
  "pt": "Português",
  "it": "Italiano",
  "fr": "Français"
});
updateGuideUI();
})();

// Keep the activity safety guides within reach above emergency help.
(()=>{
const labels={ko:'안전교육',en:'Safety training',ja:'安全教育',zh:'安全教育','zh-Hant':'安全教育',vi:'Hướng dẫn an toàn',th:'คำแนะนำความปลอดภัย',id:'Panduan keselamatan',mn:'Аюулгүй ажиллагаа',es:'Guía de seguridad',pt:'Guia de segurança',it:'Guida alla sicurezza',fr:'Consignes de sécurité'};
const style=document.createElement('style');
style.textContent='.jump-safety-launch{position:fixed;right:16px;bottom:70px;z-index:25;display:inline-flex;align-items:center;justify-content:center;gap:7px;min-height:44px;max-width:calc(100vw - 32px);padding:10px 16px;border:2px solid #d6106b;border-radius:30px;background:#d6106b;color:#fff;box-shadow:0 3px 15px #0002;font:700 13px system-ui;text-decoration:none;text-align:center;cursor:pointer}.jump-safety-launch svg{width:19px;height:19px;flex-shrink:0;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}.jump-safety-launch:focus-visible{outline:3px solid #307fe2;outline-offset:3px}#facilities{scroll-margin-top:82px}';
document.head.append(style);
const link=document.createElement('a');link.className='jump-safety-launch';link.href='#facilities';
link.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2 3 6v6c0 5 9 10 9 10s9-5 9-10V6z"/><path d="m8 12 3 3 5-6"/></svg><span></span>';
function label(){link.querySelector('span').textContent=labels[document.documentElement.lang]||labels.en;}
new MutationObserver(label).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});label();
link.addEventListener('click',event=>{const section=document.getElementById('facilities');if(!section)return;event.preventDefault();section.scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth',block:'start'});const heading=section.querySelector('h2');if(heading){if(!heading.hasAttribute('tabindex'))heading.tabIndex=-1;heading.focus({preventScroll:true});}});
document.body.append(link);
})();
