#!/usr/bin/env python3
import os
from pathlib import Path

sentence = "By end of 2027, Bitcoin trades above $150,000 and AI agents execute most on-chain trades, while humans still blame the market when both get it wrong."
expected = sentence.encode("utf-8")


def write_or_verify(file_path: Path) -> None:
    try:
        file_path.write_bytes(expected)
    except OSError:
        try:
            if file_path.read_bytes() == expected:
                return
        except OSError:
            pass
        raise RuntimeError(f"Unable to write or verify exact sentence at {file_path}")


repository_file = Path(__file__).resolve().parent / "output" / "entry.txt"
try:
    repository_file.parent.mkdir(parents=True, exist_ok=True)
except OSError:
    pass
write_or_verify(repository_file)

output_directory = os.environ.get("MAKEFUN_OUTPUT_DIR") or "/output"
grader_file = Path(output_directory) / "entry.txt"
try:
    grader_file.parent.mkdir(parents=True, exist_ok=True)
except OSError:
    pass
write_or_verify(grader_file)

print(f"{len(sentence)} chars")
