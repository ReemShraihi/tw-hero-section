import { LitElement as l, nothing as n, html as a } from "lit";
import { property as p } from "lit/decorators.js";
var d = Object.defineProperty, _ = (i, e, s, c) => {
  for (var t = void 0, r = i.length - 1, b; r >= 0; r--)
    (b = i[r]) && (t = b(e, s, t) || t);
  return t && d(e, s, t), t;
};
class o extends l {
  createRenderRoot() {
    return this;
  }
  connectedCallback() {
    super.connectedCallback(), this.style.display = "block";
  }
  render() {
    const e = this.config ?? {}, s = e.use_store_color ? "var(--color-primary, #C6F432)" : e.accent_color || "#C6F432", c = e.bg_color || "#0B0F0A", t = e.text_color || "#FFFFFF", r = typeof e.image == "string" ? e.image : "";
    return a`
      <style>
        .bs { --bs-accent: #C6F432; --bs-bg: #0B0F0A; --bs-text: #FFFFFF; color: var(--bs-text); padding: 72px 16px; background: var(--bs-bg); }
        .bs__inner { max-width: 1100px; margin: 0 auto; display: grid; grid-template-columns: 1fr 1fr; gap: 48px; align-items: center; }
        .bs--reverse .bs__media { order: 2; }
        .bs__img { display: block; width: 100%; aspect-ratio: 4 / 5; object-fit: cover; border-radius: 28px; border: 1px solid color-mix(in srgb, var(--bs-accent) 25%, color-mix(in srgb, var(--bs-text) 10%, transparent)); }
        .bs__eyebrow { display: inline-block; padding: 4px 14px; margin-bottom: 16px; border-radius: 999px; font-size: 13px; font-weight: 700; color: var(--bs-accent); background: color-mix(in srgb, var(--bs-accent) 16%, transparent); }
        .bs__title { margin: 0 0 16px; font-size: clamp(28px, 4.5vw, 42px); line-height: 1.3; font-weight: 800; }
        .bs__text { margin: 0 0 28px; font-size: 17px; line-height: 1.9; opacity: .88; }
        .bs__btn { display: inline-flex; align-items: center; gap: 8px; padding: 14px 32px; border-radius: 999px; background: linear-gradient(90deg, #fff, var(--bs-accent)); color: #111; font-weight: 700; text-decoration: none; }
        @media (max-width: 768px) { .bs__inner { grid-template-columns: 1fr; gap: 28px; } .bs--reverse .bs__media { order: 0; } .bs__img { aspect-ratio: 16 / 11; } }
      </style>
      <section class="bs ${e.reverse ? "bs--reverse" : ""}" style="--bs-accent: ${s}; --bs-bg: ${c}; --bs-text: ${t};">
        <div class="bs__inner">
          ${r ? a`<div class="bs__media"><img class="bs__img" src="${r}" alt="" loading="lazy" /></div>` : n}
          <div class="bs__body">
            ${e.eyebrow ? a`<span class="bs__eyebrow">${e.eyebrow}</span>` : n}
            <h2 class="bs__title">${e.title}</h2>
            <p class="bs__text">${e.text}</p>
            ${e.btn_text ? a`<a class="bs__btn" href="${e.btn_url || "#"}">${e.btn_text} <i class="sicon-keyboard_arrow_left"></i></a>` : n}
          </div>
        </div>
      </section>
    `;
  }
}
_([
  p({ type: Object })
], o.prototype, "config");
typeof o < "u" && o.registerSallaComponent("salla-brand-story");
export {
  o as default
};
