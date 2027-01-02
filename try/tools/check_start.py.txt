# the beginning of checks/check.py, 60 lines at most: python3 checks/check.py /tmp/out /tmp/in
import sys, re, csv, pathlib
def one(f): return "\n".join(" | ".join(r) for r in csv.reader(f.open(encoding="utf-8"))) if f.suffix == ".csv" else f.read_text(encoding="utf-8")
def text(p): p = pathlib.Path(p); return "\n".join(map(one, sorted([*p.glob("*.txt"), *p.glob("*.csv")]) if p.is_dir() else [p]))
out, src = text(sys.argv[1]), text(sys.argv[2])  # the result and the files, both as read_files.py wrote them
def line(ok, rule, found): print("YES" if ok else "NO", "|", rule, "|", found)
# not too long (Chinese, Japanese, Korean: count letters, not words)
n = len(out.replace("|", " ").split()); line(n <= 150, "150 words at most", f"{n} words")
# and so on: one line for each rule that code can test, with the rule in plain words above it.
# Every number in the result is tested against the files, not only the first one. A number that stands only in an older file, like last week's, is a NO.
print("LOOK | no blame in the tone | read it yourself")  # for each rule that a reader has to judge,
# and for each "never" that could slip through in other words
