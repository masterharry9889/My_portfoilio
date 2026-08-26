import re

css_path = 'd:/My Portfolio/My_portfoilio/src/components/BestsellersBookShowcase.css'
jsx_path = 'd:/My Portfolio/My_portfoilio/src/components/BestsellersBookShowcase.jsx'

with open(css_path, 'r', encoding='utf-8') as f:
    css = f.read()

with open(jsx_path, 'r', encoding='utf-8') as f:
    jsx = f.read()

classes_to_prefix = ['detail-panel', 'detail-title', 'detail-scroll', 'detail-description', 'hero-word', 'open-badge', 'doc-section', 'doc-label', 'doc-steps', 'doc-step-copy']

for cls in classes_to_prefix:
    css = css.replace(f'.{cls}', f'.bb-{cls}')
    jsx = jsx.replace(f'className="{cls}"', f'className="bb-{cls}"')
    jsx = jsx.replace(f'className="{cls} ', f'className="bb-{cls} ')

with open(css_path, 'w', encoding='utf-8') as f:
    f.write(css)

with open(jsx_path, 'w', encoding='utf-8') as f:
    f.write(jsx)

print("More classes prefixed successfully")
