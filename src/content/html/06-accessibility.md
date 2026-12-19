## Accessibility (a11y)
Accessibility means building websites that everyone can use, including people who use screen readers, only a keyboard, or have low vision or color blindness. It is also a legal requirement in many countries and helps SEO.
---
### 🔹 Accessibility (a11y) ⭐
> Web accessibility is the practice of designing and coding websites so that people with disabilities can perceive, understand, navigate and interact with them. a11y is short for accessibility (11 letters between a and y).
---
### 🔹 WCAG
> WCAG (Web Content Accessibility Guidelines) is the international standard for accessibility, based on 4 principles: Perceivable, Operable, Understandable and Robust (POUR). Most companies target level AA.
---
### 🔹 Use Semantic HTML First ⭐
> Native elements like button, a, nav, main, label and input already have keyboard support and screen reader roles built in. Using a div with onClick instead of a button breaks keyboard and screen reader access.
```html
<!-- ❌ Bad -->
<div onclick="save()">Save</div>

<!-- ✅ Good -->
<button type="button" onclick="save()">Save</button>
```
---
### 🔹 Alt Text for Images
> Every meaningful image needs alt text that describes it. Decorative images should use alt="" so screen readers skip them.
```html
<img src="shoe.jpg" alt="Red running shoe, side view" />
<img src="divider.png" alt="" />
```
---
### 🔹 Labels for Form Fields
> Every input needs a visible label connected with for and id, so screen readers announce what the field is.
```html
<label for="email">Email</label>
<input id="email" type="email" />
```
---
### 🔹 Keyboard Navigation
> All interactive elements must work with the keyboard: Tab to move, Enter/Space to activate, Escape to close modals. Focus must be visible (don't remove outline without a replacement).
- tabindex="0" → makes a custom element focusable in normal order
- tabindex="-1" → focusable only with JavaScript (e.g. modal container)
- Avoid positive tabindex values (1, 2, 3); they break the natural order
---
### 🔹 ARIA ⭐
> ARIA (Accessible Rich Internet Applications) is a set of attributes that add roles, states and labels for assistive technologies when native HTML cannot express them. Rule 1 of ARIA: don't use ARIA if a native HTML element can do the job.
```html
<button aria-label="Close dialog">✕</button>
<button aria-expanded="false" aria-controls="menu">Menu</button>
<div role="alert">Payment failed</div>
<span aria-hidden="true">★</span>
<div aria-live="polite">3 items in cart</div>
```
- role → what the element is (dialog, alert, tab)
- aria-label / aria-labelledby → accessible name
- aria-describedby → extra description (e.g. error message)
- aria-expanded / aria-selected / aria-checked → state
- aria-hidden="true" → hide from screen readers
- aria-live → announce dynamic updates
---
### 🔹 Color & Contrast
> Text must have enough contrast with the background (WCAG AA: 4.5:1 for normal text). Never use color alone to show information (e.g. also show an icon or text for errors).
---
### 🔹 Accessible Modals
> A modal should trap focus inside, close on Escape, return focus to the button that opened it, and use role="dialog" with aria-modal="true" (or the native dialog element).
---
### 🔹 Testing Accessibility
- Lighthouse accessibility audit in Chrome DevTools
- axe DevTools browser extension
- Navigate the page using only the keyboard
- Screen readers: NVDA (Windows), VoiceOver (Mac)
- In tests: React Testing Library getByRole queries
---
### 🎯 Interview Questions
- What is accessibility and why is it important? → Building sites everyone can use, including screen reader and keyboard users. It widens your audience, is often a legal requirement and improves SEO and usability.
- What is ARIA? When should you NOT use it? → Attributes that add roles, states and names for assistive tech. Don't use it when a native element (button, nav, label) already does the job.
- Why use button instead of div for clickable items? → button is focusable, works with Enter and Space, and is announced as a button; a div needs tabindex, a role and key handlers to match.
- How do you make a modal accessible? → role="dialog" with aria-modal and a label (or native dialog), trap focus inside, close on Escape, and return focus to the trigger.
- What is the purpose of alt text? What about decorative images? → It describes the image for screen readers and when it fails to load; decorative images get alt="" so they're skipped.
- Difference between tabindex 0 and -1? → 0 adds the element to the normal Tab order; -1 makes it focusable only from JavaScript.
### ✍️ Practice Task
- Run Lighthouse accessibility on your project and fix the issues.
- Try using your app with only the keyboard.
