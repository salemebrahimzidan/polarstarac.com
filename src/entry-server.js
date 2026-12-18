import { jsx as _jsx } from "react/jsx-runtime";
import { renderToString } from 'react-dom/server';
import { StaticRouter } from 'react-router-dom';
import { AppRoutes } from './app/App.tsx';
import { headSnapshot, resetHead } from './components/Seo.tsx';
import { publicPaths } from './content/paths.ts';
import { SITE_URL } from './content/site.ts';
export { publicPaths, SITE_URL };
export function render(url) {
    resetHead();
    const html = renderToString(_jsx(StaticRouter, { location: url, children: _jsx(AppRoutes, {}) }));
    return { html, head: headSnapshot };
}
