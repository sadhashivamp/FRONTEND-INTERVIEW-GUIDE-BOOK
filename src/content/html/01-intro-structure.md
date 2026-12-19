## HTML Introduction & Document Structure
HTML gives structure to every web page. CSS adds style and JavaScript adds behavior, but HTML is the base that holds all the content.
---
### 🔹 HTML ⭐
> HTML (HyperText Markup Language) is the standard markup language used to create the structure and content of web pages. It uses elements (tags) to tell the browser what each piece of content is, like a heading, paragraph, image or link.
- HyperText → text with links to other pages
- Markup → tags that mark the meaning of content
- HTML is not a programming language (no logic, loops or variables)
---
### 🔹 HTML, CSS & JavaScript
> HTML is the structure (skeleton), CSS is the presentation (style), and JavaScript is the behavior (interactivity).
---
### 🔹 Basic Document Structure
```html
<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>PPS Store</title>
    <link rel="stylesheet" href="styles.css" />
    <script defer src="app.js"></script>
  </head>
  <body>
    <h1>Welcome to PPS Store</h1>
  </body>
</html>
```
---
### 🔹 DOCTYPE
> <!DOCTYPE html> is a declaration at the top of the file that tells the browser the document uses HTML5. Without it, browsers may use quirks mode and render the page differently.
---
### 🔹 html, head & body
> html is the root element of the page; the lang attribute sets the language for screen readers and SEO. head contains information about the page (title, meta, CSS links, scripts) that is not shown directly. body contains all visible content.
---
### 🔹 meta charset & viewport
> meta charset="UTF-8" makes the browser show all characters correctly (Telugu, emojis, symbols). meta viewport makes the page responsive on mobile devices.
---
### 🔹 How the Browser Renders HTML ⭐
> The browser reads HTML and turns it into a page in steps called the Critical Rendering Path.
1. Parse HTML → build the DOM tree
1. Parse CSS → build the CSSOM tree
1. Combine DOM + CSSOM → Render Tree (only visible elements)
1. Layout → calculate size and position of each element
1. Paint → fill in pixels (colors, text, images)
1. Composite → combine layers and show on screen
- CSS is render-blocking, and normal scripts are parser-blocking.
---
### 🔹 HTML5
> HTML5 is the current version of HTML. It added semantic elements, native audio/video, canvas, new form input types, built-in validation and many Web APIs (localStorage, geolocation).
---
### 🔹 Comments
```html
<!-- This is an HTML comment -->
```
---
### 🎯 Interview Questions
- What is HTML? Is it a programming language? → The markup language that gives web pages their structure. It is not a programming language: it has no logic, loops or variables.
- What is the purpose of DOCTYPE? → It tells the browser to render the page in standards mode (HTML5) instead of quirks mode.
- What goes inside head vs body? → head holds page information (title, meta, CSS, scripts); body holds everything visible.
- Why add lang to the html tag? → Screen readers pick the right pronunciation, and search engines and translators know the page language.
- What is the meta viewport tag? → It sets the layout width to the device width so the page is responsive on mobile instead of a zoomed-out desktop view.
- Explain the Critical Rendering Path. → Parse HTML into the DOM, CSS into the CSSOM, combine them into the render tree, then layout, paint and composite.
### ✍️ Practice Task
- Write a full HTML5 boilerplate from memory.
- Open DevTools → Elements and explore the DOM tree of any website.
