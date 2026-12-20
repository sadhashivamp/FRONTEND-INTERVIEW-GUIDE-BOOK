## Frontend System Design Scenarios
"Design X" questions test how you structure a feature: requirements, components, data flow, performance and accessibility. Use the same frame every time.
---
### 🔹 How to Answer Any Frontend Design Question ⭐
> Use RADIO: Requirements → Architecture → Data model → Interface (API) → Optimisations.
1. Requirements → ask what's in scope, devices, scale, offline, accessibility (5 minutes)
1. Architecture → draw components and who owns state
1. Data model → what the client stores (normalized entities, cache, URL state)
1. Interface → API endpoints and component props
1. Optimisations → performance, accessibility, error states, testing, monitoring
- Talk about trade-offs and states: loading, empty, error, success, slow network
---
### 🔹 64. Design an Autocomplete / Search Suggestions ⭐
- Components → SearchInput, SuggestionList, SuggestionItem
- Behaviour → debounce input (~300ms), minimum 2 characters, cancel old requests (AbortController), ignore out-of-order responses
- Cache → Map of query → results so going back is instant
- Keyboard → ArrowUp/Down to move, Enter to select, Escape to close
- Accessibility → combobox pattern: role="combobox", aria-expanded, aria-controls, aria-activedescendant on the input; role="listbox" / "option" for results
- Extras → highlight the matched text, recent searches, show "No results" and errors
---
### 🔹 65. Design an Infinite-Scrolling News Feed ⭐
- Data → cursor-based pagination (cursor = last item id), not page numbers, so new posts don't cause duplicates
- Loading → IntersectionObserver on a sentinel near the bottom loads the next page
- Performance → virtualize the list (TanStack Virtual), lazy-load images with fixed aspect ratios, memoize items
- State → React Query useInfiniteQuery; normalize posts so a like updates everywhere
- New posts → "5 new posts" pill instead of jumping the list; restore scroll position when coming back
- Accessibility → keep a "Load more" button fallback, feed role, focus management
---
### 🔹 66. Design a Product Listing Page with Filters
- Filters, sort and page live in the URL (?category=shoes&sort=price&page=2) so links are shareable and Back works
- Fetch on URL change; debounce price sliders; show applied filters as removable chips
- Server-side filtering and pagination for large catalogs; SSR/ISR for SEO (Next.js)
- Skeleton loaders, empty state with "Clear filters", keep previous results visible while loading (keepPreviousData)
---
### 🔹 67. Design a Reusable Modal / Dialog Component
- API → <Modal open onClose title>{children}</Modal>, controlled by the parent
- Render in a portal so parents' overflow/z-index don't clip it
- Accessibility → role="dialog", aria-modal="true", aria-labelledby, focus moves inside on open and returns to the trigger on close, focus trap, Escape closes, background is inert
- Lock body scroll; close on backdrop click (configurable); animate with transform/opacity
- Or use the native dialog element (showModal() gives focus trapping and Escape for free)
---
### 🔹 68. Design a Chat Application UI
- Transport → WebSocket for messages and typing indicators; reconnect with backoff; fall back to polling
- Messages → optimistic send with a "sending / sent / failed (retry)" status; client-generated ids to match the server echo
- List → reverse infinite scroll for history, virtualization, stick to bottom only if the user is already at the bottom
- Unread counts, notifications when the tab is hidden (document.visibilityState), offline queue
---
### 🔹 69. Design a Data Table (Sort, Filter, Pagination, Selection)
- Decide client vs server: client-side for < ~1–2k rows, server-side beyond that
- Headless table logic (TanStack Table) + your design system for the UI
- Sticky header, column resize/hide, row selection with "select all on this page", virtualization for long lists
- Accessible table markup (th with scope, aria-sort on sortable headers), keyboard support
- Export CSV, persist column settings per user
---
### 🔹 70. Design a Form Builder / Multi-Step Checkout
- Each step owns a schema (Zod); a single form state across steps (React Hook Form with FormProvider)
- Validate per step before going next; save progress (localStorage or server draft); allow going back without losing data
- URL per step for Back button support; summary step before submit
- Prevent double submit, show server errors next to fields, accessible error summary at the top
---
### ✍️ Practice Task
- Pick one design question and answer it out loud in 20 minutes using RADIO.
- Draw the component tree and state ownership for the news feed on paper.
