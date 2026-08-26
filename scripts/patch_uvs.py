import re

with open('d:/My Portfolio/My_portfoilio/src/components/ShelfLogic.js', 'r', encoding='utf-8') as f:
    code = f.read()

pattern = r'const backPageGeometry = new THREE\.PlaneGeometry\(\s*1,\s*1,\s*FLEXIBLE_PAGE_SEGMENTS,\s*FLEXIBLE_PAGE_VERTICAL_SEGMENTS\s*\);'

replacement = """const backPageGeometry = new THREE.PlaneGeometry(
          1,
          1,
          FLEXIBLE_PAGE_SEGMENTS,
          FLEXIBLE_PAGE_VERTICAL_SEGMENTS
        );
        const uvs = backPageGeometry.attributes.uv.array;
        for (let i = 0; i < uvs.length; i += 2) {
          uvs[i] = 1.0 - uvs[i];
        }"""

code = re.sub(pattern, replacement, code)

with open('d:/My Portfolio/My_portfoilio/src/components/ShelfLogic.js', 'w', encoding='utf-8') as f:
    f.write(code)
