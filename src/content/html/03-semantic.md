## Semantic HTML ⭐
Semantic HTML means choosing tags that describe the meaning of the content, not just how it looks. It makes pages easier to understand for browsers, search engines, screen readers and other developers.
---
### 🔹 Semantic HTML
> Semantic HTML is the use of HTML elements that clearly describe their purpose and content, like header, nav, main, article and footer, instead of using generic div and span for everything.
---
### 🔹 Why It Matters
- Accessibility → screen readers can jump between landmarks (nav, main)
- SEO → search engines understand the page structure better
- Readability → code is easier to read and maintain
- Default behavior → elements like button and a come with keyboard support
---
### 🔹 Page Layout Elements
> These elements define the main areas (landmarks) of a page.
```html
<header>
  <nav>
    <a href="/">Home</a>
    <a href="/products">Products</a>
  </nav>
</header>

<main>
  <section>
    <h2>New Arrivals</h2>
    <article>
      <h3>Running Shoes</h3>
      <p>Lightweight shoes for daily runs.</p>
    </article>
  </section>
  <aside>Related offers</aside>
</main>

<footer>© 2026 PPS Store</footer>
```
---
### 🔹 Meaning of Each Tag
- header → intro area of the page or a section (logo, title, nav)
- nav → main navigation links
- main → the unique main content (only one per page)
- section → a themed group of content, usually with a heading
- article → independent, reusable content (blog post, product card, comment)
- aside → side content related to the main content (sidebar, ads)
- footer → footer of the page or a section
- figure / figcaption → image or chart with a caption
- time → date/time in machine-readable form
- mark → highlighted text
---
### 🔹 section vs article vs div ⭐
> article is for content that makes sense on its own (could be shared or reused). section is for a thematic group of content with a heading. div has no meaning and is used only for styling or layout when no semantic element fits.
---
### 🔹 Headings Hierarchy
> Use one h1 per page for the main title, then h2, h3 in order without skipping levels. Headings create the outline of the page for SEO and screen readers. Don't choose headings by font size (use CSS for size).
---
### 🔹 Text-Level Semantics
> strong means important text, em means stressed emphasis. b and i only change the style without meaning.
```html
<p><strong>Warning:</strong> Payment is <em>not</em> refundable.</p>
```
---
### 🔹 Non-Semantic vs Semantic Example
```html
<!-- ❌ Non-semantic -->
<div class="header"><div class="nav">...</div></div>

<!-- ✅ Semantic -->
<header><nav>...</nav></header>
```
---
### 🎯 Interview Questions
- What is semantic HTML? Why is it important? → Using tags that describe meaning (header, nav, main, article). It helps accessibility, SEO, readability and gives built-in behavior.
- Difference between section, article and div? → article is self-contained and reusable; section groups related content under a heading; div has no meaning and is only for layout or styling.
- How many main and h1 elements should a page have? → One visible main, and one h1 as the page's main title is the recommended practice.
- Difference between strong and b, em and i? → strong and em carry meaning (importance, emphasis) that screen readers can convey; b and i are only visual.
- How does semantic HTML help SEO and accessibility? → Search engines read the structure and headings to understand content; screen readers use landmarks and headings to navigate.
### ✍️ Practice Task
- Rebuild a product listing page using only semantic tags.
- Check your page outline with a headings browser extension.
