# Color & Style Structure Map - dout.dev

## 1. SCSS/CSS Files

### In `src/styles/`

- **[index.css](../src/styles/index.css)** - Styles entry point
  - Imports all CSS layers in the correct order
  - Serves as the single entry point for Vite and HTML templates
- **[layers/](../src/styles/layers/)** - Modular style structure
  - `tokens.css` defines custom properties, theme, type scale, spacing scale and radii
  - `reset.css`, `base.css`, `layout.css`, `components.css`, `utilities.css`, `overrides.css` separate visual layers

### In `scripts/`

- No SCSS/CSS files in scripts

---

## 2. CSS Variables Defined in `:root`

### **layers/tokens.css - Tokens Layer**

#### **Accent Colors (HSL variables)**

```css
--dout--accent-h: 16 /* Orange default */ --dout--accent-s: 95% --dout--accent-l: 58%
  --dout--accent: hsl(var(--dout--accent-h) var(--dout--accent-s) var(--dout--accent-l))
  --dout--accent-soft: hsl(var(--dout--accent-h) 100% 92%)
  --dout--accent-strong: hsl(var(--dout--accent-h) 96% 48%);
```

#### **Light Theme (Default)**

```css
--bg: #f5efe6 /* Light beige */ --bg-elevated: rgba(255, 250, 244, 0.82) --surface: rgba(255, 255, 255, 0.74)
  /* Main surface */ --surface-strong: rgba(255, 255, 255, 0.92) --surface-muted: rgba(246, 238, 229, 0.82)
  --text: #131117 /* Deep dark */ --text-muted: #625c67 /* Gray */ --border: rgba(26, 17, 23, 0.08)
  /* Subtle borders */ --shadow: 0 18px 48px rgba(32, 20, 9, 0.12) --shadow-strong: 0 28px 80px rgba(32, 20, 9, 0.18);
```

#### **Dark Theme** (media query `prefers-color-scheme: dark`)

```css
--bg: #0f0e13 /* Deep dark */ --bg-elevated: rgba(19, 17, 24, 0.84) --surface: rgba(27, 24, 33, 0.72)
  --surface-strong: rgba(29, 25, 36, 0.92) --surface-muted: rgba(21, 19, 26, 0.88) --text: #f7f1eb /* Warm white */
  --text-muted: #b9aebd /* Light gray */ --border: rgba(255, 245, 238, 0.08) --shadow: 0 18px 48px
  rgba(0, 0, 0, 0.28) --shadow-strong: 0 28px 80px rgba(0, 0, 0, 0.36) --accent-soft: hsl(var(--accent-h) 80% 18%);
```

#### **Font Stack**

```css
--font-display:
  'Iowan Old Style', 'Palatino Linotype', 'Book Antiqua', Palatino, Georgia, serif --font-sans: 'Avenir Next',
  'Segoe UI Variable Text', 'Helvetica Neue', sans-serif --font-mono: 'IBM Plex Mono', 'SFMono-Regular',
  'Cascadia Code', Consolas, monospace;
```

#### **Spacing Scale**

```css
--space-1: 0.25rem --space-2: 0.5rem --space-3: 0.75rem --space-4: 1rem --space-5: 1.5rem --space-6: 2rem
  --space-7: 3rem --space-8: 4rem --space-9: 6rem;
```

#### **Border Radius**

```css
--radius-sm: 0.875rem --radius-md: 1.375rem --radius-lg: 2rem --radius-pill: 999px;
```

#### **Typography Scale (Fluid)**

```css
--step--1: clamp(0.88rem, 0.84rem + 0.18vw, 0.98rem) --step-0: clamp(1rem, 0.92rem + 0.28vw, 1.14rem)
  --step-1: clamp(1.18rem, 1rem + 0.7vw, 1.5rem) --step-2: clamp(1.45rem, 1.16rem + 1.25vw, 2rem)
  --step-3: clamp(1.9rem, 1.4rem + 2vw, 2.85rem) --step-4: clamp(2.6rem, 1.85rem + 3vw, 4.2rem);
```

#### **Layout**

```css
--container: min(76rem, calc(100% - 2rem)) --reading-width: min(46rem, 100%);
```

---

## 3. Theme Selectors

### **Explicit Light Theme Override**

```css
:root[data-color-scheme='light'] {
  /* Same as default light theme */
}
```

### **Explicit Dark Theme Override**

```css
:root[data-color-scheme='dark'] {
  /* Same as prefers-color-scheme: dark */
}
```

### **Alternative Accents (on `body`)**

```css
body[data-accent='violet'] {
  --accent-h: 322; /* Violet hue */
}

body[data-accent='green'] {
  --accent-h: 145; /* Green hue */
}
```

---

## 4. CSS Gradients

### **In `body` - Main background (lines 189-191)**

```css
background:
  radial-gradient(circle at top left, color-mix(in srgb, var(--accent) 24%, transparent) 0, transparent 36%),
  radial-gradient(circle at 90% 12%, rgba(255, 255, 255, 0.34) 0, transparent 24%),
  linear-gradient(180deg, var(--bg) 0%, color-mix(in srgb, var(--bg) 86%, #ffffff 14%) 100%);
```

**Composition:**

- Radial gradient top-left with accent (24% opacity)
- Radial gradient top-right white (brightness at the top)
- Vertical linear gradient from base background to faded white

### **Feature Cards (lines 622-626)**

```css
background: linear-gradient(
  160deg,
  color-mix(in srgb, var(--accent-soft) 64%, var(--surface-strong) 36%) 0%,
  var(--surface-strong) 100%
);
```

**Usage:** `.feature-card` - Card component with 160° gradient background

---

## 5. Hardcoded Theme Systems

### **Meta Tag Theme Color**

- Files: `src/404.html`, `src/archive.html`, etc.
- Value: `<meta name="theme-color" content="#ff6b3d">` (Orange default)

### **Giscus Comments Theme Sync**

- File: [src/scripts/main.js](../src/scripts/main.js) lines 8-24
- Syncs comment theme with page theme
- Mapping: `dark` → Giscus dark theme, `light` → Giscus light theme

---

## 6. Components and Hardcoded Colors

### **Components with Dynamic Colors (CSS Custom Properties)**

All following components use CSS variables, NOT hardcoding:

| Component                | Selector                                | Color Properties                                                                   |
| ------------------------ | --------------------------------------- | ---------------------------------------------------------------------------------- |
| Primary buttons          | `.button--primary`                      | `background: var(--accent)`, `color: #0f0b0a`                                      |
| Text links               | `.text-link`                            | `color: var(--accent-strong)`                                                      |
| Tags                     | `.tag`                                  | `background: color-mix(in srgb, var(--accent-soft) 66%, var(--surface-strong) 34%)` |
| Decorative eyebrow       | `.eyebrow::before`                      | `background: var(--accent)`, border with accent                                    |
| Various cards            | `.post-card`, `.feature-card`, `.card`  | `background: var(--surface)`, `border: var(--border)`                              |
| Links hover              | `a:hover`                               | `color: var(--accent-strong)`                                                      |
| Blockquote               | `.prose blockquote`                     | `border-left: 3px solid var(--accent)`                                             |
| Inline code              | `.prose :not(pre) > code`               | `background: color-mix(in srgb, var(--accent-soft) 50%, var(--surface-strong) 50%)` |
| Active pagination        | `.pagination__link[aria-current='page']` | `background: var(--accent)`, `color: #0f0b0a`                                      |

### **Hardcoded Colors (Minimal)**

- **Skip link focus**: `background: var(--accent)`, `color: #0f0b0a` (always dark)
- **Current pagination page**: `color: #0f0b0a` (always dark)
- **Pre code block**: `background: #111014`, `color: #f5f2ee` (always dark mode)
- **Copy button**: Border/background with `rgba(255, 255, 255, 0.16|0.08)` (for dark pre theme)

---

## 7. Header Layout

### **HTML Structure**

File: [src/components/header.html](../src/components/header.html)

```html
<header role="banner" class="site-header">
  <div class="container header-bar">
    <!-- Logo / Brand -->
    <a class="brand" href="/">
      <span class="brand--mark">dout.dev</span>
      <span class="brand--tag">Frontend notes, design systems, and the sharp edges of shipping.</span>
    </a>

    <!-- Menu Toggle (mobile) -->
    <button class="menu-toggle" aria-controls="mainmenu" aria-expanded="false">☰</button>

    <!-- Navigation Menu -->
    <nav id="mainmenu" class="main-nav">
      <ul class="main-links" role="list">
        <li><a href="/">Home</a></li>
        <li><a href="/archive.html">Archive</a></li>
        <li><a href="/search.html">Search</a></li>
        <li><a href="/about.html">About</a></li>
      </ul>

      <!-- Actions (Theme + Accent Picker) -->
      <div class="header-actions">
        <button class="theme-switcher" aria-label="Toggle theme"></button>
        <div class="accent-picker" role="group">
          <button class="accent-dot" data-accent="default" title="Default"></button>
          <button class="accent-dot" data-accent="violet" title="Violet"></button>
          <button class="accent-dot" data-accent="green" title="Green"></button>
        </div>
      </div>
    </nav>
  </div>
</header>
```

### **CSS Header**

File: [src/styles/index.css](../src/styles/index.css#L249-L290)

```css
.site-header {
  position: sticky;
  top: 0;
  z-index: 10;
  backdrop-filter: blur(18px);
  background: color-mix(in srgb, var(--bg-elevated) 92%, transparent);
  border-bottom: 1px solid var(--border);
}

.header-bar {
  display: grid;
  grid-template-columns: minmax(0, 1fr) auto;
  align-items: center;
  gap: var(--space-4);
  padding: 1rem 0;
}

.main-nav {
  display: flex;
  align-items: center;
  gap: var(--space-5);
}

.main-links {
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-2);
}

.header-actions {
  display: flex;
  align-items: center;
  gap: var(--space-2);
}
```

**Features:**

- Sticky positioning with blur backdrop
- Grid layout: brand + toggle (mobile)
- Flex navigation with responsive links
- 3-option accent picker (default, violet, green)
- Theme switcher (auto/light/dark cycle)
- Responsive: menu hidden on mobile, toggle visible

---

## 8. Theme System - JavaScript

### **Theme Switcher**

File: [src/scripts/main.js](../src/scripts/main.js#L28-L57)

**Cycle:** auto → dark → light → auto

- **auto:** Follows system `prefers-color-scheme`
- **dark:** Forces dark theme
- **light:** Forces light theme

**Persistence:** localStorage key = `theme`

### **Accent Picker**

File: [src/scripts/main.js](../src/scripts/main.js#L58-L75)

3 options:

- **default:** Orange (HSL 16°, 95%, 58%)
- **violet:** HSL 322° (magenta)
- **green:** HSL 145° (green)

**Implementation:**

- Remove attribute: `body.removeAttribute('data-accent')` for default
- Set attribute: `body.setAttribute('data-accent', accent)` for others
- Persist: localStorage key = `accent`

---

## 9. File Structure Summary

```
src/
├── styles/                          ← CSS Styles
│   ├── index.css                    ← Styles entry point
│   └── layers/                      ← Split by @layer (tokens, reset, base, layout, components, utilities, overrides)
├── components/                      ← HTML Components
│   ├── header.html                  ← Header with theme/accent picker
│   ├── footer.html                  ← Footer
│   └── pagination.html              ← Pagination
├── scripts/                         ← JavaScript
│   ├── main.js                      ← Theme switcher + accent picker
│   ├── lazy-images.js               ← Image lazy loading
│   └── search.js                    ← Search
├── templates/                       ← HTML Templates
│   ├── post.html                    ← Post article (syncs Giscus theme)
│   ├── home.html, archive.html, ...
└── layouts/
    └── base.html                    ← Main layout
```

---

## 10. Summary Table: Colors by Theme

| Element              | Light                     | Dark                      |
| -------------------- | ------------------------- | ------------------------- |
| **Background**       | #f5efe6 (beige)           | #0f0e13 (deep dark)       |
| **Text**             | #131117 (deep dark)       | #f7f1eb (warm white)      |
| **Text Muted**       | #625c67 (gray)            | #b9aebd (light gray)      |
| **Surface**          | rgba(255,255,255,0.74)    | rgba(27,24,33,0.72)       |
| **Border**           | rgba(26,17,23,0.08)       | rgba(255,245,238,0.08)    |
| **Accent (default)** | HSL 16° 95% 58% (orange)  | HSL 16° 95% 58% (orange)  |
| **Accent Soft**      | HSL 16° 100% 92%          | HSL 16° 80% 18%           |
| **Shadow**           | rgba(32,20,9,0.12)        | rgba(0,0,0,0.28)          |

---

## 11. Color Mixing Guide

The project uses `color-mix(in srgb, ...)` to create color variants:

```css
/* Feature card background */
color-mix(in srgb, var(--accent-soft) 64%, var(--surface-strong) 36%)

/* Tag background */
color-mix(in srgb, var(--accent-soft) 66%, var(--surface-strong) 34%)

/* Inline code background */
color-mix(in srgb, var(--accent-soft) 50%, var(--surface-strong) 50%)

/* Main nav link hover */
color-mix(in srgb, var(--accent) 14%, transparent)

/* Button hover */
color-mix(in srgb, var(--accent) 36%, var(--border))
```

This approach maintains color consistency through percentage calculations, not hardcoding.

---

## 12. Developer Notes

✅ **Strengths:**

- Complete centralization of CSS variables in `:root`
- Native light/dark support with `prefers-color-scheme`
- 3-color accent system easily extensible
- Fluid typography scale with clamp()
- CSS layers for hierarchical organization
- Persistence via localStorage

⚠️ **Considerations:**

- Pre code block has hardcoded colors (#111014, #f5f2ee) - consider variabilizing if more flexibility is needed
- Copy button has hardcoded rgba - could benefit from custom property
- No SCSS - the project uses pure CSS to maintain minimal dependencies (vanilla JS/CSS/HTML for the site)
