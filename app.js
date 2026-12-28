{
const $ = s => document.querySelector(s), byId = id => LESSONS.find(l => l.id === id);
const store = { get(k){ try { return localStorage.getItem(k) } catch { return null } }, set(k,v){ try { localStorage.setItem(k,v) } catch {} } };
// Keep English words in the right order inside Arabic text
const mix = t => t.replace(/[A-Za-z0-9][A-Za-z0-9'°\/+ ]*[A-Za-z0-9]|[A-Za-z]/g, m => `<bdi dir="ltr">${m}</bdi>`);
const ar = (t, tag = "p", cls = "") => `<${tag} class="ar ${cls}" lang="ar" dir="rtl">${mix(t)}</${tag}>`;
// And Arabic words together inside English text
const eng = t => t.replace(/[\u0600-\u06ff][\u0600-\u06ff\s\d]*[\u0600-\u06ff\d]|[\u0600-\u06ff]/g, m => `<bdi lang="ar" dir="rtl">${m}</bdi>`);
const shuffle = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]] } return a };
const buttons = (el, items, now, fn) => {
  el.innerHTML = items.map(([v, t]) => `<button type="button" data-v="${v}" aria-pressed="${v === now}">${t}</button>`).join("");
  el.onclick = e => { const b = e.target.closest("button"); if (!b) return;
    el.querySelectorAll("button").forEach(x => x.setAttribute("aria-pressed", x === b)); fn(b.dataset.v) };
};

/* Verb forms */
const VB = {
  write: { s:"writes", p:"wrote", pp:"written", g:"writing", o:"a report", P:"كتب تقريرًا", R:"يكتب تقريرًا" },
  study: { s:"studies", p:"studied", pp:"studied", g:"studying", o:"English", P:"درس الإنجليزية", R:"يدرس الإنجليزية" },
  cook: { s:"cooks", p:"cooked", pp:"cooked", g:"cooking", o:"dinner", P:"طبخ العشاء", R:"يطبخ العشاء" },
  drive: { s:"drives", p:"drove", pp:"driven", g:"driving", o:"to Jahra", P:"قاد السيارة إلى الجهراء", R:"يقود السيارة إلى الجهراء" }
};
let verb = "write";
const SUBJ = ["I", "he", "they"];
// Returns [first helper, rest] for each tense; the helper moves in questions
function parts(id, i, k) {
  const v = VB[k], he = i === 1, be = ["am", "is", "are"][i], was = i === 2 ? "were" : "was", have = he ? "has" : "have";
  return {
    "present-simple": [he ? "does" : "do", k, he ? v.s : k], "past-simple": ["did", k, v.p],
    "present-continuous": [be, v.g], "past-continuous": [was, v.g],
    "present-perfect": [have, v.pp], "past-perfect": ["had", v.pp],
    "present-perfect-continuous": [have, "been " + v.g], "past-perfect-continuous": ["had", "been " + v.g],
    "future-simple": ["will", k], "future-continuous": ["will", "be " + v.g],
    "future-perfect": ["will", "have " + v.pp], "future-perfect-continuous": ["will", "have been " + v.g]
  }[id];
}
const cap = s => s[0].toUpperCase() + s.slice(1);
function sentence(id, i, k, type) {
  const [h, rest, plain] = parts(id, i, k), s = SUBJ[i], o = VB[k].o;
  if (type === "+") return cap(`${s} ${plain || h + " " + rest} ${o}.`);
  if (type === "-") return cap(`${s} ${h === "am" ? "am not" : h === "will" ? "won't" : h + "n't"} ${rest} ${o}.`);
  return cap(`${h} ${s} ${rest} ${o}?`);
}
const WHEN = { "present-simple":["every day","كل يوم"], "present-continuous":["now","الآن"], "present-perfect":["already","بالفعل"], "present-perfect-continuous":["for an hour","منذ ساعة"],
  "past-simple":["yesterday","أمس"], "past-continuous":["at 8:00 last night","في الثامنة مساء أمس"], "past-perfect":["before 8:00","قبل الثامنة"], "past-perfect-continuous":["for an hour when I called","منذ ساعة عندما اتصلت"],
  "future-simple":["tomorrow","غدًا"], "future-continuous":["at 8:00 tomorrow","في الثامنة غدًا"], "future-perfect":["by 8:00 tomorrow","بحلول الثامنة غدًا"], "future-perfect-continuous":["for an hour by 8:00","بحلول الثامنة"] };
function mapArabic(id, k) {
  const { P, R } = VB[k], w = WHEN[id][1];
  return { "present-simple":`${R} ${w}`, "present-continuous":`${R} ${w}`, "present-perfect":`لقد ${P} ${w}`, "present-perfect-continuous":`${R} ${w}`,
    "past-simple":`${P} ${w}`, "past-continuous":`كان ${R} ${w}`, "past-perfect":`كان قد ${P} ${w}`, "past-perfect-continuous":`كان ${R} ${w}`,
    "future-simple":`س${R} ${w}`, "future-continuous":`سيكون ${R} ${w}`, "future-perfect":`سيكون قد ${P} ${w}`, "future-perfect-continuous":`${w} سيكون قد أمضى ساعة وهو ${R}` }[id];
}

/* Timeline drawing */
function timeline(l, labels) {
  const c = "currentColor", y = labels ? 52 : 26, h = labels ? 96 : 44, t = l.tl;
  let s = `<path d="M6 ${y}H352M345 ${y - 6}l8 6-8 6" fill="none" stroke="${c}" stroke-width="2"/><path d="M180 ${y - 16}V${y + 16}" stroke="${c}" stroke-width="2" stroke-dasharray="3 3"/>`;
  (t.b || []).forEach(([a, b]) => s += `<path d="M${a} ${y}H${b}" stroke="${c}" stroke-width="13" stroke-linecap="round"/>`);
  (t.d || []).forEach(x => s += `<circle cx="${x}" cy="${y}" r="7" fill="${c}"/>`);
  (t.m || []).forEach(x => s += `<path d="M${x} ${y - 16}V${y + 16}" stroke="${c}" stroke-width="3"/>`);
  (t.x || []).forEach(x => { const inBar = (t.b || []).some(([a, b]) => x > a && x < b);
    s += inBar ? `<path d="M${x} ${y - 16}V${y + 16}" stroke="${c}" stroke-width="3"/>` : `<path d="M${x - 9} ${y - 9}l18 18m0-18l-18 18" stroke="${c}" stroke-width="5" stroke-linecap="round"/>` });
  if (labels) { s += `<text x="180" y="24" text-anchor="middle">Now</text>`;
    t.l.forEach(([x, w]) => s += `<text x="${x}" y="${y + 36}" text-anchor="middle">${w}</text>`) }
  return `<svg class="tl" viewBox="0 0 360 ${h}" ${labels ? `role="img" aria-label="Timeline: ${t.l.map(z => z[1]).join(", ")}"` : 'aria-hidden="true"'} font-size="14" font-weight="500" fill="${c}">${s}</svg>`;
}

/* Tense map */
const TIMES = [["past", "Past", "الماضي"], ["present", "Present", "المضارع"], ["future", "Future", "المستقبل"]], ASP = ["Simple", "Continuous", "Perfect", "Perfect continuous"];
function drawMap() {
  $("#mapGrid").innerHTML = TIMES.map(([t, n, a]) => `<div class="col ${t}"><h2><span>${n}</span>${ar(a, "span")}</h2>` + ASP.map(p => {
    const l = LESSONS.find(z => z.t === t && z.asp === p);
    let s = sentence(l.id, 1, verb, "+").slice(0, -1);
    s = l.id === "present-perfect" ? s.replace("has ", "has already ") + "." : `${s} ${WHEN[l.id][0]}.`;
    return `<a class="cell" href="#${l.id}"><small>${p}</small><strong>${s}</strong>${ar(mapArabic(l.id, verb), "span")}${timeline(l)}</a>`;
  }).join("") + "</div>").join("");
}
buttons($("#verbPick"), Object.keys(VB).map(k => [k, k]), verb, v => { verb = v; drawMap(); drawForms() });

$("#aspects").innerHTML = [["Simple", "One fact, habit or finished action.", "حقيقة أو عادة أو فعل مكتمل."], ["Continuous", "In progress. Always be + -ing.", "فعل مستمر، ودائمًا be + ing."], ["Perfect", "Completed before, or connected to, another time. Always have + V3.", "فعل اكتمل قبل وقت آخر أو له علاقة به، ودائمًا have + V3."], ["Perfect continuous", "How long until that time. Always have been + -ing.", "مدة الفعل حتى ذلك الوقت، ودائمًا have been + ing."]]
  .map(([a, b, c]) => `<div><dt>${a}</dt><dd>${b}</dd>${ar(c, "dd")}</div>`).join("");

/* Questions, shared by the lessons and the test */
function quiz(el, qs, done) {
  let right = 0, n = 0;
  el.innerHTML = qs.map(([s, o], i) => `<div class="q" data-i="${i}"><p>${i + 1}. ${s.replace(/___/g, "______")}</p><div class="btns">${shuffle(o).map(x => `<button type="button">${x}</button>`).join("")}</div><div class="fb" aria-live="polite"></div></div>`).join("") + `<div class="score" aria-live="polite"></div>`;
  el.onclick = e => {
    const b = e.target.closest(".q button"); if (!b || b.disabled) return;
    const box = b.closest(".q"), [, o, why, whyAr] = qs[box.dataset.i], ok = b.textContent === o[0];
    box.querySelectorAll("button").forEach(x => { x.disabled = true; if (x.textContent === o[0]) x.classList.add("good") });
    if (!ok) b.classList.add("bad");
    box.querySelector(".fb").innerHTML = `<p><b>${ok ? "Correct." : "Not correct. The answer is: " + o[0] + "."}</b> ${why}</p>${ar(whyAr)}`;
    right += ok; n++;
    if (n === qs.length) { el.querySelector(".score").textContent = `Your score: ${right} out of ${n}`; done && done(el) }
  };
}

/* Lessons */
let course = "all", cur = "present-simple";
const list = () => LESSONS.filter(l => course === "all" || l.c.includes(course));
function drawChips() {
  $("#chips").innerHTML = list().map(l => `<a class="${l.t}" href="#${l.id}" ${l.id === cur ? 'aria-current="true"' : ""}>${l.en}</a>`).join("");
  const a = $("#chips [aria-current]"), c = $("#chips"); if (a) c.scrollLeft = a.offsetLeft - c.offsetLeft - 40;
}
function drawForms() {
  const el = $("#forms"); if (!el) return;
  el.innerHTML = [["+", "Positive", "الإثبات"], ["-", "Negative", "النفي"], ["?", "Question", "السؤال"]].map(([t, n, a]) =>
    `<tr><td>${n}${ar(a, "span")}</td>${[0, 1, 2].map(i => `<td>${sentence(cur, i, verb, t)}</td>`).join("")}</tr>`).join("");
}
function drawLesson() {
  const l = byId(cur), L = list(), i = L.indexOf(l), P = L[i - 1], N = L[i + 1];
  const tag = l.c.length === 2 ? "In English 090 and 141" : l.c.length ? "In English 141" : "Extra: not in 090 or 141";
  $("#lessonBody").innerHTML = `<div class="lhead ${l.t}"><div class="wrap"><div><h2>${l.en}</h2>${ar(l.ar, "p", "big")}<p>${l.alt ? cap(l.alt) + ". " : ""}${tag}.</p><p class="formula">${l.f}</p></div>
  <div>${timeline(l, true)}<p>${l.sum}</p>${ar(l.sumAr)}</div></div></div>
  <div class="wrap"><div class="lbody"><div>
  <h3>When to use it</h3><ul class="uses">${l.uses.map(([a, b, x, y]) => `<li><p class="lab">${a}</p>${ar(b, "p", "lab")}<p class="ex">${x}</p>${ar(y, "p", "ex")}</li>`).join("")}</ul>
  <h3>How to form it</h3><div class="scroll"><table><thead><tr><th></th><th>I</th><th>he, she, it</th><th>you, we, they</th></tr></thead><tbody id="forms"></tbody></table></div>
  <h3>Rules to remember</h3><ol class="rules">${l.rules.map(([a, b]) => `<li><p>${a}</p>${ar(b)}</li>`).join("")}</ol>
  <h3>Common mistakes</h3><div class="scroll"><table><tbody>${l.mis.map(([w, r, a, b]) => `<tr><td><span class="wrong">${w}</span><br><span class="right">${r}</span></td><td>${a}${ar(b, "span")}</td></tr>`).join("")}</tbody></table></div>
  </div><aside>
  <h3>Signal words</h3><dl class="sigs">${l.sig.map(([a, b]) => `<div><dt>${a}</dt>${ar(b, "dd")}</div>`).join("")}</dl>
  <h3>English and Arabic</h3><p>${eng(l.dif)}</p>${ar(l.difAr)}
  <div class="tip"><h3>In class</h3><p>${l.tip}</p>${ar(l.tipAr)}</div>
  </aside></div>
  <h3>Practice</h3><div id="practice"></div>
  <div class="pn">${P ? `<a href="#${P.id}">Previous: ${P.en}</a>` : "<span></span>"}${N ? `<a href="#${N.id}">Next: ${N.en}</a>` : ""}</div></div>`;
  drawForms(); quiz($("#practice"), l.q); drawChips();
}
buttons($("#courseFilter"), [["all", "All 12"], ["090", "English 090"], ["141", "English 141"]], "all", v => { course = v; if (!list().includes(byId(cur))) cur = list()[0].id; drawLesson() });
function route() { const id = location.hash.slice(1), l = byId(id); if (!l) return;
  if (!list().includes(l)) { course = "all"; $("#courseFilter").querySelectorAll("button").forEach(b => b.setAttribute("aria-pressed", b.dataset.v === "all")) }
  cur = id; drawLesson(); $("#lesson").scrollIntoView() }
addEventListener("hashchange", route);

/* Compare, spelling, states */
$("#pairs").innerHTML = PAIRS.map(([a, b, q, qa, x, y]) => { const box = (id, e) => `<div class="${byId(id).t}"><a href="#${id}">${byId(id).en}</a><strong>${e[0]}</strong>${ar(e[1])}</div>`;
  return `<div class="pair">${box(a, x)}<div class="ask"><p>${q}</p>${ar(qa)}</div>${box(b, y)}</div>` }).join("");
$("#spell").innerHTML = SPELL.map(([h, a, r]) => `<div><h3>${h}</h3>${ar(a)}<table><tbody>${r.map(([k, v]) => `<tr><td>${k}</td><td><b>${v}</b></td></tr>`).join("")}</tbody></table></div>`).join("");
$("#states").innerHTML = STATES.map(([a, b, c]) => `<div><dt>${a}</dt><dd>${c}</dd>${ar(b, "dd")}</div>`).join("");

/* Irregular verbs */
let pat = "all";
const pattern = ([a, b, c]) => a === b && b === c ? "same" : b === c || c.split(" / ").includes(b) ? "two" : a === c ? "back" : "diff";
const plain = s => s.replace(/[\u064B-\u0652]/g, "").toLowerCase();
function drawVerbs() {
  const q = plain($("#vSearch").value.trim()), r = VERBS.filter(v => (pat === "all" || pattern(v) === pat) && plain(v.join(" ")).includes(q));
  $("#vTable tbody").innerHTML = r.map(v => `<tr><td>${v[0]}</td><td>${v[1]}</td><td>${v[2]}</td><td class="ar" lang="ar" dir="rtl">${v[3]}</td></tr>`).join("");
  $("#vCount").textContent = r.length ? `${r.length} ${r.length === 1 ? "verb" : "verbs"}` : "No verb found. Try another word.";
}
buttons($("#vPattern"), [["all", "All"], ["same", "All the same: cut, cut, cut"], ["two", "V2 = V3: buy, bought, bought"], ["back", "V1 = V3: come, came, come"], ["diff", "All different: go, went, gone"]], "all", v => { pat = v; drawVerbs() });
$("#vSearch").oninput = drawVerbs;

/* Mixed test */
function startTest(level) {
  const pool = LESSONS.filter(l => level === "all" || l.c.includes(level)).flatMap(l => l.q);
  quiz($("#testBody"), shuffle(pool).slice(0, 10), el => { const b = document.createElement("button"); b.type = "button"; b.textContent = "Try ten new questions"; b.onclick = e => { e.stopPropagation(); startTest(level); $("#test").scrollIntoView() }; el.append(b) });
}
buttons($("#testLevel"), [["090", "English 090"], ["141", "English 141"], ["all", "All 12 tenses"]], "090", startTest);

/* Arabic on or off, for use in class */
const setAr = on => { document.body.classList.toggle("noar", !on); $("#arToggle").setAttribute("aria-pressed", on); $("#arToggle").textContent = `Arabic: ${on ? "on" : "off"}`; store.set("vt_ar", on ? "1" : "0") };
$("#arToggle").onclick = () => setAr(document.body.classList.contains("noar"));

document.querySelectorAll("[dir=rtl]:not(bdi)").forEach(e => { if (!e.children.length) e.innerHTML = mix(e.textContent) });
drawMap(); drawLesson(); drawVerbs(); startTest("090"); setAr(store.get("vt_ar") !== "0"); route();
}
