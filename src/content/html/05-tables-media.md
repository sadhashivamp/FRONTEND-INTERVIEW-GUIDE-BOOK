## Tables & Media
Tables show data in rows and columns. Media elements (img, picture, video, audio, iframe) add images, video, sound and embedded content to a page.
---
### 🔹 Table
> An HTML table displays tabular data in rows (tr) and cells (th for headers, td for data). thead, tbody and tfoot group the rows and help accessibility. Tables should be used for data, not for page layout.
```html
<table>
  <caption>Order Summary</caption>
  <thead>
    <tr><th scope="col">Item</th><th scope="col">Price</th></tr>
  </thead>
  <tbody>
    <tr><td>Shoes</td><td>999</td></tr>
    <tr><td>Socks</td><td>199</td></tr>
  </tbody>
  <tfoot>
    <tr><td>Total</td><td>1198</td></tr>
  </tfoot>
</table>
```
---
### 🔹 colspan & rowspan
> colspan makes a cell span multiple columns. rowspan makes a cell span multiple rows.
```html
<td colspan="2">Merged across 2 columns</td>
```
---
### 🔹 img
> img embeds an image. Always add alt, and set width and height to avoid layout shift (CLS).
```html
<img src="shoe.webp" alt="Running shoe" width="400" height="300" loading="lazy" />
```
---
### 🔹 Responsive Images (srcset & sizes) ⭐
> srcset gives the browser multiple image sizes, and sizes tells it how wide the image will be shown. The browser then downloads the best size for the device, saving data on mobile.
```html
<img
  src="shoe-800.jpg"
  srcset="shoe-400.jpg 400w, shoe-800.jpg 800w, shoe-1200.jpg 1200w"
  sizes="(max-width: 600px) 100vw, 50vw"
  alt="Running shoe"
/>
```
---
### 🔹 picture Element
> picture lets us give different image sources for different conditions, like modern formats (WebP/AVIF) with a fallback, or different crops for mobile and desktop.
```html
<picture>
  <source srcset="hero.avif" type="image/avif" />
  <source srcset="hero.webp" type="image/webp" />
  <img src="hero.jpg" alt="Sale banner" />
</picture>
```
---
### 🔹 video & audio
> video and audio embed media natively. controls shows play buttons. Autoplay videos usually need muted to work in browsers.
```html
<video src="promo.mp4" controls muted autoplay loop playsinline poster="thumb.jpg"></video>
<audio src="song.mp3" controls></audio>
```
---
### 🔹 iframe
> An iframe embeds another web page inside the current page (YouTube video, maps). Use title for accessibility and sandbox for security.
```html
<iframe src="https://www.youtube.com/embed/xyz" title="Product demo" loading="lazy"></iframe>
```
---
### 🔹 figure & figcaption
> figure groups self-contained content like an image or chart with its caption.
```html
<figure>
  <img src="chart.png" alt="Sales chart for 2026" />
  <figcaption>Sales growth in 2026</figcaption>
</figure>
```
---
### 🎯 Interview Questions
- What are thead, tbody and tfoot used for? → They group header, body and footer rows, which helps screen readers, styling and printing (headers can repeat on each page).
- Should tables be used for layout? Why not? → No. They are for data; layout tables confuse screen readers and are hard to make responsive. Use flex or grid.
- What are srcset and sizes? → srcset lists image files with their widths; sizes tells the browser how wide the image will be shown, so it downloads the best file.
- Difference between img srcset and picture? → srcset lets the browser choose among sizes of the same image; picture lets you control the source by format or media query (art direction).
- Why set width and height on images? → The browser reserves space before the image loads, preventing layout shift (CLS).
- What is an iframe? What are its security risks? → It embeds another page. Risks are clickjacking and untrusted scripts; use sandbox, and sites protect themselves with X-Frame-Options or CSP frame-ancestors.
### ✍️ Practice Task
- Build an order summary table with thead, tbody and tfoot.
- Add a responsive hero image using picture with WebP and JPG fallback.
