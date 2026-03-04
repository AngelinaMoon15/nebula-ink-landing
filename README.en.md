
***

## 📄 README.en.md (English version)

```markdown
<div align="center">

# 🌌 Nebula Ink — Premium Tattoo Studio Landing Page

**[🇷🇺 Русский](./README.md) | [🇬🇧 English](./README.en.md)**

[![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=flat&logo=html5&logoColor=white)](https://developer.mozilla.org/en-US/docs/Web/HTML)
[![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=flat&logo=css3&logoColor=white)](https://developer.mozilla.org/en-US/docs/Web/CSS)
[![JavaScript](https://img.shields.io/badge/Vanilla_JS-F7DF1E?style=flat&logo=javascript&logoColor=black)](https://developer.mozilla.org/en-US/docs/Web/JavaScript)
[![Responsive](https://img.shields.io/badge/Responsive-Design-9d4edd?style=flat&logo=google-chrome&logoColor=white)]()
[![Canvas API](https://img.shields.io/badge/Canvas-API-c77dff?style=flat&logo=html5&logoColor=white)]()
[![No Libraries](https://img.shields.io/badge/Zero_Dependencies-✓-4caf50?style=flat)]()

</div>

---

## 📄 About the Project

This is a portfolio project — a **fully responsive landing page** for premium tattoo studio **Nebula Ink**, built around a deep-space aesthetic. The site was created **from scratch** using pure HTML, CSS, and Vanilla JavaScript — with zero third-party JS frameworks or UI libraries.

The project is a Single Page Application (SPA) that showcases confident use of native web technologies, UI/UX awareness, Canvas API, and the ability to build complex interactive interfaces without any external dependencies.

> 🎨 **Concept:** Dark cosmos, pulsating nebulae, drifting stars — the atmosphere perfectly conveys the studio's philosophy: every tattoo is its own universe.

---

## 🎯 Goals & Objectives

The following goals were set before development began:

- ✅ Build a **visually rich landing page** with a unique cosmic aesthetic
- ✅ Implement **complex animations** without any animation libraries (GSAP, Anime.js, etc.)
- ✅ Build a **real-time price calculator** with interactive logic
- ✅ Write **form validation entirely by hand**, with no validation libraries
- ✅ Achieve **full responsiveness** across all devices (from 320px to 4K)
- ✅ Ensure **high animation performance** (no blocking of the main thread)

---

## 🛠️ Tech Stack

### HTML5
- Semantic markup (`<header>`, `<nav>`, `<section>`, `<footer>`)
- Accessible and well-structured code
- `<canvas>` element for the animated background

### CSS3
- **CSS Custom Properties** (`--primary-purple`, `--glass-bg`, etc.) for consistent theming
- **Glassmorphism** — frosted glass card effect using `backdrop-filter: blur()`
- **Flexbox & CSS Grid** for adaptive layouts
- **Custom `@keyframes`** animations: `breathe`, `float`, `slideDown`, `fade-in`
- **Media queries** for three breakpoints: mobile (768px), tablet (992px), FullHD+

### JavaScript (ES6+, Zero Dependencies)
- **Canvas API** — animated starfield with 200 particles (`requestAnimationFrame`)
- **Intersection Observer API** — performance-optimized scroll animations
- **DOM Manipulation** — dynamic components: calculator, accordion, portfolio filter
- **Custom form validation** with regular expressions

---

## ⚡ Key Features & Implementation

### 🌟 1. Live Starfield (Canvas API)

The page background is not an image or CSS gradient — it's a **real-time Canvas animation** drawn by JavaScript on every frame.

- **200 stars** are generated with random coordinates, radius, opacity, and speed
- Each frame is redrawn via `requestAnimationFrame` — **60fps animation**, minimal CPU usage
- On window `resize`, stars are fully regenerated automatically
- Above the Canvas: pulsating CSS nebula glows using `breathe` and `float` animations

### 🧮 2. Interactive Price Calculator

The user selects tattoo parameters (size, style, placement), and the price **updates in real time**.

- Logic is driven by a `change` event listener on radio inputs
- Each option stores a numeric `value`; all selected values are summed
- The result is formatted as rubles using `toLocaleString('ru-RU')`
- On "Discuss" click, a contact form slides in smoothly via CSS `slideDown`

### ✅ 3. Form Validation (From Scratch)

Both contact blocks (in the calculator and the footer) feature **full hand-written validation**:

- Name check: minimum 2 characters
- Phone check: regex `/^[0-9+\-\s()]{10,20}$/`
- `showError()` and `clearError()` functions dynamically insert/remove error messages under inputs
- On successful submission, the form fades out and an animated success message appears

### 🗂️ 4. Portfolio Filter

Gallery with category-based work filtering. On filter button click:

- The active button receives an `active` class (purple fill)
- Cards matching the `data-category` attribute are shown; others are hidden via `display: none`

### 🔽 5. FAQ Accordion

Smooth answer reveal/hide using a CSS `max-height` transition:

- On open: `max-height` is set to `scrollHeight` — the browser calculates the exact height needed
- On close: `max-height: 0`
- Smooth CSS transition: `transition: max-height 0.4s ease` — no JavaScript timers needed

### 👁️ 6. Scroll Animations (Intersection Observer)

Elements fade in as the user scrolls — the `fade-in` effect:

- Uses the **native `IntersectionObserver`** API instead of the legacy `scroll` event listener
- Trigger threshold: `0.1` — animation starts when 10% of the element enters the viewport
- After triggering, observation is removed (`unobserve`) — no unnecessary performance overhead

### 🍔 7. Responsive Burger Menu

On mobile (768px), the nav is hidden and a hamburger button appears:

- On click, the menu slides in from the right (`right: -100%` → `right: 0`)
- The hamburger icon animates into an X via CSS `transform`
- Clicking any nav link automatically closes the menu

---

## 📱 Responsive Breakpoints

| Device | Breakpoint | Details |
|---|---|---|
| 📱 Mobile | up to 768px | Burger menu, single-column layout, full-width buttons |
| 📟 Tablet | up to 992px | Vertical stacking for Hero / Calculator / Contacts |
| 🖥️ Desktop | 993px+ | Two-column sections, horizontal header |
| 📺 4K | 1800px+ | Scaled-up hero typography and spacing |

---

## 🚀 How to Run

Follow the link in the project description, or launch the Live server with index.html