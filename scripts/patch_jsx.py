import re

with open('d:/My Portfolio/My_portfoilio/src/components/ShelfLandingPage.jsx', 'r', encoding='utf-8') as f:
    code = f.read()

code = code.replace(
    "top: '24px',\n            left: '24px',",
    "top: '30px',\n            right: '34px',"
)

with open('d:/My Portfolio/My_portfoilio/src/components/ShelfLandingPage.jsx', 'w', encoding='utf-8') as f:
    f.write(code)
