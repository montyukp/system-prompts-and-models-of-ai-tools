"use strict";
const KEY = "lingo-lagoon-st-v1", MAX_HEARTS = 5, REFILL_MS = 30 * 60e3;
const LESSONS = COURSE.units.flatMap(u => u.lessons);
const COLORS = ["#ff8fab", "#8ecae6", "#b8a1ff", "#ffc65c", "#7ddc9f"];
const HATS = [["none", "None"], ["cap", "Cap"], ["bow", "Bow"], ["crown", "Crown"]];
const fresh = () => ({ name: "Mango", color: COLORS[0], hat: "none", xp: 0, gems: 50, hearts: MAX_HEARTS,
  heartAt: 0, streak: 0, best: 0, last: "", freezes: 0, frozen: [], days: {}, done: 0, goal: 20, gold: [], player: "" });
let S = fresh(), L = null, T = null, tab = "learn";
try { S = { ...S, ...JSON.parse(localStorage.getItem(KEY)) }; } catch {}
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch {} };

const $ = s => document.querySelector(s);
const app = $("#app");
// Netlify's free plan puts a badge in the bottom corner; keep our buttons above it.
if (location.hostname.endsWith(".netlify.app")) document.documentElement.style.setProperty("--badge", "64px");
const esc = s => String(s).replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
const shuffle = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.random() * (i + 1) | 0; [a[i], a[j]] = [a[j], a[i]]; } return a; };
// Local calendar day, so a streak rolls over at the learner's own midnight.
const dayKey = (d = new Date()) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
const addDays = (key, n) => { const [y, m, d] = key.split("-").map(Number); return dayKey(new Date(y, m - 1, d + n)); };
const todayXp = () => S.days[dayKey()] || 0;
// Puts the learner's own name into sentences written with {name}.
const mine = pair => pair.map(t => t.replaceAll("{name}", () => S.player));

// Spend streak freezes on missed days; reset the streak if there are not enough.
function settle() {
  const yesterday = addDays(dayKey(), -1);
  while (S.streak && S.last < yesterday) {
    if (S.freezes) { S.freezes--; S.last = addDays(S.last, 1); S.frozen.push(S.last); }
    else S.streak = 0;
  }
  while (S.hearts < MAX_HEARTS && Date.now() - S.heartAt >= REFILL_MS) { S.hearts++; S.heartAt += REFILL_MS; }
  save();
}

// The mascot: an axolotl drawn in SVG.
function mascot(mood = "happy") {
  const c = S.color, ink = "#2b2a4c";
  const gills = [-1, 1].map(s => [[-35, 52], [0, 76], [35, 100]].map(([r, y]) =>
    `<ellipse cx="${100 + s * 72}" cy="${y}" rx="24" ry="9" fill="${c}" style="filter:brightness(.82)" transform="rotate(${s * r} ${100 + s * 72} ${y})"/>`).join("")).join("");
  const eye = x => mood === "sleepy" ? `<path d="M${x - 9} 76q9 7 18 0" fill="none" stroke="${ink}" stroke-width="4" stroke-linecap="round"/>`
    : mood === "cheer" ? `<path d="M${x - 9} 80q9-14 18 0" fill="none" stroke="${ink}" stroke-width="5" stroke-linecap="round"/>`
    : `<circle cx="${x}" cy="76" r="9" fill="${ink}"/><circle cx="${x + 3}" cy="73" r="3" fill="#fff"/>`;
  const mouth = mood === "sad" ? `<path d="M86 106q14-12 28 0" fill="none" stroke="${ink}" stroke-width="4" stroke-linecap="round"/>`
    : mood === "cheer" ? `<path d="M80 93q20 34 40 0z" fill="${ink}"/>` : `<path d="M82 95q18 18 36 0" fill="none" stroke="${ink}" stroke-width="4" stroke-linecap="round"/>`;
  const hat = { none: "",
    cap: `<path d="M66 37q34-38 68 0z" fill="#6c5ce7"/><rect x="100" y="31" width="52" height="8" rx="4" fill="#4b3cc4"/>`,
    bow: `<path d="M134 34l-24-14v28zM134 34l24-14v28z" fill="#e5484d"/><circle cx="134" cy="34" r="7" fill="#b8353a"/>`,
    crown: `<path d="M70 38l-4-32 19 16 15-20 15 20 19-16-4 32z" fill="#ffb224"/>` }[S.hat];
  return `<svg viewBox="0 0 200 180" role="img" aria-label="${esc(S.name)} the axolotl, looking ${mood}">${gills}
    <ellipse cx="100" cy="142" rx="44" ry="32" fill="${c}"/><ellipse cx="100" cy="149" rx="25" ry="20" fill="#fff" opacity=".55"/>
    <ellipse cx="72" cy="170" rx="17" ry="8" fill="${c}"/><ellipse cx="128" cy="170" rx="17" ry="8" fill="${c}"/>
    <ellipse cx="100" cy="82" rx="68" ry="52" fill="${c}"/>
    <circle cx="55" cy="96" r="9" fill="#e5484d" opacity=".25"/><circle cx="145" cy="96" r="9" fill="#e5484d" opacity=".25"/>
    ${eye(74)}${eye(126)}${mouth}${hat}</svg>`;
}

// First visit: the mascot asks who is learning.
function welcome() {
  app.innerHTML = `<main class="screen center">${mascot("happy")}<h1>Dumela! I'm ${esc(S.name)}.</h1>
    <p class="muted">What's your name?</p><br>
    <input class="type" id="player" maxlength="20" autocomplete="off" aria-label="Your name" placeholder="Type your name"><br><br>
    <button class="btn" data-act="hello" disabled>Let's go!</button></main>`;
}
function meet() {
  const name = $("#player").value.trim().replace(/\s+/g, " ");
  if (!name) return;
  S.player = name; save(); render();
}

function render() {
  if (!S.player) return welcome();
  settle();
  const views = { learn, words, streak, shop, me };
  app.innerHTML = `<div class="top"><span title="Streak">🔥 ${S.streak}</span><span title="Gems">💎 ${S.gems}</span><span title="XP">⭐ ${S.xp}</span><span title="Hearts">❤️ ${S.hearts}</span></div>
    <main class="screen">${views[tab]()}</main>
    <nav class="nav">${[["learn", "🏝️ Learn"], ["words", "🗣️ Words"], ["streak", "🔥 Streak"], ["shop", "💎 Shop"], ["me", "🦎 " + S.name]].map(([k, t]) =>
      `<button data-tab="${k}" class="${tab === k ? "on" : ""}">${esc(t)}</button>`).join("")}</nav>`;
}

function learn() {
  const xp = todayXp(), played = S.last === dayKey();
  const line = xp >= S.goal ? `Daily goal smashed. Amazing, ${esc(S.player)}!` : played ? `Nice start, ${esc(S.player)}! A bit more to hit your goal.`
    : S.streak ? `${esc(S.player)}, your ${S.streak}-day streak needs a lesson today!` : `Dumela, ${esc(S.player)}! Ready for today's lesson?`;
  let i = 0;
  const path = COURSE.units.map((u, n) => `<div class="unit" style="background:${u.color}"><small>Unit ${n + 1}</small><h2>${u.title}</h2><small>${u.tip}</small></div><div class="path">` +
    u.lessons.map((l, k) => { const id = i++;
      return `<div style="transform:translateX(${[0, 60, -60][k % 3]}px)" class="center"><button class="node ${id === S.done ? "now" : ""}" style="--c:${u.color}" data-lesson="${id}" ${id > S.done ? "disabled" : ""} aria-label="${l.title}${id > S.done ? ", locked" : ""}">${id > S.done ? "🔒" : S.gold.includes(id) ? "👑" : l.icon}</button><div class="label">${l.title}${S.gold.includes(id) ? " · mastered" : id < S.done ? " ✓ Tap for challenge" : ""}</div></div>`;
    }).join("") + `</div>`).join("");
  return `<div class="hello">${mascot(played ? "cheer" : S.streak ? "sleepy" : "happy")}<div class="bubble">${line}</div></div>
    <div class="card"><b>Daily goal</b> <span class="muted">${Math.min(xp, S.goal)} / ${S.goal} XP</span><div class="bar"><i style="width:${Math.min(100, xp / S.goal * 100)}%"></i></div></div>
    ${S.done ? `<button class="btn good" data-act="review">Practice review (+1 ❤️)</button>` : ""}${path}`;
}

// Every word and sentence, for reading aloud with someone who knows the sounds.
function words() {
  return `<h1>Say it with Mum</h1><p class="muted">Mum says it, then you copy.</p><br>` + guide() +
    LESSONS.map((l, i) => `<details class="card" ${i === Math.min(S.done, LESSONS.length - 1) ? "open" : ""}><summary><b>${l.icon} ${esc(l.title)}</b></summary><dl>${
      [...l.words, ...l.sentences.map(mine)].map(([st, en]) => `<dt lang="st">${esc(st)}</dt><dd>${sound(st)}</dd><dd class="muted">${esc(en)}</dd>`).join("")}</dl></details>`).join("");
}

function streak() {
  const today = dayKey();
  const week = [...Array(7)].map((_, i) => { const k = addDays(today, i - 6); const [y, m, d] = k.split("-");
    const cls = S.days[k] ? "on" : S.frozen.includes(k) ? "ice" : "";
    return `<div>${"SMTWTFS"[new Date(y, m - 1, d).getDay()]}<div class="day ${cls}">${cls === "on" ? "✓" : cls ? "❄" : ""}</div></div>`; }).join("");
  return `<h1>🔥 ${S.streak}-day streak</h1><div class="card"><div class="week">${week}</div></div>
    <div class="card">Longest streak: <b>${S.best}</b><br>Streak freezes held: <b>${S.freezes}</b></div>
    <div class="card"><h2>Daily goal</h2><div class="row">${[[10, "Chill"], [20, "Regular"], [40, "Intense"]].map(([g, t]) =>
      `<button class="chip ${S.goal === g ? "sel" : ""}" data-goal="${g}">${t} · ${g} XP</button>`).join("")}</div></div>`;
}

function shop() {
  const item = (act, title, info, cost, off) => `<div class="card"><h2>${title}</h2><p class="muted">${info}</p><br><button class="btn" data-act="${act}" ${off || S.gems < cost ? "disabled" : ""}>💎 ${cost}</button></div>`;
  return `<h1>Shop</h1>` + item("freeze", "❄️ Streak freeze", `Covers one missed day. You can hold 2 (have ${S.freezes}).`, 40, S.freezes >= 2)
    + item("refill", "❤️ Refill hearts", "Back to 5 hearts right away.", 30, S.hearts >= MAX_HEARTS)
    + `<p class="muted">Earn gems by finishing lessons. A heart also returns every 30 minutes.</p>`;
}

function me() {
  return `<div class="card"><label for="me"><b>Your name</b></label><input id="me" class="type" maxlength="20" value="${esc(S.player)}"></div><h1>Your mascot</h1><div class="center">${mascot("happy")}</div><div class="card">
    <label for="name"><b>Name</b></label><input id="name" class="type" maxlength="16" value="${esc(S.name)}">
    <div class="row">${COLORS.map(c => `<button class="sw ${S.color === c ? "sel" : ""}" style="background:${c}" data-color="${c}" aria-label="Colour ${c}"></button>`).join("")}</div>
    <div class="row">${HATS.map(([k, t]) => `<button class="chip ${S.hat === k ? "sel" : ""}" data-hat="${k}">${t}</button>`).join("")}</div></div>`;
}

/* ---------- Lessons ---------- */
// Only speak with a real Sesotho voice: another language's voice would teach the wrong sounds.
const voice = () => window.speechSynthesis?.getVoices().find(v => v.lang.toLowerCase().startsWith(COURSE.voice));
function speak(text) {
  const v = voice();
  if (!v) return;
  try { const u = new SpeechSynthesisUtterance(text); u.voice = v; u.lang = v.lang; u.rate = .85; speechSynthesis.cancel(); speechSynthesis.speak(u); } catch {}
}
window.speechSynthesis?.getVoices(); // voices load lazily; ask early

// "Say it like" line for a word or sentence; the learner's own name is left as typed.
function sound(text) {
  const name = S.player && text.endsWith(" " + S.player) ? S.player : "";
  const parts = (name ? text.slice(0, -name.length - 1) : text).split(" ").map(w => SOUNDS[w]);
  return parts.every(Boolean) ? `<span class="say">🗣️ ${esc([...parts, name].join(" ").trim())}</span>` : "";
}
const guide = () => `<details class="card"><summary><b>How to read the sounds</b></summary><p>Say the part in CAPITALS a little longer.</p>${SOUND_GUIDE.map(t => `<p>• ${esc(t)}</p>`).join("")}</details>`;

// Teaching cards shown before the exercises: how it works, each word in use, then the sentences.
function teach(id) {
  const l = LESSONS[id];
  const cards = [
    `<h1>${l.icon} ${esc(l.title)}</h1><p class="muted">First, how it works</p><br>${l.about.map(t => `<div class="card">${esc(t)}</div>`).join("")}${guide()}`,
    ...l.words.map(([st, en, when, ex, exEn], i) => `<p class="muted">New word ${i + 1} of ${l.words.length}</p><div class="center"><div class="big" lang="st">${esc(st)}</div>${sound(st)}<h2>${esc(en)}</h2></div><p>${esc(when)}</p><br>
      <div class="card"><p class="muted">In a sentence</p><dl><dt lang="st">${esc(ex)}</dt><dd>${sound(ex)}</dd><dd>${esc(exEn)}</dd></dl></div>`),
    `<h1>Put it together</h1><p class="muted">These sentences are in your exercises.</p><br><div class="card"><dl>${l.sentences.map(mine).map(([st, en]) => `<dt lang="st">${esc(st)}</dt><dd>${sound(st)}</dd><dd class="muted">${esc(en)}</dd>`).join("")}</dl></div>`];
  T = { id, i: 0, cards, hard: id < S.done };
  drawTeach();
}
function drawTeach() {
  const last = T.i === T.cards.length - 1;
  app.innerHTML = `<div class="lessonhead"><button class="x" data-act="quit" aria-label="Close lesson">✕</button><div class="bar"><i style="width:${(T.i + 1) / T.cards.length * 100}%"></i></div></div>
    <main class="screen" style="padding-bottom:18px">${T.cards[T.i]}</main>
    <div class="foot"><button class="btn ${last ? "good" : ""}" data-act="${last ? "go" : "tnext"}">${last ? (T.hard ? "Start the challenge" : "Start exercises") : "Next"}</button>
    <div class="links">${T.i ? `<button class="x" data-act="tback">← Back</button>` : "<span></span>"}${last ? "" : `<button class="x" data-act="go">I know these, skip</button>`}</div></div>`;
  window.scrollTo(0, 0);
}

function buildExercises(lesson, review, hard) {
  const pool = LESSONS.slice(0, Math.max(S.done + 1, 1));
  const words = shuffle(review ? pool.flatMap(l => l.words) : lesson.words);
  const sentences = shuffle(review ? pool.flatMap(l => l.sentences) : lesson.sentences).map(mine);
  const allWords = LESSONS.flatMap(l => l.words);
  const choice = (w, from, listen) => ({ type: "choice", listen, q: w[from], a: w[1 - from], st: w[0],
    opts: shuffle([w[1 - from], ...shuffle([...new Set(allWords.map(x => x[1 - from]))].filter(x => x !== w[1 - from])).slice(0, 3)]) });
  const bank = s => { const a = s[0].split(" ");
    const from = hard ? LESSONS.flatMap(l => l.sentences).map(mine) : sentences;
    const extra = shuffle([...new Set(from.flatMap(x => x[0].split(" ")))].filter(x => !a.includes(x))).slice(0, hard ? 6 : 3);
    return { type: "bank", q: s[1], a: s[0], tiles: shuffle([...a, ...extra]) }; };
  const type = w => ({ type: "type", q: w[1], a: w[0] });
  // Challenge level: no multiple choice, everything recalled from English.
  if (hard) return shuffle([...words.slice(0, 5).map(type), ...sentences.slice(0, 3).map(bank), type(sentences[0])]);
  return [choice(words[0], 0), choice(words[1], 1), { type: "pairs", pairs: words.slice(0, 4) }, bank(sentences[0]),
    voice() ? choice(words[2], 0, true) : choice(words[2], 0), type(words[3]), choice(words[4], 0), bank(sentences[1]), type(words[0])];
}

function start(id, review, hard) {
  settle();
  if (!review && !S.hearts) { tab = "shop"; return render(); }
  const queue = buildExercises(LESSONS[id] || LESSONS[0], review, hard);
  const said = shuffle([...new Set(queue.filter(e => e.type === "choice" || e.type === "type").map(e => e.st || e.a))]).slice(0, 3);
  L = { id, review, hard, queue, said, total: queue.length, right: 0, mistakes: 0 };
  next();
}

function next() {
  L.ex = L.queue[0]; L.answered = false; L.pick = null; L.picked = []; L.matched = 0; L.first = null;
  if (L.ex.type === "pairs") L.cols = [shuffle(L.ex.pairs.map((p, i) => [p[0], i])), shuffle(L.ex.pairs.map((p, i) => [p[1], i]))];
  drawLesson();
  if (L.ex.listen) speak(L.ex.q);
}

function drawLesson() {
  const e = L.ex;
  let body = "";
  if (e.type === "choice") body = (e.listen ? `<div class="prompt">What did you hear?</div><button class="speak" data-act="say" aria-label="Play again">🔊</button>` : `<div class="prompt">What does “${esc(e.q)}” mean?</div>`)
    + `<div class="opts">${e.opts.map((o, i) => `<button class="opt" data-pick="${i}">${esc(o)}</button>`).join("")}</div>`;
  if (e.type === "bank") body = `<div class="prompt">Say in ${COURSE.name}: “${esc(e.q)}”</div><div class="answer"></div><div class="bank">${e.tiles.map((t, i) => `<button class="chip" data-tile="${i}">${esc(t)}</button>`).join("")}</div>`;
  if (e.type === "type") body = `<div class="prompt">Type “${esc(e.q)}” in ${COURSE.name}</div><input class="type" id="typed" autocomplete="off" autocapitalize="off" aria-label="Your answer">`;
  if (e.type === "pairs") body = `<div class="prompt">Match the pairs</div><div class="pairs">${[0, 1].map(r => `<button class="opt" data-side="0" data-pair="${L.cols[0][r][1]}">${esc(L.cols[0][r][0])}</button><button class="opt" data-side="1" data-pair="${L.cols[1][r][1]}">${esc(L.cols[1][r][0])}</button>`).join("")}${[2, 3].map(r => `<button class="opt" data-side="0" data-pair="${L.cols[0][r][1]}">${esc(L.cols[0][r][0])}</button><button class="opt" data-side="1" data-pair="${L.cols[1][r][1]}">${esc(L.cols[1][r][0])}</button>`).join("")}</div>`;
  app.innerHTML = `<div class="lessonhead"><button class="x" data-act="quit" aria-label="Quit lesson">✕</button><div class="bar"><i style="width:${L.right / L.total * 100}%"></i></div><b>${L.review ? "💪" : "❤️ " + S.hearts}</b></div>
    <main class="screen" style="padding-bottom:18px">${body}</main><div class="foot" aria-live="polite">${e.type === "pairs" ? "" : `<button class="btn" data-act="check" disabled>Check</button>`}</div>`;
}

const norm = s => s.trim().toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[¿?¡!.,']/g, "").replace(/\s+/g, " ");
const current = () => L.ex.type === "choice" ? (L.pick === null ? "" : L.ex.opts[L.pick])
  : L.ex.type === "bank" ? L.picked.map(i => L.ex.tiles[i]).join(" ") : $("#typed").value;
const setReady = () => { $('[data-act="check"]').disabled = !current().trim(); };

function loseHeart() {
  if (L.review) return;
  if (S.hearts === MAX_HEARTS) S.heartAt = Date.now();
  S.hearts = Math.max(0, S.hearts - 1); save();
}

function check() {
  const ok = norm(current()) === norm(L.ex.a);
  L.answered = true;
  const ex = L.queue.shift();
  if (ok) L.right++; else { L.mistakes++; L.queue.push(ex); loseHeart(); }
  app.querySelectorAll(".screen button, .screen input").forEach(b => { if (b.dataset.act !== "say") b.disabled = true; });
  feedback(ok, ok ? "Hantle! Well done." : `Answer: ${ex.a}`);
  if (ok && !ex.listen) speak(ex.st || ex.a);
}

function feedback(ok, msg) {
  const f = $(".foot");
  f.className = "foot " + (ok ? "ok" : "no");
  f.innerHTML = `<p>${ok ? "✅" : "❌"} ${esc(msg)}</p><button class="btn ${ok ? "good" : "bad"}" data-act="next">Continue</button>`;
  $(".lessonhead .bar i").style.width = L.right / L.total * 100 + "%";
  if (!L.review) $(".lessonhead b").textContent = "❤️ " + S.hearts;
  f.querySelector("button").focus();
}

function pickPair(btn) {
  const side = btn.dataset.side;
  if (side === "0") speak(btn.textContent);
  if (!L.first || L.first.dataset.side === side) {
    L.first?.classList.remove("sel"); L.first = btn; btn.classList.add("sel"); return;
  }
  const a = L.first; L.first = null; a.classList.remove("sel");
  if (a.dataset.pair === btn.dataset.pair) {
    [a, btn].forEach(b => { b.classList.add("done"); b.disabled = true; });
    if (++L.matched === L.ex.pairs.length) { L.queue.shift(); L.right++; L.answered = true; $(".foot").innerHTML = ""; feedback(true, "All matched!"); }
  } else {
    [a, btn].forEach(b => { b.classList.add("miss"); setTimeout(() => b.classList.remove("miss"), 500); });
  }
}

function finish() {
  const today = dayKey(), perfect = !L.mistakes, xp = (L.review ? 5 : L.hard ? 20 : 10) + (perfect ? 5 : 0), gems = L.review ? 2 : L.hard ? 15 : 10;
  settle();
  const extended = S.last !== today;
  if (extended) { S.streak++; S.last = today; S.best = Math.max(S.best, S.streak); }
  S.xp += xp; S.gems += gems; S.days[today] = (S.days[today] || 0) + xp;
  if (L.review) S.hearts = Math.min(MAX_HEARTS, S.hearts + 1);
  else if (L.id === S.done) S.done++;
  if (L.hard && !S.gold.includes(L.id)) S.gold.push(L.id);
  save();
  const said = L.said; L = null;
  app.innerHTML = `<main class="screen center">${mascot("cheer")}<h1>${perfect ? "Perfect lesson!" : "Lesson complete!"}</h1>
    <p class="muted">${extended ? `🔥 ${S.streak}-day streak! ` : ""}${esc(S.name)} is proud of you, ${esc(S.player)}.</p>
    <div class="stats"><div class="card">XP<b>+${xp}</b></div><div class="card">Gems<b>+${gems}</b></div><div class="card">Streak<b>${S.streak}</b></div></div>
    <div class="card"><b>Now say these to Mum:</b><p lang="st">${said.map(esc).join(" · ")}</p></div>
    <button class="btn" data-act="home">Continue</button></main>`;
}

function outOfHearts() {
  L = null;
  app.innerHTML = `<main class="screen center">${mascot("sad")}<h1>Out of hearts</h1><p class="muted">Do a practice review to earn one back, or visit the shop.</p><br>
    <button class="btn good" data-act="review">Practice review</button><br><br><button class="btn" data-act="toshop">Shop</button></main>`;
}

app.addEventListener("click", ev => {
  const b = ev.target.closest("button");
  if (!b || b.disabled) return;
  const d = b.dataset;
  if (d.tab) { tab = d.tab; render(); }
  else if (d.lesson) teach(+d.lesson);
  else if (d.act === "tnext") { T.i++; drawTeach(); }
  else if (d.act === "tback") { T.i--; drawTeach(); }
  else if (d.act === "go") start(T.id, false, T.hard);
  else if (d.goal) { S.goal = +d.goal; save(); render(); }
  else if (d.color) { S.color = d.color; save(); render(); }
  else if (d.hat) { S.hat = d.hat; save(); render(); }
  else if (d.pick) { L.pick = +d.pick; app.querySelectorAll(".opt").forEach(o => o.classList.toggle("sel", o === b)); setReady(); }
  else if (d.pair) pickPair(b);
  else if (d.tile) {
    const i = +d.tile;
    if (b.parentElement.className === "bank") {
      L.picked.push(i); b.classList.add("used"); speak(L.ex.tiles[i]);
      const c = b.cloneNode(true); c.classList.remove("used"); $(".answer").append(c);
    } else { L.picked.splice(L.picked.indexOf(i), 1); $(`.bank [data-tile="${i}"]`).classList.remove("used"); b.remove(); }
    setReady();
  }
  else if (d.act === "hello") meet();
  else if (d.act === "say") speak(L.ex.q);
  else if (d.act === "check") check();
  else if (d.act === "next") !L.queue.length ? finish() : !L.review && !S.hearts ? outOfHearts() : next();
  else if (d.act === "review") start(Math.max(0, S.done - 1), true);
  else if (d.act === "quit" || d.act === "home") { L = null; tab = "learn"; render(); }
  else if (d.act === "toshop") { tab = "shop"; render(); }
  else if (d.act === "freeze") { S.gems -= 40; S.freezes++; save(); render(); }
  else if (d.act === "refill") { S.gems -= 30; S.hearts = MAX_HEARTS; save(); render(); }
});
app.addEventListener("input", e => {
  if (e.target.id === "typed") setReady();
  if (e.target.id === "player") $('[data-act="hello"]').disabled = !e.target.value.trim();
  if (e.target.id === "me" && e.target.value.trim()) { S.player = e.target.value.trim().replace(/\s+/g, " "); save(); }
  if (e.target.id === "name") { S.name = e.target.value.trim() || "Mango"; save(); $(".nav button:last-child").textContent = "🦎 " + S.name; }
});
app.addEventListener("keydown", e => {
  if (e.key === "Enter" && e.target.id === "player") meet();
  if (e.key === "Enter" && e.target.id === "typed" && L && !L.answered && current().trim()) { e.preventDefault(); check(); }
});
render();
