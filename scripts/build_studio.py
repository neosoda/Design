#!/usr/bin/env python3
"""Auto-discover all design systems from collections/design-systems/*/metadata.json and build studio/index.html."""

import json
import re
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
COLLECTIONS = ROOT / "collections" / "design-systems"
STUDIO_DIR = ROOT / "studio"
OUT_HTML = STUDIO_DIR / "index.html"


def read_opt(path: Path, limit: int = 30000) -> str:
    if not path.exists():
        return ""
    return path.read_text(encoding="utf-8")[:limit]


def extract_qa_summary(qa_text: str) -> str:
    if not qa_text:
        return "QA en cours"
    m = re.search(r"(\d+\s*/\s*100)", qa_text)
    if m:
        return f"Validé ({m.group(1).replace(' ', '')})"
    if "PASS" in qa_text:
        return "Validé (Playwright + AA)"
    return "Documenté"


def discover_themes() -> list[dict]:
    themes = []
    # Keep the design systems first; expose the reusable theme and component too.
    categories = ("design-systems", "themes", "components")
    for category in categories:
        for meta_path in sorted((ROOT / "collections" / category).glob("*/metadata.json")):
            theme_dir = meta_path.parent
            slug = theme_dir.name
            meta = json.loads(meta_path.read_text(encoding="utf-8"))
            files_dir = theme_dir / "files"
            canonical = {
                "velora-ui": ("v4/index.html", "v4/core/velora-tokens.css", "v4/core/tokens.json", "PROMPT.md"),
                "axiom-ui": ("preview-users.html", "tokens.css", "tokens.json", "PROMPT_CODEX.md"),
                "glassy-otp": ("preview.html", "tokens.css", "tokens.json", "PROMPT.md"),
            }.get(slug, ("prototype.html", "tokens.css", "tokens.json", "PROMPT.md"))
            demo, css_path, json_path, prompt_path = canonical
            qa_text = read_opt(files_dir / "QA.md", 30000)
            tokens_css = read_opt(files_dir / css_path, 30000) or read_opt(files_dir / "core.css", 30000)
            tokens_json = read_opt(files_dir / json_path, 30000)
            prompt_md = read_opt(files_dir / prompt_path, 30000)
            skill_md = read_opt(files_dir / "SKILL.md", 30000)
            base = f"../collections/{category}/{slug}"
            themes.append({
                "slug": slug,
                "title": meta.get("title", slug),
                "description": meta.get("description", ""),
                "tags": meta.get("tags", []),
                "wave": meta.get("wave", 0),
                "license": meta.get("license", "MIT"),
                "preview": f"{base}/{meta.get('preview', 'preview.webp')}",
                "prototype": f"{base}/files/{demo}" if (files_dir / demo).exists() else "",
                "qaSummary": extract_qa_summary(qa_text),
                "hasTokensJson": bool(tokens_json),
                "hasPrompt": bool(prompt_md),
                "hasSkill": bool(skill_md),
                "tokensCss": tokens_css,
                "tokensJson": tokens_json,
                "promptMd": prompt_md,
                "skillMd": skill_md,
            })
    return themes


HTML_TEMPLATE = r"""<!DOCTYPE html>
<html lang="fr">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Design Studio — Bibliothèque de Design Systems</title>
  <style>
    :root {
      --ds-bg: #F6F5F2;
      --ds-surface: #FFFFFF;
      --ds-surface-subtle: #EAE8E3;
      --ds-fg: #151618;
      --ds-fg-muted: #4C4F57;
      --ds-accent: #183A5A;
      --ds-accent-hover: #10283E;
      --ds-accent-subtle: #E4ECF3;
      --ds-on-accent: #FFFFFF;
      --ds-border: #CECCC5;
      --ds-border-strong: #23252A;
      --ds-focus: #183A5A;
      --ds-radius: 3px;
      --ds-font-sans: system-ui, -apple-system, "Segoe UI", Roboto, sans-serif;
      --ds-font-mono: ui-monospace, SFMono-Regular, Menlo, monospace;
    }
    [data-theme="dark"] {
      --ds-bg: #121316;
      --ds-surface: #1A1C20;
      --ds-surface-subtle: #23262C;
      --ds-fg: #F1F2F4;
      --ds-fg-muted: #B6BBC4;
      --ds-accent: #82B7E8;
      --ds-accent-hover: #A3CBF0;
      --ds-accent-subtle: #1B2B3B;
      --ds-on-accent: #121316;
      --ds-border: #2F333B;
      --ds-border-strong: #7B818E;
      --ds-focus: #82B7E8;
    }
    *, *::before, *::after { box-sizing: border-box; }
    html, body { margin: 0; overflow-x: clip; }
    body { font-family: var(--ds-font-sans); font-size: 0.9375rem; line-height: 1.55; background: var(--ds-bg); color: var(--ds-fg); -webkit-font-smoothing: antialiased; }
    [hidden] { display: none !important; }
    a { color: var(--ds-accent); text-underline-offset: 0.2em; }
    button, input, select { font: inherit; color: inherit; border-radius: var(--ds-radius); }
    button:not(:disabled) { cursor: pointer; }
    :focus-visible { outline: 2px solid var(--ds-focus); outline-offset: 2px; }
    h1, h2, h3, p, pre { margin: 0; }

    .ds-mono { font-family: var(--ds-font-mono); font-size: 0.8125rem; font-variant-numeric: tabular-nums; }
    .ds-muted { color: var(--ds-fg-muted); }
    .ds-skip { position: absolute; inset: 8px auto auto 8px; transform: translateY(-240%); background: var(--ds-accent); color: var(--ds-on-accent); padding: 10px 14px; font-weight: 600; text-decoration: none; z-index: 60; }
    .ds-skip:focus { transform: translateY(0); }
    .ds-shell { max-width: 1380px; margin-inline: auto; padding-inline: clamp(16px, 3vw, 36px); width: 100%; min-width: 0; }

    .ds-header { border-bottom: 2px solid var(--ds-border-strong); background: var(--ds-surface); }
    .ds-header-inner { display: grid; grid-template-columns: auto 1fr auto; align-items: center; gap: 16px; padding-block: 12px; }
    .ds-brand { display: inline-flex; align-items: center; gap: 10px; font-weight: 700; text-decoration: none; color: var(--ds-fg); }
    .ds-tablist { justify-self: center; display: flex; flex-wrap: wrap; gap: 6px; }
    .ds-tab { min-height: 38px; padding: 6px 14px; background: transparent; border: 1px solid transparent; font-size: 0.875rem; font-weight: 600; color: var(--ds-fg-muted); }
    .ds-tab:hover:not([aria-selected="true"]) { color: var(--ds-fg); border-color: var(--ds-border); }
    .ds-tab[aria-selected="true"] { background: var(--ds-accent); color: var(--ds-on-accent); border-color: var(--ds-accent); }
    .ds-btn { display: inline-flex; align-items: center; justify-content: center; min-height: 38px; padding: 6px 12px; border: 1px solid var(--ds-border-strong); background: var(--ds-surface); color: var(--ds-fg); font-size: 0.875rem; font-weight: 600; text-decoration: none; }
    .ds-btn:hover:not(:disabled):not([aria-pressed="true"]) { background: var(--ds-surface-subtle); }
    .ds-btn[aria-pressed="true"], .ds-btn-primary { background: var(--ds-accent); color: var(--ds-on-accent); border-color: var(--ds-accent); }

    .ds-main { padding-block: 24px 40px; }
    .ds-main > section { min-width: 0; }
    .ds-h1 { font-size: clamp(1.5rem, 2.5vw, 2.1rem); line-height: 1.15; letter-spacing: -0.02em; }
    .ds-toolbar { display: flex; flex-wrap: wrap; justify-content: space-between; align-items: end; gap: 14px; padding-bottom: 16px; border-bottom: 1px solid var(--ds-border); margin-bottom: 20px; }
    .ds-search-group { display: flex; flex-wrap: wrap; gap: 10px; align-items: end; }
    .ds-field { display: grid; gap: 4px; }
    .ds-field label { font-size: 0.8125rem; font-weight: 600; }
    .ds-input, .ds-select { min-height: 38px; padding: 6px 10px; border: 1px solid var(--ds-border-strong); background: var(--ds-surface); }

    .ds-gallery { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 16px; }
    .ds-card { min-width: 0; border: 1px solid var(--ds-border-strong); border-radius: var(--ds-radius); background: var(--ds-surface); display: grid; grid-template-rows: auto 1fr auto; overflow: hidden; }
    .ds-card-img { width: 100%; aspect-ratio: 16 / 9; object-fit: cover; border-bottom: 1px solid var(--ds-border); background: var(--ds-surface-subtle); display: block; }
    .ds-card-body { padding: 14px; display: grid; gap: 6px; align-content: start; }
    .ds-card-foot { padding: 10px 14px; border-top: 1px solid var(--ds-border); display: flex; flex-wrap: wrap; gap: 8px; justify-content: space-between; align-items: center; background: var(--ds-surface-subtle); }

    .ds-studio-grid { display: grid; grid-template-columns: 320px minmax(0, 1fr); gap: 16px; align-items: start; }
    .ds-panel { min-width: 0; border: 1px solid var(--ds-border-strong); border-radius: var(--ds-radius); background: var(--ds-surface); padding: 16px; display: grid; gap: 12px; }
    .ds-preview-bar { display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: 10px; }
    .ds-btn-group { display: flex; flex-wrap: wrap; gap: 6px; }
    .ds-iframe-wrap { border: 1px solid var(--ds-border-strong); background: var(--ds-surface-subtle); padding: 12px; display: grid; place-items: center; overflow-x: auto; }
    .ds-iframe { border: 1px solid var(--ds-border); background: #FFFFFF; height: 560px; width: 100%; display: block; }
    .ds-iframe-tablet { width: 768px; max-width: 100%; }
    .ds-iframe-mobile { width: 375px; max-width: 100%; }

    .ds-compare-grid { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 16px; }
    .ds-code { padding: 12px; background: var(--ds-bg); border: 1px solid var(--ds-border); font-family: var(--ds-font-mono); font-size: 0.8125rem; overflow-x: auto; max-height: 260px; white-space: pre-wrap; }
    .ds-sandbox { padding: 16px; border: 1px solid var(--ds-border); background: var(--ds-bg); display: grid; gap: 12px; }
    .ds-footer { border-top: 2px solid var(--ds-border-strong); padding-block: 14px; display: flex; flex-wrap: wrap; justify-content: space-between; gap: 12px; font-size: 0.875rem; color: var(--ds-fg-muted); }

    @media (max-width: 960px) {
      .ds-btn, .ds-tab, .ds-input, .ds-select { min-height: 44px; }
      .ds-gallery { grid-template-columns: repeat(2, minmax(0, 1fr)); }
      .ds-studio-grid, .ds-compare-grid { grid-template-columns: minmax(0, 1fr); }
    }
    @media (max-width: 860px) {
      .ds-header-inner { grid-template-columns: minmax(0, 1fr) auto; }
      .ds-brand { grid-column: 1; grid-row: 1; }
      #toggle-theme { grid-column: 2; grid-row: 1; justify-self: end; }
      .ds-tablist { grid-column: 1 / -1; grid-row: 2; justify-self: start; }
    }
    @media (max-width: 600px) {
      .ds-gallery { grid-template-columns: minmax(0, 1fr); }
      .ds-tablist { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); width: 100%; }
      .ds-tab { padding: 6px; font-size: 0.8125rem; justify-content: center; text-align: center; border-color: var(--ds-border); }
    }
    /* Studio refinement: calmer catalogue, visible focus, full-screen access. */
    .ds-card { border-color: var(--ds-border); }
    .ds-card:focus-within { outline: 2px solid var(--ds-focus); outline-offset: 3px; }
    .ds-card-body { padding: 18px; gap: 8px; }
    .ds-card-img { object-fit: contain; }
    .ds-card-foot { padding: 12px 18px; }
    .ds-preview-bar a { font-size: .875rem; }
    .ds-iframe { height: min(76vh, 860px); min-height: 480px; }
    @media (pointer: coarse) { .ds-btn,.ds-tab,.ds-select,.ds-input { min-height: 44px; } }
  </style>
</head>
<body>
  <a class="ds-skip" href="#main-studio">Aller au catalogue Design Studio</a>

  <header class="ds-header">
    <div class="ds-shell ds-header-inner">
      <a class="ds-brand" href="#main-studio">
        <svg width="26" height="26" viewBox="0 0 64 64" fill="none" aria-hidden="true">
          <rect x="4" y="4" width="56" height="56" stroke="var(--ds-border-strong)" stroke-width="3"/>
          <rect x="14" y="14" width="16" height="36" fill="var(--ds-accent)"/>
          <rect x="34" y="14" width="16" height="16" stroke="var(--ds-border-strong)" stroke-width="3"/>
        </svg>
        <span>Design Studio</span>
      </a>
      <nav class="ds-tablist" role="tablist" aria-label="Espaces Design Studio">
        <button type="button" class="ds-tab" role="tab" id="tab-galerie" aria-selected="true" tabindex="0" aria-controls="panel-galerie" data-surface="galerie">Galerie</button>
        <button type="button" class="ds-tab" role="tab" id="tab-inspecteur" aria-selected="false" tabindex="-1" aria-controls="panel-inspecteur" data-surface="inspecteur">Studio &amp; Export</button>
        <button type="button" class="ds-tab" role="tab" id="tab-comparateur" aria-selected="false" tabindex="-1" aria-controls="panel-comparateur" data-surface="comparateur">Comparaison</button>
      </nav>
      <button type="button" class="ds-btn" id="toggle-theme" aria-pressed="false">Mode sombre</button>
    </div>
  </header>

  <main class="ds-shell ds-main" id="main-studio" tabindex="-1">
    <!-- SURFACE 1 : GALERIE AUTO-DÉCOUVERTE -->
    <section id="panel-galerie" role="tabpanel" aria-labelledby="tab-galerie">
      <div class="ds-toolbar">
        <div>
          <p class="ds-mono ds-muted" id="gallery-count" role="status" aria-live="polite"></p>
          <h1 class="ds-h1">Bibliothèque de Design Systems</h1>
        </div>
        <div class="ds-search-group">
          <div class="ds-field">
            <label for="search-q">Rechercher</label>
            <input class="ds-input" id="search-q" type="search" placeholder="Nom, usage, tag...">
          </div>
          <div class="ds-field">
            <label for="filter-tag">Usage</label>
            <select class="ds-select" id="filter-tag">
              <option value="">Tous les usages</option>
            </select>
          </div>
        </div>
      </div>
      <div class="ds-gallery" id="gallery-grid"></div>
      <p class="ds-muted" id="gallery-empty" role="status" aria-live="polite" hidden>Aucun thème ne correspond à votre recherche.</p>
    </section>

    <!-- SURFACE 2 : STUDIO INTERACTIF, PERSONNALISATION & EXPORT -->
    <section id="panel-inspecteur" role="tabpanel" aria-labelledby="tab-inspecteur" hidden>
      <div class="ds-studio-grid">
        <aside class="ds-panel" aria-label="Paramètres de personnalisation et export">
          <div class="ds-field">
            <label for="studio-theme-sel">Thème actif</label>
            <select class="ds-select" id="studio-theme-sel"></select>
          </div>
          <div class="ds-field">
            <label for="cust-accent">Couleur d'accent personnalisée</label>
            <input class="ds-input" id="cust-accent" type="color" value="#183A5A">
          </div>
          <div class="ds-field">
            <label for="cust-density">Échelle typographique</label>
            <select class="ds-select" id="cust-density">
              <option value="1">Confort (1.0x)</option>
              <option value="0.85">Compact (0.85x)</option>
              <option value="1.15">Aéré (1.15x)</option>
            </select>
          </div>
          <div class="ds-field">
            <label for="cust-font">Typographie de travail</label>
            <select class="ds-select" id="cust-font">
              <option value="">Police originale</option><option value="system-ui, sans-serif">Système sans-serif</option>
              <option value="Georgia, serif">Éditoriale serif</option>
              <option value="ui-monospace, monospace">Technique monospace</option>
            </select>
          </div>
          <button type="button" class="ds-btn ds-btn-primary" id="btn-download-bundle">Télécharger le pack thème (.json)</button>
          <p class="ds-mono ds-muted" id="studio-qa-badge"></p><p class="ds-muted" role="status" id="studio-custom-status">Aperçu original. La personnalisation nécessite un serveur HTTP local.</p><button class="ds-btn" type="button" id="reset-custom">Restaurer le design original</button>
        </aside>

        <div class="ds-panel">
          <div class="ds-preview-bar">
            <div><h2 id="studio-title">Prévisualisation</h2><a id="open-demo" href="#" target="_blank" rel="noopener" hidden>Ouvrir la démo en plein écran</a></div>
            <div class="ds-btn-group" role="group" aria-label="Simulation d'écran">
              <button type="button" class="ds-btn" data-vp="desktop" aria-pressed="true">Desktop</button>
              <button type="button" class="ds-btn" data-vp="tablet" aria-pressed="false">Tablette</button>
              <button type="button" class="ds-btn" data-vp="mobile" aria-pressed="false">Mobile</button>
            </div>
          </div>
          <div class="ds-iframe-wrap">
            <iframe class="ds-iframe" id="preview-frame" title="Prévisualisation interactive du thème"></iframe>
          </div>
          <div class="ds-preview-bar">
            <div class="ds-btn-group" role="group" aria-label="Inspecter les livrables">
              <button type="button" class="ds-btn" data-doc="css" aria-pressed="true">Tokens CSS</button>
              <button type="button" class="ds-btn" data-doc="json" aria-pressed="false">Tokens JSON</button>
              <button type="button" class="ds-btn" data-doc="prompt" aria-pressed="false">PROMPT.md</button>
              <button type="button" class="ds-btn" data-doc="skill" aria-pressed="false">SKILL.md</button>
            </div>
            <button type="button" class="ds-btn" id="btn-copy-doc">Copier</button>
          </div>
          <pre class="ds-code" id="doc-viewer"></pre>
          <p class="ds-mono ds-muted" id="copy-status" role="status" aria-live="polite" hidden></p>
        </div>
      </div>
    </section>

    <!-- SURFACE 3 : COMPARAISON CÔTE À CÔTE -->
    <section id="panel-comparateur" role="tabpanel" aria-labelledby="tab-comparateur" hidden>
      <div class="ds-toolbar">
        <h2 class="ds-h1">Comparaison côte à côte</h2>
        <div class="ds-search-group">
          <div class="ds-field">
            <label for="cmp-a">Thème A</label>
            <select class="ds-select" id="cmp-a"></select>
          </div>
          <div class="ds-field">
            <label for="cmp-b">Thème B</label>
            <select class="ds-select" id="cmp-b"></select>
          </div>
        </div>
      </div>
      <div class="ds-compare-grid" id="compare-grid"></div>
    </section>
  </main>

  <footer class="ds-shell ds-footer">
    <span>Design Studio — Découverte automatique depuis <code>collections/design-systems/*/metadata.json</code></span>
    <a href="#main-studio">Haut de page</a>
  </footer>

  <script id="studio-data" type="application/json">__THEMES_JSON__</script>
  <script>
    (() => {
      const THEMES = JSON.parse(document.getElementById('studio-data').textContent);
      const root = document.documentElement;
      const mainEl = document.getElementById('main-studio');
      const tabs = [...document.querySelectorAll('[role="tab"][data-surface]')];
      const panels = {
        galerie: document.getElementById('panel-galerie'),
        inspecteur: document.getElementById('panel-inspecteur'),
        comparateur: document.getElementById('panel-comparateur')
      };

      function switchSurface(t, focusTab) {
        tabs.forEach(tab => {
          const a = tab.dataset.surface === t;
          tab.setAttribute('aria-selected', String(a));
          tab.setAttribute('tabindex', a ? '0' : '-1');
          if (a && focusTab) tab.focus();
        });
        Object.entries(panels).forEach(([k, p]) => { p.hidden = k !== t; });
      }
      tabs.forEach((tab, idx) => {
        tab.addEventListener('click', () => switchSurface(tab.dataset.surface, false));
        tab.addEventListener('keydown', e => {
          let n = null;
          if (e.key === 'ArrowRight') n = (idx + 1) % tabs.length;
          else if (e.key === 'ArrowLeft') n = (idx - 1 + tabs.length) % tabs.length;
          else if (e.key === 'Home') n = 0;
          else if (e.key === 'End') n = tabs.length - 1;
          if (n !== null) { e.preventDefault(); switchSurface(tabs[n].dataset.surface, true); }
        });
      });

      document.getElementById('toggle-theme').addEventListener('click', e => {
        const next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
        root.setAttribute('data-theme', next);
        e.currentTarget.setAttribute('aria-pressed', String(next === 'dark'));
        e.currentTarget.textContent = next === 'dark' ? 'Mode clair' : 'Mode sombre';
      });

      // Populate tag filter & selects
      const allTags = [...new Set(THEMES.flatMap(t => t.tags))].sort();
      const tagSel = document.getElementById('filter-tag');
      allTags.forEach(tag => {
        const opt = document.createElement('option');
        opt.value = tag; opt.textContent = tag;
        tagSel.appendChild(opt);
      });

      const studioSel = document.getElementById('studio-theme-sel');
      const cmpA = document.getElementById('cmp-a');
      const cmpB = document.getElementById('cmp-b');
      THEMES.forEach((t, i) => {
        [studioSel, cmpA, cmpB].forEach(sel => {
          const o = document.createElement('option');
          o.value = t.slug; o.textContent = t.title;
          sel.appendChild(o);
        });
      });
      if (THEMES.length > 1) cmpB.selectedIndex = 1;

      const grid = document.getElementById('gallery-grid');
      const countEl = document.getElementById('gallery-count');
      const emptyEl = document.getElementById('gallery-empty');
      const qIn = document.getElementById('search-q');

      function renderGallery() {
        const q = qIn.value.trim().toLowerCase();
        const tg = tagSel.value;
        const filtered = THEMES.filter(t => {
          const text = `${t.title} ${t.description} ${t.tags.join(' ')}`.toLowerCase();
          return (!q || text.includes(q)) && (!tg || t.tags.includes(tg));
        });
        grid.innerHTML = '';
        filtered.forEach(t => {
          const card = document.createElement('article');
          card.className = 'ds-card';
          card.innerHTML = `
            <img class="ds-card-img" src="${t.preview}" alt="Aperçu ${t.title}" loading="lazy">
            <div class="ds-card-body">
              <p class="ds-mono ds-muted">${t.qaSummary}</p>
              <h2>${t.title}</h2>
              <p class="ds-muted">${t.description}</p>
            </div>
            <div class="ds-card-foot">
              <span class="ds-mono">${t.tags.slice(0, 3).join(' / ')}</span>
              <button type="button" class="ds-btn" data-inspect="${t.slug}">Ouvrir dans Studio</button>
            </div>
          `;
          grid.appendChild(card);
        });
        countEl.textContent = `${filtered.length} / ${THEMES.length} thèmes découverts`;
        emptyEl.hidden = filtered.length > 0;
      }

      grid.addEventListener('click', e => {
        const btn = e.target.closest('[data-inspect]');
        if (!btn) return;
        studioSel.value = btn.dataset.inspect;
        renderStudio();
        switchSurface('inspecteur', false);
        mainEl.focus();
      });
      qIn.addEventListener('input', renderGallery);
      tagSel.addEventListener('change', renderGallery);

      let activeDoc = 'css';
      const frame = document.getElementById('preview-frame');
      const docViewer = document.getElementById('doc-viewer');
      const custAccent = document.getElementById('cust-accent');
      const custDensity = document.getElementById('cust-density');
      const custFont = document.getElementById('cust-font');

      function getActiveTheme() {
        return THEMES.find(t => t.slug === studioSel.value) || THEMES[0];
      }

      let accentChanged = false;
      function buildOverrideCss() {
        const t = getActiveTheme();
        const prefixes = {"atlas-ui":"atl","bloom-ui":"blm","canvas-ui":"cnv","forma-ui":"forma","gazette-ui":"gaz","habitat-ui":"hab","meridian-ui":"mer","monolith-ui":"mon","opaline-ui":"opa","orbit-ui":"orb","tempo-ui":"tmp"};
        const prefix = prefixes[t.slug];
        const scale = Number(custDensity.value);
        const font = custFont.value;
        const hex = custAccent.value;
        const rgb = [1,3,5].map(i => parseInt(hex.slice(i,i+2),16) / 255).map(x => x <= .04045 ? x / 12.92 : ((x+.055)/1.055)**2.4);
        const luminance = .2126*rgb[0]+.7152*rgb[1]+.0722*rgb[2];
        const onAccent = luminance > .179 ? "#000" : "#fff";
        const tokens = [];
        if (accentChanged && prefix) tokens.push(`--${prefix}-accent:${hex}`, `--${prefix}-accent-hover:${hex}`, `--${prefix}-focus:${hex}`, `--${prefix}-on-accent:${onAccent}`);
        if (accentChanged && t.slug === "nexora-ui") tokens.push(`--ds-primary:${hex}`,`--ds-primary-hover:${hex}`,`--ds-focus:${hex}`,`--ds-primary-fg:${onAccent}`);
        if (accentChanged && t.slug === "pulse-crm") tokens.push(`--accent:${hex}`,`--accent-2:${hex}`,`--accent-deep:${hex}`,`--accent-text:${hex}`,`--rail-a:${hex}`,`--rail-b:${hex}`);
        if (scale !== 1) tokens.push(`font-size:${scale*100}%`);
        return (tokens.length ? `:root, :root[data-theme] { ${tokens.join("; ")}; }\n` : "") + (font ? `body { font-family: ${font} !important; }` : "");
      }
      function applyCustomizationToFrame() {
        try {
          const doc = frame.contentDocument;
          if (!doc || !doc.head) throw new Error("iframe inaccessible");
          let st = doc.getElementById('studio-overrides');
          if (!st) {
            st = doc.createElement('style');
            st.id = 'studio-overrides';
            doc.head.appendChild(st);
          }
          st.textContent = buildOverrideCss();
          document.getElementById("studio-custom-status").textContent = st.textContent ? "Personnalisation appliquée. Contraste et rendu à vérifier." : "Design original.";
        } catch (_) { document.getElementById("studio-custom-status").textContent = "Aperçu non modifiable dans ce contexte. Lancez python -m http.server 8000 à la racine du dépôt."; }
      }

      function renderDoc() {
        const t = getActiveTheme();
        const overrideCss = "\n\n/* Personnalisation Studio (à charger après les tokens) */\n" + buildOverrideCss();
        if (activeDoc === 'css') docViewer.textContent = (t.tokensCss || '/* Aucun tokens.css */') + overrideCss;
        else if (activeDoc === 'json') docViewer.textContent = t.tokensJson || JSON.stringify({ title: t.title, accent: custAccent.value, density: custDensity.value }, null, 2);
        else if (activeDoc === 'prompt') docViewer.textContent = t.promptMd || 'Aucun PROMPT.md disponible.';
        else docViewer.textContent = t.skillMd || 'Aucun SKILL.md disponible.';
        applyCustomizationToFrame();
      }

      function renderStudio() {
        const t = getActiveTheme();
        document.getElementById('studio-title').textContent = `${t.title} — Prévisualisation`;
        document.getElementById('studio-qa-badge').textContent = `Maturité : ${t.qaSummary} | Licence ${t.license}`;
        const link = document.getElementById("open-demo");
        link.hidden = !t.prototype;
        if (t.prototype) { frame.src = t.prototype; link.href = t.prototype; }
        else { frame.removeAttribute("src"); link.removeAttribute("href"); }
        custAccent.disabled = ["velora-ui","lumera-ui","vector-ui","axiom-ui","glassy-otp"].includes(t.slug);
        custAccent.title = custAccent.disabled ? "Utiliser les réglages natifs de cette démo." : "";
        renderDoc();
      }

      frame.addEventListener('load', applyCustomizationToFrame);
      studioSel.addEventListener('change', renderStudio);
      custAccent.addEventListener('input', () => { accentChanged = true; renderDoc(); });
      [custDensity, custFont].forEach(el => el.addEventListener('input', renderDoc));
      document.getElementById('reset-custom').addEventListener('click', () => { accentChanged = false; custAccent.value = '#183A5A'; custDensity.value = '1'; custFont.value = ''; renderDoc(); });

      document.querySelectorAll('[data-vp]').forEach(btn => {
        btn.addEventListener('click', () => {
          document.querySelectorAll('[data-vp]').forEach(b => b.setAttribute('aria-pressed', String(b === btn)));
          frame.className = 'ds-iframe' + (btn.dataset.vp === 'tablet' ? ' ds-iframe-tablet' : btn.dataset.vp === 'mobile' ? ' ds-iframe-mobile' : '');
        });
      });

      document.querySelectorAll('[data-doc]').forEach(btn => {
        btn.addEventListener('click', () => {
          document.querySelectorAll('[data-doc]').forEach(b => b.setAttribute('aria-pressed', String(b === btn)));
          activeDoc = btn.dataset.doc;
          renderDoc();
        });
      });

      document.getElementById('btn-copy-doc').addEventListener('click', async () => {
        const st = document.getElementById('copy-status');
        try {
          await navigator.clipboard.writeText(docViewer.textContent);
          st.textContent = 'Contenu copié dans le presse-papiers.';
        } catch (_) {
          st.textContent = 'Copie automatique bloquée — sélectionnez le bloc ci-dessus.';
        }
        st.hidden = false;
      });

      document.getElementById('btn-download-bundle').addEventListener('click', () => {
        const t = getActiveTheme();
        const payload = { ...t, customizations: { accent: accentChanged && !custAccent.disabled ? custAccent.value : null, textScale: Number(custDensity.value), font: custFont.value || null, overrideCss: buildOverrideCss() } };
        const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `${t.slug}-bundle.json`;
        a.click();
        setTimeout(() => URL.revokeObjectURL(url), 1000);
      });

      function renderCompare() {
        const a = THEMES.find(t => t.slug === cmpA.value) || THEMES[0];
        const b = THEMES.find(t => t.slug === cmpB.value) || THEMES[0];
        const cGrid = document.getElementById('compare-grid');
        cGrid.innerHTML = '';
        [a, b].forEach(t => {
          const art = document.createElement('article');
          art.className = 'ds-panel';
          const img = document.createElement('img');
          img.className = 'ds-card-img'; img.src = t.preview; img.alt = `Aperçu ${t.title}`;
          const h3 = document.createElement('h3'); h3.textContent = t.title;
          const qa = document.createElement('p'); qa.className = 'ds-mono ds-muted'; qa.textContent = t.qaSummary;
          const desc = document.createElement('p'); desc.textContent = t.description;
          const pre = document.createElement('pre'); pre.className = 'ds-code'; pre.textContent = (t.tokensCss || '').slice(0, 800);
          art.append(img, h3, qa, desc, pre);
          cGrid.appendChild(art);
        });
      }
      cmpA.addEventListener('change', renderCompare);
      cmpB.addEventListener('change', renderCompare);

      renderGallery();
      renderStudio();
      renderCompare();
    })();
  </script>
</body>
</html>
"""


def main():
    STUDIO_DIR.mkdir(parents=True, exist_ok=True)
    themes = discover_themes()
    html = HTML_TEMPLATE.replace("__THEMES_JSON__", json.dumps(themes, ensure_ascii=False).replace("<", "\\u003c"))
    OUT_HTML.write_text(html, encoding="utf-8")
    print(f"Built {OUT_HTML} with {len(themes)} auto-discovered themes")


if __name__ == "__main__":
    main()
