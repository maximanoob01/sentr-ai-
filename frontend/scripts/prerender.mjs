import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const frontendDir = path.resolve(__dirname, '..');
const distDir = path.join(frontendDir, 'dist');
const tmpDir = path.join(frontendDir, '.prerender-tmp');
const entryPath = path.join(tmpDir, 'entry-prerender.js');

function escapeHtml(value) {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function escapeAttr(value) {
  return escapeHtml(value).replace(/"/g, '&quot;');
}

function replaceOrInsertHeadTag(html, regex, tagHtml) {
  if (regex.test(html)) {
    return html.replace(regex, () => tagHtml);
  }
  return html.replace(/<\/head>/i, () => `  ${tagHtml}\n  </head>`);
}

async function loadBlogs(fallbackBlogs) {
  const apiBase = (process.env.PRERENDER_API_URL || '').trim().replace(/\/$/, '');
  if (!apiBase) return fallbackBlogs;

  try {
    const res = await fetch(`${apiBase}/api/blogs/`, {
      signal: AbortSignal.timeout(5000),
    });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const data = await res.json();
    if (Array.isArray(data) && data.length > 0) {
      return data;
    }
  } catch (err) {
    console.warn(`[prerender] Failed to fetch ${apiBase}/api/blogs/, using fallback blogs:`, err.message);
  }
  return fallbackBlogs;
}

function applyRouteHead(template, meta) {
  let html = template;

  html = replaceOrInsertHeadTag(
    html,
    /<title>[\s\S]*?<\/title>/i,
    `<title>${escapeHtml(meta.title)}</title>`
  );
  html = replaceOrInsertHeadTag(
    html,
    /<meta\s+name=["']description["'][^>]*>/i,
    `<meta name="description" content="${escapeAttr(meta.description)}" />`
  );
  html = replaceOrInsertHeadTag(
    html,
    /<meta\s+property=["']og:type["'][^>]*>/i,
    `<meta property="og:type" content="${escapeAttr(meta.ogType || 'website')}" />`
  );
  html = replaceOrInsertHeadTag(
    html,
    /<meta\s+property=["']og:title["'][^>]*>/i,
    `<meta property="og:title" content="${escapeAttr(meta.title)}" />`
  );
  html = replaceOrInsertHeadTag(
    html,
    /<meta\s+property=["']og:description["'][^>]*>/i,
    `<meta property="og:description" content="${escapeAttr(meta.description)}" />`
  );
  html = replaceOrInsertHeadTag(
    html,
    /<meta\s+property=["']og:url["'][^>]*>/i,
    `<meta property="og:url" content="${escapeAttr(meta.canonical)}" />`
  );
  html = replaceOrInsertHeadTag(
    html,
    /<meta\s+name=["']twitter:title["'][^>]*>/i,
    `<meta name="twitter:title" content="${escapeAttr(meta.title)}" />`
  );
  html = replaceOrInsertHeadTag(
    html,
    /<meta\s+name=["']twitter:description["'][^>]*>/i,
    `<meta name="twitter:description" content="${escapeAttr(meta.description)}" />`
  );
  html = replaceOrInsertHeadTag(
    html,
    /<link\s+rel=["']canonical["'][^>]*>/i,
    `<link rel="canonical" href="${escapeAttr(meta.canonical)}" />`
  );

  // Remove any existing route-level JSON-LD before injecting the current route's JSON-LD
  html = html.replace(/\s*<script\s+id=["']route-jsonld["'][^>]*>[\s\S]*?<\/script>/gi, '');

  if (meta.jsonLd) {
    const safeJson = JSON.stringify(meta.jsonLd).replace(/</g, '\\u003c');
    const scriptTag = `<script id="route-jsonld" type="application/ld+json">${safeJson}</script>`;
    html = html.replace(/<\/head>/i, () => `    ${scriptTag}\n  </head>`);
  }

  return html;
}

async function main() {
  try {
    if (!fs.existsSync(entryPath)) {
      throw new Error(`SSR bundle not found at ${entryPath}`);
    }

    const templatePath = path.join(distDir, 'index.html');
    if (!fs.existsSync(templatePath)) {
      throw new Error(`Client build template not found at ${templatePath}`);
    }
    const template = fs.readFileSync(templatePath, 'utf-8');

    const { renderRoute, PRERENDER_ROUTES, FALLBACK_BLOGS, resolveRouteMeta } = await import(
      pathToFileURL(entryPath).href
    );

    const blogs = await loadBlogs(FALLBACK_BLOGS);
    const blogRoutes = blogs
      .map((b) => (b && typeof b.slug === 'string' ? b.slug.trim() : ''))
      .filter(Boolean)
      .map((slug) => `/blog/${slug}`);

    const allRoutes = Array.from(new Set([...PRERENDER_ROUTES, ...blogRoutes]));

    for (const route of allRoutes) {
      const appHtml = await renderRoute(route);
      const meta = resolveRouteMeta(route, blogs);
      let pageHtml = applyRouteHead(template, meta);

      if (!/<div\s+id=["']root["']><\/div>/i.test(pageHtml)) {
        throw new Error(`Could not locate <div id="root"></div> in template while rendering ${route}`);
      }
      pageHtml = pageHtml.replace(
        /<div\s+id=["']root["']><\/div>/i,
        () => `<div id="root">${appHtml}</div>`
      );

      const outFile =
        route === '/'
          ? path.join(distDir, 'index.html')
          : path.join(distDir, route.replace(/^\/+/, ''), 'index.html');

      fs.mkdirSync(path.dirname(outFile), { recursive: true });
      fs.writeFileSync(outFile, pageHtml, 'utf-8');
    }

    console.log(`[prerender] Successfully prerendered ${allRoutes.length} routes.`);
  } finally {
    fs.rmSync(tmpDir, { recursive: true, force: true });
  }
}

main().catch((err) => {
  console.error('[prerender] Failed:', err);
  process.exit(1);
});
