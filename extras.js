const PUB=typeof tog!=='undefined';
async function pq(){const [p,c]=await Promise.all([sb.from('players').select('id,team_id,name,role,position,jersey,photo_url').order('name'),sb.rpc('contacts')]);
 if(p.error||c.error)return p.error?p:c;const m=Object.fromEntries(c.data.map(x=>[x.id,x.phone]));return{data:p.data.map(x=>({...x,phone:m[x.id]}))}}
let X={videos:[],awards:[],sponsors:[],team_requests:[]};
const load0=load;load=async()=>{await load0();const k=Object.keys(X),r=await Promise.all(k.map(t=>sb.from(t).select('*').order('created_at',{ascending:false})));k.forEach((t,i)=>X[t]=r[i].data||[])};
const card=(h,b)=>`<div class="card"><div class="hd">${h}</div>${b}</div>`;
const share=t=>`<a class="btn" style="background:#1a7f4b;color:#fff" target="_blank" rel="noopener" href="https://wa.me/?text=${encodeURIComponent(t+' '+location.href)}">Share on WhatsApp</a>`;
const day=d=>d?new Date(d+'T00:00').toLocaleDateString('en-KE',{weekday:'long',day:'numeric',month:'long'}):'Date to be confirmed';
const where=d=>`<p class="mut">Host: ${esc(d.host||'To be confirmed')}<br>Ground: ${esc(d.ground||'To be confirmed')}</p>`;
const more=()=>`<div class="acts">${[['register','Register a team'],['videos','Videos'],['history','Past winners']].map(([k,l])=>`<a class="btn" href="/${k}">${l}</a>`).join('')}</div>`;
if(PUB){
 const home=V.home;V.home=()=>{const t=new Date().toLocaleDateString('en-CA'),d=D.md.filter(x=>x.date>=t).sort((a,b)=>a.date.localeCompare(b.date))[0];
  return (d?`<a class="card" href="/matchday/${d.id}" style="margin-top:12px"><div class="hd">Next event</div><div class="big">${day(d.date)}</div>${where(d)}</a>`:'')+home()+more()+
  (X.sponsors.length?'<h2>Our sponsors</h2>'+X.sponsors.map(s=>card(s.url?`<a href="${esc(s.url)}" target="_blank" rel="noopener">${esc(s.name)}</a>`:esc(s.name),'')).join(''):'')};
 V.matchday=id=>{const d=D.mdm[id];if(!d)return empty('Match day not found.');const ms=D.m.filter(m=>m.matchday_id===id);
  return card(esc(d.name),`<div class="big">${day(d.date)}</div>${where(d)}<div class="acts">${share(d.name+', '+day(d.date))}${d.ground?`<a class="btn" target="_blank" rel="noopener" href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(d.ground+', Mombasa')}">Directions</a>`:''}</div>`)+
  [['men',"Men's matches"],['ladies',"Ladies' matches"]].map(([c,l])=>`<h2>${l}</h2>`+list(ms.filter(m=>D.tm[m.team1_id]?.category===c),'No matches listed.',m=>mcard(m))).join('')};
 const match=V.match;V.match=id=>{const m=D.m.find(x=>x.id===id);return match(id)+(m?`<div class="acts">${share(D.tm[m.team1_id]?.name+' vs '+D.tm[m.team2_id]?.name)}<a class="btn" href="/matchday/${m.matchday_id}">Match day</a></div>`:'')};
 V.videos=()=>'<h2>Videos</h2>'+list(X.videos,'No videos yet.',v=>card(esc(v.title),`<a class="btn" href="${esc(v.url)}" target="_blank" rel="noopener">Watch</a>`));
 V.history=()=>'<h2>Past winners and awards</h2>'+list(X.awards,'No awards recorded yet.',a=>card(esc(a.season)+': '+esc(a.title),`<div class="big">${esc(a.winner)}</div>`));
 V.register=()=>`<h2>Register a team</h2><form id="x_reg" class="card">${F('team','Team name','text','','required maxlength=60')}${SEL('category','Side',[['men',"Men's"],['ladies',"Ladies'"]])}${F('contact','Your name','text','','required maxlength=60')}${F('phone','Phone','tel','','required maxlength=20')}<p class="mut">Only the admin sees these details.</p><div class="acts"><button>Send request</button></div><p id="x_msg"></p></form>`;
 const about=V.about;V.about=()=>about()+more();
}
const del=(t,id)=>`<button type="button" class="dng" data-x="${t}" data-id="${id}">Delete</button>`;
const form=(id,h,f)=>`<form id="${id}" class="card"><div class="hd">${h}</div>${f}<div class="acts"><button>Save</button></div></form>`;
const rows=(t,f)=>X[t].map(r=>card(f(r),`<div class="acts">${del(t,r.id)}</div>`)).join('');
const admin0=admin;admin=async()=>{let h=await admin0();if(!h.includes('data-tab="dash"'))return h;
 h=h.replace('<button class="alt" data-act="out">',`<button class="${tab==='more'?'on':''}" data-tab="more">More</button><button class="alt" data-act="out">`);
 if(tab!=='more')return h;
 return h+'<h2>Team requests</h2>'+(rows('team_requests',r=>`${esc(r.team)} (${r.category}). ${esc(r.contact)}, ${esc(r.phone)}`)||empty('No requests.'))
 +'<h2>Host and ground</h2>'+D.md.map(d=>`<form class="card x_md" data-id="${d.id}"><div class="hd">${esc(d.name)}</div>${F('host','Host team','text',d.host)}${F('ground','Ground','text',d.ground)}<div class="acts"><button>Save</button></div></form>`).join('')
 +form('x_videos','Add video',F('title','Title','text','','required')+F('url','YouTube or Facebook link','url','','required'))+rows('videos',r=>esc(r.title))
 +form('x_awards','Add award',F('season','Season','text','','required')+F('title','Award','text','','required')+F('winner','Winner','text','','required'))+rows('awards',r=>esc(r.season+': '+r.title+', '+r.winner))
 +form('x_sponsors','Add sponsor',F('name','Name','text','','required')+F('url','Website (https://)','url'))+rows('sponsors',r=>esc(r.name))};
document.addEventListener('submit',async e=>{const f=e.target,v=Object.fromEntries(new FormData(f));
 if(f.id==='x_reg'){const {error}=await sb.from('team_requests').insert(v);$('#x_msg').textContent=error?'Not sent: '+error.message:'Request sent. The admin will contact you.';if(!error)f.reset();return}
 if(f.classList.contains('x_md'))return act((async()=>chk(await sb.from('matchdays').update(v).eq('id',f.dataset.id)))());
 if(['x_videos','x_awards','x_sponsors'].includes(f.id)){if(v.url==='')v.url=null;return act((async()=>chk(await sb.from(f.id.slice(2)).insert(v)))())}});
document.addEventListener('click',e=>{const d=e.target.closest('button[data-x]')?.dataset;if(d)ask('Delete this?',(async()=>chk(await sb.from(d.x).delete().eq('id',d.id)))())});
document.head.insertAdjacentHTML('beforeend','<style>header.top{border-bottom:0!important;box-shadow:none;position:relative;margin-bottom:12px}header.top::after{content:"";position:absolute;left:0;right:0;top:100%;height:12px;background:linear-gradient(90deg,#0e8aa6,#19b3a6,#f2b84b,#e8590c);clip-path:polygon(0 0,100% 0,100% 40%,87% 100%,75% 40%,62% 100%,50% 40%,37% 100%,25% 40%,12% 100%,0 40%)}</style>');
render();
