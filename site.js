/* 전용 사이트에만 있는 것: 여는 화면, 설치와 전체 화면 단추, 서비스 워커. 게임 코드(parts)는 이 파일을 모른다 */
(()=>{const D=document,$=i=>D.getElementById(i);let en=false;try{en=localStorage.getItem('funky-lang')==='en'}catch{}
const t=(k,e)=>en?e:k,app=matchMedia('(display-mode: fullscreen),(display-mode: standalone)').matches&&!D.fullscreenElement||navigator.standalone===true;
/* 여는 화면: 게임이 준비되면(window.__game) 걷는다 */
const T0=Date.now(),fail=m=>{const p=$('ldp');if(!p||p.textContent)return;p.textContent=m;const b=D.createElement('button');b.textContent=t('다시 열기','Reload');b.onclick=()=>location.reload();$('ld').append(b)};
let gl=true;try{gl=!!D.createElement('canvas').getContext('webgl2')}catch{gl=false}
if(!gl)fail(t('이 브라우저에서는 3D 화면을 열 수 없어요. 크롬이나 사파리로 열어 주세요.','This browser cannot show 3D. Please open it in Chrome or Safari.'));
const w=setInterval(()=>{if(window.__game){clearInterval(w);requestAnimationFrame(()=>requestAnimationFrame(()=>{$('ld').classList.add('x');setTimeout(()=>$('ld').remove(),500)}))}else if(Date.now()-T0>45000)fail(t('게임을 불러오지 못했어요. 인터넷 연결을 확인해 주세요.','The game did not load. Please check your connection.'))},100);
/* 설치와 전체 화면 */
let ask=null;const btn=(id,s,f)=>{const b=D.createElement('button');b.id=id;b.textContent=s;b.onclick=f;return b};
addEventListener('beforeinstallprompt',e=>{e.preventDefault();ask=e;const b=$('binst');if(b)b.hidden=false});
addEventListener('appinstalled',()=>{const b=$('binst');if(b)b.hidden=true;keep()});
addEventListener('DOMContentLoaded',()=>{const sv=D.querySelector('#menu .sv');if(!sv)return;
 const ios=/iP(hone|ad|od)/.test(navigator.userAgent)||/Mac/.test(navigator.platform)&&navigator.maxTouchPoints>1;
 if(!app){const b=btn('binst',t('앱으로 설치','Install app'),async()=>{if(ask){const a=ask;a.prompt();const r=await a.userChoice;if(r.outcome==='accepted'){ask=null;b.hidden=true}}else b.textContent=t('공유 단추에서 홈 화면에 추가를 누르세요','Tap Share, then Add to Home Screen')});b.hidden=!ask&&!ios;sv.append(b)}
 const R=D.documentElement;if(!app&&R.requestFullscreen){const f=btn('bfull',t('전체 화면','Full screen'),()=>D.fullscreenElement?D.exitFullscreen():R.requestFullscreen().catch(()=>{}));D.addEventListener('fullscreenchange',()=>f.textContent=D.fullscreenElement?t('전체 화면 끄기','Exit full screen'):t('전체 화면','Full screen'));sv.append(f)}});
/* 저장 기록과 받아 둔 파일이 저절로 지워지지 않게 부탁하고, 앱으로 열었을 때는 나머지 파일도 한가할 때 받아 둔다(인터넷 없이도 열리게) */
const keep=()=>{navigator.storage?.persist?.().catch(()=>{});navigator.serviceWorker?.ready.then(r=>r.active?.postMessage('all'))};
if('serviceWorker'in navigator&&isSecureContext)addEventListener('load',()=>navigator.serviceWorker.register('sw.js',{updateViaCache:'none'}).then(()=>{if(app)setTimeout(keep,20000)},()=>{}));
})();
