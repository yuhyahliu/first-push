# python3 pack.py FOLDER OUT RESULT : looks if the skill is whole, and the PowerPoint it made. Only then it writes into OUT NAME.skill, which saves the whole folder, and inside-NAME.md, which says what each file does
import sys, re, pathlib, zipfile, subprocess
D, OUT = pathlib.Path(sys.argv[1]).resolve(), pathlib.Path(sys.argv[2]); bad = []
def need(ok, say): bad.append(say) if not ok else None
files = sorted(f for f in D.rglob("*") if f.is_file() and "__pycache__" not in f.parts and f.name != ".DS_Store")
names = [f.relative_to(D).as_posix() for f in files]; t = (D / "SKILL.md").read_text(encoding="utf-8")
head, _, body = t.removeprefix("---\n").partition("\n---\n"); parts = re.split(r"^## ", body, flags=re.M)[1:]
name, about = (re.search(rf"^{k}: *[\"']?(.+?)[\"']?$", head, re.M) for k in ("name", "description"))
need(name and name[1] == D.name and re.fullmatch(r"[a-z0-9-]{1,64}", D.name), "name: small letters and hyphens, the same as the folder")
need(about and 40 <= len(about[1]) <= 300 and not re.search("[<>]", about[1]), "description: 40 to 300 letters, no < or >")
lines = [l for l in t.splitlines() if l.strip()]
n, least = len(re.sub(r"\s", "", t)), 1800 if len(re.findall("[\u3040-\u9fff\uac00-\ud7af]", t)) > 300 else 2800
need(len(lines) >= 55 and n >= least, f"SKILL.md is thin: {len(lines)} lines that are not empty (55 at least) and {n} letters ({least} at least). What is missing: hard cases, pairs, steps of thinking. Never filler")
need(len(parts) >= 8, f"SKILL.md has {len(parts)} of its eight sections")
for p in parts: need(len([l for l in p.splitlines()[1:] if l.strip()]) >= 2, "only one line under: " + p.splitlines()[0])
does = {}
for l in (parts[0] if parts else "").splitlines():
    c = [x.strip(" `*") for x in l.strip().strip("|").split("|")]; does.update({n: c[-1] for n in names if len(c) > 1 and n in l})
for n in names:
    need(len(does.get(n, "")) > 5, n + ": needs a line of its own in the table of the first part, with what it does"); need(n == "SKILL.md" or n in "".join(parts[1:]) or n.endswith(("learned-from.md", ".json")), n + ": no step uses it")
for n in set(re.findall(r"(?:references|scripts|checks|assets)/[\w.-]+\.\w+", t)): need(n in names, n + ": named, but not in the folder")
for f in files:
    if f.suffix == ".py":
        try: compile(f.read_text(encoding="utf-8"), f.name, "exec")
        except SyntaxError as e: bad.append(f"{f.name}: broken, {e}")
deck = [a for a in sys.argv[3:] if a.endswith(".pptx")]
if (deck or any("make_deck" in n for n in names)) and "checks/look.py" not in names: need(False, "checks/look.py: missing")
elif "checks/look.py" in names:
    need(deck, "the PowerPoint is missing: give it as the third name")
    for d in deck:
        r = subprocess.run(["python3", str(D / "checks/look.py"), d, *sys.argv[4:]], capture_output=True, text=True); no = [l[5:] for l in r.stdout.splitlines() if l.startswith("NO |")]; need(r.stdout.rstrip().endswith("PASSED"), "the PowerPoint: " + ("; ".join(no) or "look.py could not run here"))
if "checks/check.py" in names and any(pathlib.Path("/tmp/out").glob("*.from.*")):
    r = subprocess.run(["python3", str(D / "checks/check.py"), "/tmp/out", "/tmp/in"], capture_output=True, text=True); no = [l for l in r.stdout.splitlines() if l.startswith("NO")]; need(not no and not r.returncode or not no and r.stdout, "the skill's own check: " + ("; ".join(no) or r.stderr[-200:]))
TRY = pathlib.Path("/tmp") / f"tries-{D.name}"; tries = int(TRY.read_text()) + 1 if TRY.exists() else 1; hard = [b for b in bad if b.startswith(("name:", "description:")) or "broken" in b[:60]]
if bad and (tries < 3 or hard): TRY.write_text(str(tries)); print(f"NOT PACKED, try {tries} of 3. Mend this and run again:", *bad, sep="\n- "); sys.exit(1)
TRY.unlink(missing_ok=True)
OUT.mkdir(parents=True, exist_ok=True); z = OUT / (D.name + ".skill")
with zipfile.ZipFile(z, "w", zipfile.ZIP_DEFLATED) as a: [a.write(f, f"{D.name}/{n}") for f, n in zip(files, names)]
md = [f"# {D.name}", *[l for l in body.split("\n## ")[0].splitlines() if l.strip() and not l.startswith("# ")]]; last = ""
for n in sorted(names, key=lambda n: (n != "SKILL.md", n)):
    box, _, short = n.rpartition("/"); md += [f"\n## {box or n}"] if (box or n) != last else []; last = box or n; md.append(f"- **{short}**: {does[n]}")
    if n == "SKILL.md": md += ["  - " + p.splitlines()[0] for p in parts]
    elif n.startswith("references"): md += ["  - " + re.sub(r"^#+ (.*)", r"**\1**", re.sub(r"^[-*] ", "", l.strip())) for l in (D / n).read_text(encoding="utf-8").splitlines() if re.match(r"\s*([-*]|#+) ", l)][:40]
I = OUT / f"inside-{D.name}.md"; I.write_text("\n".join(md) + "\n", encoding="utf-8")
if bad: print("PACKED ALL THE SAME after three tries. Hand it over, say in one plain sentence what is still weak, and don't say that the deck passed:", *bad, sep="\n- ")
print(f"PACKED {z} and {I} | {len(names)} files | SKILL.md {len(lines)} lines:", ", ".join(names))
