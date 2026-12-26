"""Build public/Stephanie_Lim_Resume.pdf from src/data/resume.json.

Run from the repo root after editing the resume data:
    pip install reportlab
    python scripts/build_resume_pdf.py
"""
import json
from pathlib import Path
from xml.sax.saxutils import escape

from reportlab.lib.colors import HexColor
from reportlab.lib.enums import TA_LEFT
from reportlab.lib.pagesizes import letter
from reportlab.lib.styles import ParagraphStyle
from reportlab.lib.units import inch
from reportlab.platypus import ListFlowable, ListItem, Paragraph, SimpleDocTemplate, Spacer

ROOT = Path(__file__).resolve().parent.parent
DATA = ROOT / "src" / "data" / "resume.json"
OUT = ROOT / "public" / "Stephanie_Lim_Resume.pdf"

ACCENT = HexColor("#2f4fa8")
MUTED = HexColor("#4a5568")

name_style = ParagraphStyle("name", fontName="Helvetica-Bold", fontSize=20, leading=24)
title_style = ParagraphStyle("title", fontName="Helvetica", fontSize=11, leading=14, textColor=ACCENT)
contact_style = ParagraphStyle("contact", fontName="Helvetica", fontSize=9, leading=12, textColor=MUTED)
body = ParagraphStyle("body", fontName="Helvetica", fontSize=9.5, leading=12.6, alignment=TA_LEFT)
h2 = ParagraphStyle("h2", fontName="Helvetica-Bold", fontSize=10.5, leading=13, textColor=ACCENT,
                    spaceBefore=9, spaceAfter=3)
h3 = ParagraphStyle("h3", fontName="Helvetica-Bold", fontSize=9.5, leading=12, spaceBefore=5, spaceAfter=1)


def p(text, style=body):
    return Paragraph(text, style)


def bullets(items):
    return ListFlowable(
        [ListItem(p(t), leftIndent=10, value="•") for t in items],
        bulletType="bullet", start="•", leftIndent=10, bulletFontSize=8,
    )


def main():
    r = json.loads(DATA.read_text(encoding="utf-8"))
    e = lambda s: escape(s)
    story = [
        p(e(r["name"]), name_style),
        p(e(r["title"]), title_style),
        p(" · ".join(e(c["label"]) if c["label"] not in ("LinkedIn", "GitHub")
                     else e(c["href"].replace("https://www.", "").replace("https://", "").rstrip("/"))
                     for c in r["contact"]), contact_style),
        Spacer(1, 6),
        p(e(r["summary"])),
        p("Highlights", h2),
        bullets([e(t) for t in r["highlights"]]),
        p("Production credits", h2),
        p(e(r["credits"]["intro"])),
        bullets([f"<b>{e(c['title'])}</b> ({e(c['note'])}), {e(c['when'])}" for c in r["credits"]["items"]]),
        p("Skills", h2),
    ]
    story += [p(f"<b>{e(s['label'])}:</b> {e(s['text'])}") for s in r["skills"]]

    x = r["experience"]
    story += [p("Experience", h2),
              p(f"<b>{e(x['company'])}</b>, {e(x['role'])} · {e(x['place'])} · {e(x['dates'])}")]
    for area in x["areas"]:
        story += [p(e(area["heading"]), h3), bullets([e(t) for t in area["bullets"]])]

    proj = []
    for pr in r["projects"]:
        line = f"<b>{e(pr['name'])}</b> ({e(pr['meta'])}): {e(pr['text'])}"
        if pr.get("link"):
            href = e(pr["link"]["href"])
            line += f" {e(pr['link']['label'])}: {href.replace('https://', '')}"
        proj.append(line)
    story += [p("Personal projects", h2), bullets(proj)]
    story += [p("Education and training", h2),
              bullets([f"<b>{e(ed['name'])}</b>: {e(ed['text'])}" for ed in r["education"]])]

    doc = SimpleDocTemplate(
        str(OUT), pagesize=letter,
        leftMargin=0.7 * inch, rightMargin=0.7 * inch, topMargin=0.6 * inch, bottomMargin=0.6 * inch,
        title=f"{r['name']} resume", author=r["name"],
    )
    doc.build(story)
    print("wrote", OUT.relative_to(ROOT))


if __name__ == "__main__":
    main()
