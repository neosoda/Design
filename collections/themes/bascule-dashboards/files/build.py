#!/usr/bin/env python3
"""Assemble prototype.html (autonome) depuis les sources : tokens.css, app.css, bascule.js, prototype.src.html.

Lancer : python collections/themes/bascule-dashboards/files/build.py
La police Plus Jakarta Sans (SIL OFL 1.1) est embarquée en base64.
"""
import base64
from pathlib import Path

HERE = Path(__file__).resolve().parent
font = base64.b64encode((HERE / "fonts/plus-jakarta-sans-latin-wght.woff2").read_bytes()).decode()
tokens = (HERE / "tokens.css").read_text(encoding="utf-8").replace(
    'url("fonts/plus-jakarta-sans-latin-wght.woff2")', f'url(data:font/woff2;base64,{font})')
html = (HERE / "prototype.src.html").read_text(encoding="utf-8")
for marker, path in (("/*@TOKENS*/", None), ("/*@CSS*/", "app.css"), ("/*@JS*/", "bascule.js")):
    assert html.count(marker) == 1, marker
    content = tokens if path is None else (HERE / path).read_text(encoding="utf-8")
    html = html.replace(marker, content)
out = HERE / "prototype.html"
html = html.replace("<!DOCTYPE html>\n", "<!DOCTYPE html>\n<!-- Fichier généré par build.py : modifier les sources, pas ce fichier. -->\n", 1)
out.write_text(html, encoding="utf-8")
print(f"{out.name}: {out.stat().st_size:,} octets")
