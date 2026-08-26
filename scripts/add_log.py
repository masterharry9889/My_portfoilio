import re

jsx_path = 'd:/My Portfolio/My_portfoilio/src/components/BestsellersBookShowcase.jsx'

with open(jsx_path, 'r', encoding='utf-8') as f:
    jsx = f.read()

jsx = jsx.replace('export default function BestsellersBookShowcase() {', 'export default function BestsellersBookShowcase() {\n  console.log("BestsellersBookShowcase RENDERED");')

with open(jsx_path, 'w', encoding='utf-8') as f:
    f.write(jsx)

print("Added log")
