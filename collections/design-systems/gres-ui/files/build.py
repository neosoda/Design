#!/usr/bin/env python3
"""Assemble prototype.html (autonome) depuis prototype.src.html, tokens.css,
components.css, cadran.js et les polices OFL de fonts/. Lancer depuis n'importe où :
    python collections/design-systems/cadran-ui/files/build.py
"""
import base64
from pathlib import Path

HERE = Path(__file__).resolve().parent
# Archivo : axes graisse (100 à 900) et chasse (62 à 125 %). Bodoni Moda : graisse et taille optique.
FONTS = [
    ("Archivo", "100 900", "font-stretch:62% 125%;", "archivo.woff2"),
    ("Bodoni Moda", "400 900", "", "bodoni-moda.woff2"),
]


def font_faces() -> str:
    out = []
    for family, weight, extra, name in FONTS:
        data = base64.b64encode((HERE / "fonts" / name).read_bytes()).decode()
        out.append(
            f'@font-face{{font-family:"{family}";font-style:normal;font-weight:{weight};{extra}'
            f'font-display:swap;src:url(data:font/woff2;base64,{data}) format("woff2")}}'
        )
    return "\n".join(out)


def main() -> None:
    html = (HERE / "prototype.src.html").read_text(encoding="utf-8")
    parts = {
        "/*@fonts*/": font_faces(),
        "/*@tokens*/": (HERE / "tokens.css").read_text(encoding="utf-8"),
        "/*@components*/": (HERE / "components.css").read_text(encoding="utf-8"),
        "//@js": (HERE / "cadran.js").read_text(encoding="utf-8"),
    }
    for marker, content in parts.items():
        if html.count(marker) != 1:
            raise SystemExit(f"Marqueur absent ou dupliqué : {marker}")
        html = html.replace(marker, content)
    (HERE / "prototype.html").write_text(html, encoding="utf-8")
    print(f"prototype.html : {len(html.encode()) // 1024} Ko")


if __name__ == "__main__":
    main()
