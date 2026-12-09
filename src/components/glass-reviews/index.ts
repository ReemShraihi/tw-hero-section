import { html, LitElement, nothing } from "lit";
import { property } from "lit/decorators.js";

export default class GlassReviews extends LitElement {
  @property({ type: Object }) config?: Record<string, any>;

  createRenderRoot() { return this; }
  connectedCallback() { super.connectedCallback(); this.style.display = "block"; }

  render() {
    const c = this.config ?? {};
    const accent = c.use_store_color ? "var(--color-primary, #C6F432)" : c.accent_color || "#C6F432";
    const bg = c.bg_color || "#0B0F0A";
    const tc = c.text_color || "#FFFFFF";
    const items: any[] = Array.isArray(c.reviews) ? c.reviews : [];
    const v = (i: any, k: string) => i?.[k] ?? i?.[`reviews.${k}`] ?? "";
    const rating = (i: any) => Math.max(0, Math.min(5, Number(v(i, "stars")) || 5));
    const star = (filled: boolean) => html`<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
      <path d="M12 2l2.9 6.6 7.1.7-5.4 4.7 1.6 7L12 17.3 5.8 21l1.6-7L2 9.3l7.1-.7z"
        fill="${filled ? "currentColor" : "none"}" stroke="currentColor" stroke-width="2"
        stroke-linejoin="round" stroke-linecap="round"/></svg>`;

    return html`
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
      <section class="gr" style="--gr-accent: ${accent}; --gr-bg: ${bg}; --gr-text: ${tc};">
        <div class="gr__inner">
          ${c.section_title ? html`<h2 class="gr__title">${c.section_title}</h2>` : nothing}
          ${c.section_text ? html`<p class="gr__sub">${c.section_text}</p>` : nothing}
          ${items.length
            ? html`<div class="gr__grid">
                ${items.map((r) => html`<div class="gr__card">
                  <div class="gr__stars" role="img" aria-label="${rating(r)} / 5">${[1, 2, 3, 4, 5].map((n) => star(n <= rating(r)))}</div>
                  <p class="gr__text">${v(r, "text")}</p>
                  <div class="gr__name">${v(r, "name")}</div>
                  ${v(r, "role") ? html`<div class="gr__role">${v(r, "role")}</div>` : nothing}
                </div>`)}
              </div>`
            : nothing}
        </div>
      </section>
    `;
  }
}