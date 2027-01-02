# The picture for LinkedIn: how to draw it, and its template

A PNG, 1080 by 1350, from the drawing below (SVG), with their words in the {{brackets}}. Turn it into a PNG with what you have, like sharp in node.

- Draw only the parts that the skill has. Each part stands in its own <g>: leave out the whole <g> of a part that isn't there. Without scripts, spread the rest evenly: references gets the line M558 707H618, its dot at 558 707 and y 715 and 757; checks gets M558 873H618, its dot at 558 873 and y 881 and 923.
- Not in English? Then translate everything on it except the five names of the parts. Leave the name empty.
- The two orange lines are one sentence, up to 30 letters in each, the grey lines up to 26 (Chinese, Japanese or Korean: 16 and 12).
- A font is missing or doesn't have their letters, as with Chinese? Put one that has them first, and make the letters smaller until they fit. The names of the parts keep their own font.
- Look at the picture before you show it: nothing cut off, every letter there. You can't make pictures? Write the card as text.

```svg
<svg xmlns="http://www.w3.org/2000/svg" width="1080" height="1350" viewBox="0 0 1080 1350" font-family="Inter,Helvetica,Arial,'Liberation Sans',sans-serif">
<rect width="1080" height="1350" fill="#F6F4EF"/>
<text x="68" y="168" font-size="112" font-weight="700" letter-spacing="-4" fill="#14130F">My first AI skill</text>
<text x="74" y="258" font-size="52" font-weight="700" letter-spacing="-1" fill="#F0431E">{{WHAT 1}}</text>
<text x="74" y="324" font-size="52" font-weight="700" letter-spacing="-1" fill="#F0431E">{{WHAT 2}}</text>
<circle cx="330" cy="790" r="243" fill="#fff" stroke="#14130F" stroke-width="26"/>
<circle cx="330" cy="790" r="213" fill="none" stroke="#14130F" stroke-width="13" stroke-dasharray="2.6 15.987"/>
<g transform="rotate(32 330 790)"><path d="M330 644L366 790H294Z" fill="#F0431E"/><path d="M330 936L366 790H294Z" fill="#14130F"/></g>
<circle cx="330" cy="790" r="17" fill="#F6F4EF" stroke="#14130F" stroke-width="8"/>
<g font-size="28" fill="#6B675E">
<g><path d="M448 578L486 540H618" fill="none" stroke="#14130F" stroke-width="2.6"/><circle cx="448" cy="578" r="7" fill="#F6F4EF"/><text x="636" y="548" font-family="'Courier New','Liberation Mono','DejaVu Sans Mono',monospace" font-size="40" font-weight="700" letter-spacing="-1" fill="#14130F">SKILL.md</text><text x="636" y="590">{{MY STEPS}}</text></g>
<g><path d="M538 665H618" fill="none" stroke="#14130F" stroke-width="2.6"/><circle cx="538" cy="665" r="7" fill="#F6F4EF"/><text x="636" y="673" font-family="'Courier New','Liberation Mono','DejaVu Sans Mono',monospace" font-size="40" font-weight="700" letter-spacing="-1" fill="#14130F">references</text><text x="636" y="715">{{MY MAIN RULE}}</text></g>
<g><path d="M573 790H618" fill="none" stroke="#14130F" stroke-width="2.6"/><circle cx="573" cy="790" r="7" fill="#F6F4EF"/><text x="636" y="798" font-family="'Courier New','Liberation Mono','DejaVu Sans Mono',monospace" font-size="40" font-weight="700" letter-spacing="-1" fill="#14130F">scripts</text><text x="636" y="840">{{WHAT IT COUNTS}}</text></g>
<g><path d="M538 915H618" fill="none" stroke="#14130F" stroke-width="2.6"/><circle cx="538" cy="915" r="7" fill="#F6F4EF"/><text x="636" y="923" font-family="'Courier New','Liberation Mono','DejaVu Sans Mono',monospace" font-size="40" font-weight="700" letter-spacing="-1" fill="#14130F">checks</text><text x="636" y="965">{{WHAT IT STOPS}}</text></g>
<g><path d="M448 1002L486 1040H618" fill="none" stroke="#14130F" stroke-width="2.6"/><circle cx="448" cy="1002" r="7" fill="#F6F4EF"/><text x="636" y="1048" font-family="'Courier New','Liberation Mono','DejaVu Sans Mono',monospace" font-size="40" font-weight="700" letter-spacing="-1" fill="#14130F">assets</text><text x="636" y="1090">{{WHAT COMES OUT}}</text></g>
</g>
<path d="M74 1246H1006" stroke="#14130F" stroke-width="2"/>
<text x="74" y="1300" font-size="32" font-weight="700" fill="#14130F">{{NAME, or leave empty}}</text>
<text x="1006" y="1300" font-size="32" text-anchor="end" fill="#14130F">Build yours, link in the post</text>
</svg>
```
