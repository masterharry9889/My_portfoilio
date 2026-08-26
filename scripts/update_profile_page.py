import re

with open('d:/My Portfolio/My_portfoilio/src/components/ProfilePage.jsx', 'r', encoding='utf-8') as f:
    jsx = f.read()

# Replace the prof-about section completely
about_pattern = r'<section className="prof-about".*?</section>'
jsx = re.sub(about_pattern, '', jsx, flags=re.DOTALL)

with open('d:/My Portfolio/My_portfoilio/src/components/ProfilePage.jsx', 'w', encoding='utf-8') as f:
    f.write(jsx)
print("Replaced prof-about")
