const fs = require('fs');

let content = fs.readFileSync('d:/My Portfolio/My_portfoilio/src/components/ShelfLogic.js', 'utf8');

// The imports are the first 5 lines (plus some empty lines)
// Let's find where 'const BOOKS =' starts.
const booksIdx = content.indexOf('const BOOKS =');
const importsPart = content.slice(0, booksIdx);
let restOfContent = content.slice(booksIdx);

// Now find where 'export function initShelf' starts at the bottom
const initShelfIdx = restOfContent.lastIndexOf('export function initShelf(repos = []) {');
const middlePart = restOfContent.slice(0, initShelfIdx);

let bottomPart = restOfContent.slice(initShelfIdx);
// Extract the body of initShelf
bottomPart = bottomPart.replace('export function initShelf(repos = []) {', '');
// Remove the last '}' which closes initShelf
const lastBraceIdx = bottomPart.lastIndexOf('}');
bottomPart = bottomPart.slice(0, lastBraceIdx);

// Reconstruct
const newContent = `${importsPart}

export function initShelf(repos = []) {
${middlePart}
${bottomPart}
}
`;

fs.writeFileSync('d:/My Portfolio/My_portfoilio/src/components/ShelfLogic.js', newContent);
