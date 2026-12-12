import { cleanup, render, screen, waitFor } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { AppContent } from '../App';
import { FALLBACK_BLOGS } from '../data/fallbackBlogs';

describe('AppRoutes (R1 non-placeholder public routes)', () => {
  beforeEach(() => {
    document.head.innerHTML = '';
    vi.stubGlobal('scrollTo', vi.fn());

    class MockIntersectionObserver {
      observe = vi.fn();
      unobserve = vi.fn();
      disconnect = vi.fn();
    }
    vi.stubGlobal('IntersectionObserver', MockIntersectionObserver);

    class MockResizeObserver {
      observe = vi.fn();
      unobserve = vi.fn();
      disconnect = vi.fn();
    }
    vi.stubGlobal('ResizeObserver', MockResizeObserver);

    vi.stubGlobal(
      'matchMedia',
      vi.fn((query: string) => ({
        matches: false,
        media: query,
        onchange: null,
        addListener: vi.fn(),
        removeListener: vi.fn(),
        addEventListener: vi.fn(),
        removeEventListener: vi.fn(),
        dispatchEvent: vi.fn(),
      }))
    );

    vi.stubGlobal(
      'fetch',
      vi.fn((input: RequestInfo | URL) => {
        const url = String(input);
        if (url.includes('/api/blogs/')) {
          return Promise.resolve({
            ok: true,
            json: () => Promise.resolve(FALLBACK_BLOGS),
          } as Response);
        }
        return Promise.resolve({
          ok: true,
          json: () => Promise.resolve([]),
        } as Response);
      })
    );
  });

  afterEach(() => {
    cleanup();
    vi.unstubAllGlobals();
  });

  it.each([
    ['/products', /aindri|products/i],
    ['/products/roadmap', /roadmap/i],
    ['/solutions/hardware', /hardware|lenovo/i],
    ['/industries/industrial-operations', /industrial operations/i],
    ['/resources', /resources|briefs/i],
    ['/resources/aindri-platform-overview', /aindri/i],
    ['/company', /about|sentr ai/i],
    ['/company/partners', /partner/i],
  ])('renders %s without PlaceholderPage, Coming Soon copy, or noindex meta', async (routePath, expectedHeading) => {
    render(
      <MemoryRouter initialEntries={[routePath]}>
        <AppContent />
      </MemoryRouter>
    );

    await waitFor(
      () => {
        const headings = screen.getAllByRole('heading');
        expect(headings.length).toBeGreaterThan(0);
        expect(document.body.textContent || '').toMatch(expectedHeading);
      },
      { timeout: 5000 }
    );

    expect(document.body.textContent || '').not.toMatch(/coming soon/i);
    const robotsNoIndex = document.head.querySelector('meta[name="robots"][content*="noindex"]');
    expect(robotsNoIndex).toBeNull();
  });
});
