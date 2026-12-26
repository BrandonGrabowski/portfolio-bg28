// Pan and zoom for an SVG by animating its viewBox.
// Mouse: drag to pan, Ctrl/Cmd + scroll (or trackpad pinch) to zoom.
// Touch: pinch to zoom, drag to pan when the map is set to touch-action:none.
window.makeZoom = function (svg, base, opts = {}) {
  const minW = opts.minW || base.w / 6, maxW = opts.maxW || base.w * 1.6;
  let vb = { ...base }, anim = 0, moved = false;
  const reduce = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
  const set = v => { vb = v; svg.setAttribute("viewBox", `${v.x} ${v.y} ${v.w} ${v.h}`); opts.onChange && opts.onChange(vb); };
  set(vb);

  function animateTo(t, ms = 480) {
    cancelAnimationFrame(anim);
    if (reduce()) { set(t); return; }
    const s = { ...vb }, t0 = performance.now();
    const f = now => {
      let k = Math.min(1, (now - t0) / ms);
      k = k < 0.5 ? 2 * k * k : 1 - ((-2 * k + 2) ** 2) / 2;
      set({ x: s.x + (t.x - s.x) * k, y: s.y + (t.y - s.y) * k, w: s.w + (t.w - s.w) * k, h: s.h + (t.h - s.h) * k });
      if (k < 1) anim = requestAnimationFrame(f);
    };
    anim = requestAnimationFrame(f);
  }
  // fit a box (in svg units) keeping the base aspect ratio
  function fit(b, pad = 30) {
    const ar = base.w / base.h;
    let w = b.w + pad * 2, h = b.h + pad * 2;
    if (w / h > ar) h = w / ar; else w = h * ar;
    w = Math.max(minW, Math.min(maxW, w)); h = w / ar;
    animateTo({ x: b.x + b.w / 2 - w / 2, y: b.y + b.h / 2 - h / 2, w, h });
  }
  function scale() {
    const r = svg.getBoundingClientRect();
    const sc = Math.max(vb.w / r.width, vb.h / r.height);
    return { r, sc, ox: r.left + (r.width - vb.w / sc) / 2, oy: r.top + (r.height - vb.h / sc) / 2 };
  }
  function zoomAt(cx, cy, f) {
    const { sc, ox, oy } = scale();
    const px = vb.x + (cx - ox) * sc, py = vb.y + (cy - oy) * sc;
    const w = Math.max(minW, Math.min(maxW, vb.w * f)), k = w / vb.w;
    set({ x: px - (px - vb.x) * k, y: py - (py - vb.y) * k, w, h: vb.h * k });
  }
  svg.addEventListener("wheel", e => {
    if (!(e.ctrlKey || e.metaKey)) return;
    e.preventDefault(); cancelAnimationFrame(anim);
    zoomAt(e.clientX, e.clientY, Math.exp(e.deltaY * 0.004));
  }, { passive: false });

  const pts = new Map(); let start = null, pinch = null;
  svg.addEventListener("pointerdown", e => {
    if (e.pointerType === "touch" && !opts.touchPan) { if (pts.size === 0) { pts.set(e.pointerId, e); return; } }
    pts.set(e.pointerId, { clientX: e.clientX, clientY: e.clientY });
    start = { x: e.clientX, y: e.clientY }; moved = false; pinch = null;
  });
  window.addEventListener("pointermove", e => {
    if (!pts.has(e.pointerId)) return;
    const prev = pts.get(e.pointerId);
    pts.set(e.pointerId, { clientX: e.clientX, clientY: e.clientY });
    if (start && Math.hypot(e.clientX - start.x, e.clientY - start.y) > 5) moved = true;
    if (pts.size === 1 && moved && (e.pointerType !== "touch" || opts.touchPan)) {
      cancelAnimationFrame(anim);
      const { sc } = scale();
      set({ ...vb, x: vb.x - (e.clientX - prev.clientX) * sc, y: vb.y - (e.clientY - prev.clientY) * sc });
    } else if (pts.size === 2) {
      const [a, b] = [...pts.values()];
      const d = Math.hypot(a.clientX - b.clientX, a.clientY - b.clientY);
      if (pinch) { cancelAnimationFrame(anim); zoomAt((a.clientX + b.clientX) / 2, (a.clientY + b.clientY) / 2, pinch / d); }
      pinch = d; moved = true;
    }
  });
  const end = e => { pts.delete(e.pointerId); if (pts.size < 2) pinch = null; };
  window.addEventListener("pointerup", end); window.addEventListener("pointercancel", end);

  return {
    animateTo, fit,
    reset: () => animateTo(base),
    zoomBy: f => { const { r } = scale(); cancelAnimationFrame(anim); zoomAt(r.left + r.width / 2, r.top + r.height / 2, f); },
    wasDrag: () => moved,
    get vb() { return vb; }
  };
};
