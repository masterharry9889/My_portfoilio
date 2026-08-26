import re

with open('d:/My Portfolio/My_portfoilio/src/components/ShelfLogic.js', 'r', encoding='utf-8') as f:
    js = f.read()

js = js.replace('detailPanel.inert = false;', 'detailPanel.inert = false; closeButton.inert = false; closeButton.setAttribute("aria-hidden", "false");')
js = js.replace('detailPanel.inert = true;', 'detailPanel.inert = true; closeButton.inert = true; closeButton.setAttribute("aria-hidden", "true");')

with open('d:/My Portfolio/My_portfoilio/src/components/ShelfLogic.js', 'w', encoding='utf-8') as f:
    f.write(js)
