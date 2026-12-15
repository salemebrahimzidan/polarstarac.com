import { renderToString } from 'react-dom/server'
import { StaticRouter } from 'react-router-dom'
import { AppRoutes } from './app/App.tsx'
import { headSnapshot, resetHead } from './components/Seo.tsx'
import { publicPaths } from './content/paths.ts'
import { SITE_URL } from './content/site.ts'

export { publicPaths, SITE_URL }

export function render(url: string) {
  resetHead()
  const html = renderToString(
    <StaticRouter location={url}>
      <AppRoutes />
    </StaticRouter>,
  )
  return { html, head: headSnapshot }
}
