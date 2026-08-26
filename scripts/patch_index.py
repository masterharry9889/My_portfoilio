import re

with open('d:/My Portfolio/My_portfoilio/src/components/ShelfLogic.js', 'r', encoding='utf-8') as f:
    code = f.read()

code = code.replace('function makeCoverTexture(book) {', 'function makeCoverTexture(book, index) {')
code = code.replace('const [sourceX, sourceY, sourceWidth, sourceHeight] = COVER_CROPS[BOOKS.indexOf(book) % COVER_CROPS.length];', 'const [sourceX, sourceY, sourceWidth, sourceHeight] = COVER_CROPS[index % COVER_CROPS.length];')

code = code.replace('function makeFoilTexture(book) {', 'function makeFoilTexture(book, index) {')
code = code.replace('const index = BOOKS.indexOf(book) + 1;', 'const volumeIndex = index + 1;')
code = code.replace('Volume ${index}', 'Volume ${volumeIndex}')
code = code.replace('`Volume ${index}`', '`Volume ${volumeIndex}`')

code = code.replace('makeCoverTexture(book)', 'makeCoverTexture(book, index)')
code = code.replace('makeFoilTexture(book)', 'makeFoilTexture(book, index)')

with open('d:/My Portfolio/My_portfoilio/src/components/ShelfLogic.js', 'w', encoding='utf-8') as f:
    f.write(code)
