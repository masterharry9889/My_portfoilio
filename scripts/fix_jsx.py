import re

with open('d:/My Portfolio/My_portfoilio/src/components/ShelfLandingPage.jsx', 'r', encoding='utf-8') as f:
    jsx = f.read()

jsx = jsx.replace(
    '<button className="close-button" id="close-detail" type="button" aria-label="Return volume to shelf">',
    '<button className="close-button" id="close-detail" type="button" aria-label="Return volume to shelf" inert="true" aria-hidden="true">'
)

with open('d:/My Portfolio/My_portfoilio/src/components/ShelfLandingPage.jsx', 'w', encoding='utf-8') as f:
    f.write(jsx)
