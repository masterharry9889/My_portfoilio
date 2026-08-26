
import os

path = "d:/My Portfolio/My_portfoilio/public/landing-pages/bestsellers-book-showcase.html"
with open(path, "r", encoding="utf-8") as f:
    html = f.read()

old_logic = """        if (toastTarget) {
          event.preventDefault();
          if (toastTarget.classList.contains("ticket-button")) {
            window.parent.postMessage({ type: "GO_BACK" }, "*");
          } else {"""

new_logic = """        if (toastTarget) {
          event.preventDefault();
          if (toastTarget.classList.contains("ticket-button")) {
            console.log("Button clicked! Sending GO_BACK to parent.");
            window.parent.postMessage({ type: "GO_BACK" }, "*");
          } else {"""

if old_logic in html:
    html = html.replace(old_logic, new_logic)
    with open(path, "w", encoding="utf-8") as f:
        f.write(html)
    print("Updated successfully!")
else:
    print("Logic not found!")

