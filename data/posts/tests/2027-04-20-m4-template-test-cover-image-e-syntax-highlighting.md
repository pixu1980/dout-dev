---
title: 'M4 Template Test - Cover Image and Syntax Highlighting'
date: '2027-04-20'
published: false
tags: ['Test', 'M4', 'syntax-highlight-element', 'Cover Image']
description: 'Test post to verify M4 features - cover image, pinned badge and syntax highlighting with syntax-highlight-element'
cover_image: '../assets/images/alexandr-podvalny-220262-unsplash.jpg'
canonical_url: false
---

This is a test post to verify all features implemented in **M4 - Post Page**.

## Cover Image and Pinned Badge

This post has:

- ✅ **Cover Image**: Cover image loaded with `fetchpriority="high"`
- ✅ **Pinned Badge**: "📌 Featured post" badge for featured posts
- ✅ **Advanced Metadata**: Complete Schema.org BlogPosting

## Syntax Highlighting with syntax-highlight-element

Let's test syntax highlighting for various languages:

### JavaScript

```javascript
// JavaScript example
const blogPost = {
  title: 'M4 Template Test',
  author: 'dout.dev',
  published: true,
  tags: ['Test', 'M4', 'syntax-highlight-element'],
};

function renderPost(post) {
  console.log(`Rendering: ${post.title}`);
  return `<article>${post.title}</article>`;
}

addEventListener('DOMContentLoaded', () => {
  // highlighting is handled by the local <syntax-highlight> web component
});
```

### CSS

```css
/* CSS example with design tokens */
.post-cover-image {
  width: 100%;
  height: auto;
  border-radius: var(--border-radius-md);
  box-shadow: var(--shadow-lg);
  object-fit: cover;
}

.post-badge--pinned {
  background: var(--color-accent-primary);
  color: var(--color-text-on-accent);
  padding: var(--space-2) var(--space-3);
  border-radius: var(--border-radius-full);
  font-size: var(--text-sm);
  font-weight: var(--font-weight-medium);
}
```

### HTML

```html
<!-- HTML example with Schema.org -->
<article class="post">
  <header class="post-header">
    <div class="post-badge post-badge--pinned" data-pinned="true">📌 Featured post</div>
    <h1>{{ title }}</h1>
    <div class="post-meta">
      <time datetime="{{ date }}">{{ date | date:'%d %B %Y' }}</time>
    </div>
  </header>
  <div class="post-content">{{ content | raw }}</div>
</article>
```

### JSON

```json
{
  "@context": "https://schema.org",
  "@type": "BlogPosting",
  "headline": "M4 Template Test",
  "description": "Test post for M4",
  "datePublished": "2024-12-27T10:00:00.000Z",
  "author": {
    "@type": "Person",
    "name": "dout.dev"
  },
  "keywords": "Test,M4,syntax-highlight-element,Cover Image"
}
```

### Bash

```bash
#!/bin/bash
# Build and test script
echo "Building CMS..."
npm run cms:build

echo "Starting dev server..."
npm run dev
```

## Tested Features

- [x] **Updated post.html template** with layout hooks
- [x] **Complete metadata**: title, meta description, canonical, JSON-LD BlogPosting
- [x] **coverImage support**: cover image with performance attributes
- [x] **pinned badge support**: badge for featured posts (shown only in listings)
- [x] **syntax-highlight-element integrated**: syntax highlighting for all specified languages

The M4 checklist should be fully implemented! 🎉
