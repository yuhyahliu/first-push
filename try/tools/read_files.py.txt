# python3 read_files.py OUT FILE FILE ... : makes text of every file, and a .csv of every sheet. The files themselves stay as they are
import sys, csv, io, email, email.policy, pathlib, re, subprocess
OUT = pathlib.Path(sys.argv[1]); OUT.mkdir(parents=True, exist_ok=True)
for old in OUT.glob("*.from.*"): old.unlink()  # only what this script made before
def save(f, t, part="", end="txt"):
    p = OUT / f"{f.name}{part}.from.{end}"; p.write_text(t, encoding="utf-8")
    print(p, "|", len(t.splitlines()), "lines" if t.strip() else "| EMPTY: look at the file as a picture")
def sheet(rows): b = io.StringIO(); csv.writer(b).writerows(rows); return b.getvalue()
def cell(v): return "" if v is None else str(v).replace(" 00:00:00", "")
def read(f):
    k = f.suffix.lower()
    if k in (".xlsx", ".xlsm"):
        import openpyxl
        a, b = openpyxl.load_workbook(f, data_only=True), openpyxl.load_workbook(f)
        for w in a.worksheets:
            rows = [[cell(c.value) for c in r] for r in w.iter_rows()]; rows = [r for r in rows if any(r)]
            lost = [c.coordinate for r in b[w.title].iter_rows() for c in r if str(c.value).startswith("=") and w[c.coordinate].value is None]
            save(f, sheet(rows), "." + re.sub(r"[^\w-]+", "_", w.title), "csv")
            if lost: print("  NO RESULT SAVED for the sums in", ", ".join(lost[:8]), ": work them out from the rows")
    elif k == ".docx":
        import docx
        from docx.table import Table
        d = docx.Document(f); save(f, "\n".join("\n".join(" | ".join(c.text for c in r.cells) for r in x.rows) if isinstance(x, Table) else x.text for x in d.iter_inner_content()))
    elif k == ".pptx":
        import pptx
        def shape(x):
            if x.is_placeholder and x.placeholder_format.type == 13: return ""  # the slide's own number
            if x.has_text_frame: return x.text_frame.text
            if getattr(x, "has_table", False) and x.has_table: return "\n".join(" | ".join(c.text for c in r.cells) for r in x.table.rows)
            if getattr(x, "has_chart", False) and x.has_chart: p = x.chart.plots[0]; return "\n".join(f"chart {s.name}: " + ", ".join(f"{c} = {str(v).removesuffix('.0')}" for c, v in zip(p.categories, s.values)) for s in p.series)
            return "\n".join(map(shape, x.shapes)) if hasattr(x, "shapes") else "[a picture: look at it]" if x.shape_type == 13 else ""
        save(f, "\n".join(f"[slide {i}]\n" + "\n".join(filter(None, map(shape, s.shapes))) + (f"\nnotes: {s.notes_slide.notes_text_frame.text}" if s.has_notes_slide else "") for i, s in enumerate(pptx.Presentation(f).slides, 1)))
    elif k == ".pdf":
        try: t = subprocess.run(["pdftotext", "-layout", str(f), "-"], capture_output=True, check=True).stdout.decode("utf-8")
        except (OSError, subprocess.CalledProcessError): import pypdf; t = "\n".join(p.extract_text() for p in pypdf.PdfReader(f).pages)
        save(f, t)
    elif k == ".eml":
        m = email.message_from_bytes(f.read_bytes(), policy=email.policy.default); b = m.get_body(("plain", "html"))
        save(f, "\n".join(f"{h}: {m[h]}" for h in ("From", "To", "Date", "Subject") if m[h]) + "\n\n" + (re.sub(r"<[^>]+>", " ", b.get_content()) if b else ""))
    else:
        raw = f.read_bytes(); wide = raw[:2] in (b"\xff\xfe", b"\xfe\xff")
        if b"\0" in raw and not wide: raise ValueError("a picture or something else without text")
        for c in ("utf-16",) if wide else ("utf-8-sig", "cp950", "gb18030", "latin-1"):
            try: save(f, raw.decode(c), end="csv" if k == ".csv" else "txt"); break
            except UnicodeDecodeError: pass
for f in map(pathlib.Path, sys.argv[2:]):
    try: read(f)
    except Exception as e: print(f.name, "| NOT READ:", e, "| read it yourself and save it as text in", OUT)
