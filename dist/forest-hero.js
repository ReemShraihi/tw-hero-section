import { LitElement as d, nothing as n, html as e } from "lit";
import { property as f } from "lit/decorators.js";
var g = Object.defineProperty, x = (l, t, r, s) => {
  for (var a = void 0, i = l.length - 1, o; i >= 0; i--)
    (o = l[i]) && (a = o(t, r, a) || a);
  return a && g(t, r, a), a;
};
class p extends d {
  // Light DOM: so store fonts, sicon icons and theme CSS variables apply
  createRenderRoot() {
    return this;
  }
  connectedCallback() {
    super.connectedCallback(), this.style.display = "block";
  }
  get c() {
    return this.config ?? {};
  }
  list(t) {
    const r = this.c[t];
    return Array.isArray(r) ? r : [];
  }
  // Collection items may come with or without the "group." prefix
  pick(t, r, s) {
    return (t == null ? void 0 : t[s]) ?? (t == null ? void 0 : t[`${r}.${s}`]) ?? "";
  }
  bgUrl() {
    const t = (r) => r ? typeof r == "string" ? r : Array.isArray(r) ? t(r[0]) : r.url ?? r.src ?? r.value ?? "" : "";
    return t(this.c.bg_image);
  }
  render() {
    const t = this.c, r = t.use_store_color ? "var(--color-primary, #C6F432)" : t.accent_color || "#C6F432", s = t.bg_color || "#0B0F0A", a = t.text_color || "#FFFFFF", i = this.bgUrl(), o = this.list("trust_items"), h = this.list("cards");
    return e`
      <style>
        .fh { --fh-accent: #C6F432; --fh-bg: #0B0F0A; --fh-text: #FFFFFF; position: relative; min-height: 100vh; color: var(--fh-text); overflow: hidden; background: var(--fh-bg); }
        .fh__bg { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; }
        .fh__overlay { position: absolute; inset: 0; background: linear-gradient(180deg, color-mix(in srgb, var(--fh-bg) 35%, transparent), color-mix(in srgb, var(--fh-bg) 78%, transparent)); }
        .fh__inner { position: relative; z-index: 1; display: flex; flex-direction: column; align-items: center; text-align: center; padding: 120px 16px 64px; gap: 24px; max-width: 1100px; margin: 0 auto; box-sizing: border-box; }
        .fh__badge { display: inline-flex; align-items: center; gap: 10px; padding: 6px 8px 6px 16px; border: 1px solid color-mix(in srgb, var(--fh-accent) 25%, transparent); border-radius: 999px; background: color-mix(in srgb, var(--fh-accent) 14%, color-mix(in srgb, var(--fh-bg) 60%, transparent)); backdrop-filter: blur(12px); font-size: 13px; color: var(--fh-text); text-decoration: none; }
        .fh__badge-label { display: inline-flex; align-items: center; gap: 8px; padding: 4px 12px; border-radius: 999px; background: color-mix(in srgb, var(--fh-accent) 18%, transparent); color: var(--fh-accent); font-weight: 700; }
        .fh__dot { width: 14px; height: 14px; border-radius: 50%; background: var(--fh-accent); box-shadow: 0 0 10px color-mix(in srgb, var(--fh-accent) 70%, transparent); }
        .fh__title { display: flex; flex-direction: column; gap: 8px; margin: 24px 0 0; font-size: clamp(44px, 8vw, 80px); line-height: 1.2; font-weight: 800; }
        .fh__title em { font-style: normal; color: var(--fh-accent); }
        .fh__desc { max-width: 560px; margin: 0; font-size: 18px; line-height: 1.8; opacity: .9; }
        .fh__btn { display: inline-flex; align-items: center; gap: 8px; padding: 14px 36px; border-radius: 999px; background: linear-gradient(90deg, #fff, var(--fh-accent)); color: #111; font-weight: 700; text-decoration: none; }
        .fh__trust { display: flex; flex-wrap: wrap; justify-content: center; gap: 20px; margin: 0; padding: 0; list-style: none; font-size: 13px; color: var(--fh-accent); }
        .fh__cards { display: grid; grid-template-columns: repeat(auto-fit, minmax(240px, 1fr)); gap: 20px; width: 100%; max-width: 960px; margin-top: 56px; }
        .fh__card { padding: 24px; border: 1px solid color-mix(in srgb, var(--fh-accent) 22%, color-mix(in srgb, var(--fh-text) 10%, transparent)); border-radius: 24px; background: color-mix(in srgb, var(--fh-accent) 12%, color-mix(in srgb, var(--fh-bg) 55%, transparent)); backdrop-filter: blur(14px); }
        .fh__card i { font-size: 28px; color: var(--fh-accent); }
        .fh__card h3 { margin: 12px 0 8px; font-size: 16px; color: var(--fh-accent); }
        .fh__card p { margin: 0; font-size: 14px; line-height: 1.7; opacity: .9; }
      </style>

      <section class="fh" style="--fh-accent: ${r}; --fh-bg: ${s}; --fh-text: ${a};">
        ${i ? e`<img class="fh__bg" src="${i}" alt="" loading="eager" />` : n}
        <div class="fh__overlay"></div>

        <div class="fh__inner">
          ${t.badge_text ? e`<a class="fh__badge" href="${t.badge_url || "#"}">
                ${t.badge_label ? e`<span class="fh__badge-label"><span class="fh__dot"></span>${t.badge_label}</span>` : n}
                <span>${t.badge_text}</span>
                <i class="sicon-keyboard_arrow_left"></i>
              </a>` : n}

          <h1 class="fh__title">
            <span>${t.title_1}</span>
            <span><em>${t.title_highlight}</em> ${t.title_2}</span>
          </h1>

          <p class="fh__desc">${t.description}</p>

          ${t.btn_text ? e`<a class="fh__btn" href="${t.btn_url || "#"}">
                ${t.btn_text} <i class="sicon-keyboard_arrow_left"></i>
              </a>` : n}

          ${o.length ? e`<ul class="fh__trust">
                ${o.map(
      (c) => e`<li><i class="sicon-check"></i> ${this.pick(c, "trust_items", "text")}</li>`
    )}
              </ul>` : n}

          ${h.length ? e`<div class="fh__cards">
                ${h.map(
      (c) => e`<div class="fh__card">
                    <i class="${this.pick(c, "cards", "icon")}"></i>
                    <h3>${this.pick(c, "cards", "title")}</h3>
                    <p>${this.pick(c, "cards", "text")}</p>
                  </div>`
    )}
              </div>` : n}
        </div>
      </section>
    `;
  }
}
x([
  f({ type: Object })
], p.prototype, "config");
typeof p < "u" && p.registerSallaComponent("salla-forest-hero");
export {
  p as default
};
