import { html, LitElement, nothing } from "lit";
import { property } from "lit/decorators.js";

export default class GlassCountdown extends LitElement {
  @property({ type: Object }) config?: Record<string, any>;
  private timer?: number;

  createRenderRoot() { return this; }

  connectedCallback() {
    super.connectedCallback();
    this.style.display = "block";
    this.timer = window.setInterval(() => this.requestUpdate(), 1000);
  }

  disconnectedCallback() {
    super.disconnectedCallback();
    window.clearInterval(this.timer);
  }

  private left() {
    const end = new Date(String(this.config?.end_date ?? "")).getTime();
    const diff = Number.isNaN(end) ? 0 : Math.max(0, end - Date.now());
    const t = Math.floor(diff / 1000);
    return {
      expired: diff === 0,
      days: Math.floor(t / 86400),
      hours: Math.floor((t % 86400) / 3600),
      mins: Math.floor((t % 3600) / 60),
      secs: t % 60,
    };
  }

  render() {
    const c = this.config ?? {};
    const L = this.left();
    if (L.expired && c.hide_expired) return nothing;
    const accent = c.use_store_color ? "var(--color-primary, #C6F432)" : c.accent_color || "#C6F432";
    const bg = c.bg_color || "#0B0F0A";
    const tc = c.text_color || "#FFFFFF";
    const units: [string, number][] = [["يوم", L.days], ["ساعة", L.hours], ["دقيقة", L.mins], ["ثانية", L.secs]];

    return html`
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
      <section class="gc" style="--gc-accent: ${accent}; --gc-bg: ${bg}; --gc-text: ${tc};">
        <div class="gc__box">
          <h2 class="gc__title">${c.title}</h2>
          ${c.text ? html`<p class="gc__text">${c.text}</p>` : nothing}
          <div class="gc__timer">
            ${units.map(([label, n]) => html`<div class="gc__unit"><span class="gc__num">${String(n).padStart(2, "0")}</span><span class="gc__lbl">${label}</span></div>`)}
          </div>
          ${c.btn_text ? html`<a class="gc__btn" href="${c.btn_url || "#"}">${c.btn_text} <i class="sicon-keyboard_arrow_left"></i></a>` : nothing}
        </div>
      </section>
    `;
  }
}