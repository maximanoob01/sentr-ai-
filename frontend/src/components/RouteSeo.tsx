import { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { FALLBACK_BLOGS } from '../data/fallbackBlogs';
import { resolveRouteMeta, type SeoBlogItem } from '../seo/routeMeta';
import { apiUrl } from '../utils/api';

let cachedBlogs: SeoBlogItem[] | null = null;
let inflightBlogsPromise: Promise<SeoBlogItem[]> | null = null;

function fetchBlogsOnce(): Promise<SeoBlogItem[]> {
  if (cachedBlogs) return Promise.resolve(cachedBlogs);
  if (inflightBlogsPromise) return inflightBlogsPromise;

  inflightBlogsPromise = fetch(apiUrl('/api/blogs/'))
    .then((res) => {
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      return res.json();
    })
    .then((data) => {
      if (Array.isArray(data) && data.length > 0) {
        cachedBlogs = data as SeoBlogItem[];
        return cachedBlogs;
      }
      return FALLBACK_BLOGS;
    })
    .catch(() => FALLBACK_BLOGS)
    .finally(() => {
      inflightBlogsPromise = null;
    });

  return inflightBlogsPromise;
}

function upsertMeta(attr: 'name' | 'property', key: string, content: string): void {
  let el = document.head.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

export const RouteSeo: React.FC = () => {
  const { pathname } = useLocation();
  const [blogs, setBlogs] = useState<readonly SeoBlogItem[]>(() => cachedBlogs || FALLBACK_BLOGS);

  useEffect(() => {
    if (typeof window === 'undefined' || typeof fetch !== 'function') return;
    if (pathname !== '/blog' && !pathname.startsWith('/blog/')) return;
    if (cachedBlogs) {
      setBlogs(cachedBlogs);
      return;
    }

    let cancelled = false;
    fetchBlogsOnce().then((list) => {
      if (!cancelled) {
        setBlogs(list);
      }
    });
    return () => {
      cancelled = true;
    };
  }, [pathname]);

  useEffect(() => {
    const meta = resolveRouteMeta(pathname, blogs);

    document.title = meta.title;
    upsertMeta('name', 'description', meta.description);
    upsertMeta('property', 'og:type', meta.ogType);
    upsertMeta('property', 'og:title', meta.title);
    upsertMeta('property', 'og:description', meta.description);
    upsertMeta('property', 'og:url', meta.canonical);
    upsertMeta('name', 'twitter:title', meta.title);
    upsertMeta('name', 'twitter:description', meta.description);

    let canonical = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.rel = 'canonical';
      document.head.appendChild(canonical);
    }
    canonical.href = meta.canonical;

    const existingScript = document.getElementById('route-jsonld');
    if (existingScript) existingScript.remove();

    if (meta.jsonLd) {
      const script = document.createElement('script');
      script.id = 'route-jsonld';
      script.type = 'application/ld+json';
      script.textContent = JSON.stringify(meta.jsonLd);
      document.head.appendChild(script);
    }
  }, [pathname, blogs]);

  return null;
};
