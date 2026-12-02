/* ==========================================================
   STEP: PASTE YOUR SUPABASE DETAILS HERE
   Supabase dashboard > Project Settings > API
   ========================================================== */
const SUPABASE_URL='https://axapmaoabwpschphchtk.supabase.co/';  // <-- Project URL
const SUPABASE_ANON_KEY='sb_publishable_TUSrj0A3_A4KRMpGiPxvWA_oBmrrySY';             // <-- anon / public key (NOT service_role!)
const BUCKET='media';                                       // storage bucket name (created by supabase.sql)
const sb=window.supabase.createClient(SUPABASE_URL,SUPABASE_ANON_KEY);
/* ========================================================== */

const DEF={note:'Happy to have you in my life. Every day with you is my favourite scene. ❤️',boy:'Your Name',girl:'Sumanvi',movie:'',music:'',date:'2026-12-20',intro:'Sumanvi',
credits:'Directed by|God\nBoyfriend|[BOY]\nGirlfriend|[GIRL]\nWritten by|Fate & destiny\nProduced by|Patience & support\nDirector of photography|Our camera rolls\nLocation|Our fav location\nChief editor|Our favorite memories\nSoundtrack|Melodies of us\nExecutive producers|Shared future plans\nTechnical advisor|Honest communication\nCatering by|Midnight cravings\nSpecial thanks|Mom & Dad',
months:[{name:'1st Month',items:[]},{name:'2nd Month',items:[]},{name:'3rd Month',items:[]}]};
let D=DEF,PASS='',ADM='',cur=0;const $=id=>document.getElementById(id);
const show=id=>document.querySelectorAll('.s').forEach(s=>s.classList.toggle('on',s.id===id));window.show=show;
setInterval(()=>{const h=document.createElement('div');h.className='heart';h.textContent=['❤','💗','💖'][Math.random()*3|0];h.style.left=Math.random()*100+'vw';h.style.animationDuration=(6+Math.random()*6)+'s';document.body.appendChild(h);setTimeout(()=>h.remove(),12000)},1100);
/* ---- Supabase calls (all data goes through secure SQL functions) ---- */
const rpc=async(fn,args)=>{if(SUPABASE_URL.includes('YOUR-'))throw new Error('Set SUPABASE_URL and SUPABASE_ANON_KEY at the top of app.js');
 const{data,error}=await sb.rpc(fn,args);if(error)throw new Error(/wrong|invalid/i.test(error.message)?'wrong password':error.message);return data||{}};
const saveRemote=()=>rpc('admin_save',{p_id:ADM.split(':')[0],p_pass:ADM.slice(ADM.indexOf(':')+1),p_data:D});
const load=d=>{D={...DEF,...d};delete D.isAdmin};
window.login=async()=>{PASS=$('pw').value.trim();$('le').textContent='';try{load(await rpc('get_site',{p_pass:PASS}));startMusic();intro()}catch(e){$('le').textContent=e.message==='wrong password'?'Wrong password 💔 Try again':e.message}};
$('pw').addEventListener('keydown',e=>e.key==='Enter'&&login());
window.adminLogin=async()=>{const i=prompt('Admin ID'),p=i&&prompt('Admin password');if(!p)return;ADM=i+':'+p;try{load(await rpc('admin_get',{p_id:i,p_pass:p}));openAdmin()}catch(e){ADM='';alert(e.message.includes('wrong')?'Invalid admin login':e.message)}};
/* music */
function startMusic(){const a=$('au');if(!D.music){$('mus').style.display='none';return}a.src=D.music;a.volume=.5;a.play().catch(()=>{});$('mus').style.display='block'}
window.toggleMusic=()=>{const a=$('au');a.paused?(a.play(),$('mus').textContent='🔊'):(a.pause(),$('mus').textContent='🔇')};
function intro(){$('it').textContent=D.intro;show('intro');setTimeout(()=>{$('nt').textContent=D.note;show('note');profiles()},3500)}
const imgs=i=>D.months[i].items.filter(x=>x.type==='image');
function profiles(){$('pl').innerHTML=D.months.map((m,i)=>{const a=m.avatar||(imgs(i)[0]||{}).url;return`<div class="pf" onclick="openProfile(${i})"><div style="${a?`background-image:url('${a}')`:`background:hsl(${340+i*40},70%,45%)`}">${a?'':'💖'}</div><span>${m.name}</span></div>`}).join('')}
window.openProfile=i=>{cur=i;home();show('home')};
const card=(i,j,it)=>`<div class="card" onclick="openV(${i},${j})">${it.type==='video'?`<video src="${it.url}#t=0.5" muted preload="metadata"></video><i>▶</i>`:`<img src="${it.url}" loading="lazy">`}</div>`;
const row=i=>`<div class="row"><h3>${D.months[i].name}</h3><div class="rail">${D.months[i].items.map((it,j)=>card(i,j,it)).join('')||'<div class="empty">Memories coming soon… 💭</div>'}</div></div>`;
const cdBox=()=>`<div class="cd"><div><b data-c="d">0</b>days</div><div><b data-c="h">0</b>hrs</div><div><b data-c="m">0</b>min</div><div><b data-c="s">0</b>sec</div></div>`;
function home(){const order=[cur,...D.months.map((_,i)=>i).filter(i=>i!==cur)];const first=(imgs(cur)[0]||D.months.flatMap((_,i)=>imgs(i))[0]||{}).url;
 const recent=D.months.flatMap((m,i)=>m.items.map((it,j)=>[i,j,it])).slice(-12).reverse();
 $('home').innerHTML=`<div class="nav"><b>${D.intro}</b><a onclick="show('prof')">Profiles</a><a onclick="playMovie()">Our Movie</a><a onclick="note()">Love Note</a><span class="sp"></span><a onclick="show('prof')">${D.months[cur].name} ▾</a></div>
 <div class="hero" style="${first?`background-image:url('${first}')`:'background:linear-gradient(135deg,#5c0710,#1b0b2e)'}"><div><small>SERIES</small><h2>Life of ${D.boy} &amp; ${D.girl}</h2><div><button class="hb w" onclick="playMovie()">▶ Play</button><button class="hb d" onclick="note()">ⓘ More Info</button></div>${cdBox()}<div class="hint">until our anniversary 💍</div></div></div>
 ${order.map(row).join('')}
 <div class="row"><h3>Next Episode</h3><div class="rail"><div class="card next"><b style="color:var(--rose)">S1 · Anniversary 🎉</b><div class="hint">${new Date(D.date).toLocaleDateString('en-IN',{day:'numeric',month:'long',year:'numeric'})}</div>${cdBox()}</div></div></div>
 ${recent.length?`<div class="row"><h3>Recently Watched</h3><div class="rail">${recent.map(r=>card(...r)).join('')}</div></div>`:''}<div style="height:60px"></div>`;tick()}
window.note=()=>{$('mb').textContent=D.note;$('modal').classList.add('on')};
function tick(){const t=new Date(D.date+'T00:00:00+05:30')-Date.now();const v=t<=0?[0,0,0,0]:[t/864e5|0,t/36e5%24|0,t/6e4%60|0,t/1e3%60|0];
 document.querySelectorAll('[data-c]').forEach(e=>e.textContent=v['dhms'.indexOf(e.dataset.c)]);
 document.querySelectorAll('.hint').forEach(e=>{if(t<=0&&e.textContent.startsWith('until'))e.textContent='Happy Anniversary! 🎉❤️'})}
setInterval(tick,1000);
window.openV=(i,j)=>{const v=$('viewer');v.innerHTML=D.months[i].items.map(it=>`<div class="rl">${it.type==='video'?`<video src="${it.url}" loop playsinline controls></video>`:`<img src="${it.url}">`}</div>`).join('');v.classList.add('on');$('x').style.display='block';v.scrollTop=j*innerHeight;
 const io=new IntersectionObserver(es=>es.forEach(e=>{const vd=e.target.querySelector('video');if(vd)e.isIntersecting?vd.play().catch(()=>{}):vd.pause()}),{threshold:.7});v.querySelectorAll('.rl').forEach(r=>io.observe(r))};
window.closeV=()=>{$('viewer').classList.remove('on');$('viewer').innerHTML='';$('x').style.display='none'};
window.playMovie=()=>{if(!D.movie)return alert('The movie is not uploaded yet 🎬');const m=$('movie'),v=$('mv');m.classList.remove('end');
 $('cri').innerHTML=D.credits.replace(/\[BOY\]/g,D.boy).replace(/\[GIRL\]/g,D.girl).split('\n').filter(Boolean).map(l=>{const[a,b]=l.split('|');return`<b>${a}</b><span>${b||''}</span>`}).join('');
 $('cri').style.animation='none';void $('cri').offsetWidth;$('cri').style.animation='';m.classList.add('on');$('au').pause();v.controls=true;v.src=D.movie;v.play().catch(()=>{});v.onended=()=>{v.controls=false;m.classList.add('end')}};
window.stopMovie=()=>{$('mv').pause();$('mv').removeAttribute('src');$('movie').classList.remove('on','end');if(D.music&&$('mus').textContent==='🔊')$('au').play().catch(()=>{})};
/* admin */
async function up(file){const path=Date.now()+'-'+file.name.replace(/[^\w.-]/g,'_');const{error}=await sb.storage.from(BUCKET).upload(path,file,{contentType:file.type,upsert:false});if(error)throw new Error(error.message);return sb.storage.from(BUCKET).getPublicUrl(path).data.publicUrl}
const kind=f=>f.type.startsWith('video')?'video':'image';const st=t=>{const e=$('st');if(e)e.textContent=t};
window.D_=()=>D;
window.openAdmin=()=>{$('ap').innerHTML=`<button class="btn g" onclick="show('lock')">← Exit</button><h1>Master Admin</h1><p class="hint" id="st"></p>
<h3>💌 Love note</h3><textarea id="a_n">${D.note}</textarea>
<h3>Names</h3><input id="a_b" value="${D.boy}" placeholder="Boyfriend name"><input id="a_g" value="${D.girl}" placeholder="Girlfriend name">
<h3>Intro text &amp; anniversary date</h3><input id="a_i" value="${D.intro}"><input id="a_d" type="date" value="${D.date}">
<h3>🎬 Movie ${D.movie?'✓':''}</h3><input type="file" accept="video/*" onchange="setF('movie',this.files[0])">
<h3>🎵 Background music ${D.music?'✓':''}</h3><input type="file" accept="audio/*" onchange="setF('music',this.files[0])">
<h3>Credits (Role|Name per line; [BOY] [GIRL] auto-fill)</h3><textarea id="a_c" style="min-height:220px">${D.credits}</textarea>
<h3>📅 Months / profiles</h3>${D.months.map((m,i)=>`<div style="background:var(--card);padding:14px;border-radius:14px;margin:10px 0"><input value="${m.name}" onchange="D_().months[${i}].name=this.value">
<div class="mini">${m.items.map((it,j)=>`<div>${it.type==='video'?`<video src="${it.url}#t=.5"></video>`:`<img src="${it.url}">`}<u onclick="delItem(${i},${j})">×</u></div>`).join('')}</div>
<p class="hint">Add photos / videos:</p><input type="file" multiple accept="image/*,video/*" onchange="addFiles(${i},this.files)">
<p class="hint">Profile picture (optional):</p><input type="file" accept="image/*" onchange="setAv(${i},this.files[0])"><button class="btn g" onclick="delMonth(${i})">Delete month</button></div>`).join('')}
<button class="btn g" onclick="D_().months.push({name:'New Month',items:[]});save()">+ Add month</button><br><button class="btn" onclick="save()">💾 Save everything</button>`;show('adm')};
window.setF=async(k,f)=>{if(!f)return;try{st('Uploading…');D[k]=await up(f);await save()}catch(e){st(e.message)}};
window.setAv=async(i,f)=>{if(!f)return;try{st('Uploading…');D.months[i].avatar=await up(f);await save()}catch(e){st(e.message)}};
window.addFiles=async(i,fs)=>{try{for(const f of fs){st('Uploading '+f.name+'…');D.months[i].items.push({url:await up(f),type:kind(f)})}await save()}catch(e){st(e.message)}};
window.delItem=(i,j)=>{D.months[i].items.splice(j,1);save()};window.delMonth=i=>{if(confirm('Delete this month?')){D.months.splice(i,1);save()}};
window.save=async()=>{const g=id=>$(id).value;if($('a_n')){D.note=g('a_n');D.boy=g('a_b');D.girl=g('a_g');D.intro=g('a_i');D.date=g('a_d')||D.date;D.credits=g('a_c')}
 try{await saveRemote();profiles();openAdmin();st('Saved ✓')}catch(e){alert(e.message)}};
