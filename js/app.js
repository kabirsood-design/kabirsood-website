/* ============================================================
   AshKicker — Main App Logic
   ============================================================ */

// ── State ────────────────────────────────────────────────────
let S = null; // loaded from localStorage
let timerInterval = null;
let cravingInterval = null;
let breatheInterval = null;
let introPanel = 0;
let selectedGoalIdx = null;
let achQueue = [];
let achShowing = false;

const KEY = 'ashkicker_v1';

// ── Init ─────────────────────────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  S = loadState();
  if (S && S.user) {
    showMainApp();
  } else {
    // Set default datetime for onboarding
    const now = new Date();
    now.setMinutes(now.getMinutes() - now.getTimezoneOffset());
    const el = document.getElementById('inp-date');
    if (el) el.value = now.toISOString().slice(0, 16);
    showScreen('s-intro');
  }
  buildGoalGrids();
});

// ── Persistence ──────────────────────────────────────────────
function loadState() {
  try { return JSON.parse(localStorage.getItem(KEY)) || null; } catch { return null; }
}
function saveState() {
  localStorage.setItem(KEY, JSON.stringify(S));
}

function defaultState(user, goal) {
  return { user, goal, xp: 0, cravings: 0, unlockedAch: [], lastCheck: Date.now() };
}

// ── Screen Router ─────────────────────────────────────────────
function showScreen(id) {
  document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
  const el = document.getElementById(id);
  if (el) el.classList.add('active');
}

function showMainApp() {
  document.getElementById('nav').classList.add('visible');
  showScreen('s-home');
  refreshAll();
  startTimer();
  updateNandu();
}

function goTab(id) {
  showScreen(id);
  document.querySelectorAll('.nav-btn').forEach(b => {
    b.classList.toggle('active', b.dataset.tab === id);
  });
  if (id === 's-health')  renderTimeline();
  if (id === 's-ach')     renderAchievements();
  if (id === 's-goals')   renderGoals();
  if (id === 's-profile') renderProfile();
}

// ── Intro ─────────────────────────────────────────────────────
function advanceIntro() {
  const panels = document.querySelectorAll('.story-panel');
  const dots   = document.querySelectorAll('#storyDots .dot');
  const btn    = document.getElementById('introBtn');

  if (introPanel < panels.length - 1) {
    panels[introPanel].classList.remove('active');
    dots[introPanel].classList.remove('on');
    introPanel++;
    panels[introPanel].classList.add('active');
    dots[introPanel].classList.add('on');
    if (introPanel === panels.length - 1) btn.textContent = "Let's Start! 🚀";
  } else {
    skipIntro();
  }
}

function skipIntro() {
  if (S && S.user) { showMainApp(); return; }
  showScreen('s-onboard');
}

// ── Onboarding ────────────────────────────────────────────────
function obNext(step) {
  if (step === 1) {
    const name = document.getElementById('inp-name').value.trim();
    if (!name) { showToast('Please enter your name!', 'error'); return; }
    activateStep(2);
  } else if (step === 2) {
    const dt = document.getElementById('inp-date').value;
    if (!dt) { showToast('Please pick your quit date!', 'error'); return; }
    activateStep(3);
  } else if (step === 3) {
    const cigs = parseInt(document.getElementById('inp-cigs').value);
    const cost = parseFloat(document.getElementById('inp-cost').value);
    if (!cigs || cigs < 1) { showToast('How many cigarettes per day?', 'error'); return; }
    if (!cost || cost < 1) { showToast('Enter cost per pack!', 'error'); return; }
    activateStep(4);
  }
}

function obBack(step) { activateStep(step - 1); }

function activateStep(n) {
  document.querySelectorAll('.ob-step').forEach(s => s.classList.remove('active'));
  const el = document.querySelector(`.ob-step[data-step="${n}"]`);
  if (el) el.classList.add('active');
}

function obFinish() {
  const name    = document.getElementById('inp-name').value.trim();
  const dt      = document.getElementById('inp-date').value;
  const cigs    = parseInt(document.getElementById('inp-cigs').value);
  const cost    = parseFloat(document.getElementById('inp-cost').value);
  const perPack = parseInt(document.getElementById('inp-perpack').value) || 20;

  if (selectedGoalIdx === null) { showToast('Pick a goal first!', 'error'); return; }

  let goalName, goalEmoji, goalAmount;
  if (selectedGoalIdx === GOAL_PRESETS.length - 1) {
    goalName   = document.getElementById('inp-gname').value.trim() || 'My Goal';
    goalAmount = parseFloat(document.getElementById('inp-gamount').value) || 10000;
    goalEmoji  = '🎯';
  } else {
    const g = GOAL_PRESETS[selectedGoalIdx];
    goalName = g.name; goalAmount = g.amount; goalEmoji = g.emoji;
  }

  S = defaultState(
    { name, quitDate: new Date(dt).getTime(), cigsPerDay: cigs, costPerPack: cost, perPack },
    { name: goalName, amount: goalAmount, emoji: goalEmoji }
  );
  saveState();
  unlockAch('goal_set');
  unlockAch('nandu_approved');
  showMainApp();
}

// ── Build goal grids ──────────────────────────────────────────
function buildGoalGrids() {
  ['goalGrid', 'goalGrid2'].forEach(gid => {
    const el = document.getElementById(gid);
    if (!el) return;
    el.innerHTML = GOAL_PRESETS.map((g, i) => `
      <div class="g-option" data-idx="${i}" onclick="selectGoal(${i},'${gid}')">
        <span class="ge">${g.emoji}</span>
        <span class="gn">${g.name}</span>
        <span class="ga">${g.amount ? '₹' + g.amount.toLocaleString('en-IN') : 'Set amount'}</span>
      </div>`).join('');
  });
}

function selectGoal(idx, gridId) {
  selectedGoalIdx = idx;
  const grid = document.getElementById(gridId);
  grid.querySelectorAll('.g-option').forEach((o, i) => o.classList.toggle('sel', i === idx));
  const isCustom = idx === GOAL_PRESETS.length - 1;
  const wrap = gridId === 'goalGrid' ? 'customGoalWrap' : 'customGoalWrap2';
  document.getElementById(wrap).style.display = isCustom ? 'block' : 'none';
}

// ── Timer ─────────────────────────────────────────────────────
function startTimer() {
  if (timerInterval) clearInterval(timerInterval);
  tickTimer();
  timerInterval = setInterval(tickTimer, 1000);
}

function tickTimer() {
  if (!S?.user) return;
  const elapsed = Date.now() - S.user.quitDate;
  const secs  = Math.floor(elapsed / 1000);
  const mins  = Math.floor(secs / 60);
  const hours = Math.floor(mins / 60);
  const days  = Math.floor(hours / 24);

  set('tDays', days);
  set('tHrs',  hours % 24);
  set('tMins', mins % 60);
  set('tSecs', secs % 60);

  // Streak = days continuously (simple: same as days elapsed)
  set('streakVal', days);

  // Cigarettes avoided
  const cigsPerMin = S.user.cigsPerDay / (24 * 60);
  const cigsAvoided = Math.floor(cigsPerMin * mins);
  const costPerCig  = S.user.costPerPack / S.user.perPack;
  const moneySaved  = cigsAvoided * costPerCig;
  const lifeMinutes = cigsAvoided * LIFE_MINUTES_PER_CIGARETTE;

  set('cigsStat',  cigsAvoided.toLocaleString('en-IN'));
  set('cigsLife',  '+' + fmtLife(lifeMinutes));
  set('moneyStat', '₹' + Math.floor(moneySaved).toLocaleString('en-IN'));

  const dailySaving = costPerCig * S.user.cigsPerDay;
  set('moneyDaily', '₹' + Math.round(dailySaving) + ' / day');

  // Goal progress
  if (S.goal) {
    const pct = Math.min(100, (moneySaved / S.goal.amount) * 100);
    set('homeGoalEmoji', S.goal.emoji);
    set('homeGoalName',  S.goal.name);
    set('homeGoalPct',   Math.floor(pct) + '%');
    set('homeGoalSub',   '₹' + Math.floor(moneySaved).toLocaleString('en-IN') + ' / ₹' + S.goal.amount.toLocaleString('en-IN'));
    const bar = document.getElementById('homeGoalBar');
    if (bar) bar.style.width = pct + '%';
  }

  // Life gained display
  set('lifeGained', fmtLife(lifeMinutes));

  // Lung bar (max at 1 year = 525600 mins smoke-free)
  const lungPct = Math.min(95, (mins / 525600) * 100);
  const lb = document.getElementById('lungBar');
  if (lb) lb.style.width = lungPct + '%';

  // Sub text on hero
  if (days >= 30) set('heroSub', '30+ days. You are ABSOLUTELY legendary. 🏆');
  else if (days >= 7) set('heroSub', 'A week down. Your lungs are throwing a party! 🫁');
  else if (days >= 1) set('heroSub', days + ' day' + (days > 1 ? 's' : '') + ' strong. Nandu is dancing. 🕺');
  else set('heroSub', 'Every second without a cigarette counts. Go! 💪');

  // Level display
  const lvl = getLevel();
  set('homeLevel', 'Lv ' + lvl.level);

  checkAchievements(elapsed, cigsAvoided, moneySaved, days);
  saveState();
}

function fmtLife(mins) {
  if (mins < 60) return Math.floor(mins) + ' min';
  const h = Math.floor(mins / 60);
  if (h < 24) return h + ' hr';
  return Math.floor(h / 24) + ' days';
}

// ── Render Goals tab ──────────────────────────────────────────
function renderGoals() {
  if (!S?.goal) return;
  const elapsed  = Date.now() - S.user.quitDate;
  const mins     = elapsed / 60000;
  const cigsAv   = (S.user.cigsPerDay / (24 * 60)) * mins;
  const saved    = cigsAv * (S.user.costPerPack / S.user.perPack);
  const daily    = (S.user.costPerPack / S.user.perPack) * S.user.cigsPerDay;
  const pct      = Math.min(100, (saved / S.goal.amount) * 100);
  const remain   = Math.max(0, S.goal.amount - saved);
  const etaDays  = daily > 0 ? Math.ceil(remain / daily) : '∞';

  set('goalEmoji',  S.goal.emoji);
  set('goalTarget', '₹' + S.goal.amount.toLocaleString('en-IN'));
  set('goalSaved',  '₹' + Math.floor(saved).toLocaleString('en-IN') + ' saved so far');
  set('goalPct',    Math.floor(pct) + '%');
  set('goalRemain', '₹' + Math.floor(remain).toLocaleString('en-IN'));
  set('goalETA',    etaDays === '∞' ? '—' : etaDays);
  set('savDay',   '₹' + Math.round(daily));
  set('savWeek',  '₹' + Math.round(daily * 7));
  set('savMonth', '₹' + Math.round(daily * 30));
  set('savYear',  '₹' + Math.round(daily * 365));

  const bar = document.getElementById('goalBar');
  if (bar) bar.style.width = pct + '%';
}

// ── Render Health tab ─────────────────────────────────────────
function renderTimeline() {
  if (!S?.user) return;
  const elapsedMins = (Date.now() - S.user.quitDate) / 60000;
  const tl = document.getElementById('timeline');
  if (!tl) return;

  // Next upcoming milestone tag on home
  const nextM = HEALTH_MILESTONES.find(m => m.minutes > elapsedMins);
  if (nextM) {
    const rem = nextM.minutes - elapsedMins;
    set('healthNextTag', 'Next: ' + fmtDuration(rem));
  }

  tl.innerHTML = HEALTH_MILESTONES.map(m => {
    const done = elapsedMins >= m.minutes;
    return `
    <div class="tl-item">
      <div class="tl-dot ${done ? 'done' : 'soon'}">${m.icon}</div>
      <div style="flex:1">
        <div class="${done ? 'tl-time-done' : 'tl-time-soon'}">${fmtMilestoneTime(m.minutes)}</div>
        <div class="tl-title">${m.title}</div>
        <div class="tl-desc">${m.desc}</div>
      </div>
      ${done ? '<span class="tag tag-green" style="align-self:flex-start;flex-shrink:0">✓ Done</span>' : ''}
    </div>`;
  }).join('');

  // Health snapshot on home (first 3)
  const snap = document.getElementById('healthSnap');
  if (snap) {
    const shown = HEALTH_MILESTONES.slice(0, 4);
    snap.innerHTML = shown.map(m => {
      const done = elapsedMins >= m.minutes;
      return `
      <div style="display:flex;align-items:center;gap:12px;padding:8px 0;border-bottom:1px solid var(--border)">
        <span style="font-size:1.3rem;width:28px;text-align:center;${done ? '' : 'filter:grayscale(1) opacity(.4)'}">${m.icon}</span>
        <div style="flex:1">
          <div style="font-size:.88rem;font-weight:700;${done ? '' : 'color:var(--text3)'}">${m.title}</div>
          <div style="font-size:.75rem;color:var(--text2)">${fmtMilestoneTime(m.minutes)}</div>
        </div>
        <span class="tag ${done ? 'tag-green' : 'tag-coral'}">${done ? '✓' : '⏳'}</span>
      </div>`;
    }).join('');
  }
}

function fmtMilestoneTime(mins) {
  if (mins < 60)      return mins + ' minutes';
  if (mins < 1440)    return Math.round(mins / 60) + ' hours';
  if (mins < 10080)   return Math.round(mins / 1440) + ' days';
  if (mins < 43200)   return Math.round(mins / 10080) + ' weeks';
  if (mins < 525600)  return Math.round(mins / 43200) + ' months';
  return Math.round(mins / 525600) + ' years';
}

function fmtDuration(mins) {
  if (mins < 60)     return Math.ceil(mins) + 'm';
  if (mins < 1440)   return Math.ceil(mins / 60) + 'h';
  return Math.ceil(mins / 1440) + 'd';
}

// ── Render Achievements tab ───────────────────────────────────
function renderAchievements() {
  if (!S) return;
  const lvl = getLevel();
  set('achLevel',     lvl.level);
  set('achLevelName', lvl.name);
  set('achXP',        S.xp + ' / ' + lvl.maxXP + ' XP');
  const pct = lvl.maxXP === Infinity ? 99 : ((S.xp - lvl.minXP) / (lvl.maxXP - lvl.minXP)) * 100;
  const xpBar = document.getElementById('xpBar');
  if (xpBar) xpBar.style.width = Math.min(100, pct) + '%';

  const unlocked = S.unlockedAch || [];
  set('achCount', unlocked.length + ' / ' + ACHIEVEMENTS.length);

  const grid = document.getElementById('achGrid');
  if (!grid) return;
  grid.innerHTML = ACHIEVEMENTS.map(a => {
    const done = unlocked.includes(a.id);
    return `
    <div class="ach-tile ${done ? 'unlocked' : 'locked'}" title="${a.desc}">
      <span class="ach-icon">${a.icon}</span>
      <span class="ach-name">${a.name}</span>
    </div>`;
  }).join('');
}

// ── Render Profile tab ────────────────────────────────────────
function renderProfile() {
  if (!S?.user) return;
  set('profName',     S.user.name);
  set('profSince',    'Quit since ' + new Date(S.user.quitDate).toLocaleDateString('en-IN', { day:'numeric', month:'short', year:'numeric' }));
  set('profXP',       (S.xp || 0).toLocaleString('en-IN'));
  set('profCravings', (S.cravings || 0).toLocaleString('en-IN'));
}

// ── Nandu Message ─────────────────────────────────────────────
function updateNandu() {
  if (!S) return;
  const h = new Date().getHours();
  let pool;
  if (h < 12) pool = NANDU_DIALOGUES.greet_morning;
  else if (h < 17) pool = NANDU_DIALOGUES.greet_afternoon;
  else pool = NANDU_DIALOGUES.greet_evening;
  const msg = pool[Math.floor(Math.random() * pool.length)];
  set('nanduMsg', msg);
}

// ── Achievement System ────────────────────────────────────────
function checkAchievements(elapsed, cigsAvoided, moneySaved, days) {
  const mins = elapsed / 60000;
  const hrs  = mins / 60;

  const checks = [
    ['first_20min', mins >= 20],
    ['first_hour',  hrs  >= 1],
    ['first_8hr',   hrs  >= 8],
    ['first_day',   days >= 1],
    ['first_3day',  days >= 3],
    ['first_week',  days >= 7],
    ['first_2week', days >= 14],
    ['first_month', days >= 30],
    ['first_3month',days >= 90],
    ['first_year',  days >= 365],
    ['streak_3',    days >= 3],
    ['streak_7',    days >= 7],
    ['streak_14',   days >= 14],
    ['streak_30',   days >= 30],
    ['money_100',   moneySaved >= 100],
    ['money_500',   moneySaved >= 500],
    ['money_1000',  moneySaved >= 1000],
    ['money_5000',  moneySaved >= 5000],
    ['money_10000', moneySaved >= 10000],
    ['cigs_10',     cigsAvoided >= 10],
    ['cigs_50',     cigsAvoided >= 50],
    ['cigs_100',    cigsAvoided >= 100],
    ['cigs_500',    cigsAvoided >= 500],
    ['cigs_1000',   cigsAvoided >= 1000],
    ['craving_1',   (S.cravings || 0) >= 1],
    ['craving_10',  (S.cravings || 0) >= 10],
    ['craving_50',  (S.cravings || 0) >= 50],
    ['health_20min',mins >= 20],
    ['health_8hr',  hrs  >= 8],
    ['health_48hr', hrs  >= 48],
    ['health_week', days >= 7],
    ['weekend',     days >= 2],
    ['night_owl',   hrs  >= 1],
  ];

  checks.forEach(([id, cond]) => { if (cond) unlockAch(id); });

  // Goal reached
  const costPerCig = S.user.costPerPack / S.user.perPack;
  if (S.goal && moneySaved >= S.goal.amount) unlockAch('goal_reached');
}

function unlockAch(id) {
  if (!S) return;
  if (!S.unlockedAch) S.unlockedAch = [];
  if (S.unlockedAch.includes(id)) return;
  const ach = ACHIEVEMENTS.find(a => a.id === id);
  if (!ach) return;
  S.unlockedAch.push(id);
  S.xp = (S.xp || 0) + ach.xp;
  saveState();
  achQueue.push(ach);
  if (!achShowing) showNextAch();
}

function showNextAch() {
  if (achQueue.length === 0) { achShowing = false; return; }
  achShowing = true;
  const ach = achQueue.shift();
  set('auIcon',  ach.icon);
  set('auTitle', ach.name);
  set('auDesc',  ach.desc);
  set('auXP',    '+' + ach.xp + ' XP');
  document.getElementById('achModal').classList.add('open');
  triggerConfetti();
}

function closeAchModal() {
  document.getElementById('achModal').classList.remove('open');
  setTimeout(showNextAch, 400);
}

// ── Craving Modal ─────────────────────────────────────────────
let cravSeconds = 300;
let breathePhase = 0;
const breatheSteps = [
  { text: 'Breathe In...', sub: 'Inhale slowly for 4 seconds', dur: 4000 },
  { text: 'Hold...', sub: 'Hold your breath for 7 seconds', dur: 7000 },
  { text: 'Breathe Out...', sub: 'Exhale completely for 8 seconds', dur: 8000 },
];

function openCraving() {
  cravSeconds = 300;
  document.getElementById('cravingModal').classList.add('open');
  const msgs = NANDU_DIALOGUES.craving;
  set('cravNandu', '"' + msgs[Math.floor(Math.random() * msgs.length)] + '" — Nandu');
  startCravingTimer();
  startBreathing();
}

function startCravingTimer() {
  if (cravingInterval) clearInterval(cravingInterval);
  cravingInterval = setInterval(() => {
    cravSeconds--;
    const m = Math.floor(cravSeconds / 60);
    const s = cravSeconds % 60;
    set('cravTimer', m + ':' + String(s).padStart(2, '0'));
    if (cravSeconds <= 0) { clearInterval(cravingInterval); set('cravTimer', '0:00'); }
  }, 1000);
}

function startBreathing() {
  if (breatheInterval) clearInterval(breatheInterval);
  breathePhase = 0;
  runBreatheStep();
}

function runBreatheStep() {
  const step = breatheSteps[breathePhase % 3];
  set('breatheText', step.text);
  set('breatheSub',  step.sub);
  breatheInterval = setTimeout(() => {
    breathePhase++;
    runBreatheStep();
  }, step.dur);
}

function closeCraving(won) {
  clearInterval(cravingInterval);
  clearTimeout(breatheInterval);
  document.getElementById('cravingModal').classList.remove('open');
  if (won) {
    S.cravings = (S.cravings || 0) + 1;
    saveState();
    showToast('💪 Craving crushed! +1 to your legend score.', 'success');
    unlockAch('craving_1');
    if (S.cravings >= 10)  unlockAch('craving_10');
    if (S.cravings >= 50)  unlockAch('craving_50');
    if (S.cravings >= 100) unlockAch('craving_100');
    triggerConfetti();
  }
}

// ── Goal Modal ────────────────────────────────────────────────
function openChangeGoal() {
  selectedGoalIdx = null;
  buildGoalGrids();
  document.getElementById('goalModal').classList.add('open');
}

function closeGoalModal() {
  document.getElementById('goalModal').classList.remove('open');
}

function saveNewGoal() {
  if (selectedGoalIdx === null) { showToast('Pick a goal!', 'error'); return; }
  let name, amount, emoji;
  if (selectedGoalIdx === GOAL_PRESETS.length - 1) {
    name   = document.getElementById('inp-gname2').value.trim() || 'My Goal';
    amount = parseFloat(document.getElementById('inp-gamount2').value) || 10000;
    emoji  = '🎯';
  } else {
    const g = GOAL_PRESETS[selectedGoalIdx];
    name = g.name; amount = g.amount; emoji = g.emoji;
  }
  S.goal = { name, amount, emoji };
  saveState();
  closeGoalModal();
  renderGoals();
  showToast('Goal updated! 🎯 Go get it!', 'success');
}

// ── Share ─────────────────────────────────────────────────────
function shareProgress() {
  if (!S?.user) return;
  const elapsed = Date.now() - S.user.quitDate;
  const days    = Math.floor(elapsed / 86400000);
  const cigsAv  = Math.floor((S.user.cigsPerDay / 1440) * (elapsed / 60000));
  const saved   = Math.floor(cigsAv * (S.user.costPerPack / S.user.perPack));
  const text    = `🚭 I've been smoke-free for ${days} days on AshKicker!\n💰 Saved ₹${saved.toLocaleString('en-IN')}\n🚭 Avoided ${cigsAv.toLocaleString('en-IN')} cigarettes\nNandu is proud. #AshKicker #QuitSmoking`;
  if (navigator.share) {
    navigator.share({ title: 'My AshKicker Progress', text }).catch(() => {});
  } else {
    navigator.clipboard?.writeText(text).then(() => showToast('Copied to clipboard! 📋', 'success'));
  }
  unlockAch('share');
}

// ── Reset ─────────────────────────────────────────────────────
function resetApp() {
  localStorage.removeItem(KEY);
  location.reload();
}

// ── Confetti ──────────────────────────────────────────────────
function triggerConfetti() {
  const colors = ['#00F5A0', '#FFD700', '#FF6B6B', '#9B59B6', '#3498DB', '#fff'];
  for (let i = 0; i < 60; i++) {
    setTimeout(() => {
      const p = document.createElement('div');
      p.className = 'confetti-p';
      p.style.cssText = `
        left:${Math.random() * 100}%;
        background:${colors[Math.floor(Math.random() * colors.length)]};
        animation-duration:${1.5 + Math.random() * 2}s;
        animation-delay:${Math.random() * .5}s;
        transform:rotate(${Math.random() * 360}deg);
        border-radius:${Math.random() > .5 ? '50%' : '2px'};
      `;
      document.body.appendChild(p);
      setTimeout(() => p.remove(), 4000);
    }, i * 30);
  }
}

// ── Toast ──────────────────────────────────────────────────────
let toastTimer = null;
function showToast(msg, type = 'success') {
  const t = document.getElementById('toast');
  t.textContent = msg;
  t.className = 'show t-' + type;
  if (toastTimer) clearTimeout(toastTimer);
  toastTimer = setTimeout(() => t.className = '', 3000);
}

// ── Level ──────────────────────────────────────────────────────
function getLevel() {
  const xp = S?.xp || 0;
  return LEVELS.slice().reverse().find(l => xp >= l.minXP) || LEVELS[0];
}

// ── RefreshAll (called once on app load) ──────────────────────
function refreshAll() {
  renderTimeline();
  renderAchievements();
  renderGoals();
  renderProfile();
}

// ── DOM helper ────────────────────────────────────────────────
function set(id, val) {
  const el = document.getElementById(id);
  if (el) el.textContent = val;
}
