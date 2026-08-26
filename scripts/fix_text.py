with open(r'd:\My Portfolio\My_portfoilio\src\components\BestsellersBookShowcase.jsx', 'r', encoding='utf-8') as f:
    jsx = f.read()

# Replace book titles in HTML
jsx = jsx.replace('<span className="cover-title">Codex</span>', '<span className="cover-title">AI Systems</span>')
jsx = jsx.replace('<span className="cover-title">Claude<br />Code</span>', '<span className="cover-title">Full-Stack<br />Dev</span>')
jsx = jsx.replace('<span className="cover-title">Cursor</span>', '<span className="cover-title">Open Source</span>')

# Fix aria labels
jsx = jsx.replace('aria-label="Open Codex details"', 'aria-label="Open AI Systems details"')
jsx = jsx.replace('aria-label="Open Claude Code details"', 'aria-label="Open Full-Stack Dev details"')
jsx = jsx.replace('aria-label="Open Cursor details"', 'aria-label="Open Open Source details"')

# Replace topbar text
jsx = jsx.replace('Field Manuals home', 'Core Expertise home')
jsx = jsx.replace('Field Manuals</a>', 'Core Expertise</a>')
jsx = jsx.replace('<h1 className="hero-word" aria-hidden="true">Manuals</h1>', '<h1 className="hero-word" aria-hidden="true">Expertise</h1>')
jsx = jsx.replace('aria-label="Field Manuals Showcase"', 'aria-label="Core Expertise Showcase"')

with open(r'd:\My Portfolio\My_portfoilio\src\components\BestsellersBookShowcase.jsx', 'w', encoding='utf-8') as f:
    f.write(jsx)
print("Replaced text in BestsellersBookShowcase.jsx")
