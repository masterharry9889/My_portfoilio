import re

with open(r'd:\My Portfolio\My_portfoilio\src\components\ShowcaseBody.html', 'r', encoding='utf-8') as f:
    html = f.read()

# 1. Convert class to className
html = html.replace('class=', 'className=')

# 2. Self-close void elements
html = re.sub(r'<(br|img|source|hr)([^>]*)>', r'<\1\2 />', html)
# Fix double closing if it was already closed
html = html.replace(' / />', ' />').replace('//>', '/>')

# 3. CamelCase standard attributes
html = html.replace('playsinline', 'playsInline')
html = html.replace('autoplay', 'autoPlay')
html = html.replace('tabindex', 'tabIndex')
html = html.replace('for=', 'htmlFor=')
html = html.replace('stroke-width=', 'strokeWidth=')
html = html.replace('stroke-linecap=', 'strokeLinecap=')
html = html.replace('stroke-linejoin=', 'strokeLinejoin=')
html = html.replace('clip-path=', 'clipPath=')
html = html.replace('fill-rule=', 'fillRule=')

# 4. Convert style="..." to style={{...}}
def style_replacer(match):
    style_str = match.group(1)
    # Split by semicolon, but be careful with base64 strings which have semicolons!
    # Wait, base64 data URLs have semicolons: data:image/jpeg;base64,...
    # A better way is to extract property and value. 
    # Properties are CSS vars like --cover-color, --cover, --blossom-x
    # Since we know the exact formats, we can just use a regex for 'prop: value'
    # Actually, we can just split by '; ' or ';\n'
    declarations = []
    # Find all 'prop: value' pairs. value might contain semicolons if it's a url.
    # So we match the property name (chars, hyphens), colon, and then everything until the next property or end of string.
    # To do this safely:
    parts = re.split(r'(--[a-zA-Z0-9-]+):', style_str)
    if len(parts) == 1:
        return f'style={{{parts[0]}}}' # Should not happen
    
    obj_parts = []
    # parts[0] is empty or whitespace
    for i in range(1, len(parts), 2):
        prop = parts[i].strip()
        val = parts[i+1].strip()
        if val.endswith(';'):
            val = val[:-1].strip()
        # escape quotes inside the value
        val = val.replace('\"', '\\"')
        val = val.replace('\n', ' ')
        obj_parts.append(f'"{prop}": "{val}"')
    
    return 'style={{' + ', '.join(obj_parts) + '}}'

html = re.sub(r'style="([^"]*)"', style_replacer, html)

# Now html contains the valid JSX for the body.
# We need to wrap it in our React component.
# First, extract the vanilla JS logic to put in useEffect.
# It seems the JS is at the end of the original file, but ShowcaseBody.html is JUST the body?
# Let's check if ShowcaseBody.html contains the <script> tags.

with open('ShowcaseBody_jsx.txt', 'w', encoding='utf-8') as f:
    f.write(html)
print("Converted to ShowcaseBody_jsx.txt")
