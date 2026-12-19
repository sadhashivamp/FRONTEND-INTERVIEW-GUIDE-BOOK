## Optimization & SEO in Next.js
Next.js comes with built-in components and APIs that make pages fast and search-engine friendly with very little work.
---
### 🔹 next/image ⭐
> The Image component from next/image automatically optimizes images: it resizes them for each device, serves modern formats (WebP/AVIF), lazy loads by default, and reserves space using width and height to prevent layout shift (CLS).
```jsx
import Image from "next/image";

<Image src="/hero.jpg" alt="Sale banner" width={1200} height={600} priority />
<Image src={product.image} alt={product.title} fill sizes="(max-width: 768px) 100vw, 33vw" />
```
- priority → preload the main above-the-fold image (improves LCP)
- Remote images need their hosts in next.config.js (images.remotePatterns)
---
### 🔹 next/font
> next/font loads Google or local fonts at build time and self-hosts them, removing extra network requests and preventing layout shift.
```jsx
import { Inter } from "next/font/google";
const inter = Inter({ subsets: ["latin"] });

<body className={inter.className}>{children}</body>
```
---
### 🔹 next/script
> Script controls when third-party scripts load: beforeInteractive, afterInteractive (default) or lazyOnload.
```jsx
import Script from "next/script";
<Script src="https://www.googletagmanager.com/gtag/js" strategy="lazyOnload" />
```
---
### 🔹 next/link Prefetching
> Link prefetches the code (and data) of routes visible in the viewport in production, so navigation feels instant.
---
### 🔹 Metadata API (SEO) ⭐
> In the App Router, SEO tags are set by exporting a metadata object or a generateMetadata function from a layout or page. Next.js adds the title, description, Open Graph and other tags to the head.
```js
// app/layout.js
export const metadata = {
  title: { default: "PPS Store", template: "%s | PPS Store" },
  description: "Buy shoes online",
  openGraph: { images: ["/og.png"] },
};

// app/products/[id]/page.js
export async function generateMetadata({ params }) {
  const { id } = await params;
  const product = await getProduct(id);
  return { title: product.title, description: product.description };
}
```
---
### 🔹 sitemap & robots
> app/sitemap.js and app/robots.js generate sitemap.xml and robots.txt automatically.
---
### 🔹 Code Splitting & Dynamic Imports
> Next.js splits code per route automatically. next/dynamic lazy loads heavy components, optionally only on the client.
```jsx
import dynamic from "next/dynamic";
const Chart = dynamic(() => import("../components/Chart"), { ssr: false, loading: () => <p>Loading...</p> });
```
---
### 🔹 Other Performance Tips
- Keep components as Server Components when possible (less JS)
- Push "use client" down to small leaf components
- Use streaming with loading.js and Suspense
- Cache data with fetch revalidate options
- Analyze bundle with @next/bundle-analyzer
- Measure Core Web Vitals (LCP, INP, CLS) with Lighthouse / Vercel Analytics
---
### 🎯 Interview Questions
- How does next/image improve performance? → It resizes images per device, serves WebP/AVIF, lazy loads by default and reserves space to avoid layout shift.
- What does the priority prop do? → Preloads the image and disables lazy loading; use it for the main above-the-fold (LCP) image.
- How does next/font prevent layout shift? → It self-hosts fonts at build time and uses size-adjusted fallbacks, so text doesn't jump when the font loads, with no extra network request.
- How do you add SEO metadata in the App Router? → Export a metadata object or an async generateMetadata function from the layout or page.
- How do you load a component only on the client? → next/dynamic with { ssr: false } (inside a Client Component), or render it after mount.
- How would you improve LCP in a Next.js page? → Use next/image with priority for the hero, keep the page server-rendered or static, reduce client JS, self-host fonts, and stream slow parts.
### ✍️ Practice Task
- Add metadata and generateMetadata to a product page.
- Replace img tags with next/image and compare Lighthouse scores.
