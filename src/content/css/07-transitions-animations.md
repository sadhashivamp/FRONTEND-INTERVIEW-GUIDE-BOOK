## Transitions, Transforms & Animations
Motion makes interfaces feel smooth and alive. CSS can move, scale and fade elements without JavaScript, and it can do it efficiently on the GPU.
---
### 🔹 transform
> transform changes how an element looks (move, rotate, scale, skew) without affecting the layout of other elements.
```css
.card:hover { transform: translateY(-4px) scale(1.02); }
.icon { transform: rotate(45deg); }
.center {
  position: absolute; top: 50%; left: 50%;
  transform: translate(-50%, -50%);
}
```
---
### 🔹 transition ⭐
> A transition smoothly animates a property from one value to another when it changes (for example on hover or when a class is added). Syntax: property, duration, timing-function, delay.
```css
.button {
  background: #2563eb;
  transition: background 0.2s ease, transform 0.2s ease;
}
.button:hover {
  background: #1d4ed8;
  transform: scale(1.05);
}
```
- Timing functions: ease, linear, ease-in, ease-out, ease-in-out, cubic-bezier()
- Avoid transition: all (it can animate unwanted properties)
---
### 🔹 animation & @keyframes ⭐
> An animation runs a sequence of styles defined in @keyframes. It can start automatically, have many steps, repeat, and run in different directions.
```css
@keyframes spin {
  from { transform: rotate(0deg); }
  to   { transform: rotate(360deg); }
}
.loader {
  animation: spin 1s linear infinite;
}

@keyframes fadeInUp {
  0%   { opacity: 0; transform: translateY(20px); }
  100% { opacity: 1; transform: translateY(0); }
}
.toast { animation: fadeInUp 0.3s ease-out forwards; }
```
- Properties: animation-name, duration, timing-function, delay, iteration-count, direction, fill-mode, play-state
---
### ⚖️ Transition vs Animation
| | Transition | Animation |
| Trigger | State change (hover, class) | Can start automatically |
| Steps | Start → end only | Many keyframes |
| Loop | ❌ | ✅ infinite |
| Use for | Hover effects, toggles | Loaders, attention effects |
---
### 🔹 Performance: Animate transform & opacity ⭐
> Animating width, height, top or margin triggers layout (reflow) on every frame, which is slow. transform and opacity are handled by the GPU compositor, so they stay smooth at 60fps. will-change: transform can hint the browser (use sparingly).
---
### 🔹 Respect Reduced Motion
> Some users turn on "reduce motion" for comfort. Turn off big animations for them.
```css
@media (prefers-reduced-motion: reduce) {
  * { animation: none !important; transition: none !important; }
}
```
---
### 🔹 Skeleton Loader Example
```css
@keyframes shimmer {
  0% { background-position: -200px 0; }
  100% { background-position: 200px 0; }
}
.skeleton {
  background: linear-gradient(90deg, #eee 25%, #f5f5f5 50%, #eee 75%);
  background-size: 400px 100%;
  animation: shimmer 1.2s infinite;
}
```
---
### 🎯 Interview Questions
- Difference between transition and animation? → A transition animates between two states when a property changes; an animation uses @keyframes, can have many steps, loop and start on its own.
- Which properties are best to animate and why? → transform and opacity, because the GPU compositor handles them without layout or paint.
- What does animation-fill-mode: forwards do? → Keeps the styles of the last keyframe after the animation ends.
- How do you center an element with transform? → position: absolute; top: 50%; left: 50%; transform: translate(-50%, -50%);
- What is prefers-reduced-motion? → A media query that's true when the user asked the OS to reduce motion; use it to turn off large animations.
### ✍️ Practice Task
- Build a spinner and a skeleton loader with pure CSS.
- Add a smooth hover lift effect to product cards.
