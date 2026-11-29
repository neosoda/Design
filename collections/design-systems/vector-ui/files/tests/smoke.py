#!/usr/bin/env python3
"""Playwright E2E, SVG contract, panel clipping, gauge visibility & touch-target suite for Vector UI."""
import re
import shutil
from pathlib import Path
from playwright.sync_api import sync_playwright, expect

HERE = Path(__file__).resolve().parents[1]
PROTO = HERE / "prototype.html"


def sync_inline_css(check_only: bool = False):
    combined = "\n\n".join(
        (HERE / name).read_text(encoding="utf-8").rstrip()
        for name in ("tokens.css", "components.css", "motion.css")
    )
    html = PROTO.read_text(encoding="utf-8")
    assert 'style="' not in html, "Inline style attributes are forbidden in prototype.html"
    assert "·" not in html, "Middle-dot meta strings are forbidden in prototype.html"
    start, end = "/* VECTOR:INLINE:START */", "/* VECTOR:INLINE:END */"
    pattern = re.escape(start) + r"[\s\S]*?" + re.escape(end)
    updated, count = re.subn(pattern, lambda _: f"{start}\n{combined}\n{end}", html)
    assert count == 1, "Missing VECTOR:INLINE markers in prototype.html"
    if check_only:
        assert html == updated, "prototype.html inline CSS is out of sync"
    elif html != updated:
        PROTO.write_text(updated, encoding="utf-8")


def _launch(pw):
    try:
        return pw.chromium.launch(args=["--no-sandbox", "--disable-dev-shm-usage"])
    except Exception:
        exe = shutil.which("google-chrome") or shutil.which("chromium") or shutil.which("chromium-browser")
        return pw.chromium.launch(executable_path=exe, args=["--no-sandbox", "--disable-dev-shm-usage"])


def main():
    sync_inline_css(check_only=False)
    sync_inline_css(check_only=True)

    with sync_playwright() as pw:
        browser = _launch(pw)
        page = browser.new_page(viewport={"width": 1440, "height": 900})
        errors = []
        page.on("pageerror", lambda err: errors.append(str(err)))
        page.goto(PROTO.as_uri())

        # Surface 1: Accessible SVG + visible non-clipped CPU/Conn gauges (BLOCKER-1 regression check)
        expect(page.get_by_role("heading", name="Topologie des zones de confiance et télémétrie temps réel")).to_be_visible()
        gauge_ok = page.evaluate("""() => {
            const track = document.getElementById('meter-cpu').getBoundingClientRect();
            const bar = document.getElementById('insp-cpu-rect').getBoundingClientRect();
            return bar.height >= 6 && bar.top >= track.top - 1 && bar.bottom <= track.bottom + 1 && bar.width > 100;
        }""")
        assert gauge_ok, "Inspector SVG meter bar is clipped or invisible!"

        # Select waf-edge-01 and verify SVG [Inspecté] label moves dynamically (MAJOR-2 regression check)
        page.get_by_role("button", name="waf-edge-01").click()
        expect(page.locator("#insp-name")).to_have_text("Passerelle WAF")
        expect(page.locator('[data-node-id="waf-edge-01"]')).to_have_attribute("data-selected", "true")
        expect(page.locator('[data-node-id="db-ledger-02"]')).to_have_attribute("data-selected", "false")

        page.get_by_role("button", name="db-ledger-02").click()
        page.get_by_role("button", name="Isoler le nœud en quarantaine mTLS").click()
        expect(page.locator("#insp-isolation")).to_have_text("Quarantaine mTLS stricte")
        page.get_by_role("button", name="Annuler l'action").click()
        expect(page.locator("#insp-isolation")).to_have_text("Actif sur le maillage")

        # Tablist keyboard navigation (ArrowRight -> SOC) & temporal swimlane offset check (MAJOR-1)
        page.locator("#tab-topology").focus()
        page.keyboard.press("ArrowRight")
        expect(page.locator("#tab-soc")).to_have_attribute("aria-selected", "true")
        temporal_ok = page.evaluate("""() => {
            const x1 = document.querySelector('.vec-slot-dmz-1').getBoundingClientRect().left;
            const x2 = document.querySelector('.vec-slot-oidc-1').getBoundingClientRect().left;
            const x3 = document.querySelector('.vec-slot-db-1').getBoundingClientRect().left;
            return x1 < x2 && x2 < x3;
        }""")
        assert temporal_ok, "Correlation swimlanes must progress left-to-right temporally"

        # VQL filter, collector error recovery & Playbook modal validation
        page.get_by_label("Filtre VQL ou recherche libre").fill("T1078")
        expect(page.locator("#soc-count")).to_have_text("1 alerte affichée")
        page.get_by_label("Filtre VQL ou recherche libre").fill("aucun-resultat-vql")
        expect(page.locator("#soc-empty")).to_be_visible()
        page.get_by_role("button", name="Afficher les 6 alertes").click()

        page.get_by_role("button", name="Panne collecteur").click()
        expect(page.locator("#soc-error")).to_be_visible()
        page.get_by_role("button", name="Reconnecter le collecteur").click()

        page.locator('[data-playbook="PB-01"]').click()
        page.get_by_role("button", name="Confirmer et appliquer").click()
        expect(page.locator("#pb-error")).to_be_visible()
        page.get_by_label("Motif d'intervention de l'opérateur").fill("Confinement INC-9042")
        page.get_by_role("button", name="Confirmer et appliquer").click()
        expect(page.locator("#playbook-dialog")).not_to_be_visible()

        # Surface 3: Distributed Trace & contextual aria-label mTLS matrix
        page.get_by_role("tab", name="Traces et matrice mTLS").click()
        first_cell = page.locator(".vec-matrix-cell").first
        first_cell.click()
        expect(first_cell).to_have_attribute("aria-label", "Règle mTLS gw-api-core vers db-ledger-02 : Bloqué (Deny)")

        # Return to Surface 1, switch to Daylight NOC, and verify ZERO panel right-edge clipping at 768px, 720px (zoom200), and 375px (BLOCKER-2)
        page.get_by_role("tab", name="Topologie et flux").click()
        page.get_by_role("button", name="Mode jour NOC").click()
        expect(page.locator("html")).to_have_attribute("data-theme", "light")

        for vw, vh in [(768, 1024), (720, 450), (375, 812)]:
            page.set_viewport_size({"width": vw, "height": vh})
            clipped = page.evaluate("""() => {
                const bad = [];
                for (const el of document.querySelectorAll('.vec-panel, .vec-posture-grid, .vec-bezel-inner')) {
                    const r = el.getBoundingClientRect();
                    if (r.width > 0 && r.right > window.innerWidth + 1) {
                        bad.push({cls: el.className, right: Math.round(r.right), vw: window.innerWidth});
                    }
                }
                return bad;
            }""")
            assert not clipped, f"Panel right-edge clipped at {vw}px: {clipped}"

        # Mobile touch targets >= 44px, hidden desktop-only density toggle & zero posture-cell collision
        expect(page.locator("#toggle-density")).not_to_be_visible()
        cell_overflow = page.evaluate("""() => {
            const bad = [];
            for (const cell of document.querySelectorAll('.vec-posture-cell')) {
                const cr = cell.getBoundingClientRect();
                for (const child of cell.querySelectorAll('*')) {
                    const r = child.getBoundingClientRect();
                    if (r.width > 0 && r.right > cr.right + 1) {
                        bad.push({text: (child.innerText || '').slice(0, 30), childRight: Math.round(r.right), cellRight: Math.round(cr.right)});
                    }
                }
            }
            return bad;
        }""")
        assert not cell_overflow, f"Posture cell descendant overflow on mobile: {cell_overflow}"
        small_targets = page.evaluate("""() => {
            const bad = [];
            for (const el of document.querySelectorAll('button, select, input')) {
                const cs = getComputedStyle(el);
                if (cs.display === 'none' || cs.visibility === 'hidden' || el.closest('[hidden]')) continue;
                const r = el.getBoundingClientRect();
                if (r.height > 0 && r.height < 43.5) bad.push({text: (el.innerText || el.id).slice(0,30), h: r.height});
            }
            return bad;
        }""")
        assert not small_targets, f"Mobile touch targets < 44px: {small_targets}"
        assert not errors, errors
        browser.close()
        print("Vector UI Round 2 E2E, gauge, temporal swimlane & anti-clipping suite passed")


if __name__ == "__main__":
    main()
