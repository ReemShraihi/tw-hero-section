import { LitElement as x, nothing as l, html as i } from "lit";
import { property as v } from "lit/decorators.js";
var m = Object.defineProperty, b = (c, t, o, p) => {
  for (var e = void 0, s = c.length - 1, a; s >= 0; s--)
    (a = c[s]) && (e = a(t, o, e) || e);
  return e && m(t, o, e), e;
};
class g extends x {
  createRenderRoot() {
    return this;
  }
  connectedCallback() {
    super.connectedCallback(), this.style.display = "block";
  }
  render() {
    const t = this.config ?? {}, o = t.use_store_color ? "var(--color-primary, #C6F432)" : t.accent_color || "#C6F432", p = t.bg_color || "#0B0F0A", e = t.text_color || "#FFFFFF", s = Array.isArray(t.reviews) ? t.reviews : [], a = (r, n) => (r == null ? void 0 : r[n]) ?? (r == null ? void 0 : r[`reviews.${n}`]) ?? "", d = (r) => Math.max(0, Math.min(5, Number(a(r, "stars")) || 5)), _ = (r) => i`<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
      <path d="M12 2l2.9 6.6 7.1.7-5.4 4.7 1.6 7L12 17.3 5.8 21l1.6-7L2 9.3l7.1-.7z"
        fill="${r ? "currentColor" : "none"}" stroke="currentColor" stroke-width="2"
        stroke-linejoin="round" stroke-linecap="round"/></svg>`;
    return i`
      <style>
        .gr { --gr-accent: #C6F432; --gr-bg: #0B0F0A; --gr-text: #FFFFFF; color: var(--gr-text); padding: 72px 16px; background: var(--gr-bg); }
        .gr__inner { max-width: 1100px; margin: 0 auto; text-align: center; }
        .gr__title { margin: 0 0 12px; font-size: clamp(28px, 5vw, 44px); font-weight: 800; }
        .gr__sub { max-width: 560px; margin: 0 auto 40px; opacity: .85; line-height: 1.8; }
        .gr__grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(280px, 1fr)); gap: 20px; }
        .gr__card { padding: 28px 24px; text-align: start; border: 1px solid color-mix(in srgb, var(--gr-accent) 22%, color-mix(in srgb, var(--gr-text) 10%, transparent)); border-radius: 24px; background: color-mix(in srgb, var(--gr-accent) 10%, color-mix(in srgb, var(--gr-bg) 55%, transparent)); backdrop-filter: blur(14px); }
        .gr__stars { display: flex; gap: 4px; color: var(--gr-accent); }
        .gr__text { margin: 14px 0 20px; font-size: 15px; line-height: 1.9; opacity: .92; }
        .gr__name { font-weight: 700; }
        .gr__role { font-size: 13px; opacity: .65; }
      </style>
      <section class="gr" style="--gr-accent: ${o}; --gr-bg: ${p}; --gr-text: ${e};">
        <div class="gr__inner">
          ${t.section_title ? i`<h2 class="gr__title">${t.section_title}</h2>` : l}
          ${t.section_text ? i`<p class="gr__sub">${t.section_text}</p>` : l}
          ${s.length ? i`<div class="gr__grid">
                ${s.map((r) => i`<div class="gr__card">
                  <div class="gr__stars" role="img" aria-label="${d(r)} / 5">${[1, 2, 3, 4, 5].map((n) => _(n <= d(r)))}</div>
                  <p class="gr__text">${a(r, "text")}</p>
                  <div class="gr__name">${a(r, "name")}</div>
                  ${a(r, "role") ? i`<div class="gr__role">${a(r, "role")}</div>` : l}
                </div>`)}
              </div>` : l}
        </div>
      </section>
    `;
  }
}
b([
  v({ type: Object })
], g.prototype, "config");
typeof g < "u" && g.registerSallaComponent("salla-glass-reviews");
export {
  g as default
};
