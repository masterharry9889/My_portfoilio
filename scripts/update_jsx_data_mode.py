import re

with open('d:/My Portfolio/My_portfoilio/src/components/BestsellersBookShowcase.jsx', 'r', encoding='utf-8') as f:
    jsx = f.read()

# Replace className template literal with data-mode
jsx = re.sub(
    r'className={`bestsellers-showcase \$\{activeBook \? \'mode-detail\' : \'\'\}`}',
    r'className="bestsellers-showcase" data-mode={activeBook ? "detail" : "gallery"}',
    jsx
)

# Replace data-hovered with className="selected"
jsx = re.sub(
    r'data-hovered=\{activeBook === book\.id\}',
    r'className={`book-card ${activeBook === book.id ? "selected" : ""}`}',
    jsx
)

# Remove the duplicate className="book-card" that was in the map
jsx = re.sub(
    r'className="book-card"\s*style=\{book\.style\}',
    r'style={book.style}',
    jsx
)

with open('d:/My Portfolio/My_portfoilio/src/components/BestsellersBookShowcase.jsx', 'w', encoding='utf-8') as f:
    f.write(jsx)

print("Updated JSX")
