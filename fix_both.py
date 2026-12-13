#!/usr/bin/env python3
"""Fix PharosPage.tsx: add missing </span> and replace ariaHidden with aria-hidden"""
import re

filepath = r'C:\Users\jmlus\light-speed-holdings\src/pages/PharosPage.tsx'
with open(filepath, 'r', encoding='utf8', errors='ignore') as f:
    content = f.read()

lines = content.split('\n')

# Step 1: Fix the missing </span> for ph-article-main span
# From the analysis:
# - Line 1399: <span className="ph-article-main" ...> opens
# - Line 1432: </span> closes ph-article-meta (but ph-article-main still needs closing)
# We need to insert an additional </span> after line 1432 to close ph-article-main
insert_after = 1431  # 0-indexed: line 1432

print(f"Step 1: Inserting extra </span> after line {insert_after + 1} (0-indexed: {insert_after})")

# Insert the extra closing tag after line 1432
new_lines = lines[:insert_after + 1] + ['                      </span>'] + lines[insert_after + 1:]

# Step 2: Replace ariaHidden with aria-hidden per line
# Use regex word boundary to avoid partial replacements
final_lines = []
for line in new_lines:
    # Replace ariaHidden with aria-hidden using word boundary
    new_line = re.sub(r'\bariaHidden\b', 'aria-hidden', line)
    final_lines.append(new_line)

final_content = '\n'.join(final_lines)

# Verify the changes
# Check that ariaHidden is gone
remaining_aria_hidden = sum(1 for l in final_lines for m in re.finditer(r'\bariaHidden\b', l))
print(f"Step 2: Found {remaining_aria_hidden} remaining ariaHidden occurrences")

# Check span count
span_opens = sum(1 for l in final_lines if '<span ' in l.lower() or '<span>' in l.lower())
span_closes = sum(1 for l in final_lines if '</span>' in l.lower())
print(f"Span opens: {span_opens}, Span closes: {span_closes}")

with open(filepath, 'w', encoding='utf8') as f:
    f.write(final_content)

print(f"\nFixes applied to {filepath}")
print(f"  - Added missing </span> tag after line {insert_after + 1}")
print(f"  - Replaced ariaHidden with aria-hidden")