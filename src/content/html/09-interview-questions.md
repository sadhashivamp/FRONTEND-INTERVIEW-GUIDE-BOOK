## Top HTML Interview Questions
The most asked HTML questions in frontend interviews, with short and clear answers. Say the answer out loud first, then tap Show answer.
---
### 🎯 Interview Questions
- What is HTML? → HTML (HyperText Markup Language) is the standard markup language used to create the structure and content of web pages using elements (tags).
- What is <!DOCTYPE html>? → It tells the browser that the document is HTML5, so the browser renders the page in standards mode instead of quirks mode.
- What is semantic HTML? Why is it important? ⭐ → Semantic HTML uses tags that describe their meaning (header, nav, main, article, footer). It improves accessibility for screen readers, SEO, and code readability.
- Difference between block and inline elements? ⭐ → Block elements start on a new line and take full width (div, p, h1). Inline elements stay in the same line and take only needed width (span, a, strong). inline-block stays inline but allows width/height.
- Difference between div and span? → div is a block-level generic container. span is an inline generic container. Both have no meaning (non-semantic).
- Difference between script, script async and script defer? ⭐ → Normal script blocks HTML parsing while it downloads and runs. async downloads in parallel and runs as soon as it is ready (order not guaranteed). defer downloads in parallel and runs after HTML parsing is finished, in order. defer is best for most app scripts.
- What are data-* attributes? → Custom attributes used to store extra data on HTML elements. JavaScript reads them using element.dataset.
- Difference between id and class? → id must be unique in the page and is used for one element. class can be reused on many elements.
- What is the alt attribute? Why is it important? → alt gives alternative text for an image. Screen readers read it, it shows if the image fails to load, and it helps SEO.
- Difference between localStorage, sessionStorage and cookies? ⭐ → localStorage keeps data with no expiry, sessionStorage keeps data only for the tab session, and cookies are small, can expire, and are sent to the server with every request.
- What is the purpose of the meta viewport tag? → It makes the page responsive on mobile by setting the page width to the device width and the initial zoom level.
- What is ARIA? → ARIA (Accessible Rich Internet Applications) attributes add extra accessibility information (role, aria-label, aria-expanded) when native HTML is not enough. First rule: use native semantic HTML before ARIA.
- Difference between button type submit, button and reset? → submit (default inside a form) submits the form, button does nothing by default, and reset resets form fields.
- What is the difference between  and ,  and ? → b and i only change the look. strong (important) and em (emphasis) add meaning, which screen readers and search engines understand.
- What are void (self-closing) elements? → Elements with no content and no closing tag, like img, input, br, hr, meta, link.
- How does the browser render a page? (Critical Rendering Path) ⭐ → HTML → DOM, CSS → CSSOM, DOM + CSSOM → Render Tree → Layout (sizes/positions) → Paint → Composite.
- What is the difference between HTML and HTML5? → HTML5 added semantic tags, native audio/video, canvas, new input types (email, date), form validation, localStorage and other Web APIs.
- What is the use of the label tag? → label connects text to a form input (using for and id). Clicking the label focuses the input, and screen readers read the label for the input.
### ✍️ Practice Task
- Answer all 18 questions out loud without looking.
- Build a semantic blog page layout using only semantic tags.
