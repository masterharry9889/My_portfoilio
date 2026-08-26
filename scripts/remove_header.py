import re

with open('d:/My Portfolio/My_portfoilio/src/components/ShelfLandingPage.jsx', 'r', encoding='utf-8') as f:
    code = f.read()

code = re.sub(r'<header className="editorial-header"[\s\S]*?</header>', '', code)

with open('d:/My Portfolio/My_portfoilio/src/components/ShelfLandingPage.jsx', 'w', encoding='utf-8') as f:
    f.write(code)
