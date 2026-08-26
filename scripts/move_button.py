import re

with open('d:/My Portfolio/My_portfoilio/src/components/ShelfLandingPage.jsx', 'r', encoding='utf-8') as f:
    jsx = f.read()

# Find the button
button_pattern = r'<button className="close-button" id="close-detail"[\s\S]*?</button>'
match = re.search(button_pattern, jsx)

if match:
    button_html = match.group(0)
    # Remove from current location
    jsx = jsx.replace(button_html, '')
    # Put it after </aside>
    jsx = jsx.replace('</aside>', f'</aside>\n      {button_html}')
    
    with open('d:/My Portfolio/My_portfoilio/src/components/ShelfLandingPage.jsx', 'w', encoding='utf-8') as f:
        f.write(jsx)
    print("Moved button outside aside")
else:
    print("Button not found")
