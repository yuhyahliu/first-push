import sys

for n, line in enumerate(sys.stdin, 1):
    if len(line.split()) > 20:
        print("Line", n, "is too long")
