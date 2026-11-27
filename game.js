(() => {
'use strict';

/* ================= CONFIG: edit these ================= */
const CONFIG = {
  email: 'zyzaman@uwaterloo.ca',
  linkedin: '',                              // paste your LinkedIn URL
  github: 'https://github.com/Zareef09',     // verify this is your profile
  resume: ''                                 // paste a PDF URL once the résumé typos are fixed
};

/* ================= DATA (every fact comes from the résumé) ================= */
const IMG_W = 2576, IMG_H = 1438;

const DISTRICTS = [
  { id:'campus', pin:'U', tag:'CAMPUS', mx:150, my:600,
    kicker:'MISSION 01 · START HERE', title:'UNIVERSITY OF WATERLOO',
    sub:'Bachelor of Mathematics, Honours Mathematics · Expected August 2028 · Waterloo, ON',
    art:{crop:[0,600,800,350]},
    stats:[{n:'2028',l:'EXPECTED GRAD'},{n:'3',l:'CERTIFICATIONS'}],
    blocks:[{ ul:['Certifications: Google AI Professional Certificate, Google AI for App Building, JavaScript Data Structures and Algorithms.'] }] },

  { id:'drift', pin:'D', tag:'DRIFT · FOUNDER', mx:560, my:425,
    kicker:'MISSION 02 · SHIP IT SOLO', title:'DRIFT',
    sub:'Founder · May 2026 – Present · iOS self-help app for moments of anxiety (spiral → breathe → ground → log) · Waterloo, ON',
    art:{photo:'assets/rooftop.jpg', pos:'50% 36%', alt:'Cartoon rooftop garden at dusk with a hammock, string lights and a city view'},
    stats:[{n:'100+',l:'ACTIVE USERS'},{n:'391',l:'AUTOMATED TESTS'},{n:'48H',l:'TO 1.0.1 PATCH'},{n:'$0',l:'RUNNING COST'}],
    blocks:[{ ul:[
      'Designed, built, tested and launched Drift solo on the App Store (US and Canada), reaching 100+ active users with no paid marketing, after clearing App Store review for a health app, including a Guideline 2.1 request.',
      'Delivered a 1.0.1 patch within 48 hours of launch, fixing 3 user-reported bugs, gated by 391 automated tests.',
      'Reduced running costs to $0 by migrating from a FastAPI relay to direct Flutter → Supabase with RLS.',
      'Engineered offline, account-free crisis support using offline-first Hive storage and Apple/Google OAuth.',
      'Developed breathing, grounding, triage, logging and pattern insights, with PDF export for users’ clinicians.'],
      tech:['Flutter','Supabase','RLS','Hive','Apple/Google OAuth','FastAPI (earlier relay)'] }] },

  { id:'power', pin:'P', tag:'POWERSAVE', mx:2050, my:370,
    kicker:'MISSION 03 · FIND THE CHEAPEST HOUR', title:'POWERSAVE · SAVE ON HYDRO',
    sub:'Python, pytest, Next.js, TypeScript, Vercel',
    art:{crop:[1740,380,760,330]},
    stats:[{n:'5-MIN',l:'LIVE IESO PRICES'},{n:'90s',l:'LIVE CACHE'},{n:'4',l:'FETCH WORKERS'},{n:'8s',l:'TIME BUDGET'}],
    blocks:[{ ul:[
      'Web app that tells Ontario households the cheapest time to run laundry, the dishwasher or an EV charge, using live 5-minute IESO price data.',
      'Built a Python ETL service that ingests IESO 5-minute wholesale price XML, converts $/MWh to cents/kWh and serves it as JSON through a Vercel serverless API.',
      'Optimized ingestion with a 90-second live cache, a 1-hour averages cache, 4 concurrent fetch workers and an 8-second time budget, flagging data as live, delayed or stale.'],
      tech:['Python','pytest','Next.js','TypeScript','Vercel'] }] },

  { id:'arcade', pin:'H', tag:'ARCADE · HACKATHONS', mx:2450, my:690,
    kicker:'MISSION 04 · TWO HACKATHON BUILDS', title:'THE ARCADE',
    sub:'Two projects built at hackathons',
    art:{crop:[1900,580,676,300]},
    stats:[{n:'2',l:'HACKATHON BUILDS'},{n:'3',l:'PERSON TEAM (DONNA)'}],
    blocks:[
      { h:'DONNA PAULSEN · LEXIDEN LEGAL TECH HACKATHON', s:'City of Toronto, ON · Python, Tesseract OCR, VAPI, Typeform API',
        ul:['Engineered a FastAPI backend to power a KYC client-onboarding flow with VAPI (voice of Donna Paulsen from Suits), building a two-part Typeform webhook pipeline linking submissions via a hidden-field handoff.',
            'Collaborated in a 3-person team to integrate an OCR pipeline using Tesseract to extract identity data from uploaded license photos, with a custom regex engine to auto-detect names and license numbers from scanned text.'],
        tech:['Python','FastAPI','Tesseract OCR','VAPI','Typeform API'] },
      { h:'MURMUR · NEURODIVERGENT HACKATHON', s:'Etobicoke, ON · Swift 6, SwiftUI, MVVM, EventKit, WidgetKit, Supabase',
        ul:['Built a SwiftUI iOS 17+ app that streamlines “back tap and speak” tasks into Reminders or Calendar using on-device speech and EventKit, with confirm, clarify and undo.',
            'Enforced on-device privacy with no audio persistence, 3-day local history and Supabase RLS. Wired Siri, widgets and Control Center with a shared App Group flag, production ready to ship to the App Store.'],
        tech:['Swift 6','SwiftUI','MVVM','EventKit','WidgetKit','Supabase'] } ] },

  { id:'spectrum', pin:'S', tag:'SPECTRUM ENG.', mx:1035, my:330,
    kicker:'MISSION 05 · THREE TOOLS, ONE PLATFORM', title:'SPECTRUM ENGINEERING CONSORTIUM',
    sub:'Software Developer Co-op · September – December 2025 · Dhaka, BD',
    art:{crop:[700,160,700,310]},
    stats:[{n:'3→1',l:'LEGACY TOOLS'},{n:'10+',l:'ADMIN HRS SAVED / WK'},{n:'5,000+',l:'USER RECORDS'}],
    blocks:[{ ul:[
      'Engineered and deployed an internal MERN-stack HR dashboard to production on AWS (S3, CloudFront, ECS Fargate), consolidating 3 legacy third-party tools into a single platform and saving 10+ administrative hours weekly.',
      'Built a Slack-integrated data pipeline to aggregate anonymous eNPS feedback into a private internal analytics dashboard covering 5,000+ user records.',
      'Implemented authentication and role-based access control using Clerk to secure internal data access.'],
      tech:['MongoDB','Express','React','Node','AWS S3','CloudFront','ECS Fargate','Slack','Clerk'] }] },

  { id:'hall', pin:'C', tag:'CITY OF CAMBRIDGE', mx:1595, my:610,
    kicker:'MISSION 06 · KEEP THE LIGHTS ON', title:'CITY OF CAMBRIDGE, ONTARIO',
    sub:'Information Technology Analyst Co-op · January – April 2025 · Cambridge, ON',
    art:{crop:[1240,560,700,310]},
    stats:[{n:'−40%',l:'SYSTEM DOWNTIME'},{n:'171',l:'STAFF ROLLED OUT'}],
    blocks:[{ ul:[
      'Reduced system downtime by 40% by monitoring PostgreSQL queries and building PowerShell automation to proactively identify and resolve outages, accelerating help desk ticket turnaround overall.',
      'Executed end-to-end device imaging, data migration and hardware rollout for 171 staff members.'],
      tech:['PostgreSQL','PowerShell'] }] }
];
const CONTACT = { id:'contact', pin:'HI', tag:'SAY HI', mx:880, my:860, title:'TALK TO ZAREEF' };

const STATIONS = [
  { n:'LANGUAGES FM',  l:'TypeScript · JavaScript · Python · SQL · Swift · R · Racket · Rust · C/C++ · Java · Linux' },
  { n:'FRAMEWORKS FM', l:'React.js · Next.js · Express.js · FastAPI · Tailwind CSS · SwiftUI · MVVM · Flutter · EventKit · WidgetKit' },
  { n:'BACKEND FM',    l:'MongoDB · PostgreSQL · Supabase · Firebase · Prisma · SQLite · AI/ML integration' },
  { n:'TOOLS FM',      l:'Xcode · Docker · Kubernetes · GitHub Actions · GCP · Figma · Claude Code · Cursor · SCCM' },
  { n:'CONCEPTS FM',   l:'Cloud Computing · Row-level Security · API Design · Neural Networks · Encryption' }
];

const CHIPS = [
  { id:'c1', x:240,  y:940,  t:'SWIFT 6',        s:'Murmur runs on Swift 6, SwiftUI and MVVM.' },
  { id:'c2', x:1200, y:1120, t:'391 TESTS',      s:'Every Drift patch is gated by 391 automated tests.' },
  { id:'c3', x:1270, y:1020, t:'TESSERACT',      s:'Donna reads license photos with Tesseract OCR and a custom regex engine.' },
  { id:'c4', x:1520, y:1190, t:'5-MIN DATA',     s:'PowerSave reads IESO wholesale prices every 5 minutes.' },
  { id:'c5', x:1990, y:1170, t:'CLERK + RBAC',   s:'The HR dashboard sits behind Clerk and role-based access control.' },
  { id:'c6', x:2340, y:1210, t:'HIVE',           s:'Drift works offline with Hive storage and needs no account.' },
  { id:'c7', x:1680, y:430,  t:'90-SECOND CACHE',s:'PowerSave keeps live prices in a 90-second cache.' },
  { id:'c8', x:2000, y:1340, t:'POWERSHELL',     s:'PowerShell automation helped cut downtime by 40% at the City of Cambridge.' }
];

const TROPHIES = [
  { id:'first', t:'FIRST MISSION',  d:'Open any district.' },
  { id:'tour',  t:'FULL TOUR',      d:'Visit all 6 districts.' },
  { id:'chips', t:'CHIP COLLECTOR', d:'Find all 8 hidden chips.' },
  { id:'dj',    t:'DJ',             d:'Tune every radio station.' },
  { id:'code',  t:'SECRET CODE',    d:'Type HIREME.' },
  { id:'hi',    t:'SAY HI',         d:'Open the contact mission.' }
];

const TIPS = [
  'TIP: Drift cleared App Store review for a health app. Built and launched solo.',
  'TIP: A 1.0.1 patch shipped within 48 hours of launch, gated by 391 automated tests.',
  'TIP: PowerSave reads live 5-minute IESO price data to find the cheapest hour.',
  'TIP: Visit five districts and employers start to notice. Or open the phone.'
];

/* ================= helpers ================= */
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
const esc = s => String(s).replace(/[&<>"]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const starSvg = on => `<svg viewBox="0 0 24 24" class="${on ? 'on' : ''}" aria-hidden="true"><use href="#ic-star"/></svg>`;

let save = { visited: [], chips: [], trophies: [], tuned: [], cheat: false, five: false, intro: false };
try { const s = JSON.parse(localStorage.getItem('hirecity.v1')); if (s) save = Object.assign(save, s); } catch (e) {}
const persist = () => { try { localStorage.setItem('hirecity.v1', JSON.stringify(save)); } catch (e) {} };

/* sound (off by default) */
let actx = null, soundOn = false;
function beep(freqs, dur = .09) {
  if (!soundOn) return;
  try {
    actx = actx || new (window.AudioContext || window.webkitAudioContext)();
    const t = actx.currentTime;
    freqs.forEach((f, i) => {
      const o = actx.createOscillator(), g = actx.createGain();
      o.type = 'square'; o.frequency.value = f;
      g.gain.setValueAtTime(.05, t + i * dur);
      g.gain.exponentialRampToValueAtTime(.0001, t + i * dur + dur);
      o.connect(g); g.connect(actx.destination);
      o.start(t + i * dur); o.stop(t + i * dur + dur);
    });
  } catch (e) {}
}

function toast(title, body, ms = 3600) {
  const t = document.createElement('div');
  t.className = 'toast';
  t.innerHTML = `<b>${esc(title)}</b><span>${esc(body || '')}</span>`;
  $('#toasts').appendChild(t);
  setTimeout(() => { t.classList.add('out'); setTimeout(() => t.remove(), 400); }, ms);
}

function award(id) {
  if (save.trophies.includes(id)) return;
  save.trophies.push(id); persist();
  const tr = TROPHIES.find(t => t.id === id);
  toast('TROPHY: ' + tr.t, tr.d); beep([523, 659, 784]);
}

/* ================= screens ================= */
let started = false;
function showScreen(name) {
  $('#title').hidden = name !== 'title';
  $('#game').hidden = name !== 'game';
  $('#plain').hidden = name !== 'plain';
  if (name === 'game') { layout(); }
}

/* ================= loading ================= */
(function loading() {
  const urls = ['assets/city.jpg','assets/rooftop.jpg','assets/night.jpg','assets/avatar-3q.png','assets/avatar-front.png'];
  let done = 0;
  urls.forEach(u => { const i = new Image(); i.onload = i.onerror = () => { done++; }; i.src = u; });
  const t0 = performance.now(); let tip = 0;
  $('#loadTip').textContent = TIPS[0];
  const tipTimer = setInterval(() => { tip = (tip + 1) % TIPS.length; $('#loadTip').textContent = TIPS[tip]; }, 2600);
  (function tick() {
    const p = Math.min(done / urls.length, (performance.now() - t0) / 1500);
    $('#loadBar').style.width = (p * 100) + '%';
    $('#loadPct').textContent = Math.round(p * 100) + '%';
    if (p < 1) requestAnimationFrame(tick);
    else { $('#playBtn').disabled = false; $('#playBtn').focus(); clearInterval(tipTimer); }
  })();
})();

/* ================= world / camera ================= */
const vp = $('#viewport'), world = $('#world');
let S = 1, worldW = 0, worldH = 0, vw = 0, vh = 0, cam = 0, anim = 0;

function layout() {
  vw = vp.clientWidth; vh = vp.clientHeight;
  if (!vw || !vh) return;
  S = Math.max(vh / IMG_H, vw / IMG_W);
  worldW = IMG_W * S; worldH = IMG_H * S;
  world.style.width = worldW + 'px'; world.style.height = worldH + 'px';
  setCam(cam);
}
function setCam(x) {
  cam = Math.max(0, Math.min(Math.max(0, worldW - vw), x));
  world.style.transform = `translate3d(${-cam}px,${vh - worldH}px,0)`;
  updateRadar();
}
function travelTo(xImg, cb) {
  cancelAnimationFrame(anim);
  const target = xImg * S - vw / 2, start = cam, d = Math.max(0, Math.min(worldW - vw, target)) - start;
  if (Math.abs(d) < 40) { cb && cb(); return; }
  const dur = Math.min(1500, 450 + Math.abs(d) * .55), t0 = performance.now();
  $('#streaks').classList.add('on'); beep([196, 262, 330], .07);
  const step = t => {
    const k = Math.min(1, (t - t0) / dur), e = k < .5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2;
    setCam(start + d * e);
    if (k < 1) anim = requestAnimationFrame(step);
    else { $('#streaks').classList.remove('on'); cb && cb(); }
  };
  anim = requestAnimationFrame(step);
}

/* drag to pan */
let drag = null, moved = false, justDragged = false;
vp.addEventListener('pointerdown', e => { drag = { x: e.clientX, cam, id: e.pointerId }; moved = false; });
vp.addEventListener('pointermove', e => {
  if (!drag) return;
  const dx = e.clientX - drag.x;
  if (!moved && Math.abs(dx) > 6) { moved = true; vp.classList.add('drag'); cancelAnimationFrame(anim); $('#streaks').classList.remove('on'); try { vp.setPointerCapture(drag.id); } catch (er) {} hideHint(); }
  if (moved) setCam(drag.cam - dx);
});
const endDrag = () => { if (moved) { justDragged = true; setTimeout(() => justDragged = false, 60); } drag = null; vp.classList.remove('drag'); };
vp.addEventListener('pointerup', endDrag); vp.addEventListener('pointercancel', endDrag);
vp.addEventListener('wheel', e => { e.preventDefault(); cancelAnimationFrame(anim); setCam(cam + (Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY)); hideHint(); }, { passive: false });
window.addEventListener('resize', layout);

function hideHint() { const h = $('#hint'); if (h) h.style.opacity = 0; }

/* ================= markers + chips ================= */
function buildMarkers() {
  const m = $('#markers'); m.innerHTML = '';
  [...DISTRICTS, CONTACT].forEach(d => {
    const b = document.createElement('button');
    b.className = 'marker' + (d.id === 'contact' ? ' say' : '');
    b.dataset.id = d.id;
    b.style.left = (d.mx / IMG_W * 100) + '%'; b.style.top = (d.my / IMG_H * 100) + '%';
    b.setAttribute('aria-label', d.tag + ': ' + d.title);
    b.innerHTML = `<span class="pin">${d.pin}</span><span class="tag">${esc(d.tag)}</span>`;
    b.addEventListener('click', () => { if (justDragged) return; hideHint(); openMission(d.id); });
    m.appendChild(b);
  });
  refreshMarkers();
}
function refreshMarkers() {
  $$('.marker').forEach(b => b.classList.toggle('done', save.visited.includes(b.dataset.id)));
  $$('#radarDots .rd').forEach(r => r.classList.toggle('done', save.visited.includes(r.dataset.id)));
}
function buildChips() {
  const c = $('#chips'); c.innerHTML = '';
  CHIPS.forEach(ch => {
    if (save.chips.includes(ch.id)) return;
    const b = document.createElement('button');
    b.className = 'chip'; b.dataset.id = ch.id;
    b.style.left = (ch.x / IMG_W * 100) + '%'; b.style.top = (ch.y / IMG_H * 100) + '%';
    b.setAttribute('aria-label', 'Hidden chip, collect it');
    b.innerHTML = '<svg viewBox="0 0 40 24" aria-hidden="true"><use href="#ic-chip"/></svg>';
    b.addEventListener('click', () => {
      if (justDragged) return; hideHint();
      b.classList.add('got'); setTimeout(() => b.remove(), 500);
      save.chips.push(ch.id); persist(); $('#chipN').textContent = save.chips.length;
      toast('CHIP: ' + ch.t, ch.s); beep([660, 880]);
      if (save.chips.length === CHIPS.length) award('chips');
    });
    c.appendChild(b);
  });
  $('#chipN').textContent = save.chips.length;
}

/* ================= HUD ================= */
function starCount() { return save.cheat ? 5 : Math.min(5, save.visited.length); }
function updateStars(newIdx) {
  const n = starCount();
  $('#stars').innerHTML = [0,1,2,3,4].map(i => starSvg(i < n)).join('');
  $('#stars').setAttribute('aria-label', n + ' of 5 stars');
  if (typeof newIdx === 'number') { const s = $$('#stars svg')[newIdx]; if (s) s.classList.add('new'); }
  $('#starNote').textContent = n < 5 ? `${n} / 5 · VISIT ${5 - n} MORE` : 'EMPLOYERS WANT YOU';
}
function buildRadar() {
  const r = $('#radarDots'); r.innerHTML = '';
  [...DISTRICTS, CONTACT].forEach(d => {
    const e = document.createElement('div');
    e.className = 'rd' + (d.id === 'contact' ? ' say' : ''); e.dataset.id = d.id;
    e.style.left = (d.mx / IMG_W * 100) + '%'; e.title = d.tag;
    r.appendChild(e);
  });
  $('#radar').addEventListener('click', e => {
    const rect = e.currentTarget.getBoundingClientRect();
    travelTo((e.clientX - rect.left) / rect.width * IMG_W);
  });
}
function updateRadar() {
  const v = $('#radarView'); if (!v || !worldW) return;
  v.style.left = (cam / worldW * 100) + '%'; v.style.width = Math.min(100, vw / worldW * 100) + '%';
}

/* radio */
let station = -1;
function tune(dir) {
  station = station < 0 ? (dir > 0 ? 0 : STATIONS.length - 1) : (station + dir + STATIONS.length) % STATIONS.length;
  const s = STATIONS[station];
  $('#radioName').textContent = s.n; $('#radioList').textContent = s.l;
  beep([392, 523], .06);
  if (!save.tuned.includes(station)) { save.tuned.push(station); persist(); if (save.tuned.length === STATIONS.length) award('dj'); }
}

/* ================= mission sheet ================= */
let lastFocus = null;
const linkBtn = (label, url, cls = '') => url
  ? `<a class="lnk ${cls}" href="${esc(url)}" target="_blank" rel="noopener">${esc(label)} ↗</a>`
  : `<span class="lnk off" title="Link coming soon">${esc(label)} · SOON</span>`;

function nextUnvisited() { return DISTRICTS.find(d => !save.visited.includes(d.id)); }

function openMission(id) {
  closePhone(); hideIntro();
  const d = id === 'contact' ? CONTACT : DISTRICTS.find(x => x.id === id);
  const first = id !== 'contact' && !save.visited.includes(id);
  const art = $('#mArt'); art.className = 'm-art'; art.innerHTML = '';

  if (id === 'contact') {
    art.classList.add('photo');
    art.innerHTML = '<img src="assets/night.jpg" alt="Cartoon night street with neon signs, a parked scooter and Zareef smiling by the seafront">';
    $('#mKicker').textContent = 'FINAL MISSION · AFTER HOURS';
    $('#mTitle').textContent = d.title;
    $('#mSub').textContent = 'Open to Winter 2027 co-op roles';
    $('#mStats').innerHTML = '';
    $('#mBlocks').innerHTML = `
      <p class="say-line">“Let’s build something good together.”</p>
      <div class="block"><p style="font-size:14px;line-height:1.55;margin:0 0 6px">University of Waterloo Honours Math student building iOS apps (Swift, SwiftUI, Flutter) and full-stack products (TypeScript, Python). Email is the fastest way to reach me.</p>
      <span class="mono-addr">${esc(CONFIG.email)}</span>
      <div class="link-row">
        <button class="lnk alt2" id="copyMail">COPY EMAIL</button>
        <a class="lnk" href="mailto:${esc(CONFIG.email)}">EMAIL ↗</a>
        ${linkBtn('LINKEDIN', CONFIG.linkedin, 'alt')}
        ${linkBtn('GITHUB', CONFIG.github, 'alt')}
        ${linkBtn('RÉSUMÉ PDF', CONFIG.resume, 'alt2')}
      </div></div>`;
    $('#mActions').innerHTML = '<button class="btn btn-sun" id="mDone">BACK TO THE CITY</button><button class="btn btn-cream" id="mPlain">PLAIN RÉSUMÉ</button>';
    award('hi');
  } else {
    if (d.art.photo) {
      art.classList.add('photo');
      art.innerHTML = `<img src="${d.art.photo}" alt="${esc(d.art.alt || '')}" style="object-position:${d.art.pos || '50% 50%'}">`;
    } else {
      const [x, y, w, h] = d.art.crop;
      art.innerHTML = `<div class="crop" style="aspect-ratio:${w}/${h}"><img class="big" src="assets/city.jpg" alt="" style="width:${IMG_W / w * 100}%;left:${-x / w * 100}%;top:${-y / h * 100}%"></div>`;
    }
    if (first) art.insertAdjacentHTML('beforeend', '<div class="m-stamp">MISSION PASSED<small>EMPLOYER INTEREST +1 ★</small></div>');
    $('#mKicker').textContent = d.kicker; $('#mTitle').textContent = d.title; $('#mSub').textContent = d.sub;
    $('#mStats').innerHTML = (d.stats || []).map(s => `<div class="stat"><b>${esc(s.n)}</b><span>${esc(s.l)}</span></div>`).join('');
    $('#mBlocks').innerHTML = d.blocks.map(b => `<div class="block">${b.h ? `<h3>${esc(b.h)}</h3>` : ''}${b.s ? `<p class="bsub">${esc(b.s)}</p>` : ''}<ul>${b.ul.map(li => `<li>${esc(li)}</li>`).join('')}</ul>${b.tech ? `<div class="techs">${b.tech.map(t => `<span>${esc(t)}</span>`).join('')}</div>` : ''}</div>`).join('');
    const nx = DISTRICTS.find(x => x.id !== id && !save.visited.includes(x.id) && !(first && false));
    $('#mActions').innerHTML = (nx ? `<button class="btn btn-sun" id="mNext">NEXT: ${esc(nx.tag)} →</button>` : '<button class="btn btn-sun" id="mTalk">ALL DONE · SAY HI →</button>') + '<button class="btn btn-cream" id="mDone">BACK TO THE CITY</button>';
    if (first) {
      save.visited.push(id); persist(); refreshMarkers();
      const n = starCount(); updateStars(n - 1);
      toast('MISSION PASSED', `Employer interest ${n} / 5`); beep([523, 659, 784, 1047], .08);
      award('first');
      if (DISTRICTS.every(x => save.visited.includes(x.id))) award('tour');
      if (n >= 5 && !save.five) { save.five = true; persist(); setTimeout(showFive, 900); }
      // fix "next" target now that this one counts as visited
      const nx2 = DISTRICTS.find(x => !save.visited.includes(x.id));
      const nb = $('#mNext');
      if (nb && nx2) nb.textContent = 'NEXT: ' + nx2.tag + ' →';
      if (nb && !nx2) { nb.id = 'mTalk'; nb.textContent = 'ALL DONE · SAY HI →'; }
    }
  }

  const ov = $('#mission'); ov.hidden = false; $('.sheet', ov).scrollTop = 0;
  lastFocus = document.activeElement; $('#mClose').focus();

  const go = (fn) => { closeMission(); fn(); };
  $('#mDone') && $('#mDone').addEventListener('click', closeMission);
  $('#mPlain') && $('#mPlain').addEventListener('click', () => go(openPlain));
  $('#mTalk') && $('#mTalk').addEventListener('click', () => go(() => travelTo(CONTACT.mx, () => openMission('contact'))));
  $('#mNext') && $('#mNext').addEventListener('click', () => {
    const t = DISTRICTS.find(x => !save.visited.includes(x.id));
    go(() => travelTo(t.mx, () => openMission(t.id)));
  });
  $('#copyMail') && $('#copyMail').addEventListener('click', () => copyText(CONFIG.email));
}
function closeMission() { $('#mission').hidden = true; if (lastFocus && lastFocus.focus) { try { lastFocus.focus(); } catch (e) {} } }
$('#mClose').addEventListener('click', closeMission);
$('#mission').addEventListener('click', e => { if (e.target.id === 'mission') closeMission(); });

function copyText(t) {
  try { navigator.clipboard.writeText(t).then(() => toast('COPIED', t), () => toast('COPY BLOCKED', 'Select the address and copy it manually.')); }
  catch (e) { toast('COPY BLOCKED', 'Select the address and copy it manually.'); }
}

/* five-star banner */
function showFive() { $('#five').hidden = false; beep([523, 659, 784, 1047, 1319], .09); }
$('#fiveX').addEventListener('click', () => { $('#five').hidden = true; });
$('#fiveGo').addEventListener('click', () => { $('#five').hidden = true; travelTo(CONTACT.mx, () => openMission('contact')); });

/* ================= phone ================= */
let tab = 'contacts';
function openPhone() { hideIntro(); $('#phone').hidden = false; renderPhone(); }
function closePhone() { $('#phone').hidden = true; }
$('#phoneBtn').addEventListener('click', () => { $('#phone').hidden ? openPhone() : closePhone(); });
$('#phoneX').addEventListener('click', closePhone);
$$('.tabs button').forEach(b => b.addEventListener('click', () => { tab = b.dataset.tab; renderPhone(); }));

function renderPhone() {
  $$('.tabs button').forEach(b => b.setAttribute('aria-selected', b.dataset.tab === tab));
  const body = $('#phoneBody');
  if (tab === 'contacts') {
    body.innerHTML = `<h4>CONTACTS</h4>
      <div class="prow"><div>Zareef Y. Zaman<small>${esc(CONFIG.email)}</small></div><div style="display:flex;gap:6px"><button id="pCopy">COPY</button><a href="mailto:${esc(CONFIG.email)}">EMAIL</a></div></div>
      <div class="prow"><div>LinkedIn</div>${CONFIG.linkedin ? `<a href="${esc(CONFIG.linkedin)}" target="_blank" rel="noopener">OPEN ↗</a>` : '<span class="off prow-off" style="font-size:11px;padding:5px 10px;border:3px dashed #7A6B5E;color:#7A6B5E">SOON</span>'}</div>
      <div class="prow"><div>GitHub</div>${CONFIG.github ? `<a href="${esc(CONFIG.github)}" target="_blank" rel="noopener">OPEN ↗</a>` : '<span style="font-size:11px">SOON</span>'}</div>
      <div class="prow"><div>Talk in person<small>Opens the final mission</small></div><button id="pHi" class="go">GO</button></div>`;
    $('#pCopy').addEventListener('click', () => copyText(CONFIG.email));
    $('#pHi').addEventListener('click', () => { closePhone(); travelTo(CONTACT.mx, () => openMission('contact')); });
  } else if (tab === 'docs') {
    body.innerHTML = `<h4>DOCS</h4>
      <div class="prow"><div>Résumé PDF</div>${CONFIG.resume ? `<a href="${esc(CONFIG.resume)}" target="_blank" rel="noopener">OPEN ↗</a>` : '<span style="font-size:11px">SOON</span>'}</div>
      <div class="prow"><div>Plain résumé<small>Every fact, no game</small></div><button id="pPlain">OPEN</button></div>`;
    $('#pPlain').addEventListener('click', () => { closePhone(); openPlain(); });
  } else if (tab === 'map') {
    body.innerHTML = `<h4>MAP</h4>` + DISTRICTS.map(d => `<div class="prow"><div>${save.visited.includes(d.id) ? '✓ ' : ''}${esc(d.tag)}<small>${esc(d.title)}</small></div><button class="go" data-go="${d.id}">GO</button></div>`).join('')
      + `<div class="prow"><div>SAY HI<small>Contact</small></div><button class="go" data-go="contact">GO</button></div>`;
    $$('[data-go]', body).forEach(b => b.addEventListener('click', () => {
      const d = b.dataset.go === 'contact' ? CONTACT : DISTRICTS.find(x => x.id === b.dataset.go);
      closePhone(); travelTo(d.mx, () => openMission(d.id));
    }));
  } else {
    body.innerHTML = `<h4>TROPHIES ${save.trophies.length}/${TROPHIES.length}</h4>` + TROPHIES.map(t => `<div class="trophy ${save.trophies.includes(t.id) ? 'got' : ''}"><i></i><div><b>${esc(t.t)}</b><span>${esc(t.d)}</span></div></div>`).join('');
  }
}

/* ================= plain résumé ================= */
function renderPlain() {
  const get = id => DISTRICTS.find(d => d.id === id);
  const sect = (title, ids) => `<h2>${title}</h2>` + ids.map(id => {
    const d = get(id);
    return d.blocks.map((b, i) => `<h3>${esc(b.h || d.title)}</h3><p class="pm">${esc(b.s || d.sub)}</p><ul>${b.ul.map(li => `<li>${esc(li)}</li>`).join('')}</ul>`).join('');
  }).join('');
  const link = (l, u) => u ? `<a class="lnk" href="${esc(u)}" target="_blank" rel="noopener">${l} ↗</a>` : '';
  $('#plain').innerHTML = `<div class="pwrap">
    <div class="ptop"><button class="btn btn-sun" id="plainBack">${started ? '← BACK TO THE CITY' : '▶ PLAY THE GAME'}</button></div>
    <h1>ZAREEF YEASIN ZAMAN</h1>
    <p class="pm">Software developer · iOS and full-stack · Waterloo, ON</p>
    <p><a href="mailto:${esc(CONFIG.email)}">${esc(CONFIG.email)}</a></p>
    <div class="links">${link('LINKEDIN', CONFIG.linkedin)}${link('GITHUB', CONFIG.github)}${link('RÉSUMÉ PDF', CONFIG.resume)}</div>
    ${sect('EDUCATION', ['campus'])}
    ${sect('EXPERIENCE', ['drift', 'spectrum', 'hall'])}
    ${sect('PROJECTS', ['arcade', 'power'])}
    <h2>TECHNICAL SKILLS</h2>
    <div class="sk">${STATIONS.map((s, i) => `<p><b>${['Languages','Frameworks &amp; Libraries','Databases &amp; Backend','Tools','Concepts'][i]}:</b> ${esc(s.l.replace(/ · /g, ', '))}</p>`).join('')}</div>
  </div>`;
  $('#plainBack').addEventListener('click', () => { startGame(); });
}
function openPlain() { renderPlain(); showScreen('plain'); $('#plain').scrollTop = 0; }

/* ================= intro + start ================= */
function hideIntro() { const i = $('#intro'); if (i && !i.hidden) { i.hidden = true; save.intro = true; persist(); } }
$('#introX').addEventListener('click', hideIntro);

function startGame() {
  showScreen('game');
  if (!started) {
    started = true;
    buildMarkers(); buildChips(); buildRadar(); updateStars(); refreshMarkers();
    setCam(880 * S - vw / 2);
    if (!save.intro) { $('#intro').hidden = false; setTimeout(hideIntro, 12000); }
    setTimeout(hideHint, 9000);
  }
}
$('#playBtn').addEventListener('click', startGame);
$('#skipBtn').addEventListener('click', openPlain);
$('#plainBtn').addEventListener('click', openPlain);
$('#radioNext').addEventListener('click', () => tune(1));
$('#radioPrev').addEventListener('click', () => tune(-1));
$('#soundBtn').addEventListener('click', e => {
  soundOn = !soundOn; e.currentTarget.textContent = soundOn ? 'SOUND ON' : 'SOUND OFF';
  e.currentTarget.setAttribute('aria-pressed', soundOn); beep([523, 784]);
});

/* ================= keyboard + cheat ================= */
let buf = '';
window.addEventListener('keydown', e => {
  if (e.key === 'Escape') {
    if (!$('#five').hidden) $('#five').hidden = true;
    else if (!$('#phone').hidden) closePhone();
    else if (!$('#mission').hidden) closeMission();
    return;
  }
  if ($('#game').hidden) return;
  if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
    if (!$('#mission').hidden) return;
    cancelAnimationFrame(anim); setCam(cam + (e.key === 'ArrowRight' ? 220 : -220)); hideHint(); e.preventDefault(); return;
  }
  if (e.key.length === 1) {
    buf = (buf + e.key.toUpperCase()).slice(-6);
    if (buf === 'HIREME' && !save.cheat) {
      save.cheat = true; persist(); updateStars(4); award('code');
      toast('CHEAT ACTIVATED', 'Five stars, no questions asked.'); setTimeout(showFive, 700);
    }
  }
});

})();
