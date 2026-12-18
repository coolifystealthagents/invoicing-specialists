#!/usr/bin/env python3
"""Build lib/december18-blog.ts from the Humanizer-reviewed Markdown source."""
import json
import re
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
SOURCE = ROOT / "publishing/articles/invoice-processing.md"
OUTPUT = ROOT / "lib/december18-blog.ts"


def slugify(value: str) -> str:
    return re.sub(r"(^-|-$)", "", re.sub(r"[^a-z0-9]+", "-", value.lower()))


def parse_blocks(lines):
    blocks = []
    i = 0
    while i < len(lines):
        line = lines[i].strip()
        if not line:
            i += 1
            continue
        if line.startswith("|"):
            rows = []
            while i < len(lines) and lines[i].strip().startswith("|"):
                cells = [c.strip() for c in lines[i].strip().strip("|").split("|")]
                if not all(re.fullmatch(r":?-{3,}:?", c) for c in cells):
                    rows.append(cells)
                i += 1
            blocks.append({"type": "table", "headers": rows[0], "rows": rows[1:]})
            continue
        chunk = [line]
        i += 1
        while i < len(lines) and lines[i].strip() and not lines[i].strip().startswith(("#", "|")):
            chunk.append(lines[i].strip())
            i += 1
        blocks.append({"type": "p", "text": " ".join(chunk)})
    return blocks


def main():
    raw = SOURCE.read_text()
    _, frontmatter, body = raw.split("---", 2)
    meta = {k: v.strip().strip('"') for k, v in re.findall(r'^(\w+):\s*(.*?)\s*$', frontmatter, re.M)}

    sections = []
    current = None
    subsection = None
    buffers = {"intro": [], "sub": None}

    def flush_blocks():
        nonlocal subsection, buffers
        blocks = parse_blocks(buffers["sub"] if subsection is not None else buffers["intro"])
        if subsection is not None:
            subsection["blocks"].extend(blocks)
        else:
            current["intro"].extend(blocks)
        if subsection is not None:
            buffers["sub"] = []
        else:
            buffers["intro"] = []

    for line in body.splitlines():
        if line.startswith("## "):
            if current is not None:
                flush_blocks()
                sections.append(current)
            current = {"heading": line[3:].strip(), "intro": [], "subsections": []}
            subsection = None
            buffers = {"intro": [], "sub": None}
        elif line.startswith("### "):
            flush_blocks()
            subsection = {"heading": line[4:].strip(), "blocks": []}
            current["subsections"].append(subsection)
            buffers = {"intro": buffers["intro"], "sub": []}
        else:
            if subsection is not None:
                buffers["sub"].append(line)
            else:
                buffers["intro"].append(line)
    if current is not None:
        flush_blocks()
        sections.append(current)

    ids = []
    for section in sections:
        ids.append(slugify(section["heading"]))
        for sub in section["subsections"]:
            ids.append(slugify(sub["heading"]))
    duplicates = sorted({x for x in ids if ids.count(x) > 1})
    assert not duplicates, f"Duplicate heading ids: {duplicates}"

    plain_sections = []
    for section in sections:
        paragraphs = [b["text"] for b in section["intro"] if b["type"] == "p"]
        for sub in section["subsections"]:
            paragraphs += [b["text"] for b in sub["blocks"] if b["type"] == "p"]
        plain_sections.append({"heading": section["heading"], "paragraphs": paragraphs})

    words = len(re.findall(r"[A-Za-z]+(?:'[A-Za-z]+)?", re.sub(r"^---.*?---", "", raw, flags=re.S)))
    read_time = f"{max(1, round(words / 200))} min read"

    post = {
        "slug": meta["slug"],
        "title": meta["title"],
        "description": meta["description"],
        "category": "Invoicing software",
        "publishedAt": meta["date"],
        "readTime": read_time,
        "thumbnail": meta["featuredImage"],
        "sections": plain_sections,
        "rich": sections,
        "faq": [],
        "internalService": "/services/invoice-draft-preparation",
        "internalSibling": "/services/billing-schedule-support",
        "source": {"label": "Nintex: What is automated invoice processing?", "url": "https://www.nintex.com/learn/workflow-automation/what-is-automated-invoice-processing/"},
    }
    ts = (
        "import type { BlogPost } from './types';\n\n"
        "// Generated from publishing/articles/invoice-processing.md by scripts/generate-december18-article.py\n"
        f"export const december18BlogPosts: BlogPost[] = {json.dumps([post], ensure_ascii=False, indent=2)};\n"
    )
    OUTPUT.write_text(ts)
    print(f"wrote {OUTPUT.name}: {len(sections)} H2 sections, {len(ids)} headings, {words} words, {read_time}")


if __name__ == "__main__":
    main()
