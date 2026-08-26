import re

with open('d:/My Portfolio/My_portfoilio/src/components/ShelfLogic.js', 'r', encoding='utf-8') as f:
    content = f.read()

pattern = r'if \(repos && repos\.length > 0\) \{[\s\S]*?if \(repos\.length < BOOKS\.length\) \{\s*BOOKS\.length = repos\.length;\s*\}\s*\}'
replacement = """
  if (repos && repos.length > 0) {
    const originalBooks = JSON.parse(JSON.stringify(BOOKS));
    BOOKS.length = 0; // Clear the array
    
    repos.forEach((repo, i) => {
      const bookTemplate = originalBooks[i % originalBooks.length];
      const newBook = {
        ...bookTemplate,
        id: repo.name,
        title: repo.name,
        deck: repo.description || bookTemplate.deck,
        note: (repo.topics && repo.topics.length > 0) ? repo.topics.join(", ") : bookTemplate.note,
        discipline: repo.language || bookTemplate.discipline
      };
      BOOKS.push(newBook);
    });
  }
"""

new_content = re.sub(pattern, replacement, content)

with open('d:/My Portfolio/My_portfoilio/src/components/ShelfLogic.js', 'w', encoding='utf-8') as f:
    f.write(new_content)
