#!/usr/bin/env node
// CMS Scan - reads markdown and generates dataset + JSON
import { join, relative } from 'node:path';
import { resolveConfig } from './_config.js';
import { processMarkdown } from './_post-processor.js';
import { ensureDir, readFile, scanDirRecursive, writeJson } from './_utils.js';

/**
 * Decides whether a post is live at the given moment.
 *
 * A post is published only when its frontmatter says so (`published: true`)
 * AND, if it carries a date, that date is not in the future. A future-dated
 * post is a scheduled post: it must not leak into pages, indices, feeds, or
 * sitemaps before its date, even if someone flips `published` to true early.
 *
 * @param {object|null|undefined} post
 * @param {Date} [now]
 * @returns {boolean}
 */
export function resolveEffectivePublished(post, now = new Date()) {
  if (!post || post.published === false) return false;
  if (!post.date) return post.published === true;
  const date = new Date(post.date);
  if (Number.isNaN(date.getTime())) return post.published === true;
  return date.getTime() <= now.getTime();
}

export function scanContent(userConfig = {}) {
  const config = resolveConfig(userConfig);
  const files = scanDirRecursive(config.contentDir, ['.md']);
  const posts = files.map((f) => {
    const raw = readFile(f);
    const post = processMarkdown(f, raw);
    post.source = relative(process.cwd(), f);
    post.path = `./${config.postsOutputDir}/${post.name}.html`;
    post.tags = post.tags.map((t) => ({ ...t, url: `./tags/${t.key}.html` }));
    return post;
  });
  const now = new Date();
  for (const post of posts) {
    post.published = resolveEffectivePublished(post, now);
  }
  const published = posts.filter((p) => p.published);
  const tagsMap = new Map();
  for (const p of published) {
    for (const t of p.tags) {
      if (!tagsMap.has(t.key)) tagsMap.set(t.key, { key: t.key, label: t.label, posts: [] });
      tagsMap.get(t.key).posts.push(minPost(p));
    }
  }
  const tags = [...tagsMap.values()].map((t) => ({
    ...t,
    name: t.label,
    slug: t.key,
    url: `./tags/${t.key}.html`,
    count: t.posts.length,
  }));
  const monthsMap = new Map();
  for (const p of published) {
    if (!p.date) continue;
    const d = new Date(p.date);
    const key = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`;
    if (!monthsMap.has(key))
      monthsMap.set(key, {
        key,
        label: d.toLocaleDateString('en-US', { month: 'long', year: 'numeric' }),
        year: d.getFullYear(),
        month: d.getMonth() + 1,
        posts: [],
      });
    monthsMap.get(key).posts.push(minPost(p));
  }
  const months = [...monthsMap.values()].map((m) => ({
    ...m,
    name: m.label,
    number: m.month,
    slug: m.key,
    url: `./months/${m.key}.html`,
    count: m.posts.length,
    from: m.posts[0]?.date || null,
    to: m.posts[m.posts.length - 1]?.date || null,
  }));

  // Build series index
  const seriesMap = new Map();
  for (const p of published) {
    if (!p.series) continue;
    // Handle both string and array series format
    const seriesList = Array.isArray(p.series) ? p.series : [p.series];
    for (const seriesName of seriesList) {
      if (!seriesName) continue;
      const slug = seriesName
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/^-|-$/g, '');
      if (!seriesMap.has(slug)) {
        seriesMap.set(slug, {
          slug,
          title: seriesName,
          posts: [],
          description: `A series of posts about ${seriesName}.`,
        });
      }
      seriesMap.get(slug).posts.push(minPost(p));
    }
  }
  const series = [...seriesMap.values()].map((s) => ({
    ...s,
    url: `./series/${s.slug}.html`,
    count: s.posts.length,
    // Sort posts by date for series navigation
    posts: s.posts.sort((a, b) => new Date(a.date) - new Date(b.date)),
  }));

  // Build authors index
  const authorsMap = new Map();
  for (const p of published) {
    if (!p.author) continue;
    const key = p.author.name
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-|-$/g, '');
    if (!authorsMap.has(key)) {
      authorsMap.set(key, {
        slug: key,
        name: p.author.name,
        url: p.author.url || '',
        posts: [],
        description: `Articles by ${p.author.name}.`,
      });
    }
    authorsMap.get(key).posts.push(minPost(p));
  }
  const authors = [...authorsMap.values()].map((a) => ({
    ...a,
    pageUrl: `./authors/${a.slug}.html`,
    count: a.posts.length,
    // Sort posts by date desc
    posts: a.posts.sort((a, b) => new Date(b.date) - new Date(a.date)),
  }));

  ensureDir(config.dataDir);
  writeJson(join(config.dataDir, 'posts.json'), posts);
  writeJson(join(config.dataDir, 'tags.json'), tags);
  writeJson(join(config.dataDir, 'months.json'), months);
  writeJson(join(config.dataDir, 'series.json'), series);
  writeJson(join(config.dataDir, 'authors.json'), authors);
  return { posts, tags, months, series, authors };
}
function minPost(p) {
  return {
    name: p.name,
    title: p.title,
    date: p.date,
    dateString: p.dateString,
    path: p.path,
    url: `/posts/${p.name}/`,
    excerpt: p.excerpt,
    coverImage: p.coverImage,
    coverWidth: p.coverWidth,
    coverHeight: p.coverHeight,
    coverAlt: p.coverAlt,
    coverTitle: p.coverTitle,
    tags: p.tags,
    pinned: p.pinned,
    author: p.author,
  };
}
if (import.meta.url === `file://${process.argv[1]}`) {
  scanContent();
}
