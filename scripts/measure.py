#!/usr/bin/env python3
# Purpose: measure Bibliochamp scale (files and lines by type) for the README
# and release notes. Counts source/docs/config text files; excludes
# node_modules, dist, bin, obj, .git, lockfiles, and binary media (PNG/MP4).
# Usage: python3 scripts/measure.py
# Copyright (c) 2026 Czerny Systems. All rights reserved. Proprietary.
import os  # walk the tree
from collections import Counter  # tallies

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))  # repo root
SKIP_DIRS = {"node_modules", "dist", "bin", "obj", ".git", "artifacts", "release-artifacts"}
SKIP_FILES = {"package-lock.json", "tsconfig.tsbuildinfo"}
TEXT_EXTS = {".ts", ".tsx", ".cs", ".md", ".css", ".py", ".mjs", ".yml", ".yaml",
             ".json", ".html", ".sln", ".csproj", ".svg", ".txt", ""}

def main():
    files = Counter()
    lines = Counter()
    for dirpath, dirnames, filenames in os.walk(ROOT):
        dirnames[:] = [d for d in dirnames if d not in SKIP_DIRS]
        for name in filenames:
            if name in SKIP_FILES:
                continue
            ext = os.path.splitext(name)[1]
            if name in ("Dockerfile", "LICENSE"):
                ext = name
            if ext not in TEXT_EXTS and name not in ("Dockerfile", "LICENSE"):
                continue
            path = os.path.join(dirpath, name)
            try:
                with open(path, encoding="utf-8", errors="strict") as handle:
                    count = sum(1 for _ in handle)
            except (UnicodeDecodeError, OSError):
                continue
            files[ext] += 1
            lines[ext] += count
    print(f"files={sum(files.values())} lines={sum(lines.values())}")
    for ext in sorted(lines, key=lambda e: -lines[e]):
        print(f"{ext or '(no ext)'}: {files[ext]} files, {lines[ext]} lines")

if __name__ == "__main__":
    main()
