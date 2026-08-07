# Colors & Styles Documentation - dout-dev

## 📑 Documentation Index

This documentation provides a complete map of the color structure, gradients, and styles of the dout.dev project.

---

## 📚 Documentation Files

### 1. **[COLOR_STYLES_MAP.md](COLOR_STYLES_MAP.md)** - Complete and Detailed Map

**Best for:** In-depth research, complete architecture understanding

**Contents:**

- ✅ All SCSS/CSS files in src/styles/ and scripts/
- ✅ Complete identification of colors, CSS variables, custom properties
- ✅ All gradients with position and exact code
- ✅ Component structure with hardcoded and dynamic color examples
- ✅ Light/dark theme system and accents (default, violet, green)
- ✅ Detailed header layout with HTML and CSS
- ✅ 12 complete sections + summary tables

**Sections:**

1. SCSS/CSS Files
2. CSS Variables in :root
3. Theme Selectors
4. CSS Gradients
5. Hardcoded Theme Systems
6. Components and Colors
7. Header Layout
8. JavaScript Theme System
9. Color Table by Theme
10. Color Mixing Guide
11. Developer Notes
12. Appendices

**Direct link:** [COLOR_STYLES_MAP.md](COLOR_STYLES_MAP.md)

---

### 2. **[COLOR_STYLES_QUICK_REFERENCE.md](COLOR_STYLES_QUICK_REFERENCE.md)** - Quick Reference Guide

**Best for:** Quick reference during development, direct links

**Contents:**

- 📍 Direct link to files with line numbers
- 🎨 Quick color access by theme
- 🌊 Gradients table with location
- 🧩 Components → colors map
- 🎛️ JavaScript theme system
- 🎯 Modification checklist
- 📊 Quick variable table
- 🔗 Direct links to colored components

**Direct link:** [COLOR_STYLES_QUICK_REFERENCE.md](COLOR_STYLES_QUICK_REFERENCE.md)

---

### 3. **[COLOR_PALETTE_VISUAL.html](COLOR_PALETTE_VISUAL.html)** - Interactive Visualization

**Best for:** Color visualization, gradient preview, visual developers

**Contents (interactive HTML):**

- 🎨 Swatches of all main colors
- 🌟 Accents (orange/violet/green) with hover effects
- ☀️ Complete light theme
- 🌙 Complete dark theme
- 🌊 Real-time gradient preview
- 🧩 Sample components (button, tag, link)
- 📋 Color reference tables

**How to open:**

```bash
# In the project, open in browser
open docs/COLOR_PALETTE_VISUAL.html

# Or use VS Code server:
# Right click → "Open with Live Server"
```

**Direct link:** [COLOR_PALETTE_VISUAL.html](COLOR_PALETTE_VISUAL.html)

---

## 🚀 How to Use This Documentation

### **Scenario 1: "I need to change button colors"**

→ [COLOR_STYLES_QUICK_REFERENCE.md - Components Section](COLOR_STYLES_QUICK_REFERENCE.md#-components--colors)

### **Scenario 2: "Where exactly are the CSS color variables?"**

→ [COLOR_STYLES_MAP.md - Section 2 "CSS Variables Defined in :root"](COLOR_STYLES_MAP.md#2-css-variables-defined-in-root)

### **Scenario 3: "How does the theme switcher work?"**

→ [COLOR_STYLES_QUICK_REFERENCE.md - Theme System Section](COLOR_STYLES_QUICK_REFERENCE.md#-theme-system)

### **Scenario 4: "I want to visualize all colors"**

→ [COLOR_PALETTE_VISUAL.html](COLOR_PALETTE_VISUAL.html) ← Open in browser

### **Scenario 5: "I need to add a new accent color"**

→ [COLOR_STYLES_MAP.md - Section 8 "Theme Selectors"](COLOR_STYLES_MAP.md#3-theme-selectors)

---

## 🎯 Quick Color Summary

### **Accents** (3 options)

| Name             | HSL          | Use                |
| ---------------- | ------------ | ------------------ |
| Default (Orange) | 16° 95% 58%  | Primary color      |
| Violet           | 322° 72% 62% | Alternative accent |
| Green            | 145° 64% 48% | Alternative accent |

### **Light Theme** (default)

| Element    | Color                  |
| ---------- | ---------------------- |
| Background | #f5efe6 (beige)        |
| Text       | #131117 (dark)         |
| Surface    | rgba(255,255,255,0.74) |

### **Dark Theme** (@media prefers-color-scheme: dark)

| Element    | Color                 |
| ---------- | --------------------- |
| Background | #0f0e13 (deep dark)   |
| Text       | #f7f1eb (warm white)  |
| Surface    | rgba(27,24,33,0.72)   |

---

## 🔧 Main Entry Points in Code

| File                                                        | Purpose                  | Line                                |
| ----------------------------------------------------------- | ------------------------ | ----------------------------------- |
| [src/styles/index.css](../src/styles/index.css)               | CSS Variables + Components | 1-110 (tokens), 189-191 (gradients) |
| [src/components/header.html](../src/components/header.html) | Header layout            | 1-40                                |
| [src/scripts/main.js](../src/scripts/main.js)               | Theme/Accent logic       | 28-75                               |

---

## 📊 Project Statistics

- **CSS Entry Points:** 1 (index.css)
- **CSS Layer Files:** 7
- **CSS Custom Properties:** 30+
- **Themes:** 2 (light + dark)
- **Accents:** 3 (default, violet, green)
- **Gradients:** 2 (body background + feature cards)
- **Colored Components:** 10+
- **Hardcoded Colors:** 3 (pre code block, button text, copy button)

---

## ⚡ Common Actions

### Add a new accent

1. Edit [src/styles/index.css](../src/styles/index.css#L101-L110) → add `body[data-accent='new'] { --accent-h: XXX; }`
2. Edit [src/components/header.html](../src/components/header.html#L20-L22) → add new `.accent-dot` button
3. Edit [src/scripts/main.js](../src/scripts/main.js#L58-L75) → add option in the picker

### Change light theme color

1. Open [src/styles/index.css](../src/styles/index.css#L1-L50)
2. Modify the desired color in `:root`
3. Sync with `@media (prefers-color-scheme: dark)` if needed

### Change body gradient

1. Go to [src/styles/index.css](../src/styles/index.css#L189-L191)
2. Modify `background:` in the `body` selector

---

## 📝 Important Notes

✅ **Best Practice:** Always use custom properties `var(--*)` for colors
✅ **Theme Support:** Define colors in both light and dark
✅ **Accents:** Use the HSL system to facilitate variations
⚠️ **Hardcoding:** Avoid hardcoded colors; currently only 3 minor exceptions

---

## 🔗 Reference

- **CSS Custom Properties (MDN):** https://developer.mozilla.org/en-US/docs/Web/CSS/--*
- **Color Mixing (CSS spec):** https://www.w3.org/TR/css-color-5/#color-mix
- **prefers-color-scheme:** https://developer.mozilla.org/en-US/docs/Web/CSS/@media/prefers-color-scheme
- **HSL Colors:** https://developer.mozilla.org/en-US/docs/Web/CSS/color_value/hsl

---

## 📌 Last Updated

- **Date:** April 2026
- **Project Version:** dout.dev (main branch)
- **Browser Support:** All modern versions (CSS Grid, CSS Custom Properties, color-mix)

---

## ❓ Frequently Asked Questions

**Q: How do I change theme from light to dark at runtime?**
A: The JavaScript in [src/scripts/main.js](../src/scripts/main.js#L28-L57) handles this. See the `initColorSchemeSwitcher()` function → sets `document.documentElement.dataset.colorScheme`.

**Q: How do I add a new accent?**
A: Follow the "Common Actions" → "Add a new accent" section of this file.

**Q: Which colors are hardcoded?**
A: Only 3:

- `#111014` and `#f5f2ee` in the pre code block
- `#0f0b0a` in the primary button text

**Q: Can I see a preview of all colors?**
A: Yes! Open [COLOR_PALETTE_VISUAL.html](COLOR_PALETTE_VISUAL.html) in the browser.

**Q: How do I sync Giscus comments with the theme?**
A: See [src/scripts/main.js](../src/scripts/main.js#L8-L24) → `syncGiscusTheme()` function.

---

**Happy documenting! 🚀**
