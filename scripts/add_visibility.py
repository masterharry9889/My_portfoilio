import re

with open('d:/My Portfolio/My_portfoilio/src/components/ShelfLandingPage.css', 'r', encoding='utf-8') as f:
    css = f.read()

# Make sure we don't duplicate
if ".mode-detail .close-button {" not in css:
    css += "\n.close-button { opacity: 0; pointer-events: none; transition: opacity 300ms ease; }\n.mode-detail .close-button { opacity: 1; pointer-events: auto; }\n"

with open('d:/My Portfolio/My_portfoilio/src/components/ShelfLandingPage.css', 'w', encoding='utf-8') as f:
    f.write(css)
