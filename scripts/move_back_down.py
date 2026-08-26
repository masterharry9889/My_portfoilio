import re

jsx_path = 'd:/My Portfolio/My_portfoilio/src/components/ProfilePage.jsx'

with open(jsx_path, 'r', encoding='utf-8') as f:
    jsx = f.read()

# Remove it from the top
jsx = jsx.replace('<BestsellersBookShowcase />\n', '')

# Insert it back below prof-stats
stats_end = r'(</div>\s*<!-- \?\?\? ABOUT SECTION)' # Actually we removed ABOUT SECTION, let's just find <Contact />
# Let's just insert it right before <Contact />
jsx = jsx.replace('<Contact />', '<BestsellersBookShowcase />\n      <Contact />')

with open(jsx_path, 'w', encoding='utf-8') as f:
    f.write(jsx)

print("Moved BestsellersBookShowcase back down")
