/* BuildBeyond 2.0 interaction layer — progressive enhancement for the static demo */
(()=>{'use strict';
const KEY='buildbeyond-theme-v2';
const root=document.documentElement;
const saved=localStorage.getItem(KEY);
if(saved==='midnight'||saved==='editorial')root.dataset.bbTheme=saved==='midnight'?'midnight':'editorial';
const app=document.getElementById('app');
let panel=null;
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const close=()=>{panel?.remove();panel=null;document.removeEventListener('keydown',panelKeys)};
function panelKeys(e){if(e.key==='Escape')close()}
function openPanel(kind){
 close();panel=document.createElement('div');panel.className='bb-overlay';panel.addEventListener('click',e=>{if(e.target===panel)close()});
 const box=document.createElement('section');box.className='bb-panel '+(kind==='search'?'bb-search':'');box.setAttribute('role','dialog');box.setAttribute('aria-modal','true');box.setAttribute('aria-label',kind==='search'?'Search BuildBeyond':'Notifications');
 box.innerHTML=kind==='search'?'<div class="bb-panel-head"><h2>Search BuildBeyond</h2><button class="bb-close" aria-label="Close">×</button></div><input class="bb-search-input" id="bb-search-input" placeholder="Search projects, milestones, mentors…" autocomplete="off"><div class="bb-results" id="bb-results"><div class="bb-empty">Start typing to search this workspace.</div></div>':'<div class="bb-panel-head"><h2>Activity & notifications</h2><button class="bb-close" aria-label="Close">×</button></div><div id="bb-notices"></div>';
 panel.appendChild(box);document.body.appendChild(panel);box.querySelector('.bb-close').addEventListener('click',close);document.addEventListener('keydown',panelKeys);
 if(kind==='search'){const input=box.querySelector('input');input.focus();input.addEventListener('input',()=>search(input.value))}
 else renderNotices(box.querySelector('#bb-notices'));
}
function search(q){
 const target=document.getElementById('bb-results');if(!target)return;
 const needle=q.trim().toLowerCase();if(!needle){target.innerHTML='<div class="bb-empty">Start typing to search this workspace.</div>';return}
 const candidates=[...document.querySelectorAll('.content h1,.content h2,.content h3,.content h4,.content .task .title,.content .case h4,.content .suggestion h4,.content .mentor-card h4,.content .table td strong,.content .small-card strong')];
 const unique=[...new Set(candidates)].filter(el=>el.textContent.toLowerCase().includes(needle)).slice(0,12);
 target.innerHTML=unique.length?unique.map((el,i)=>'<button class="bb-result" data-bb-result="'+i+'"><span>⌕</span><span><strong>'+esc(el.textContent.trim())+'</strong><small>'+esc(el.closest('.card')?.querySelector('h3')?.textContent||'Workspace result')+'</small></span></button>').join(''):'<div class="bb-empty">No matching visible workspace results.</div>';
 target.querySelectorAll('[data-bb-result]').forEach((b,i)=>b.addEventListener('click',()=>{const el=unique[i];close();el.scrollIntoView({behavior:'smooth',block:'center'});el.animate([{background:'rgba(232,183,90,.35)'},{background:'transparent'}],{duration:950});}));
}
function renderNotices(target){
 const rows=[...document.querySelectorAll('.simple-item,.activity-item,.timeline-item')].slice(0,12);
 target.innerHTML=rows.length?rows.map(el=>'<div class="bb-notice">'+esc(el.textContent.trim())+'</div>').join(''):'<div class="bb-empty">No recent activity is visible in this workspace yet.</div>';
}
function setTheme(theme){root.dataset.bbTheme=theme;localStorage.setItem(KEY,theme);const b=document.querySelector('[data-bb="theme"]');if(b){const label=b.querySelector('[data-bb-theme-label]');if(label)label.textContent=theme==='midnight'?'Light theme':'Dark theme';b.setAttribute('aria-label',theme==='midnight'?'Switch to light theme':'Switch to dark theme');b.title=theme==='midnight'?'Switch to light theme':'Switch to dark theme';}}
function installTools(){
 const top=document.querySelector('.topbar .rolebox');if(!top||top.querySelector('.bb-tools'))return;
 const tools=document.createElement('div');tools.className='bb-tools';
 tools.innerHTML='<button class="bb-tool" type="button" data-bb="notifications" aria-label="Open activity and notifications" title="Activity">♧ <span class="bb-tool-label">Activity</span></button><button class="bb-tool" type="button" data-bb="theme" aria-label="Switch theme" title="Switch colour theme">◐ <span class="bb-tool-label" data-bb-theme-label>Dark theme</span></button>';
 top.prepend(tools);
 tools.addEventListener('click',e=>{const b=e.target.closest('[data-bb]');if(!b)return;const a=b.dataset.bb;if(a==='notifications')openPanel('notifications');if(a==='theme'){setTheme(root.dataset.bbTheme==='midnight'?'editorial':'midnight');}});
}
function boot(){
 setTheme(root.dataset.bbTheme==='midnight'?'midnight':'editorial');
 installTools();
 setTheme(root.dataset.bbTheme==='midnight'?'midnight':'editorial');
 const observer=new MutationObserver(()=>installTools());observer.observe(app,{childList:true,subtree:true});
 
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',boot);else boot();
})();