import { html, LitElement, nothing } from "lit";
import { property } from "lit/decorators.js";

export default class BrandStory extends LitElement {
  @property({ type: Object }) config?: Record<string, any>;

  createRenderRoot() { return this; }
  connectedCallback() { super.connectedCallback(); this.style.display = "block"; }

  render() {
    const c = this.config ?? {};
    const accent = c.use_store_color ? "var(--color-primary, #C6F432)" : c.accent_color || "#C6F432";
    const bg = c.bg_color || "#0B0F0A";
    const tc = c.text_color || "#FFFFFF";
    const img = typeof c.image === "string" ? c.image : "";

    return html`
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
      <section class="bs ${c.reverse ? "bs--reverse" : ""}" style="--bs-accent: ${accent}; --bs-bg: ${bg}; --bs-text: ${tc};">
        <div class="bs__inner">
          ${img ? html`<div class="bs__media"><img class="bs__img" src="${img}" alt="" loading="lazy" /></div>` : nothing}
          <div class="bs__body">
            ${c.eyebrow ? html`<span class="bs__eyebrow">${c.eyebrow}</span>` : nothing}
            <h2 class="bs__title">${c.title}</h2>
            <p class="bs__text">${c.text}</p>
            ${c.btn_text ? html`<a class="bs__btn" href="${c.btn_url || "#"}">${c.btn_text} <i class="sicon-keyboard_arrow_left"></i></a>` : nothing}
          </div>
        </div>
      </section>
    `;
  }
}