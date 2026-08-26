import re

with open('d:/My Portfolio/My_portfoilio/src/components/ShelfLandingPage.css', 'r', encoding='utf-8') as f:
    css = f.read()

# Fix detail-panel positioning to prevent overlapping the header
# Find the V2 .detail-panel block around line 1311
v2_detail_panel = r"""\.detail-panel\s*\{\s*top:\s*50%;\s*right:\s*clamp\(34px,\s*5vw,\s*78px\);\s*width:\s*min\(34vw,\s*460px\);\s*max-height:\s*74vh;\s*color:\s*var\(--ink\);\s*\}"""

replacement = """\.detail-panel {
      top: 120px;
      bottom: 40px;
      right: clamp(34px, 5vw, 78px);
      width: min(34vw, 460px);
      max-height: none;
      color: var(--ink);
      display: flex;
      flex-direction: column;
      overflow-y: auto;
    }"""

css = re.sub(v2_detail_panel, replacement, css)

# Fix translateY for .mode-detail .detail-panel
css = css.replace(
    '.mode-detail .detail-panel {\n      transform: translateY(-50%);\n    }',
    '.mode-detail .detail-panel {\n      transform: none;\n    }'
)

# Also fix the V1 detail-panel transform to not conflict
css = css.replace(
    'transform: translateY(calc(-50% + 18px));',
    'transform: translateY(18px);'
)

# Fix the editorial header overlap with the Back button
css = css.replace(
    '.editorial-header {\n      position: absolute;\n      top: 38px;',
    '.editorial-header {\n      position: absolute;\n      top: 68px;'
)

with open('d:/My Portfolio/My_portfoilio/src/components/ShelfLandingPage.css', 'w', encoding='utf-8') as f:
    f.write(css)
