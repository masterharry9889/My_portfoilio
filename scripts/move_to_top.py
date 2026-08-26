import re

jsx_path = 'd:/My Portfolio/My_portfoilio/src/components/ProfilePage.jsx'

with open(jsx_path, 'r', encoding='utf-8') as f:
    jsx = f.read()

# Remove it from the bottom
jsx = jsx.replace('<BestsellersBookShowcase />', '')

# Insert it at the top, right after the opening div of profile-page
jsx = jsx.replace('<div className="profile-page">', '<div className="profile-page">\n      <BestsellersBookShowcase />\n')

with open(jsx_path, 'w', encoding='utf-8') as f:
    f.write(jsx)

print("Moved BestsellersBookShowcase to the top")
