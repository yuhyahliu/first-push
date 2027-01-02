# python3 look.py DECK.pptx : makes a picture of every slide, and refuses what no good deck does
import sys, re, pathlib, subprocess, zipfile, pptx
from PIL import Image
F = pathlib.Path(sys.argv[1]).resolve(); PIC = pathlib.Path("/tmp/pictures") / F.stem; PIC.mkdir(parents=True, exist_ok=True); S = pathlib.Path("/mnt/skills/public/pptx/scripts/office"); BAD = []
for old in PIC.glob("slide*.jpg"): old.unlink()
office = ["python3", str(S / "soffice.py")] if S.exists() else ["soffice"]
subprocess.run([*office, "--headless", "--convert-to", "pdf", "--outdir", str(PIC), str(F)], capture_output=True); subprocess.run(["pdftoppm", "-jpeg", "-r", "80", str(PIC / (F.stem + ".pdf")), str(PIC / "slide")])
def no(t): BAD.append(t); print("NO |", t)
if S.exists():
    r = subprocess.run(["python3", str(S / "validate.py"), str(F)], capture_output=True, text=True)
    if r.returncode: no("the file is broken | " + (r.stdout + r.stderr)[-600:])
z = zipfile.ZipFile(F); xml = lambda n: z.read(n).decode("utf-8", "ignore") if n in z.namelist() else ""
if S.exists() and (re.search(r'clrScheme name="Office', xml("ppt/theme/theme1.xml")) or "sectionLst" not in xml("ppt/presentation.xml")) and "--template" not in sys.argv:
    no("not made with the PowerPoint skill: read /mnt/skills/public/pptx/SKILL.md, build a structured deck as it says (theme and its apply_theme.js, layouts, title placeholders, sections), then come back")
CJK = r"[\u3040-\u30ff\u3400-\u9fff\uac00-\ud7af]"; A = "{http://schemas.openxmlformats.org/drawingml/2006/main}"
def still(im, skip=()):  # the longest stretch of lines, from top to bottom, in which nothing new comes: empty page or empty box
    w, h = im.size; p = im.load(); X = range(0, w, 2); best = run = 0
    for y in range(1, h):
        new = any(a <= y <= b for a, b in skip[1:]) if skip else False
        if not new and not (skip and any(abs(y - e) < 4 for e in skip[0])): new = any(abs(p[x, y] - p[x, y - 1]) > 14 for x in X)
        run = 0 if new else run + 1; best = max(best, run)
    return best / h
pics = sorted(PIC.glob("slide*.jpg")); D = pptx.Presentation(F); deck = list(D.slides); PX = 80 / 914400; titles = []; plain = 0
if len(pics) != len(deck): no("the pictures are missing: make them yourself and look at each one")
def flat(shapes): return [y for x in shapes for y in (flat(x.shapes) if x.shape_type == 6 else [x])]
for i, s in enumerate(deck, 1):
    shapes = [x for x in flat(s.shapes) if x.width and x.height]; say = lambda t: no(f"slide {i} | {t}"); part = lambda x: x.width * x.height / D.slide_width / D.slide_height
    chart = [x for x in shapes if getattr(x, "has_chart", False) and x.has_chart]; table = [x for x in shapes if getattr(x, "has_table", False) and x.has_table]; real = chart + table + [x for x in shapes if x.shape_type == 13]
    box = [x for x in shapes if x.shape_type == 1 and x.fill.type == 1 and .015 < part(x) < .8]; words = [x for x in shapes if x.has_text_frame and x.text_frame.text.strip()]; inside = lambda b: [x for x in words if b.left <= x.left + x.width / 2 <= b.left + b.width and b.top <= x.top + x.height / 2 <= b.top + b.height]
    t = " ".join(r.text or "" for r in s._element.iter(A + "t")); n = len(re.findall(CJK, t)) or len(t.split()); titles.append((min(words, key=lambda x: x.top).text_frame.text if words else "").replace("\n", " ") if i > 1 else t)
    if i == 1 and len(deck) > 1 and not [b for b in box if part(b) > .03 and inside(b)] and not chart + table: say("it only names the deck: say what came out, with a big number or word in a box, and what the reader has to do and by when")
    if i == 1 and [x for x in shapes if x.shape_type == 1 and x.height < 120000 and x.width < 3000000 and not x.text_frame.text]: say("a short line as decoration: take it out")
    if not real and len(box) < (1 if i == 1 else 2): say("only text: give it a chart, a table, a big number or cards")
    if n > (1.5 if table else 1) * (120 if re.search(CJK, t) else 75): say(f"{n} words or letters: too many, cut or split")
    small = [int(r.get("sz")) / 100 for r in s._element.iter(A + "rPr") if r.get("sz") and int(r.get("sz")) < 1000]
    if small: say(f"letters of {min(small)} points: 10 is the smallest, 14 for what one has to read")
    for r in s._element.iter(A + "r"):
        q = r.find(A + "rPr"); e = q.find(A + "ea") if q is not None else None
        if re.search(CJK, r.find(A + "t").text or "") and (e is None or e.get("typeface", "").startswith("+")): say("letters without a font of their own: set fontFace on every text, like Microsoft JhengHei"); break
    if [c for c in chart if c.chart.has_title]: say("the chart has a title inside, and a phone cuts it off: showTitle false, and a small text above the chart says what is measured and in what")
    for c in [c.chart for c in chart if "BAR" in str(c.chart.chart_type) or "COLUMN" in str(c.chart.chart_type)]:
        v = [x for p in c.plots for q in p.series for x in q.values if x is not None]
        if min(v, default=0) >= 0 and c.value_axis.minimum_scale != 0: say("the bars don't start at 0: valAxisMinVal: 0")
        if any(x % 1 for x in v) and c.plots[0].has_data_labels and "." not in c.plots[0].data_labels.number_format and "eneral" not in c.plots[0].data_labels.number_format: say("the chart rounds its numbers: dataLabelFormatCode with the decimals that the text has"); break
    if i <= len(pics):
        im = Image.open(pics[i - 1]).convert("L"); edge = lambda x: (x.top * PX, (x.top + x.height) * PX); wide = still(im.rotate(90, expand=True)); gap = still(im, [[e for b in box for e in edge(b)], *map(edge, real)])
        if gap > .3 or wide > .4: say(f"{round(100 * max(gap, wide))} % of it is one empty stretch: fill the page down to the source, with bigger boxes and letters, or with what is missing")
        for b in box:
            if part(b) > .04 and inside(b) and still(im.crop([int(v) for v in (b.left * PX + 5, b.top * PX + 5, (b.left + b.width) * PX - 5, (b.top + b.height) * PX - 5)])) > .46: say("a half empty box, at \"" + inside(b)[0].text_frame.text[:20].replace("\n", " ") + "\": make it smaller, its letters bigger, or say more"); break
    plain += bool(real)
if plain * 2 < len(deck) - 1: no(f"only {plain} slides have a chart, a table or a picture")
print("LOOK | slide 1 says:", titles[0], "| what came out, and what the reader has to do?"); print("LOOK | the titles in a row:", " / ".join(titles[1:]), "| do they tell it?")
print("LOOK | open each picture in", PIC, "| nothing cut off, nothing on top of something else"); print("NOT YET: mend it, and run again. After three tries hand it over, and say what is still weak" if BAD else "PASSED"); sys.exit(bool(BAD))
