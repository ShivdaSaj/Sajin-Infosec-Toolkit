// 3D Infosec Tools shield logo, built with CSS 3D transforms (no WebGL, no libraries, CSP-safe).
//   mountLogo3d(el, { variant: "forged" | "glass" | "orbit", size: 220, idle: true, tilt: true })
// "forged": a solid extruded shield (stacked layers) that sways and catches a light sweep.
// "glass":  a frosted front plate with the code mark floating in front of it and a back plate behind.
// "orbit":  the shield inside two orbiting rings, echoing the radar in the hero.
// Idle motion only animates transform/opacity, pauses when off screen or the tab is hidden, and is off
// under prefers-reduced-motion (the logo then rests at a three-quarter angle). Pointer tilt is <=200 ms.
const SHIELD = "M16 3 5 7.5v7.8c0 6.6 4.6 11.7 11 13.2 6.4-1.5 11-6.6 11-13.2V7.5z";
const CODE = "m12.5 12.5-3 3 3 3M19.5 12.5l3 3-3 3M17.2 11l-2.4 9";
let uid = 0;
const svg = (inner, id) => `<svg viewBox="0 0 32 32" aria-hidden="true"><defs><linearGradient id="${id}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="var(--accent)"/><stop offset="1" stop-color="var(--accent-2)"/></linearGradient></defs>${inner}</svg>`;

export function mountLogo3d(el, opts = {}) {
  const variant = opts.variant || "forged", size = opts.size || 220, id = `l3d${++uid}`;
  const stroke = `url(#${id})`;
  const shield = (fill, sw = 2.4) => `<path d="${SHIELD}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}" stroke-linejoin="round"/>`;
  const code = (sw = 1.8) => `<path d="${CODE}" fill="none" stroke="${stroke}" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round"/>`;
  let layers = "";
  if (variant === "forged") {
    // 14 stacked slices give the shield ~11% thickness; back slices are darker, the front carries the code mark.
    for (let i = 13; i >= 1; i--) layers += `<div class="l3-layer l3-side" style="--z:${-i * 1.6}">${svg(shield("var(--l3-side)", 2.6), `${id}s${i}`)}</div>`;
    layers += `<div class="l3-layer l3-front" style="--z:0">${svg(shield("var(--l3-face)") + code(), id)}<i class="l3-sheen"></i></div>`;
  } else if (variant === "glass") {
    layers = `<div class="l3-layer l3-back" style="--z:-18">${svg(shield("var(--l3-side)", 1.4), `${id}b`)}</div>
      <div class="l3-layer l3-glass" style="--z:0">${svg(shield("var(--l3-glass)", 1.6), id)}<i class="l3-sheen"></i></div>
      <div class="l3-layer l3-mark" style="--z:20">${svg(code(2.2), `${id}m`)}</div>`;
  } else {
    layers = `<i class="l3-core"></i><div class="l3-ring r1"><i class="l3-orb"></i></div><div class="l3-ring r2"><i class="l3-orb"></i></div>
      <div class="l3-layer l3-side" style="--z:-8">${svg(shield("var(--l3-side)", 2.6), `${id}s`)}</div>
      <div class="l3-layer l3-front" style="--z:0">${svg(shield("var(--l3-face)") + code(), id)}<i class="l3-sheen"></i></div>`;
  }
  el.classList.add("l3", `l3-${variant}`);
  el.style.setProperty("--l3-size", `${size}px`); el.style.setProperty("--l3-k", String(size / 220));
  el.innerHTML = `<div class="l3-tilt"><div class="l3-spin">${layers}</div></div>`;
  const tiltEl = el.firstElementChild;

  // Pointer tilt: follows the pointer over the logo, eases back when it leaves.
  if (opts.tilt !== false && matchMedia("(hover: hover)").matches) {
    el.addEventListener("pointermove", (e) => {
      const r = el.getBoundingClientRect(); const x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5;
      tiltEl.style.transform = `rotateX(${(-y * 22).toFixed(1)}deg) rotateY(${(x * 28).toFixed(1)}deg)`;
    });
    el.addEventListener("pointerleave", () => { tiltEl.style.transform = ""; });
  }
  // Idle motion runs only while the logo is on screen.
  if (opts.idle !== false) {
    el.classList.add("l3-idle");
    if ("IntersectionObserver" in window) {
      const io = new IntersectionObserver((es) => es.forEach((x) => el.classList.toggle("l3-paused", !x.isIntersecting)));
      io.observe(el);
    }
  }
  return el;
}
