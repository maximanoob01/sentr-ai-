import React from 'react';
import { cleanup, render, waitFor } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { RouteSeo } from '../components/RouteSeo';
import { FALLBACK_BLOGS } from '../data/fallbackBlogs';
import { DEFAULT_META, resolveRouteMeta, SITE_URL } from '../seo/routeMeta';

describe('RouteSeo and resolveRouteMeta', () => {
  beforeEach(() => {
    document.head.innerHTML = '';
    document.title = '';
    vi.stubGlobal(
      'fetch',
      vi.fn(() =>
        Promise.resolve({
          ok: true,
          json: () => Promise.resolve(FALLBACK_BLOGS),
        } as Response)
      )
    );
  });

  afterEach(() => {
    cleanup();
    vi.unstubAllGlobals();
  });

  it('resolves distinct article metadata, canonical URL, OG tags, and BlogPosting JSON-LD for /blog/:slug', async () => {
    const slug = 'understanding-edr-and-xdr';
    const expectedUrl = `${SITE_URL}/blog/${slug}`;
    const resolved = resolveRouteMeta(`/blog/${slug}`);

    expect(resolved.title).not.toBe(DEFAULT_META.title);
    expect(resolved.description).not.toBe(DEFAULT_META.description);
    expect(resolved.canonical).toBe(expectedUrl);
    expect(resolved.ogType).toBe('article');
    expect(resolved.jsonLd?.['@type']).toBe('BlogPosting');

    render(
      React.createElement(
        MemoryRouter,
        { initialEntries: [`/blog/${slug}`] },
        React.createElement(RouteSeo)
      )
    );

    await waitFor(() => {
      expect(document.title).toBe(resolved.title);
    });

    const descMeta = document.head.querySelector('meta[name="description"]');
    const ogTypeMeta = document.head.querySelector('meta[property="og:type"]');
    const ogTitleMeta = document.head.querySelector('meta[property="og:title"]');
    const ogUrlMeta = document.head.querySelector('meta[property="og:url"]');
    const canonicalLink = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    const jsonLdScript = document.getElementById('route-jsonld');

    expect(descMeta?.getAttribute('content')).toBe(resolved.description);
    expect(ogTypeMeta?.getAttribute('content')).toBe('article');
    expect(ogTitleMeta?.getAttribute('content')).toBe(resolved.title);
    expect(ogUrlMeta?.getAttribute('content')).toBe(expectedUrl);
    expect(canonicalLink?.href).toBe(expectedUrl);
    expect(jsonLdScript).not.toBeNull();
    const parsedJsonLd = JSON.parse(jsonLdScript!.textContent || '{}');
    expect(parsedJsonLd['@type']).toBe('BlogPosting');
    expect(parsedJsonLd.url).toBe(expectedUrl);
  });

  it.each([
    '/products',
    '/products/roadmap',
    '/solutions/hardware',
    '/industries/industrial-operations',
    '/resources',
    '/resources/aindri-platform-overview',
    '/company/partners',
  ])('sets route-specific metadata and canonical for %s', async (routePath) => {
    const resolved = resolveRouteMeta(routePath);
    expect(resolved.title).not.toBe(DEFAULT_META.title);
    expect(resolved.description).not.toBe(DEFAULT_META.description);
    expect(resolved.canonical).toBe(`${SITE_URL}${routePath}`);

    render(
      React.createElement(
        MemoryRouter,
        { initialEntries: [routePath] },
        React.createElement(RouteSeo)
      )
    );

    await waitFor(() => {
      expect(document.title).toBe(resolved.title);
    });

    const canonicalLink = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    const ogUrlMeta = document.head.querySelector('meta[property="og:url"]');
    const ogTypeMeta = document.head.querySelector('meta[property="og:type"]');

    expect(canonicalLink?.href).toBe(`${SITE_URL}${routePath}`);
    expect(ogUrlMeta?.getAttribute('content')).toBe(`${SITE_URL}${routePath}`);
    expect(ogTypeMeta?.getAttribute('content')).toBe('website');
  });
});
