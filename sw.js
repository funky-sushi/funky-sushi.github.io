/* 파일마다의 지문(files.json)으로 캐시를 관리한다: 지문이 같으면 받아 둔 것을 쓰고, 바뀐 것만 새로 받는다. 그래서 새로 올리면 다음에 열 때 바로 바뀐다 */
const C='funky-files',X='funky-ext',B=new URL('./',self.location).href;let map=null,gp=null;
self.addEventListener('install',()=>self.skipWaiting());self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
const saved=async()=>{const r=await(await caches.open(C)).match(B+'files.json');return r?r.json():null};
const load=async()=>{const r=await fetch(B+'files.json?t='+Date.now(),{cache:'no-store'});if(!r.ok)throw 0;const m=await r.json(),c=await caches.open(C);await c.put(B+'files.json',new Response(JSON.stringify(m)));const ok=new Set([B+'files.json',...Object.keys(m).map(k=>B+k+'?v='+m[k])]);for(const q of await c.keys())if(!ok.has(q.url))await c.delete(q);return map=m};
/* 인터넷이 느리거나 없으면 4초 뒤 받아 둔 목록으로 연다 */
const fresh=async()=>{const p=load().catch(()=>null),o=map||await saved();return map=await(o?Promise.race([p,new Promise(r=>setTimeout(r,4000,null))]):p)||o||{}};
const get=async k=>{map??=await saved()||await load().catch(()=>({}));const v=map[k];if(!v)return fetch(B+k);const c=await caches.open(C),u=B+k+'?v='+v,h=await c.match(u);if(h)return h;const r=await fetch(u,{cache:'no-cache'});if(r.status===200)await c.put(u,r.clone()).catch(()=>{});return r};
self.addEventListener('fetch',e=>{const q=e.request;if(q.method!=='GET'||q.headers.has('range'))return;const u=q.url.split(/[?#]/)[0];
 if(q.mode==='navigate'&&(u===B||u===B+'index.html'))return e.respondWith(fresh().then(()=>get('index.html')).catch(()=>fetch(q)));
 if(u.startsWith(B)){const k=u.slice(B.length);if(k==='files.json'||k==='sw.js'||k==='event.json')return;return e.respondWith(get(k))}
 if(/^https:\/\/(cdn\.jsdelivr\.net|fonts\.(googleapis|gstatic)\.com)\//.test(q.url))e.respondWith(caches.open(X).then(async c=>{const h=await c.match(q.url);if(h)return h;const r=await fetch(q);if(r.status===200)await c.put(q.url,r.clone()).catch(()=>{});return r}))});
self.addEventListener('message',e=>{if(e.data==='all'&&!gp)e.waitUntil(gp=(async()=>{map??=await saved()||await load();for(const k in map)await get(k).catch(()=>{})})().finally(()=>gp=null))});
