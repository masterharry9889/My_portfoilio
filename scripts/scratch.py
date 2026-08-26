import re

with open(r'd:\My Portfolio\My_portfoilio\src\components\ShowcaseBody.html', 'r', encoding='utf-8') as f:
    html = f.read()

# Find all style attributes
styles = re.findall(r'style="([^"]*)"', html)
print(f"Found {len(styles)} style attributes.")
for s in styles:
    print("Length:", len(s), "Preview:", s[:50].replace('\n', ' '))

