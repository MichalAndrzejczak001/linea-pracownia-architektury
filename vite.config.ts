import { defineConfig, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { ROUTES, buildPath, type RouteId } from './src/i18n/routes'
import { SERVICES } from './src/data/services'
import { PROJECTS } from './src/data/projects'
import { NEWS_SORTED } from './src/data/news'
import { TEAM } from './src/data/people'

const SITE = 'https://linea-architekci.pl'

/**
 * Mapa strony generowana z danych przy każdym buildzie – nowa usługa, projekt, wpis
 * czy osoba w zespole trafia do sitemap.xml (a przez scripts/spa-pages.mjs także
 * do listy podstron z kodem HTTP 200) bez ręcznej edycji pliku.
 */
function sitemap(): Plugin {
  const pages: [RouteId, string?][] = [
    ...(Object.keys(ROUTES) as RouteId[]).map((id): [RouteId] => [id]),
    ...PROJECTS.map((p): [RouteId, string] => ['projects', p.slug]),
    ...NEWS_SORTED.map((n): [RouteId, string] => ['news', n.slug]),
    ...SERVICES.map((s): [RouteId, string] => ['offer', s.slug]),
    ...TEAM.map((m): [RouteId, string] => ['team', m.slug]),
  ]
  return {
    name: 'linea-sitemap',
    apply: 'build',
    generateBundle() {
      const urls = pages.flatMap(([id, param]) => {
        const pl = SITE + buildPath('pl', id, param)
        const en = SITE + buildPath('en', id, param)
        const alt = `<xhtml:link rel="alternate" hreflang="pl" href="${pl}"/><xhtml:link rel="alternate" hreflang="en" href="${en}"/>`
        return [pl, en].map((loc) => `  <url><loc>${loc}</loc>${alt}</url>`)
      })
      this.emitFile({
        type: 'asset',
        fileName: 'sitemap.xml',
        source: [
          '<?xml version="1.0" encoding="UTF-8"?>',
          '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">',
          ...urls,
          '</urlset>',
          '',
        ].join('\n'),
      })
    },
  }
}

// BASE_PATH ustawiany przy publikacji na GitHub Pages (np. /linea-pracownia-architektury/)
export default defineConfig({
  base: process.env.BASE_PATH ?? '/',
  plugins: [react(), tailwindcss(), sitemap()],
})
