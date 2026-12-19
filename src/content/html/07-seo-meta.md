## SEO & Meta Tags
SEO (Search Engine Optimization) means making pages easy for search engines to understand and rank. Meta tags in the head give information about the page to browsers, search engines and social media.
---
### 🔹 SEO
> SEO is the practice of improving a website so it ranks higher in search results. For frontend developers this means correct HTML structure, meta tags, fast loading and good accessibility.
---
### 🔹 Meta Tags ⭐
> Meta tags are elements inside the head that provide metadata (data about the page), like the character set, description, viewport and social sharing info. They are not visible on the page.
```html
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>PPS Store | Buy Shoes Online</title>
  <meta name="description" content="Shop the latest shoes at the best prices." />
  <meta name="robots" content="index, follow" />
  <link rel="canonical" href="https://ppsstore.com/shoes" />
</head>
```
---
### 🔹 Important Tags for SEO
- title → shown as the blue link in search results (keep around 50–60 characters)
- meta description → short summary shown under the title (around 150–160 characters)
- canonical → tells search engines the main URL when the same content exists on many URLs
- robots → index / noindex, follow / nofollow
- h1 → one main heading per page, then h2, h3 in order
- alt text on images
---
### 🔹 Open Graph & Twitter Cards
> Open Graph (og:) tags control how a link looks when shared on WhatsApp, LinkedIn or Facebook (title, image, description). Twitter cards do the same for X/Twitter.
```html
<meta property="og:title" content="PPS Store" />
<meta property="og:description" content="Best shoes online" />
<meta property="og:image" content="https://ppsstore.com/og.png" />
<meta property="og:url" content="https://ppsstore.com" />
<meta name="twitter:card" content="summary_large_image" />
```
---
### 🔹 Structured Data (JSON-LD)
> Structured data describes page content (product, review, article) in a standard format so search engines can show rich results like ratings and prices.
```html
<script type="application/ld+json">
{ "@context": "https://schema.org", "@type": "Product", "name": "Running Shoes" }
</script>
```
---
### 🔹 robots.txt & sitemap.xml
> robots.txt tells crawlers which pages they may or may not crawl. sitemap.xml lists all important URLs so search engines can find them.
---
### 🔹 SEO in React (SPA problem) ⭐
> A normal React app (CSR) sends an almost empty HTML page and builds content with JavaScript, which is weaker for SEO and social previews. Solutions: Server-Side Rendering or Static Generation with Next.js, and setting meta tags per page (Next.js Metadata API or react-helmet).
---
### 🔹 Core Web Vitals (Performance = SEO)
> Google uses Core Web Vitals as a ranking signal.
- LCP (Largest Contentful Paint) → loading speed, aim under 2.5s
- INP (Interaction to Next Paint) → responsiveness, aim under 200ms
- CLS (Cumulative Layout Shift) → visual stability, aim under 0.1
---
### 🎯 Interview Questions
- What are meta tags? Name important ones. → Tags in head that describe the page: charset, viewport, description, robots, plus Open Graph tags for sharing.
- What is a canonical URL? → A link rel="canonical" that tells search engines which URL is the main one when the same content is reachable from several URLs, avoiding duplicate content.
- What are Open Graph tags? → og: meta tags that control the title, description and image shown when a link is shared on social apps.
- Why is a client-side React app weak for SEO? How does Next.js help? → The first HTML is nearly empty until JavaScript runs, so crawlers and link previews may see little. Next.js renders HTML on the server or at build time and sets meta tags per page.
- What are Core Web Vitals? → Google's user-experience metrics: LCP (loading), INP (responsiveness) and CLS (visual stability).
- What is the role of robots.txt and sitemap.xml? → robots.txt says what crawlers may crawl; sitemap.xml lists the URLs you want indexed.
### ✍️ Practice Task
- Add title, description and Open Graph tags to your portfolio site.
- Run Lighthouse in Chrome DevTools and note your SEO and performance scores.
