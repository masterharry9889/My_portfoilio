import re

css_path = 'd:/My Portfolio/My_portfoilio/src/components/BestsellersBookShowcase.css'
jsx_path = 'd:/My Portfolio/My_portfoilio/src/components/BestsellersBookShowcase.jsx'

with open(css_path, 'r', encoding='utf-8') as f:
    css = f.read()

with open(jsx_path, 'r', encoding='utf-8') as f:
    jsx = f.read()

css = css.replace('.close-button', '.bb-close-button')
jsx = jsx.replace('className="close-button"', 'className="bb-close-button"')

with open(css_path, 'w', encoding='utf-8') as f:
    f.write(css)

with open(jsx_path, 'w', encoding='utf-8') as f:
    f.write(jsx)

print("Classes prefixed successfully")
