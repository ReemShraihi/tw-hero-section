import { LitElement as p, nothing as s, html as i } from "lit";
import { property as x } from "lit/decorators.js";
var _ = Object.defineProperty, b = (o, t, e, r) => {
  for (var n = void 0, c = o.length - 1, a; c >= 0; c--)
    (a = o[c]) && (n = a(t, e, n) || n);
  return n && _(t, e, n), n;
};
class l extends p {
  createRenderRoot() {
    return this;
  }
  connectedCallback() {
    super.connectedCallback(), this.style.display = "block", this.timer = window.setInterval(() => this.requestUpdate(), 1e3);
  }
  disconnectedCallback() {
    super.disconnectedCallback(), window.clearInterval(this.timer);
  }
  left() {
    var n;
    const t = new Date(String(((n = this.config) == null ? void 0 : n.end_date) ?? "")).getTime(), e = Number.isNaN(t) ? 0 : Math.max(0, t - Date.now()), r = Math.floor(e / 1e3);
    return {
      expired: e === 0,
      days: Math.floor(r / 86400),
      hours: Math.floor(r % 86400 / 3600),
      mins: Math.floor(r % 3600 / 60),
      secs: r % 60
    };
  }
  render() {
    const t = this.config ?? {}, e = this.left();
    if (e.expired && t.hide_expired) return s;
    const r = t.use_store_color ? "var(--color-primary, #C6F432)" : t.accent_color || "#C6F432", n = t.bg_color || "#0B0F0A", c = t.text_color || "#FFFFFF", a = [["يوم", e.days], ["ساعة", e.hours], ["دقيقة", e.mins], ["ثانية", e.secs]];
    return i`
      <style>
        .gc { --gc-accent: #C6F432; --gc-bg: #0B0F0A; --gc-text: #FFFFFF; color: var(--gc-text); padding: 64px 16px; background: var(--gc-bg); }
        .gc__box { max-width: 860px; margin: 0 auto; padding: 40px 28px; text-align: center; border: 1px solid color-mix(in srgb, var(--gc-accent) 25%, color-mix(in srgb, var(--gc-text) 10%, transparent)); border-radius: 32px; background: color-mix(in srgb, var(--gc-accent) 12%, color-mix(in srgb, var(--gc-bg) 55%, transparent)); backdrop-filter: blur(14px); }
        .gc__title { margin: 0 0 10px; font-size: clamp(26px, 4.5vw, 40px); font-weight: 800; }
        .gc__text { margin: 0 auto 28px; max-width: 520px; opacity: .88; line-height: 1.8; }
        .gc__timer { display: flex; justify-content: center; gap: 12px; margin-bottom: 28px; direction: ltr; }
        .gc__unit { min-width: 76px; padding: 14px 8px; border-radius: 18px; background: color-mix(in srgb, var(--gc-bg) 70%, transparent); border: 1px solid color-mix(in srgb, var(--gc-text) 12%, transparent); }
        .gc__num { display: block; font-size: 30px; font-weight: 800; color: var(--gc-accent); font-variant-numeric: tabular-nums; }
        .gc__lbl { font-size: 12px; opacity: .75; }
        .gc__btn { display: inline-flex; align-items: center; gap: 8px; padding: 14px 36px; border-radius: 999px; background: linear-gradient(90deg, #fff, var(--gc-accent)); color: #111; font-weight: 700; text-decoration: none; }
        @media (max-width: 480px) { .gc__unit { min-width: 62px; } .gc__num { font-size: 24px; } }
      </style>
      <section class="gc" style="--gc-accent: ${r}; --gc-bg: ${n}; --gc-text: ${c};">
        <div class="gc__box">
          <h2 class="gc__title">${t.title}</h2>
          ${t.text ? i`<p class="gc__text">${t.text}</p>` : s}
          <div class="gc__timer">
            ${a.map(([g, d]) => i`<div class="gc__unit"><span class="gc__num">${String(d).padStart(2, "0")}</span><span class="gc__lbl">${g}</span></div>`)}
          </div>
          ${t.btn_text ? i`<a class="gc__btn" href="${t.btn_url || "#"}">${t.btn_text} <i class="sicon-keyboard_arrow_left"></i></a>` : s}
        </div>
      </section>
    `;
  }
}
b([
  x({ type: Object })
], l.prototype, "config");
typeof l < "u" && l.registerSallaComponent("salla-glass-countdown");
export {
  l as default
};
