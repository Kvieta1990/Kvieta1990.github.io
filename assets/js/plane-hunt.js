(function(){
  const N = 30;
  const boardEl = document.getElementById('board');
  const stepsEl = document.getElementById('steps');
  const recordEl = document.getElementById('record');
  const statusEl = document.getElementById('status');
  const setBtn = document.getElementById('setBtn');
  const showBtn = document.getElementById('showBtn');
  const clearBtn = document.getElementById('clearBtn');
  const planeBars = document.querySelectorAll('#planes span');

  // Plane shape relative to the head, nose pointing up (direction 1 in the VBA):
  // head, 7 body squares behind it, 9-wide wings on row 2, 5-wide tail on row 8.
  const SHAPE = [[0,0]];
  for (let i=1;i<=7;i++) SHAPE.push([i,0]);
  for (let i=1;i<=4;i++){ SHAPE.push([2,-i]); SHAPE.push([2,i]); }
  for (let j=-2;j<=2;j++) SHAPE.push([8,j]);   // 21 squares

  function orient(dir,[r,c]){
    if (dir===1) return [r,c];      // nose up
    if (dir===2) return [-r,c];     // nose down
    if (dir===3) return [c,r];      // nose left
    return [c,-r];                  // nose right
  }

  // ---------- state ----------
  let cells = [];            // DOM buttons, index r*N+c
  let owner = new Int8Array(N*N);   // 0 = empty, 1..4 = plane id
  let planes = [];           // [{cells:[idx...], head:idx, down:false}]
  let planeSet=false, over=false, steps=0, hits=0;
  function localBest(){ try { const v = parseInt(localStorage.getItem('planehunt-record'),10); return v>0 ? v : null; } catch(e){ return null; } }
  let record = localBest();   // null until a game is finished
  function showRecord(){ recordEl.textContent = record==null ? '–' : record; }
  showRecord();

  // ---------- Google sign-in + per-account record (Firebase) ----------
  // Fill these in from Firebase console > Project settings > Your apps > Web app.
  // These values are public identifiers, not secrets; access is enforced by Firestore rules.
  const FIREBASE_CONFIG = {
    apiKey: "AIzaSyBudkA8gHYfC0N3rfCZhuJUuUMEc5BPZFI",
    authDomain: "iris2020-6127d.firebaseapp.com",
    projectId: "iris2020-6127d",
    appId: "1:979932927330:web:6b975f53e438070b83c83b"
  };
  const FB = 'https://www.gstatic.com/firebasejs/12.3.0/';
  let cloud = null;   // set once Firebase loads: {save(best)}
  let user = null;

  function setRecord(v, label){
    record = v; showRecord();
    document.getElementById('recordLabel').textContent = label;
  }
  async function initAuth(){
    if (!FIREBASE_CONFIG.apiKey) return;   // not configured: play with the device-only record
    const [{initializeApp},{getAuth,GoogleAuthProvider,signInWithPopup,signOut,onAuthStateChanged},{getFirestore,doc,getDoc,setDoc,deleteDoc,serverTimestamp}] =
      await Promise.all([import(FB+'firebase-app.js'),import(FB+'firebase-auth.js'),import(FB+'firebase-firestore.js')]);
    const app = initializeApp(FIREBASE_CONFIG);
    const auth = getAuth(app), db = getFirestore(app);
    const provider = new GoogleAuthProvider();
    provider.setCustomParameters({prompt:'select_account'});

    const $ = id=>document.getElementById(id);
    const signInBtn=$('signInBtn'), signOutBtn=$('signOutBtn'), pic=$('userPic'), who=$('userWho');
    $('account').hidden = false;

    signInBtn.addEventListener('click',async()=>{
      try { await signInWithPopup(auth, provider); }
      catch(e){ if (e.code!=='auth/popup-closed-by-user' && e.code!=='auth/cancelled-popup-request') say('Sign-in failed: '+(e.code||e.message),true); }
    });
    signOutBtn.addEventListener('click',()=>signOut(auth));

    cloud = {
      async save(best){
        if (!user) return;
        await setDoc(doc(db,'planehunt',user.uid),{best, name:user.displayName||'', updatedAt:serverTimestamp()},{merge:true});
      },
      async reset(){
        if (user) await deleteDoc(doc(db,'planehunt',user.uid));
      }
    };

    onAuthStateChanged(auth, async u=>{
      user = u;
      signInBtn.hidden = !!u; signOutBtn.hidden = !u; pic.hidden = !(u&&u.photoURL); who.hidden = !u;
      if (!u){ setRecord(localBest(),'Record'); return; }
      $('userName').textContent = u.displayName || u.email || 'Signed in';
      if (u.photoURL) pic.src = u.photoURL;
      try {
        const snap = await getDoc(doc(db,'planehunt',u.uid));
        let best = snap.exists() ? snap.data().best : null;
        // First sign-in: carry over a record already set on this device.
        if (best==null && localBest()){ best = localBest(); await cloud.save(best); }
        if (user===u) setRecord(best,'Your record');
      } catch(e){ say('Could not load your saved record: '+(e.code||e.message),true); }
    });
  }
  initAuth().catch(e=>console.warn('Sign-in unavailable:',e));

  // ---------- build board ----------
  const frag = document.createDocumentFragment();
  for (let r=0;r<N;r++) for (let c=0;c<N;c++){
    const b = document.createElement('button');
    b.className='c'; b.type='button'; b.dataset.i = r*N+c;
    b.setAttribute('aria-label',`Row ${r+1}, column ${c+1}`);
    frag.appendChild(b); cells.push(b);
  }
  boardEl.appendChild(frag);

  // sample plane
  const sample = document.getElementById('sample');
  const sset = new Set(SHAPE.map(([r,c])=>r*9+(c+4)));
  for (let k=0;k<81;k++){ const i=document.createElement('i'); if(k===4) i.className='h'; else if(sset.has(k)) i.className='b'; sample.appendChild(i); }

  // ---------- plane placement ----------
  function rnd(n){ return Math.floor(Math.random()*n); }
  function placePlane(dir){
    const offs = SHAPE.map(p=>orient(dir,p));
    const rs = offs.map(o=>o[0]), cs = offs.map(o=>o[1]);
    const rmin=-Math.min(...rs), rmax=N-1-Math.max(...rs);
    const cmin=-Math.min(...cs), cmax=N-1-Math.max(...cs);
    const hr = rmin + rnd(rmax-rmin+1), hc = cmin + rnd(cmax-cmin+1);
    return offs.map(([r,c])=>(hr+r)*N+(hc+c));   // first entry is the head
  }
  function generate(){
    // Planes 1-3 face three different directions; plane 4 faces any direction.
    const d1 = 1+rnd(4); let d2,d3;
    do { d2=1+rnd(4); } while(d2===d1);
    do { d3=1+rnd(4); } while(d3===d1||d3===d2);
    const d4 = 1+rnd(4);
    const dirs=[d1,d2,d3,d4];
    for(;;){
      const ps = dirs.map(placePlane);
      const used = new Set(); let ok=true;
      for (const p of ps){ for (const i of p){ if(used.has(i)){ok=false;break;} used.add(i);} if(!ok)break; }
      if (ok) return ps;
    }
  }

  // ---------- UI helpers ----------
  function say(msg,bad){ statusEl.textContent=msg; statusEl.classList.toggle('bad',!!bad); }
  function syncButtons(){
    setBtn.disabled = planeSet || hasMarks();
    showBtn.disabled = !(planeSet && !over);
    clearBtn.disabled = !(planeSet || hasMarks());
    boardEl.classList.toggle('locked', !planeSet || over);
    planeBars.forEach((s,k)=>s.classList.toggle('down', !!(planes[k]&&planes[k].down)));
    stepsEl.textContent = steps;
  }
  function hasMarks(){ return cells.some(b=>b.classList.contains('miss')||b.classList.contains('hit')||b.classList.contains('shown')); }
  function mark(i,cls){ const b=cells[i]; b.classList.remove('miss','hit'); b.classList.add(cls); b.classList.remove('pop'); void b.offsetWidth; b.classList.add('pop'); }
  function showPlane(p){ p.cells.forEach(i=>{ cells[i].classList.remove('hit','miss'); cells[i].classList.add('shown'); }); cells[p.head].classList.add('head'); }

  const dlg = document.getElementById('dlg');
  function dialogBox(title,text,{confirm=false,yes='OK',no='Cancel'}={}){
    return new Promise(res=>{
      document.getElementById('dlgTitle').textContent=title;
      document.getElementById('dlgText').textContent=text;
      const y=document.getElementById('dlgYes'), n=document.getElementById('dlgNo');
      y.textContent=yes; n.textContent=no; n.style.display=confirm?'':'none';
      const done=v=>{ y.onclick=n.onclick=null; dlg.onclose=null; if(dlg.open) dlg.close(); res(v); };
      y.onclick=()=>done(true); n.onclick=()=>done(false); dlg.onclose=()=>done(false);
      if (typeof dlg.showModal==='function') dlg.showModal(); else res(confirm?window.confirm(text):true);
      y.focus();
    });
  }

  // ---------- actions ----------
  setBtn.addEventListener('click',()=>{
    if (hasMarks()) { say('Clear the existing planes first.',true); return; }
    const ps = generate();
    owner.fill(0);
    planes = ps.map((arr,k)=>{ arr.forEach(i=>owner[i]=k+1); return {cells:arr, head:arr[0], down:false}; });
    planeSet=true; over=false; steps=0; hits=0;
    say('Four planes are hidden. Start clicking.');
    syncButtons();
  });

  document.getElementById('resetBtn').addEventListener('click',async()=>{
    const where = user ? 'your account' : 'this browser';
    const ok = await dialogBox('Reset your record?',`Your best result saved to ${where} will be deleted and the record will be empty until you finish a game. This can’t be undone.`,{confirm:true,yes:'Reset record',no:'Keep it'});
    if (!ok) return;
    // Clear the device record too, so it isn't carried back into the account on the next sign-in.
    try{ localStorage.removeItem('planehunt-record'); }catch(e){}
    try{ if (user && cloud) await cloud.reset(); }
    catch(e){ say('Could not reset your record: '+(e.code||e.message),true); return; }
    record = null; showRecord();
    say('Record reset.');
  });

  showBtn.addEventListener('click',async()=>{
    if (!planeSet || over) return;
    const ok = await dialogBox('Give up and see the answer?','The game ends and this round won’t count toward your record.',{confirm:true,yes:'Show the planes',no:'Keep playing'});
    if (!ok) return;
    planes.forEach(showPlane);
    over=true;
    say('Planes revealed. Clear the board to play again.');
    syncButtons();
  });

  clearBtn.addEventListener('click',async()=>{
    if (planeSet && !over){
      const ok = await dialogBox('Give up this game?','The current planes and your steps will be cleared.',{confirm:true,yes:'Clear the board',no:'Keep playing'});
      if (!ok) return;
    }
    cells.forEach(b=>b.className='c');
    owner.fill(0); planes=[]; planeSet=false; over=false; steps=0; hits=0;
    say('Board cleared. Press “Set the planes” to start.');
    syncButtons();
  });

  const HIT_MSG = ['Good start! You shot down the first plane.','Well done! Another plane down.','Come on! Only one plane left.','All four planes are down!'];

  boardEl.addEventListener('click',async e=>{
    const b = e.target.closest('.c'); if(!b) return;
    const i = +b.dataset.i;
    if (!planeSet){ say(hasMarks()?'Game over. Clear the board to start a new one.':'Set the planes first.',true); return; }
    if (over){ say('Game over. Clear the board to start a new one.',true); return; }

    const k = owner[i];
    if (k && planes[k-1].down){ say('That plane is already down. Find another one.',true); return; }
    if (b.classList.contains('miss')||b.classList.contains('hit')){ say('You already tried that square.',true); return; }

    steps++;
    if (!k){ mark(i,'miss'); say('Miss.'); }
    else if (i === planes[k-1].head){
      const p = planes[k-1]; p.down=true; hits++;
      showPlane(p);
      say(HIT_MSG[hits-1]);
      if (hits===4){
        over=true; syncButtons();
        let title,text;
        if (record!=null && steps>record){ title='All four planes down'; text=`You finished in ${steps} steps. The record is ${record}, so there’s room to improve.`; }
        else if (steps===record){ title='You tied the record'; text=`You finished in ${steps} steps, matching the best result.`; }
        else { title='New record!'; text = record==null ? `You finished in ${steps} steps. That’s your first record.` : `You finished in ${steps} steps, beating the old record of ${record}.`; record=steps; showRecord();
          if (user && cloud) cloud.save(record).catch(e=>say('Could not save your record: '+(e.code||e.message),true));
          else { try{localStorage.setItem('planehunt-record',record);}catch(e){} } }
        say(`Finished in ${steps} steps.`);
        await dialogBox(title,text,{yes:'Nice'});
        return;
      }
    } else { mark(i,'hit'); say('Hit! That’s part of a plane, keep looking for its head.'); }
    syncButtons();
  });

  syncButtons();
})();
