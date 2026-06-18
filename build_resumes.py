from __future__ import annotations

import shutil
from pathlib import Path

from docx import Document
from docx.enum.text import WD_ALIGN_PARAGRAPH, WD_TAB_ALIGNMENT, WD_TAB_LEADER
from docx.oxml import OxmlElement
from docx.oxml.ns import qn
from docx.shared import Inches, Pt


ROOT = Path("/Users/atharvawaykar/Documents/Portfolio Website")
OUTPUT_DIR = ROOT / "resumes"
OUTPUT_DIR.mkdir(parents=True, exist_ok=True)

NAME = "Atharva Waykar"
CONTACT_LINES = [
    "linkedin.com/in/atharva-waykar | github.com/AtharvaWaykar",
    "atharvawaykarapp@gmail.com | 470-321-8829",
    "Atlanta, GA | U.S. work authorization (GC EAD); no sponsorship needed",
]

EDUCATION = {
    "school": "Georgia Institute of Technology",
    "location": "Atlanta, GA",
    "degree": "B.S. Computer Science, Highest Honors",
    "date": "May 2026",
}

EXPERIENCES = [
    {
        "organization": "Experimental Flights",
        "location": "Georgia Institute of Technology",
        "role": "GATech VIP Undergraduate Researcher",
        "date": "August 2023 - Jan 2026",
        "bullets": [
            "Led a 20+ member UAV team on wildfire detection and reconnaissance.",
            "Built a React web/mobile app for live UAV monitoring, GPS tracking, battery analytics, maps, and video streaming; cut cloud latency by 50%.",
        ],
    },
    {
        "organization": "Alliance Engineering, Planning + Surveying",
        "location": "Alpharetta, GA",
        "role": "Intern",
        "date": "Feb 2022 - May 2022",
        "bullets": [
            "Revised stormwater and sanitary sewer plans using AutoCAD and Civil 3D.",
            "Assisted with hydrology reports and land-planning support; planned drone/LiDAR mapping workflows.",
        ],
    },
    {
        "organization": "iVue Robotics",
        "location": "Cumming, GA",
        "role": "Intern",
        "date": "Aug 2021 - Dec 2021",
        "bullets": [
            "Collaborated on drone software/hardware meetings and a laser-tag drone module.",
            "Used multimeters and soldering irons while supporting drone prototype development.",
        ],
    },
]

PROJECTS = {
    "swe": [
        {
            "name": "VectorStore",
            "date": "April 2026",
            "bullets": [
                "Built a multimodal inventory app with text, voice, and camera item ingestion in JavaScript.",
                "Added embedding-based semantic search and voice-command workflows to speed cataloging and retrieval.",
            ],
        },
        {
            "name": "UAV Data Analytics Pipeline",
            "date": "September 2025",
            "bullets": [
                "Built an end-to-end telemetry and video streaming pipeline on Google Cloud Platform.",
                "Used Pub/Sub, Cloud Functions, Firestore, RTMP, FFmpeg, and HLS for low-latency UAV data delivery.",
            ],
        },
        {
            "name": "Flight Control DBMS",
            "date": "March 2025",
            "bullets": [
                "Built a React/Flask/MySQL airline management system with dynamic forms and routing.",
                "Connected Flask APIs, stored procedures, and MySQL views for scheduling, airplanes, and passenger tracking.",
            ],
        },
    ],
    "ml": [
        {
            "name": "OmniDetect",
            "date": "April 2026",
            "bullets": [
                "Fine-tuned ResNet-50 to detect AI-generated images versus real images on the unseen ArtiFact test set.",
                "Improved accuracy from 0.491 to 0.792 and AUC from 0.426 to 0.880; validated gains with ROC curves and confusion matrices.",
            ],
        },
        {
            "name": "League of Legends ML Win Predictor",
            "date": "August 2025",
            "bullets": [
                "Trained a Bayesian neural network in Vertex AI with Pyro on 100K League of Legends drafts.",
                "Built a feature pipeline and simulation view for win probabilities and confidence bounds.",
            ],
        },
        {
            "name": "VectorStore",
            "date": "April 2026",
            "bullets": [
                "Built a multimodal inventory app with embeddings, computer vision, and voice input.",
                "Combined semantic search and AI-assisted item ingestion to reduce manual cataloging work.",
            ],
        },
    ],
    "cloud": [
        {
            "name": "UAV Data Analytics Pipeline",
            "date": "September 2025",
            "bullets": [
                "Built an end-to-end telemetry and video streaming pipeline on Google Cloud Platform.",
                "Used Pub/Sub, Cloud Functions, Firestore, RTMP, FFmpeg, and HLS for low-latency UAV data delivery.",
            ],
        },
        {
            "name": "Flight Control DBMS",
            "date": "March 2025",
            "bullets": [
                "Built a React/Flask/MySQL airline management system with dynamic forms and routing.",
                "Connected Flask APIs, stored procedures, and MySQL views for scheduling, airplanes, and passenger tracking.",
            ],
        },
        {
            "name": "VectorStore",
            "date": "April 2026",
            "bullets": [
                "Built a multimodal inventory app with text, voice, and camera item ingestion in JavaScript.",
                "Added embedding-based semantic search and voice-command workflows to speed cataloging and retrieval.",
            ],
        },
    ],
}

SKILLS = {
    "swe": [
        ("Languages", "Java, Python, SQL, C, JavaScript"),
        (
            "Frameworks/Tools",
            "React, Flask, Google Cloud Platform, MySQL, Firebase, Docker, Git, Pandas, NumPy, Scikit-learn",
        ),
    ],
    "ml": [
        ("Languages", "Python, Java, SQL, JavaScript, C"),
        (
            "ML/Tools",
            "PyTorch, Pyro, TensorFlow, Scikit-learn, Transformers.js, Google Cloud Platform, Pandas, NumPy, Docker, Git",
        ),
    ],
    "cloud": [
        ("Languages", "Java, Python, SQL, JavaScript, C"),
        (
            "Cloud/Backend",
            "Google Cloud Platform, Pub/Sub, Firestore, MySQL, Flask, React, Docker, Git, FFmpeg, HLS",
        ),
    ],
}

CERTIFICATIONS = "Google Cloud Professional Machine Learning Engineer (Aug 2025) | Google Cloud Associate Cloud Engineer (Jun 2025)"


def set_font(run, name: str, size: float | None = None, bold: bool = False, italic: bool = False):
    run.font.name = name
    run._element.rPr.rFonts.set(qn("w:ascii"), name)
    run._element.rPr.rFonts.set(qn("w:hAnsi"), name)
    if size is not None:
        run.font.size = Pt(size)
    run.bold = bold
    run.italic = italic


def add_bottom_border(paragraph, color: str = "000000", size: str = "6", space: str = "1"):
    p_pr = paragraph._p.get_or_add_pPr()
    p_bdr = p_pr.find(qn("w:pBdr"))
    if p_bdr is None:
        p_bdr = OxmlElement("w:pBdr")
        p_pr.append(p_bdr)
    for child in list(p_bdr):
        p_bdr.remove(child)
    bottom = OxmlElement("w:bottom")
    bottom.set(qn("w:val"), "single")
    bottom.set(qn("w:sz"), size)
    bottom.set(qn("w:space"), space)
    bottom.set(qn("w:color"), color)
    p_bdr.append(bottom)


def set_tab_stop(paragraph):
    paragraph.paragraph_format.tab_stops.clear_all()
    paragraph.paragraph_format.tab_stops.add_tab_stop(
        Inches(6.5), WD_TAB_ALIGNMENT.RIGHT, WD_TAB_LEADER.SPACES
    )


def style_paragraph(paragraph, *, before=0, after=0, line_spacing=1.0, align=None):
    fmt = paragraph.paragraph_format
    fmt.space_before = Pt(before)
    fmt.space_after = Pt(after)
    fmt.line_spacing = line_spacing
    if align is not None:
        paragraph.alignment = align


def add_centered_line(doc: Document, text: str, *, size: float, bold: bool = False, italic: bool = False, after: float = 0):
    p = doc.add_paragraph()
    style_paragraph(p, after=after, align=WD_ALIGN_PARAGRAPH.CENTER)
    run = p.add_run(text)
    set_font(run, "Calibri", size=size, bold=bold, italic=italic)
    return p


def add_section_heading(doc: Document, text: str, *, before: float = 8, after: float = 3):
    p = doc.add_paragraph()
    style_paragraph(p, before=before, after=after)
    run = p.add_run(text.upper())
    set_font(run, "Calibri", size=11, bold=True)
    add_bottom_border(p)
    return p


def add_name_line(doc: Document, left: str, right: str):
    p = doc.add_paragraph()
    style_paragraph(p, after=0)
    set_tab_stop(p)
    run = p.add_run(left)
    set_font(run, "Calibri", size=10.5, bold=True)
    p.add_run("\t")
    run = p.add_run(right)
    set_font(run, "Calibri", size=10.5)
    return p


def add_entry(doc: Document, entry: dict):
    p = doc.add_paragraph()
    style_paragraph(p, before=0, after=0)
    set_tab_stop(p)
    run = p.add_run(entry["organization"])
    set_font(run, "Calibri", size=10.5, bold=True)
    p.add_run("\t")
    run = p.add_run(entry["location"])
    set_font(run, "Calibri", size=10.5)

    p = doc.add_paragraph()
    style_paragraph(p, before=0, after=1)
    set_tab_stop(p)
    run = p.add_run(entry["role"])
    set_font(run, "Calibri", size=10, italic=True)
    p.add_run("\t")
    run = p.add_run(entry["date"])
    set_font(run, "Calibri", size=10)

    for bullet in entry["bullets"]:
        p = doc.add_paragraph(style="List Bullet")
        style_paragraph(p, before=0, after=0)
        run = p.add_run(bullet)
        set_font(run, "Calibri", size=9.75)


def add_project(doc: Document, project: dict):
    p = doc.add_paragraph()
    style_paragraph(p, before=0, after=0)
    set_tab_stop(p)
    run = p.add_run(project["name"])
    set_font(run, "Calibri", size=10.5, bold=True)
    p.add_run("\t")
    run = p.add_run(project["date"])
    set_font(run, "Calibri", size=10.5)

    for bullet in project["bullets"]:
        p = doc.add_paragraph(style="List Bullet")
        style_paragraph(p, before=0, after=0)
        run = p.add_run(bullet)
        set_font(run, "Calibri", size=9.75)


def add_label_line(doc: Document, label: str, text: str):
    p = doc.add_paragraph()
    style_paragraph(p, before=0, after=0)
    run = p.add_run(f"{label}: ")
    set_font(run, "Calibri", size=10, bold=True)
    run = p.add_run(text)
    set_font(run, "Calibri", size=10)


def add_text_line(doc: Document, text: str):
    p = doc.add_paragraph()
    style_paragraph(p, before=0, after=0)
    run = p.add_run(text)
    set_font(run, "Calibri", size=10)
    return p


def build_resume(target: str, out_docx: Path, out_pdf: Path | None = None):
    doc = Document()
    section = doc.sections[0]
    section.page_width = Inches(8.5)
    section.page_height = Inches(11)
    section.top_margin = Inches(1.0)
    section.bottom_margin = Inches(1.0)
    section.left_margin = Inches(1.0)
    section.right_margin = Inches(1.0)
    section.header_distance = Inches(0.492)
    section.footer_distance = Inches(0.492)

    normal = doc.styles["Normal"]
    normal.font.name = "Calibri"
    normal._element.rPr.rFonts.set(qn("w:ascii"), "Calibri")
    normal._element.rPr.rFonts.set(qn("w:hAnsi"), "Calibri")
    normal.font.size = Pt(10)
    normal.paragraph_format.space_before = Pt(0)
    normal.paragraph_format.space_after = Pt(0)
    normal.paragraph_format.line_spacing = 1.0

    list_bullet = doc.styles["List Bullet"]
    list_bullet.font.name = "Calibri"
    list_bullet._element.rPr.rFonts.set(qn("w:ascii"), "Calibri")
    list_bullet._element.rPr.rFonts.set(qn("w:hAnsi"), "Calibri")
    list_bullet.font.size = Pt(9.75)
    list_bullet.paragraph_format.left_indent = Inches(0.24)
    list_bullet.paragraph_format.first_line_indent = Inches(-0.15)
    list_bullet.paragraph_format.space_before = Pt(0)
    list_bullet.paragraph_format.space_after = Pt(0)
    list_bullet.paragraph_format.line_spacing = 1.0

    add_centered_line(doc, NAME, size=18, bold=True, after=0)
    add_centered_line(doc, CONTACT_LINES[0], size=9, after=0)
    add_centered_line(doc, CONTACT_LINES[1], size=9, after=0)
    add_centered_line(doc, CONTACT_LINES[2], size=9, after=6)

    add_section_heading(doc, "Education", before=2, after=3)
    add_name_line(doc, EDUCATION["school"], EDUCATION["location"])
    p = doc.add_paragraph()
    style_paragraph(p, after=0)
    set_tab_stop(p)
    run = p.add_run(EDUCATION["degree"])
    set_font(run, "Calibri", size=10, italic=True)
    p.add_run("\t")
    run = p.add_run(EDUCATION["date"])
    set_font(run, "Calibri", size=10)

    add_section_heading(doc, "Experience", before=8, after=3)
    for item in EXPERIENCES:
        add_entry(doc, item)

    add_section_heading(doc, "Certifications", before=8, after=3)
    add_text_line(doc, CERTIFICATIONS)

    add_section_heading(doc, "Projects", before=8, after=3)
    for project in PROJECTS[target]:
        add_project(doc, project)

    add_section_heading(doc, "Skills", before=8, after=3)
    for label, text in SKILLS[target]:
        add_label_line(doc, label, text)

    doc.save(out_docx)
    return out_docx


def main():
    outputs = {
        "swe": OUTPUT_DIR / "Atharva_Waykar_Resume_SWE.docx",
        "ml": OUTPUT_DIR / "Atharva_Waykar_Resume_ML.docx",
        "cloud": OUTPUT_DIR / "Atharva_Waykar_Resume_Cloud.docx",
    }

    for key, path in outputs.items():
        build_resume(key, path)

    print("\n".join(str(path) for path in outputs.values()))


if __name__ == "__main__":
    main()
