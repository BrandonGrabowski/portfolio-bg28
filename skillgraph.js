{
const D = window.SITE_DATA;
const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const disc = Object.fromEntries(D.disciplines.map(d => [d.id, d]));
const item = Object.fromEntries(D.items.map(i => [i.id, i]));
const skill = Object.fromEntries(D.skills.map(s => [s.id, s]));
const LVL = ["", "Exposure", "Used with guidance", "Used independently", "Strong", "Expert"];
const TYPE = { job: "Job", project: "Project", course: "Course" };
const lvBar = n => `<span class="lv" aria-label="Level ${n} of 5">${[1,2,3,4,5].map(i => `<i class="${i <= n ? "on" : ""}"></i>`).join("")}</span>`;
const skillsOf = id => D.skills.filter(s => s.used.includes(id));

/* ---------- layout: center → families → skills ---------- */
const S = 800, C = S / 2, RD = 130, RS = 238, NS = "http://www.w3.org/2000/svg";
const skills = D.disciplines.flatMap(d => D.skills.filter(s => s.d === d.id));
const gap = 0.14, step = (2 * Math.PI - gap * D.disciplines.length) / skills.length;
let a = -Math.PI / 2, prev = null;
for (const s of skills) {
  if (s.d !== prev) { a += gap; prev = s.d; }
  s.a = a + step / 2; a += step;
  s.x = C + RS * Math.cos(s.a); s.y = C + RS * Math.sin(s.a);
  s.lw = s.name.length * 6.3;                 // approx label width
  const re = RS + 14 + s.lw;
  s.ex = C + re * Math.cos(s.a); s.ey = C + re * Math.sin(s.a);
}
for (const d of D.disciplines) {
  const ss = skills.filter(s => s.d === d.id);
  d.a = Math.atan2(ss.reduce((t, s) => t + Math.sin(s.a), 0), ss.reduce((t, s) => t + Math.cos(s.a), 0));
  d.x = C + RD * Math.cos(d.a); d.y = C + RD * Math.sin(d.a);
}

/* ---------- draw ---------- */
const svg = document.getElementById("sg");
const el = (tag, attrs, parent) => { const e = document.createElementNS(NS, tag); for (const k in attrs) e.setAttribute(k, attrs[k]); parent && parent.appendChild(e); return e; };
const gLinks = el("g", {}, svg), gNodes = el("g", {}, svg), gPop = el("g", {}, svg);

for (const d of D.disciplines) {
  d.link = el("line", { x1: C, y1: C, x2: d.x, y2: d.y, class: "trunk", stroke: d.color }, gLinks);
}
for (const s of skills) {
  const d = disc[s.d], cr = RD + 50;
  const cx = C + cr * Math.cos(s.a), cy = C + cr * Math.sin(s.a);
  s.link = el("path", { class: "branch", stroke: d.color, d: `M${d.x} ${d.y} Q${cx} ${cy} ${s.x} ${s.y}` }, gLinks);
}

const cg = el("g", { class: "node center", tabindex: 0, role: "button", "aria-label": "Zoom out" }, gNodes);
el("circle", { cx: C, cy: C, r: 46 }, cg);
el("text", { x: C, y: C - 6, "text-anchor": "middle" }, cg).textContent = "Brandon";
el("text", { x: C, y: C + 12, "text-anchor": "middle" }, cg).textContent = "Grabowski";
bind(cg, null);

for (const d of D.disciplines) {
  const g = el("g", { class: "node fam", tabindex: 0, role: "button", "aria-label": d.name }, gNodes);
  const w = d.short.length * 7.4 + 24;
  el("rect", { x: d.x - w / 2, y: d.y - 15, width: w, height: 30, rx: 3, stroke: d.color }, g);
  el("text", { x: d.x, y: d.y + 1, "text-anchor": "middle", "dominant-baseline": "middle" }, g).textContent = d.short;
  d.g = g; bind(g, { kind: "fam", id: d.id });
}
for (const s of skills) {
  const g = el("g", { class: "node skill", tabindex: 0, role: "button", "aria-label": `${s.name}, level ${s.lv}` }, gNodes);
  el("circle", { cx: s.x, cy: s.y, r: 3 + s.lv * 1.5, fill: disc[s.d].color }, g);
  const deg = s.a * 180 / Math.PI, left = Math.cos(s.a) < 0;
  el("text", { transform: `translate(${s.x},${s.y}) rotate(${left ? deg + 180 : deg}) translate(${left ? -14 : 14},0)`, "text-anchor": left ? "end" : "start", "dominant-baseline": "middle" }, g).textContent = s.name;
  s.g = g; bind(g, { kind: "skill", id: s.id });
}

/* ---------- zoom ---------- */
const zoom = window.makeZoom(svg, { x: -30, y: -30, w: S + 60, h: S + 60 }, { minW: 480 });
document.getElementById("sg-in").onclick = () => zoom.zoomBy(0.75);
document.getElementById("sg-out").onclick = () => zoom.zoomBy(1.33);
document.getElementById("sg-reset").onclick = () => select(null);
const bbox = pts => {
  const xs = pts.map(p => p[0]), ys = pts.map(p => p[1]);
  const x = Math.min(...xs), y = Math.min(...ys);
  return { x, y, w: Math.max(...xs) - x, h: Math.max(...ys) - y };
};

/* ---------- projects pop out only around a selected skill ---------- */
function showProjects(s) {
  gPop.innerHTML = "";
  if (!s) return [];
  const ids = s.used, n = ids.length, re = RS + 14 + s.lw + 34, pts = [];
  const px0 = C + re * Math.cos(s.a), py0 = C + re * Math.sin(s.a), cos = Math.cos(s.a), sin = Math.sin(s.a);
  const side = Math.abs(cos) > 0.3;
  const ws = ids.map(id => item[id].short.length * 6.4 + 22), total = ws.reduce((t, w) => t + w, 0) + 10 * (n - 1);
  let run = px0 - total / 2;
  ids.forEach((id, k) => {
    const it = item[id], w = ws[k];
    let x, y, ax, ay;
    if (side) { y = py0 + (k - (n - 1) / 2) * 30; x = cos > 0 ? px0 : px0 - w; ax = cos > 0 ? x : x + w; ay = y; }
    else { y = py0 + (sin > 0 ? 12 : -12); x = run; run += w + 10; ax = x + w / 2; ay = sin > 0 ? y - 12 : y + 12; }
    el("line", { x1: s.ex, y1: s.ey, x2: ax, y2: ay, class: "pop-link" }, gPop);
    const g = el("g", { class: `node pop ${it.type}`, tabindex: 0, role: "button", "aria-label": `${TYPE[it.type]}: ${it.title}` }, gPop);
    el("rect", { x, y: y - 12, width: w, height: 24, rx: 3 }, g);
    el("text", { x: x + w / 2, y: y + 1, "text-anchor": "middle", "dominant-baseline": "middle" }, g).textContent = it.short;
    bind(g, { kind: "item", id, from: s.id });
    pts.push([x, y - 12], [x + w, y + 12]);
  });
  return pts;
}

/* ---------- state ---------- */
let sel = null;
function bind(g, ref) {
  g.addEventListener("click", e => { e.stopPropagation(); if (zoom.wasDrag()) return; toggle(ref); });
  g.addEventListener("keydown", e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); toggle(ref); } });
}
svg.addEventListener("click", () => { if (!zoom.wasDrag() && sel) select(null); });

function select(ref) {
  sel = ref;
  const onS = new Set(), onF = new Set();
  let pts = null;
  if (!ref) { zoom.reset(); }
  else if (ref.kind === "fam") {
    onF.add(ref.id);
    const ss = skills.filter(s => s.d === ref.id); ss.forEach(s => onS.add(s.id));
    pts = [[disc[ref.id].x, disc[ref.id].y], ...ss.flatMap(s => [[s.x, s.y], [s.ex, s.ey]])];
  } else if (ref.kind === "skill") {
    const s = skill[ref.id]; onS.add(s.id); onF.add(s.d);
    pts = [[s.x, s.y], [s.ex, s.ey], ...showProjects(s)];
  } else if (ref.kind === "item") {
    skillsOf(ref.id).forEach(s => { onS.add(s.id); onF.add(s.d); });
    if (ref.from) { const s = skill[ref.from]; pts = [[s.x, s.y], [s.ex, s.ey], ...showProjects(s)]; }
    else zoom.reset();
  }
  if (!ref || ref.kind === "fam" || (ref.kind === "item" && !ref.from)) showProjects(null);
  if (pts) zoom.fit(bbox(pts), 40);

  for (const s of skills) {
    s.g.classList.toggle("dim", !!ref && !onS.has(s.id));
    s.g.classList.toggle("on", !!ref && onS.has(s.id));
    s.link.classList.toggle("dim", !!ref && !onS.has(s.id));
  }
  for (const d of D.disciplines) {
    d.g.classList.toggle("dim", !!ref && !onF.has(d.id));
    d.link.classList.toggle("dim", !!ref && !onF.has(d.id));
  }
  gPop.querySelectorAll(".pop").forEach(g => g.classList.toggle("on", ref && ref.kind === "item"));
  panel(ref);
  document.querySelectorAll("#sg-filters button").forEach(b => b.setAttribute("aria-pressed", String(!!ref && ref.kind === "fam" && ref.id === b.dataset.d)));
}

// clicking whatever is already open closes it (same as Back)
function toggle(ref) {
  if (ref && sel && sel.kind === ref.kind && sel.id === ref.id) back();
  else select(ref);
}
function back() {
  if (!sel) return;
  if (sel.kind === "item" && sel.from) select({ kind: "skill", id: sel.from });
  else if (sel.kind === "skill") select({ kind: "fam", id: skill[sel.id].d });
  else select(null);
}
document.getElementById("skills").addEventListener("keydown", e => { if (e.key === "Escape") back(); });

/* ---------- side panel ---------- */
const P = document.getElementById("sg-panel");
// Panel: families are accordion headers; an open family lists its skills,
// an open skill shows its level and where it was used, and an open project shows its details.
function panel(ref) {
  const openF = !ref ? null : ref.kind === "fam" ? ref.id : ref.kind === "skill" ? skill[ref.id].d : ref.from ? skill[ref.from].d : null;
  const openS = !ref ? null : ref.kind === "skill" ? ref.id : ref.kind === "item" ? ref.from : null;
  const openI = ref && ref.kind === "item" ? ref.id : null;
  const itemBody = it => `<div class="acc-body2"><div class="ctitle">${esc(it.title)}</div>
    <div class="muted small">${esc([TYPE[it.type], it.org, it.when].filter(Boolean).join(" · "))}</div>
    ${it.points.length ? `<ul>${it.points.map(p => `<li>${esc(p)}</li>`).join("")}</ul>` : ""}</div>`;
  P.innerHTML = `<button class="row-btn" data-all aria-pressed="${!openF}">All skills<span class="muted small">${D.skills.length}</span></button>` +
    D.disciplines.map(d => {
      const ss = skills.filter(s => s.d === d.id), open = openF === d.id;
      return `<button class="row-btn" data-fam="${d.id}" aria-expanded="${open}"><span class="dot" style="background:${d.color}"></span>${esc(d.name)}<span class="muted small">${ss.length}</span></button>` +
        (open ? `<div class="acc-body">${ss.map(s => {
          const so = openS === s.id;
          return `<button class="row-btn sub" data-skill="${s.id}" aria-expanded="${so}">${esc(s.name)}${lvBar(s.lv)}</button>` +
            (so ? `<div class="acc-body2"><div class="small muted">Level ${s.lv}: ${LVL[s.lv]}</div>
              <div style="margin-top:6px">${s.used.length ? s.used.map(i => `<button class="pill" data-item="${i}" data-from="${s.id}" aria-pressed="${openI === i}">${esc(item[i].short)}</button>`).join("") : `<span class="muted small">Not linked yet</span>`}</div>
              ${openI && s.used.includes(openI) ? itemBody(item[openI]) : ""}</div>` : "");
        }).join("")}</div>` : "");
    }).join("");
  P.querySelector("[data-all]").onclick = () => select(null);
  P.querySelectorAll("[data-fam]").forEach(b => b.onclick = () => select(openF === b.dataset.fam ? null : { kind: "fam", id: b.dataset.fam }));
  P.querySelectorAll("[data-skill]").forEach(b => b.onclick = () => select(openS === b.dataset.skill ? { kind: "fam", id: skill[b.dataset.skill].d } : { kind: "skill", id: b.dataset.skill }));
  P.querySelectorAll("[data-item]").forEach(b => b.onclick = () => select(openI === b.dataset.item ? { kind: "skill", id: b.dataset.from } : { kind: "item", id: b.dataset.item, from: b.dataset.from }));
}

/* ---------- family buttons ---------- */
const F = document.getElementById("sg-filters");
if (F) F.innerHTML = D.disciplines.map(d => `<button class="chip" aria-pressed="false" data-d="${d.id}"><span class="dot" style="background:${d.color}"></span>${esc(d.name)}</button>`).join("");
F && F.querySelectorAll("button").forEach(b => b.onclick = () => select(sel && sel.kind === "fam" && sel.id === b.dataset.d ? null : { kind: "fam", id: b.dataset.d }));

/* ---------- experience and project cards ---------- */
const gal = it => it.imgs && it.imgs.length ? `<div class="car" data-c="${it.id}" data-i="0">
  <button class="lead${/drawing|micrograph|plot/.test(it.imgs[0]) ? " fit" : ""}" data-g="${it.id}" data-i="0" aria-label="View image"><img src="${it.imgs[0]}" alt="" loading="lazy"></button>
  ${it.imgs.length > 1 ? `<button class="car-p" aria-label="Previous image">‹</button><button class="car-n" aria-label="Next image">›</button>
  <div class="car-d">${it.imgs.map((_, i) => `<i class="${i ? "" : "on"}"></i>`).join("")}</div>` : ""}</div>` : "";
const card = it => `<article class="card${it.imgs ? " has-img" : ""}"><h3>${esc(it.title)}</h3>
  <div class="when">${esc([it.org, it.when].filter(Boolean).join(" · "))}</div>
  <ul>${it.points.map(p => `<li>${esc(p)}</li>`).join("")}</ul>
  <div class="tags">${skillsOf(it.id).map(s => `<span class="pill">${esc(s.name)}</span>`).join("")}</div>${it.imgs ? `<div class="media">${gal(it)}</div>` : ""}</article>`;
document.getElementById("exp-cards").innerHTML = D.items.filter(i => i.type === "job").map(card).join("");
document.getElementById("proj-cards").innerHTML = D.items.filter(i => i.type === "project").map(card).join("");

/* ---------- lightbox ---------- */
const LB = document.createElement("div");
LB.className = "lb"; LB.hidden = true;
LB.innerHTML = `<button class="lb-x" aria-label="Close">×</button><button class="lb-p" aria-label="Previous">‹</button><img alt=""><button class="lb-n" aria-label="Next">›</button><div class="lb-c"></div>`;
document.body.appendChild(LB);
let lbG = null, lbI = 0;
const lbShow = () => { const a = item[lbG].imgs; lbI = (lbI + a.length) % a.length; LB.querySelector("img").src = a[lbI];
  LB.querySelector(".lb-c").textContent = a.length > 1 ? `${lbI + 1} / ${a.length}` : "";
  LB.querySelectorAll(".lb-p,.lb-n").forEach(b => b.hidden = a.length < 2); };
const lbClose = () => { LB.hidden = true; document.body.style.overflow = ""; };
document.getElementById("proj-cards").addEventListener("click", e => {
  const step = e.target.closest(".car-p,.car-n");
  if (step) { const c = step.closest(".car"), a = item[c.dataset.c].imgs; let i = (+c.dataset.i + (step.classList.contains("car-n") ? 1 : -1) + a.length) % a.length;
    c.dataset.i = i; const l = c.querySelector(".lead"); l.dataset.i = i; l.querySelector("img").src = a[i]; l.classList.toggle("fit", /drawing|micrograph|plot/.test(a[i]));
    c.querySelectorAll(".car-d i").forEach((d, k) => d.classList.toggle("on", k === i)); return; }
  const b = e.target.closest("[data-g]"); if (!b) return;
  lbG = b.dataset.g; lbI = +b.dataset.i; lbShow(); LB.hidden = false; document.body.style.overflow = "hidden"; });
LB.addEventListener("click", e => { if (e.target.closest(".lb-p")) { lbI--; lbShow(); } else if (e.target.closest(".lb-n")) { lbI++; lbShow(); } else if (e.target.tagName !== "IMG") lbClose(); });
document.addEventListener("keydown", e => { if (LB.hidden) return; if (e.key === "Escape") { lbClose(); e.stopImmediatePropagation(); } if (e.key === "ArrowLeft") { lbI--; lbShow(); } if (e.key === "ArrowRight") { lbI++; lbShow(); } }, true);

select(null);
}
