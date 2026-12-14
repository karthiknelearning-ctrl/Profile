(function(){
const API='https://script.google.com/macros/s/AKfycbxfrFhYd6v7YvuO9fU3wvZ7XoPJJ-YlTSU3uoXtqY5JMp5OEWyfy3DzhxuDX8wTd9QN/exec';
const C=window.QUIZ,Q=C.qs;
document.head.insertAdjacentHTML('beforeend','<style>:root{--bg:#f5f7fb;--c:#fff;--t:#1b2433;--m:#5d6b82;--p:#1f4fd8;--ok:#e8f5ec;--ln:#dde3ee}*{box-sizing:border-box}body{margin:0;font-family:system-ui,Segoe UI,Arial,sans-serif;background:var(--bg);color:var(--t)}header{background:var(--p);color:#fff;padding:14px 18px;display:flex;justify-content:space-between}header a{color:#fff}main{max-width:820px;margin:auto;padding:16px}.card{background:var(--c);border:1px solid var(--ln);border-radius:12px;padding:16px;margin:10px 0}.tabs{display:flex;gap:6px;border-bottom:2px solid var(--ln);margin:14px 0}.tabs button{flex:1;background:none;border:0;padding:12px;font-size:16px;color:var(--m);border-bottom:3px solid transparent;margin-bottom:-2px}.tabs button.on{color:var(--p);border-color:var(--p);font-weight:600}.btn{background:var(--p);color:#fff;border:0;border-radius:8px;padding:12px 20px;font-size:16px;cursor:pointer;margin-right:8px}.btn.g{background:#fff;color:var(--p);border:1px solid var(--p)}input[type=text]{width:100%;padding:12px;margin:6px 0 12px;border:1px solid var(--ln);border-radius:8px;font-size:16px}label.o{display:block;padding:10px;border:1px solid var(--ln);border-radius:8px;margin:6px 0;cursor:pointer}label.o:has(input:checked){background:#e9efff;border-color:var(--p)}label.o input{margin-right:8px}div.o{padding:10px;border:1px solid var(--ln);border-radius:8px;margin:6px 0}.right{background:#e3f6e8;border-color:#2e9b55}.wrong{background:#fde8e8;border-color:#d64545}table{width:100%;border-collapse:collapse}th,td{padding:10px;text-align:left;border-bottom:1px solid var(--ln)}tr.me{background:var(--ok);font-weight:600}.crumb{color:var(--m);font-size:14px}.score{font-size:34px;font-weight:700;color:var(--p)}</style>');
const $=s=>document.querySelector(s),esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const shuf=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a};
let st={tab:'material',sub:'take',phase:'intro',user:null,qs:[],picks:[],score:null};
window.set=o=>{Object.assign(st,o);render();scrollTo(0,0)};
function render(){
 let h=`<header><b>🎓 Dr. Karthikeyan R · Learning Hub</b><a href="teaching.html">← Learning Resources</a></header><main><p class="crumb">${C.subjName} › ${C.title}</p><h2>${C.title}</h2><div class="tabs"><button class="${st.tab=='material'?'on':''}" onclick="set({tab:'material'})">📘 Material</button><button class="${st.tab=='quiz'?'on':''}" onclick="set({tab:'quiz'})">📝 Quiz</button></div>`;
 h+=st.tab=='material'?`<div class="card"><h3>Topics covered</h3><p>${C.topics}</p><p class="crumb">Flipbook / notes link will appear here.</p></div>`:quiz();
 $('#app').innerHTML=h+'</main>';
 if(st.tab=='quiz'&&st.sub=='board')loadBoard();
}
function quiz(){
 let h=`<div class="tabs"><button class="${st.sub=='take'?'on':''}" onclick="set({sub:'take'})">Take Quiz</button><button class="${st.sub=='board'?'on':''}" onclick="set({sub:'board'})">Leaderboard</button></div>`;
 if(st.sub=='board')return h+'<div class="card" id="board">Loading…</div>';
 if(st.phase=='intro'){
  if(st.score!=null)h+=`<div class="card"><p>Submitted, ${esc(st.user.name)}!</p><div class="score">${st.score} / ${Q.length}</div><p><button class="btn" onclick="set({sub:'board'})">View Leaderboard</button><button class="btn g" onclick="set({phase:'review'})">Review Answers</button></p></div>`;
  return h+`<div class="card"><h3>${C.title} Quiz</h3><p>${Q.length} questions · 4 options each · application-level</p><button class="btn" onclick="set({phase:'form'})">Take Quiz</button></div>`;
 }
 if(st.phase=='form')return h+`<div class="card"><h3>Enter your details</h3><input type="text" id="nm" placeholder="Your name (add Roll No if you like)"><button class="btn" onclick="begin()">Start</button></div>`;
 if(st.phase=='review')return h+`<button class="btn g" onclick="set({phase:'intro'})">← Back</button>`+st.qs.map((q,i)=>`<div class="card"><b>${i+1}. ${esc(q.q)}</b>${q.o.map(o=>`<div class="o ${o===q.c?'right':o===st.picks[i]?'wrong':''}">${esc(o)}${o===q.c?' ✓':o===st.picks[i]?' ✗ your answer':''}</div>`).join('')}${st.picks[i]?'':'<p class="crumb">Not answered</p>'}</div>`).join('');
 return h+st.qs.map((q,i)=>`<div class="card"><b>${i+1}. ${esc(q.q)}</b>${q.o.map(o=>`<label class="o"><input type="radio" name="q${i}" value="${esc(o)}">${esc(o)}</label>`).join('')}</div>`).join('')+'<button class="btn" onclick="submitQ()">Submit</button>';
}
window.begin=()=>{
 const name=$('#nm').value.trim();
 if(!name){alert('Please enter your name');return}
 set({user:{name},score:null,picks:[],phase:'quiz',qs:shuf(Q).map(([q,c,...w])=>({q,c,o:shuf([c,...w])}))});
};
window.submitQ=()=>{
 const picks=st.qs.map((q,i)=>{const r=document.querySelector(`input[name=q${i}]:checked`);return r?r.value:''});
 const s=picks.filter((p,i)=>p===st.qs[i].c).length;
 fetch(API,{method:'POST',mode:'no-cors',headers:{'Content-Type':'text/plain'},body:JSON.stringify({subject:C.subject,unit:C.unit,name:st.user.name,score:s,total:Q.length})}).catch(()=>{});
 set({phase:'intro',sub:'take',score:s,picks});
};
async function loadBoard(){
 const b=$('#board');
 try{
  const r=await (await fetch(`${API}?subject=${C.subject}&unit=${C.unit}`)).json(),best={};
  r.forEach(x=>{const k=String(x.name).toLowerCase();if(!best[k]||x.score>best[k].score)best[k]=x});
  const rows=Object.values(best).sort((a,b)=>b.score-a.score);
  b.innerHTML=rows.length?`<table><tr><th>Rank</th><th>Name</th><th>Score</th></tr>${rows.map((x,i)=>`<tr class="${st.user&&String(x.name).toLowerCase()==st.user.name.toLowerCase()?'me':''}"><td>${i+1}</td><td>${esc(x.name)}</td><td>${x.score}/${x.total}</td></tr>`).join('')}</table>`:'No scores yet. Be the first!';
 }catch(e){b.textContent='Leaderboard could not load. Check your internet connection and try again.'}
}
render();
})();
