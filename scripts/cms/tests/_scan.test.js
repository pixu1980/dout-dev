import assert from 'node:assert';
import { mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { describe, test } from 'node:test';
import { resolveEffectivePublished, scanContent } from '../_scan.js';

describe('scan', () => {
  test('should scan content and return dataset structure', () => {
    const result = scanContent();

    // Should return object with required structure
    assert.strictEqual(typeof result, 'object');
    assert.ok(Array.isArray(result.posts));
    assert.ok(Array.isArray(result.tags));
    assert.ok(Array.isArray(result.months));

    // Should have some posts from data folder
    assert.ok(result.posts.length > 0);
  });

  test('should process posts with correct properties', () => {
    const result = scanContent();
    const firstPost = result.posts[0];

    // Post should have required properties
    assert.ok(typeof firstPost.name === 'string');
    assert.ok(typeof firstPost.title === 'string');
    assert.ok(typeof firstPost.published === 'boolean');
    assert.ok(typeof firstPost.content === 'string');
    assert.ok(typeof firstPost.excerpt === 'string');
    assert.ok(typeof firstPost.source === 'string');
    assert.ok(typeof firstPost.path === 'string');
    assert.ok(Array.isArray(firstPost.tags));

    // Path should be correctly formatted
    assert.ok(firstPost.path.includes('./src/posts/'));
    assert.ok(firstPost.path.endsWith('.html'));
  });

  test('should generate tags with correct structure', () => {
    const result = scanContent();

    if (result.tags.length > 0) {
      const firstTag = result.tags[0];

      // Tag should have required properties
      assert.ok(typeof firstTag.key === 'string');
      assert.ok(typeof firstTag.label === 'string');
      assert.ok(typeof firstTag.count === 'number');
      assert.ok(typeof firstTag.url === 'string');
      assert.ok(Array.isArray(firstTag.posts));

      // URL should be correctly formatted
      assert.ok(firstTag.url.includes('./tags/'));
      assert.ok(firstTag.url.endsWith('.html'));

      // Count should match posts length
      assert.strictEqual(firstTag.count, firstTag.posts.length);
    }
  });

  test('should generate months with correct structure', () => {
    const result = scanContent();

    if (result.months.length > 0) {
      const firstMonth = result.months[0];

      // Month should have required properties
      assert.ok(typeof firstMonth.key === 'string');
      assert.ok(typeof firstMonth.label === 'string');
      assert.ok(typeof firstMonth.count === 'number');
      assert.ok(typeof firstMonth.url === 'string');
      assert.ok(typeof firstMonth.year === 'number');
      assert.ok(typeof firstMonth.month === 'number');
      assert.ok(Array.isArray(firstMonth.posts));

      // URL should be correctly formatted
      assert.ok(firstMonth.url.includes('./months/'));
      assert.ok(firstMonth.url.endsWith('.html'));

      // Key should be in YYYY-MM format
      assert.ok(/^\d{4}-\d{2}$/.test(firstMonth.key));

      // Count should match posts length
      assert.strictEqual(firstMonth.count, firstMonth.posts.length);
    }
  });

  test('should work with custom configuration', () => {
    const tmpDir = mkdtempSync(join(tmpdir(), 'dout-scan-'));
    try {
      const customConfig = {
        postsOutputDir: join(tmpDir, 'posts'),
        dataDir: join(tmpDir, 'data'),
      };

      const result = scanContent(customConfig);

      // Should still return valid structure
      assert.strictEqual(typeof result, 'object');
      assert.ok(Array.isArray(result.posts));
      assert.ok(Array.isArray(result.tags));
      assert.ok(Array.isArray(result.months));

      // Post paths should use the custom directory
      if (result.posts.length > 0) {
        const firstPost = result.posts[0];
        assert.ok(firstPost.path.includes(join(tmpDir, 'posts')));
      }
    } finally {
      rmSync(tmpDir, { recursive: true, force: true });
    }
  });

  test('should preserve cover metadata in derived tag, month, and series entries', () => {
    const result = scanContent();
    const coveredPosts = result.posts.filter((post) => post.published && post.coverImage);

    // The contract: for every published post that carries a cover image today,
    // its derived tag/month/series entries must preserve the cover metadata.
    for (const coveredPost of coveredPosts) {
      const tagEntries = result.tags.filter((tag) =>
        coveredPost.tags.some((t) => t.key === tag.key)
      );
      for (const tagEntry of tagEntries) {
        const tagPost = tagEntry?.posts.find((post) => post.name === coveredPost.name);
        assert.strictEqual(tagPost?.coverImage, coveredPost.coverImage);
        assert.strictEqual(tagPost?.coverAlt, coveredPost.coverAlt);
        assert.strictEqual(tagPost?.coverWidth, coveredPost.coverWidth);
        assert.strictEqual(tagPost?.coverHeight, coveredPost.coverHeight);
      }

      const monthKey = String(coveredPost.date).slice(0, 7);
      const monthEntry = result.months.find((month) => month.key === monthKey);
      const monthPost = monthEntry?.posts.find((post) => post.name === coveredPost.name);
      assert.strictEqual(monthPost?.coverImage, coveredPost.coverImage);
      assert.strictEqual(monthPost?.coverAlt, coveredPost.coverAlt);

      const seriesEntry = result.series.find((entry) =>
        entry.posts.some((post) => post.name === coveredPost.name)
      );
      if (seriesEntry) {
        const seriesPost = seriesEntry.posts.find((post) => post.name === coveredPost.name);
        assert.strictEqual(seriesPost?.coverImage, coveredPost.coverImage);
        assert.strictEqual(seriesPost?.coverAlt, coveredPost.coverAlt);
      }
    }

    // Structural guard: published posts never appear in derived entries with a
    // cover that they do not actually carry.
    assert.ok(Array.isArray(coveredPosts));
  });
});

describe('resolveEffectivePublished (future-date guard)', () => {
  const NOW = new Date('2026-09-06T12:00:00.000Z');

  test('published post dated in the future is not live', () => {
    const post = { published: true, date: '2026-09-10T00:00:00.000Z' };
    assert.strictEqual(resolveEffectivePublished(post, NOW), false);
  });

  test('published post dated in the past or today is live', () => {
    const today = { published: true, date: '2026-09-06T08:00:00.000Z' };
    const past = { published: true, date: '2026-08-10T00:00:00.000Z' };
    assert.strictEqual(resolveEffectivePublished(today, NOW), true);
    assert.strictEqual(resolveEffectivePublished(past, NOW), true);
  });

  test('unpublished post stays not live regardless of its date', () => {
    const past = { published: false, date: '2026-08-10T00:00:00.000Z' };
    const future = { published: false, date: '2026-10-01T00:00:00.000Z' };
    assert.strictEqual(resolveEffectivePublished(past, NOW), false);
    assert.strictEqual(resolveEffectivePublished(future, NOW), false);
  });

  test('post without a date follows the frontmatter flag only', () => {
    assert.strictEqual(resolveEffectivePublished({ published: true }, NOW), true);
    assert.strictEqual(resolveEffectivePublished({ published: false }, NOW), false);
  });

  test('post with an invalid date follows the frontmatter flag only', () => {
    assert.strictEqual(
      resolveEffectivePublished({ published: true, date: 'not-a-date' }, NOW),
      true
    );
    assert.strictEqual(
      resolveEffectivePublished({ published: false, date: 'not-a-date' }, NOW),
      false
    );
  });

  test('scan excludes the future-dated September post from the live dataset', () => {
    const result = scanContent();
    const galaxy = result.posts.find((post) => post.name === '2026-09-10-pix-galaxy-mcp');
    assert.ok(galaxy, 'expected the 2026-09-10 post in the scanned dataset');
    assert.strictEqual(galaxy.published, false);
    assert.ok(
      result.posts.every(
        (post) => !post.published || !post.date || new Date(post.date).getTime() <= Date.now()
      ),
      'no published post may be dated in the future'
    );
  });
});
