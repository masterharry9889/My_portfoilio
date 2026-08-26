import re

with open('d:/My Portfolio/My_portfoilio/src/components/ShelfLogic.js', 'r', encoding='utf-8') as f:
    content = f.read()

pattern = r'initialize\(\)\.catch\(\(err\) => \{[\s\S]*?\}\);'
replacement = """
  initialize().catch((err) => {
    console.error(err);
    const errDiv = document.createElement('div');
    errDiv.style = "position:fixed;top:0;left:0;z-index:9999;background:red;color:white;padding:20px;";
    errDiv.innerHTML = 'Error initializing Three.js: ' + err.message + '<br/><pre>' + err.stack + '</pre>';
    document.body.appendChild(errDiv);
  });
"""

new_content = re.sub(pattern, replacement, content)

with open('d:/My Portfolio/My_portfoilio/src/components/ShelfLogic.js', 'w', encoding='utf-8') as f:
    f.write(new_content)
