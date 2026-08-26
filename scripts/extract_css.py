import re

with open(r'C:\Users\anike\.gemini\antigravity\brain\33196e61-6dc2-4507-bc79-1dc95930f864\.system_generated\steps\590\content.md', 'r', encoding='utf-8') as f:
    content = f.read()

style_match = re.search(r'<style>([\s\S]*?)</style>', content)
if style_match:
    css = style_match.group(1)
    
    # Wrap CSS
    css = css.replace(':root {', '.bestsellers-showcase {')
    css = re.sub(r'html,\s*body\s*{[\s\S]*?}', '', css)
    css = re.sub(r'body\s*{[\s\S]*?}', '', css)
    
    # Replace global data-mode with localized data-mode
    css = css.replace('[data-mode="detail"]', '.bestsellers-showcase[data-mode="detail"]')
    css = css.replace('[data-mode="gallery"]', '.bestsellers-showcase[data-mode="gallery"]')
    
    # Add new specific styles
    css += """
    .bestsellers-showcase {
      position: relative;
      width: 100%;
      min-height: 100vh;
      color: var(--text);
      font-family: var(--serif);
    }
    
    .skill-bar-container {
      width: 100%;
      height: 6px;
      background: rgba(220, 200, 164, 0.2);
      border-radius: 4px;
      margin-top: 6px;
      overflow: hidden;
    }
    
    .skill-bar-fill {
      height: 100%;
      border-radius: 4px;
      transition: width 1s ease-out;
    }
    
    .bestsellers-showcase .stage {
       min-height: 80vh;
       border-radius: 24px;
       margin: 20px;
       box-shadow: 0 20px 40px rgba(0,0,0,0.4);
       background: var(--ink);
       position: relative;
       overflow: hidden;
    }
    
    /* Center the active book nicely */
    .bestsellers-showcase[data-mode="detail"] .book-card.selected {
       left: 20%;
       top: 45%;
       transform: translate3d(-50%, -50%, 0) scale(1.3) rotate(0deg) rotateY(0deg) !important;
    }
    """
    
    # Prefix the classes that we used in prefix_more_classes.py
    classes_to_prefix = ['detail-panel', 'detail-title', 'detail-scroll', 'detail-description', 'hero-word', 'open-badge', 'doc-section', 'doc-label', 'doc-steps', 'doc-step-copy', 'close-button']
    for cls in classes_to_prefix:
        css = css.replace(f'.{cls}', f'.bb-{cls}')
        
    with open('d:/My Portfolio/My_portfoilio/src/components/BestsellersBookShowcase.css', 'w', encoding='utf-8') as f:
        f.write(css)
    print("CSS successfully generated.")
else:
    print("No style block found.")
