import { LitElement as p, nothing as s, html as i } from "lit";
import { property as d } from "lit/decorators.js";
var _ = Object.defineProperty, x = (c, t, o, l) => {
  for (var r = void 0, a = c.length - 1, n; a >= 0; a--)
    (n = c[a]) && (r = n(t, o, r) || r);
  return r && _(t, o, r), r;
};
class g extends p {
  createRenderRoot() {
    return this;
  }
  connectedCallback() {
    super.connectedCallback(), this.style.display = "block";
  }
  render() {
    const t = this.config ?? {}, o = t.use_store_color ? "var(--color-primary, #C6F432)" : t.accent_color || "#C6F432", l = t.bg_color || "#0B0F0A", r = t.text_color || "#FFFFFF", a = Array.isArray(t.features) ? t.features : [], n = (e, f) => (e == null ? void 0 : e[f]) ?? (e == null ? void 0 : e[`features.${f}`]) ?? "";
    return i`
      <style>
        .gf { --gf-accent: #C6F432; --gf-bg: #0B0F0A; --gf-text: #FFFFFF; color: var(--gf-text); padding: 72px 16px; background: var(--gf-bg); }
        .gf__inner { max-width: 1100px; margin: 0 auto; text-align: center; }
        .gf__title { margin: 0 0 12px; font-size: clamp(28px, 5vw, 44px); font-weight: 800; }
        .gf__text { max-width: 560px; margin: 0 auto 40px; opacity: .85; line-height: 1.8; }
        .gf__grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(240px, 1fr)); gap: 20px; }
        .gf__card { padding: 28px 24px; text-align: start; border: 1px solid color-mix(in srgb, var(--gf-accent) 22%, color-mix(in srgb, var(--gf-text) 10%, transparent)); border-radius: 24px; background: color-mix(in srgb, var(--gf-accent) 12%, color-mix(in srgb, var(--gf-bg) 55%, transparent)); backdrop-filter: blur(14px); }
        .gf__head { display: flex; align-items: center; gap: 12px; margin-bottom: 12px; }
        .gf__head i { font-size: 28px; line-height: 1; color: var(--gf-accent); }
        .gf__head h3 { margin: 0; font-size: 17px; color: var(--gf-accent); }
        .gf__card p { margin: 0; font-size: 14px; line-height: 1.7; opacity: .9; }
      </style>
      <section class="gf" style="--gf-accent: ${o}; --gf-bg: ${l}; --gf-text: ${r};">
        <div class="gf__inner">
          ${t.section_title ? i`<h2 class="gf__title">${t.section_title}</h2>` : s}
          ${t.section_text ? i`<p class="gf__text">${t.section_text}</p>` : s}
          ${a.length ? i`<div class="gf__grid">
                ${a.map((e) => i`<div class="gf__card">
                  <div class="gf__head"><i class="${n(e, "icon")}"></i><h3>${n(e, "title")}</h3></div>
                  <p>${n(e, "text")}</p>
                </div>`)}
              </div>` : s}
        </div>
      </section>
    `;
  }
}
x([
  d({ type: Object })
], g.prototype, "config");
typeof g < "u" && g.registerSallaComponent("salla-glass-features");
export {
  g as default
};
