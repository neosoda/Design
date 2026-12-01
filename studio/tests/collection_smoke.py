#!/usr/bin/env python3
"""Cross-collection browser smoke and screenshot matrix (no external service required).

Install: python -m pip install playwright && python -m playwright install chromium
Run: python studio/tests/collection_smoke.py --output /tmp/design-review
Optionally set CHROMIUM_PATH to an installed Chromium/Chrome executable.
"""
import argparse
import functools
import http.server
import json
import os
import re
import threading
from pathlib import Path
from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parents[2]
VIEWPORTS = [(1440, 900), (768, 1024), (390, 844)]
EXPECTED = {"atlas-ui", "bloom-ui", "canvas-ui", "forma-ui", "gazette-ui",
            "habitat-ui", "lumera-ui", "meridian-ui", "monolith-ui", "nexora-ui",
            "opaline-ui", "orbit-ui", "tempo-ui", "vector-ui", "velora-ui",
            "axiom-ui", "glassy-otp", "pulse-crm"}

class QuietHandler(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *_):
        pass

def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--output", type=Path, default=Path("design-review"))
    args = parser.parse_args()
    args.output.mkdir(parents=True, exist_ok=True)
    html = (ROOT / "studio/index.html").read_text(encoding="utf-8")
    match = re.search(r'<script id="studio-data" type="application/json">(.*?)</script>', html, re.S)
    assert match, "Studio data missing"
    items = json.loads(match.group(1))
    assert EXPECTED <= {item["slug"] for item in items}, "Missing collection item"
    assert len({item["slug"] for item in items}) == len(items), "Duplicate slug"
    for item in items:
        for field in ("preview", "prototype"):
            path = (ROOT / "studio" / item[field]).resolve()
            assert path.is_relative_to(ROOT) and path.is_file(), (item["slug"], field, path)

    server = http.server.ThreadingHTTPServer(
        ("127.0.0.1", 0), functools.partial(QuietHandler, directory=str(ROOT)))
    worker = threading.Thread(target=server.serve_forever, daemon=True)
    worker.start()
    url = f"http://127.0.0.1:{server.server_port}"
    results = []
    try:
        with sync_playwright() as p:
            executable = os.environ.get("CHROMIUM_PATH")
            browser = p.chromium.launch(**({"executable_path": executable} if executable else {}))
            try:
                for item in items:
                    for width, height in VIEWPORTS:
                        context = browser.new_context(viewport={"width": width, "height": height},
                                                      reduced_motion="reduce")
                        page = context.new_page()
                        errors = []
                        page.on("pageerror", lambda exc: errors.append(str(exc)))
                        page.on("response", lambda response: errors.append(
                            f"HTTP {response.status}: {response.url}")
                            if response.url.startswith(url) and response.status >= 400 else None)
                        route = item["prototype"].removeprefix("../")
                        try:
                            page.goto(f"{url}/{route}", wait_until="load", timeout=20000)
                            page.locator("body").wait_for(state="visible")
                            dimensions = page.evaluate("""() => ({
                                viewport: innerWidth,
                                document: document.documentElement.scrollWidth,
                                body: document.body.scrollWidth
                            })""")
                            if max(dimensions["document"], dimensions["body"]) > width + 2:
                                errors.append(f"Horizontal overflow: {dimensions}")
                            page.screenshot(path=str(args.output / f'{item["slug"]}-{width}.png'),
                                            animations="disabled", timeout=15000)
                        except Exception as exc:
                            errors.append(str(exc))
                        finally:
                            results.append({"theme": item["slug"], "width": width, "errors": errors})
                            context.close()
                page = browser.new_page(viewport={"width": 1440, "height": 900})
                page.goto(f"{url}/studio/index.html", wait_until="load")
                assert page.locator(".ds-card").count() == len(items)
                page.click('[data-inspect="velora-ui"]')
                assert page.locator("#open-demo").get_attribute("href").endswith("v4/index.html")
                page.click('[data-vp="mobile"]')
                assert "ds-iframe-mobile" in page.locator("#preview-frame").get_attribute("class")
                page.click("#reset-custom")
                page.close()
            finally:
                browser.close()
    finally:
        server.shutdown()
        server.server_close()
        (args.output / "report.json").write_text(json.dumps(results, indent=2), encoding="utf-8")
    failed = [r for r in results if r["errors"]]
    print(f"{len(results) - len(failed)}/{len(results)} viewport smoke checks passed")
    for result in failed:
        print(result)
    if failed:
        raise SystemExit(1)

if __name__ == "__main__":
    main()
