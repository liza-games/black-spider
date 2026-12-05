#!/usr/bin/env python3
"""Сборка теперь на node: см. build.mjs. Этот файл оставлен, чтобы старая команда тоже работала."""
import subprocess, sys
from pathlib import Path
sys.exit(subprocess.run(["node", str(Path(__file__).parent / "build.mjs"), *sys.argv[1:]]).returncode)
