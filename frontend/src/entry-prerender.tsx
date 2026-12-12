import { StrictMode } from 'react';
import { StaticRouter } from 'react-router-dom';
import { prerender } from 'react-dom/static';
import { AppContent } from './App';

export { FALLBACK_BLOGS } from './data/fallbackBlogs';
export { PRERENDER_ROUTES, resolveRouteMeta } from './seo/routeMeta';

export async function renderRoute(url: string): Promise<string> {
  const { prelude } = await prerender(
    <StrictMode>
      <StaticRouter location={url}>
        <AppContent />
      </StaticRouter>
    </StrictMode>
  );
  return await new Response(prelude as unknown as BodyInit).text();
}
