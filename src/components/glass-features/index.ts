import { html, LitElement, nothing } from "lit";
import { property } from "lit/decorators.js";

export default class GlassFeatures extends LitElement {
  @property({ type: Object }) config?: Record<string, any>;

  createRenderRoot() { return this; }
  connectedCallback() { super.connectedCallback(); this.style.display = "block"; }

  render() {
    const c = this.config ?? {};
    const accent = c.use_store_color ? "var(--color-primary, #C6F432)" : c.accent_color || "#C6F432";
    const bg = c.bg_color || "#0B0F0A";
    const tc = c.text_color || "#FFFFFF";
    const items: any[] = Array.isArray(c.features) ? c.features : [];
    const v = (i: any, k: string) => i?.[k] ?? i?.[`features.${k}`] ?? "";

    return html`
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
      <section class="gf" style="--gf-accent: ${accent}; --gf-bg: ${bg}; --gf-text: ${tc};">
        <div class="gf__inner">
          ${c.section_title ? html`<h2 class="gf__title">${c.section_title}</h2>` : nothing}
          ${c.section_text ? html`<p class="gf__text">${c.section_text}</p>` : nothing}
          ${items.length
            ? html`<div class="gf__grid">
                ${items.map((i) => html`<div class="gf__card">
                  <div class="gf__head"><i class="${v(i, "icon")}"></i><h3>${v(i, "title")}</h3></div>
                  <p>${v(i, "text")}</p>
                </div>`)}
              </div>`
            : nothing}
        </div>
      </section>
    `;
  }
}