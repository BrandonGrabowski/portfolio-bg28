{
const CD = window.COURSE_DATA, SD = window.SITE_DATA;
const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const AREAS = [
  { id: "mech",  name: "Mechanics",            color: "var(--mech)" },
  { id: "mat",   name: "Materials",            color: "var(--mat)" },
  { id: "des",   name: "Design & mfg",         color: "var(--des)" },
  { id: "therm", name: "Thermal & fluids",     color: "var(--therm)" },
  { id: "math",  name: "Math",                 color: "var(--math)" },
  { id: "comp",  name: "Computation",          color: "var(--comp)" },
  { id: "lab",   name: "Labs & general",       color: "var(--lab)" }
];
const area = Object.fromEntries(AREAS.map(a => [a.id, a]));
const STATUS = { taken: "Taken", inprogress: "In progress", planned: "Planned", interested: "Interested" };
const byId = Object.fromEntries(CD.courses.map(c => [c.id, c]));
const termIdx = Object.fromEntries(CD.terms.map((t, i) => [t.id, i]));
const NS = "http://www.w3.org/2000/svg";
const RH = 138, R0 = 282, RSTEP = 62, TOPGAP = 0.42;          // hub radius, first ring, ring spacing, gap at top for ring labels
const ringR = i => R0 + i * RSTEP;
const up = id => CD.prereqs.filter(p => p[1] === id).map(p => p[0]);
const down = id => CD.prereqs.filter(p => p[0] === id).map(p => p[1]);
function chain(id, f, seen = new Set()) { for (const n of f(id)) if (!seen.has(n)) { seen.add(n); chain(n, f, seen); } return seen; }

const svg = document.getElementById("cm");
const tInt = document.getElementById("t-int"), tPre = document.getElementById("t-pre");
const el = (tag, attrs, parent) => { const e = document.createElementNS(NS, tag); for (const k in attrs) e.setAttribute(k, attrs[k]); parent && parent.appendChild(e); return e; };
const EXT = ringR(CD.terms.length - 1) + 70;
const zoom = window.makeZoom(svg, { x: -EXT, y: -EXT, w: EXT * 2, h: EXT * 2 }, { minW: 260, touchPan: true });
document.getElementById("cm-in").onclick = () => zoom.zoomBy(0.75);
document.getElementById("cm-out").onclick = () => zoom.zoomBy(1.33);
document.getElementById("cm-reset").onclick = () => { locked = null; setTerm(null); };

let quiet = null, showInt = true, showPre = false, locked = null, hover = null, focus = null, term = null, pos = {}, gPre, vis = [];

function render() {
  svg.innerHTML = `<defs><marker id="ar" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L8 4L0 8z" class="arrowhead"/></marker></defs>`;
  vis = CD.courses.filter(c => showInt || c.status !== "interested");
  const visId = new Set(vis.map(c => c.id));
  const gRings = el("g", {}, svg), gTree = el("g", {}, svg); gPre = el("g", {}, svg); const gNodes = el("g", {}, svg);

  // term rings, labelled in the gap at the top
  CD.terms.forEach((t, i) => {
    el("circle", { cx: 0, cy: 0, r: ringR(i), class: "ring", "data-ring": t.id }, gRings);
    const lab = el("text", { x: 0, y: -ringR(i) + 4, "text-anchor": "middle", class: "ring-lab", "data-ring": t.id }, gRings);
    lab.textContent = t.label;
    // clicking a ring's label (top of the ring) works like its semester button
    const w = t.label.length * 7.5 + 24;
    const hit = el("rect", { x: -w / 2, y: -ringR(i) - 11, width: w, height: 24, class: "ring-hit", "data-ring": t.id }, gRings);
    gRings.appendChild(lab);
    const pick = () => { locked = null; setTerm(term === t.id ? null : t.id); };
    bindClick(hit, pick); bindClick(lab, pick);
  });

  // sectors sized by course count
  const counts = AREAS.map(a => vis.filter(c => c.area === a.id).length);
  const weights = counts.map(n => n ? Math.max(n, 2.6) : 0);           // small areas still get room
  const total = weights.reduce((x, y) => x + y, 0), sgap = 0.06;
  const avail = 2 * Math.PI - TOPGAP - sgap * (AREAS.length - 1);
  let ang = -Math.PI / 2 + TOPGAP / 2;
  pos = {};
  AREAS.forEach((a, k) => {
    const n = counts[k]; if (!n) return;
    const span = avail * weights[k] / total, a0 = ang;
    a.a = a0 + span / 2; const rh = RH + (k % 2 ? 54 : 0); a.x = rh * Math.cos(a.a); a.y = rh * Math.sin(a.a);
    const list = vis.filter(c => c.area === a.id).sort((p, q) => termIdx[p.term] - termIdx[q.term]);
    list.forEach((c, j) => {
      const t = a0 + span * (j + 0.5) / n, r = ringR(termIdx[c.term]);
      pos[c.id] = { a: t, x: r * Math.cos(t), y: r * Math.sin(t) };
    });
    ang += span + sgap;
  });

  // center → hubs → courses
  const center = el("g", { class: "node hubc", tabindex: 0, role: "button", "aria-label": "Show everything" }, gNodes);
  el("circle", { cx: 0, cy: 0, r: 52 }, center);
  el("text", { x: 0, y: -5, "text-anchor": "middle" }, center).textContent = "Mechanical";
  el("text", { x: 0, y: 13, "text-anchor": "middle" }, center).textContent = "engineering";
  bindClick(center, () => { locked = null; setTerm(null); });

  AREAS.forEach(a => {
    if (a.a === undefined || !vis.some(c => c.area === a.id)) return;
    el("line", { x1: 0, y1: 0, x2: a.x, y2: a.y, class: "trunk", stroke: a.color, "data-area": a.id }, gTree);
    for (const c of vis.filter(c => c.area === a.id)) {
      const p = pos[c.id], cr = RH + 60, cx = cr * Math.cos(p.a), cy = cr * Math.sin(p.a);
      el("path", { d: `M${a.x} ${a.y} Q${cx} ${cy} ${p.x} ${p.y}`, class: "branch", stroke: a.color, "data-c": c.id, "data-area": a.id, "data-term": c.term }, gTree);
    }
    const g = el("g", { class: "node hub", tabindex: 0, role: "button", "aria-label": `Zoom to ${a.name}`, "data-area": a.id }, gNodes);
    const w = a.name.length * 7.3 + 24;
    el("rect", { x: a.x - w / 2, y: a.y - 15, width: w, height: 30, rx: 3, stroke: a.color }, g);
    el("text", { x: a.x, y: a.y + 1, "text-anchor": "middle", "dominant-baseline": "middle" }, g).textContent = a.name;
  });

  // prerequisite links (shown on hover/select, or all when toggled)
  CD.prereqs.filter(([x, y]) => visId.has(x) && visId.has(y)).forEach(([x, y]) => {
    const p = pos[x], q = pos[y], mx = (p.x + q.x) / 2 * 0.92, my = (p.y + q.y) / 2 * 0.92;
    el("path", { d: `M${p.x} ${p.y} Q${mx} ${my} ${q.x} ${q.y}`, class: "pre", "marker-end": "url(#ar)", "data-e": `${x}|${y}` }, gPre);
  });

  for (const c of vis) {
    const p = pos[c.id], a = area[c.area];
    const g = el("g", { class: `node course ${c.status}`, tabindex: 0, role: "button", "data-id": c.id, "data-area": c.area, "data-term": c.term, "aria-label": `${c.code} ${c.title}, ${STATUS[c.status]}` }, gNodes);
    el("circle", { cx: p.x, cy: p.y, r: 10, style: `--ac:${a.color}` }, g);
    const out = 20, lx = p.x + out * Math.cos(p.a), ly = p.y + out * Math.sin(p.a), left = Math.cos(p.a) < -0.3, right = Math.cos(p.a) > 0.3;
    el("text", { x: lx, y: ly, "text-anchor": left ? "end" : right ? "start" : "middle", "dominant-baseline": "middle" }, g).textContent = c.short;
    g.addEventListener("pointerenter", e => { if (e.pointerType === "mouse" && quiet !== c.id) { hover = c.id; update(); } });
    g.addEventListener("pointerleave", e => { if (e.pointerType === "mouse") { quiet = null; hover = null; update(); } });
    bindClick(g, () => { if (locked === c.id) { locked = null; hover = null; quiet = c.id; } else locked = c.id; update(); });
  }
  update();
}
function bindClick(g, fn) {
  g.addEventListener("click", e => { e.stopPropagation(); if (!zoom.wasDrag()) fn(); });
  g.addEventListener("keydown", e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); fn(); } });
}
svg.addEventListener("click", () => { if (!zoom.wasDrag() && locked) { locked = null; update(); } });

function update() {
  const id = locked || hover;
  const on = id ? new Set([id, ...chain(id, up), ...chain(id, down)]) : null;
  svg.querySelectorAll(".course").forEach(g => { g.classList.toggle("dim", !!on && !on.has(g.dataset.id)); g.classList.toggle("sel", g.dataset.id === locked); });
  svg.querySelectorAll(".branch").forEach(p => p.classList.toggle("dim", !!on && !on.has(p.dataset.c)));
  const inTerm = new Set(vis.filter(c => !term || c.term === term).map(c => c.area));
  svg.querySelectorAll("[data-term]").forEach(e => e.classList.toggle("hide", !!term && e.dataset.term !== term));
  svg.querySelectorAll(".hub,.trunk").forEach(e => e.classList.toggle("hide", !!term && !inTerm.has(e.dataset.area)));
  svg.querySelectorAll("[data-ring]").forEach(e => { e.classList.toggle("sel", e.dataset.ring === term); e.classList.toggle("hide", !!term && e.dataset.ring !== term && e.tagName !== "circle"); });
  svg.querySelectorAll(".pre").forEach(p => {
    const [a, b] = p.dataset.e.split("|"), hit = !!on && on.has(a) && on.has(b);
    p.classList.toggle("on", hit); p.classList.toggle("shown", showPre || hit);
    p.classList.toggle("hide", !!term && (byId[a].term !== term || byId[b].term !== term));
  });
  showPanel();
}

// Panel: semesters are accordion headers; an open semester lists its courses,
// and an open course shows its details right under its own row.
function showPanel() {
  const openT = term || (locked ? byId[locked].term : null);
  const row = (k, v) => `<div class="kv"><span class="muted">${k}</span><span>${v}</span></div>`;
  const pills = arr => arr.map(x => `<button class="pill" data-go="${esc(x.id)}">${esc(x.short)}</button>`).join("");
  const details = c => {
    const pre = up(c.id).map(x => byId[x]), next = down(c.id).map(x => byId[x]);
    const skills = c.item ? SD.skills.filter(s => s.used.includes(c.item)) : [];
    return `<div class="acc-body2"><div class="ctitle">${esc(c.code)}: ${esc(c.title)}</div>
      ${row("Area", esc(area[c.area].name))}${row("Status", STATUS[c.status])}${row("Covers", esc(c.desc))}
      ${pre.length ? row("Prereqs", pills(pre)) : ""}${next.length ? row("Leads to", pills(next)) : ""}
      ${skills.length ? row("Skills", skills.map(s => `<span class="pill">${esc(s.name)}</span>`).join("")) : ""}</div>`;
  };
  T.innerHTML = `<button class="row-btn" data-t="" aria-pressed="${!openT}">All semesters<span class="muted small">${vis.length}</span></button>` +
    CD.terms.map(t => {
      const list = vis.filter(c => c.term === t.id), open = openT === t.id;
      return `<button class="row-btn" data-t="${t.id}" aria-expanded="${open}" aria-pressed="${open}">${esc(t.label)}<span class="muted small">${list.length}</span></button>` +
        (open ? `<div class="acc-body">${list.map(c =>
          `<button class="row-btn sub" data-c="${esc(c.id)}" aria-expanded="${locked === c.id}"><span class="dot" style="background:${area[c.area].color}"></span>${esc(c.short)}<span class="muted small">${STATUS[c.status]}</span></button>` +
          (locked === c.id ? details(c) : "")).join("")}</div>` : "");
    }).join("");
  T.querySelectorAll("[data-t]").forEach(b => b.onclick = () => {
    const t = b.dataset.t || null;
    locked = null;
    setTerm(t && t !== openT ? t : null);
  });
  T.querySelectorAll("[data-c]").forEach(b => b.onclick = () => { locked = locked === b.dataset.c ? null : b.dataset.c; update(); });
  T.querySelectorAll("[data-go]").forEach(b => b.onclick = () => {
    const t = byId[b.dataset.go];
    if (t.status === "interested" && !showInt) { showInt = true; tInt.setAttribute("aria-pressed", "true"); render(); }
    if (term && t.term !== term) { term = null; setTerm(t.term); }
    locked = t.id; update();
  });
}

function setTerm(id) {
  term = id;
  if (locked && term && byId[locked].term !== term) locked = null;
  if (!term) zoom.reset();
  else { const r = ringR(termIdx[term]); zoom.fit({ x: -r, y: -r, w: 2 * r, h: 2 * r }, 110); }
  update();
}
const T = document.getElementById("cm-terms");

tInt.onclick = () => { showInt = !showInt; tInt.setAttribute("aria-pressed", String(showInt)); if (!showInt && locked && byId[locked].status === "interested") locked = null; render(); setTerm(term); };
document.getElementById("courses").addEventListener("keydown", e => {
  if (e.key !== "Escape") return;
  if (locked) { locked = null; update(); } else if (term) setTerm(null);
});

tPre.onclick = () => { showPre = !showPre; tPre.setAttribute("aria-pressed", String(showPre)); update(); };
render();
}
