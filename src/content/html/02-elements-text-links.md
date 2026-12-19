## Elements, Text & Links
HTML elements are the building blocks of every page. This page covers how elements work, block vs inline, text tags, lists, links and images.
---
### 🔹 Element vs Tag vs Attribute
> A tag is the markup like <p> and </p>. An element is the complete thing: opening tag + content + closing tag. An attribute gives extra information to an element inside the opening tag, like href, class or id.
```html
<a href="/cart" class="link">Go to cart</a>
<!-- element = whole line, tags = <a> and </a>, attributes = href, class -->
```
---
### 🔹 Void (Self-Closing) Elements
> Void elements have no content and no closing tag: img, input, br, hr, meta, link, source.
---
### 🔹 Block vs Inline Elements ⭐
> Block elements start on a new line and take the full available width (div, p, h1–h6, ul, section). Inline elements stay in the same line and take only the width of their content (span, a, strong, em, img). Inline elements ignore top/bottom margin and width/height (except replaced elements like img).
| | Block | Inline | Inline-block (CSS) |
| New line | ✅ | ❌ | ❌ |
| Width/height | ✅ | ❌ | ✅ |
| Examples | div, p, h1 | span, a | button |
---
### 🔹 Text Elements
```html
<h1>Main title</h1> ... <h6>Smallest heading</h6>
<p>Paragraph</p>
<strong>Important</strong> <em>Emphasis</em>

  <!-- line break -->
<hr />  <!-- thematic break -->
<blockquote>Long quote</blockquote>
<code>inline code</code> <pre>preformatted text</pre>
```
---
### 🔹 Lists
> ul is an unordered (bulleted) list, ol is an ordered (numbered) list, and dl is a description list of terms and definitions.
```html
<ul><li>Shoes</li><li>Socks</li></ul>
<ol><li>Add to cart</li><li>Checkout</li></ol>
<dl><dt>HTML</dt><dd>Markup language</dd></dl>
```
---
### 🔹 Links (a tag) ⭐
> The anchor tag creates hyperlinks to other pages, sections, email or phone. href sets the destination.
```html
<a href="/products">Products</a>               <!-- relative -->
<a href="https://google.com">Google</a>        <!-- absolute -->
<a href="#reviews">Jump to reviews</a>         <!-- same page -->
<a href="mailto:help@pps.com">Email us</a>
<a href="tel:+919999999999">Call us</a>
<a href="/invoice.pdf" download>Download invoice</a>
<a href="https://site.com" target="_blank" rel="noopener noreferrer">Open in new tab</a>
```
- target="_blank" opens a new tab; add rel="noopener noreferrer" for security (prevents the new page from controlling yours through window.opener).
---
### 🔹 Images
```html
<img src="/shoe.jpg" alt="Red running shoe" width="400" height="300" loading="lazy" />
```
- alt describes the image for screen readers and shows if the image fails; use alt="" for decorative images.
- width and height reserve space and prevent layout shift.
---
### 🔹 Link vs Button
> Use a for navigation (going to another URL). Use button for actions (submit, open modal, add to cart).
---
### 🔹 id vs class
> id is unique (one element per page) and can be used as a link target (#id). class can be shared by many elements and is mainly used for styling.
---
### 🔹 Global Attributes
- id, class, style, title, hidden, tabindex, lang, dir, data-*
---
### 🔹 Entities
> HTML entities show reserved or special characters that would otherwise be read as markup.
```html
&lt;  &gt;  &amp;  &nbsp;  &copy;   <!-- <  >  &  (non-breaking space)  © -->
```
---
### 🎯 Interview Questions
- Difference between element, tag and attribute? → A tag is the markup (<p>), an element is opening tag + content + closing tag, and an attribute adds information inside the opening tag (href, class).
- Difference between block and inline elements? ⭐ → Block elements start on a new line and take full width; inline elements flow in the line, take content width and ignore width/height and vertical margins.
- Difference between id and class? → id is unique on the page and can be a link target; class can be reused on many elements.
- Why add rel="noopener noreferrer" with target="_blank"? → So the opened page can't access window.opener and redirect your page (tabnabbing), and no referrer is sent.
- When should you use a link vs a button? → A link navigates to a URL; a button performs an action on the page.
- What are void elements? → Elements with no content and no closing tag, like img, input, br, hr, meta and link.
### ✍️ Practice Task
- Make a page with a heading, paragraph, ordered and unordered lists, and links of every type.
- Inspect block vs inline elements in DevTools.
