import re

with open('d:/My Portfolio/My_portfoilio/src/components/ShelfLandingPage.css', 'r', encoding='utf-8') as f:
    css = f.read()

v2_close_button = r"\.close-button\s*\{\s*top:\s*7px;[\s\S]*?\}"
new_block = """.close-button {
      position: fixed;
      top: 130px;
      right: clamp(44px, calc(5vw + 10px), 88px);
      width: 42px;
      height: 42px;
      border: 1px solid color-mix(in srgb, var(--ink) 38%, transparent);
      border-radius: 50%;
      background: var(--paper);
      z-index: 100;
      display: grid;
      place-items: center;
    }"""

css = re.sub(v2_close_button, new_block, css)

with open('d:/My Portfolio/My_portfoilio/src/components/ShelfLandingPage.css', 'w', encoding='utf-8') as f:
    f.write(css)
