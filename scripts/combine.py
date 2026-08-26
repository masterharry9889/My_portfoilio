import re

with open(r'd:\My Portfolio\My_portfoilio\src\components\BestsellersBookShowcase.jsx', 'r', encoding='utf-8') as f:
    old_jsx = f.read()

# Extract everything up to "return ("
header_match = re.search(r'^(.*?\breturn\s*\(\s*)', old_jsx, re.DOTALL)
header = header_match.group(1)

with open('ShowcaseBody_jsx.txt', 'r', encoding='utf-8') as f:
    body_jsx = f.read()

# Remove the script tag from body_jsx
body_jsx = re.sub(r'<script>.*?</script>', '', body_jsx, flags=re.DOTALL)

# Wrap it in the div
wrapped_body = f'<div className="showcase-body" id="showcase-body" data-mode="gallery" data-menu="closed">\n{body_jsx}\n</div>\n  );\n}}\n'

new_jsx = header + wrapped_body

with open(r'd:\My Portfolio\My_portfoilio\src\components\BestsellersBookShowcase.jsx', 'w', encoding='utf-8') as f:
    f.write(new_jsx)
print("Updated BestsellersBookShowcase.jsx")
