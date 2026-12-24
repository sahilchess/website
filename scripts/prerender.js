// Build-time prerender for crawlers and AI agents.
//
// The site is a client-rendered SPA, so without this every route ships an
// empty <div id="root">, and deep links only work through the 404.html
// redirect (which GitHub Pages serves with a 404 status). This plugin writes
// a real HTML file per route with its own <head> metadata and JSON-LD, with
// the page itself rendered from the same React components the browser runs
// (via src/entry-server.jsx). React replaces that markup on load.
//
// It also generates sitemap.xml, llms.txt, and llms-full.txt from src/data.
import fs from 'node:fs'
import path from 'node:path'
import { createServer } from 'vite'
import { routes, site, getPostMeta, getDemoMeta } from '../src/data/pages/metadata.js'
import {
  demoPath,
  projects,
  projectCategories,
  getBuildingProjects,
} from '../src/data/pages/projects.js'
import { aboutPageData } from '../src/data/pages/about.js'
import { findMePageData } from '../src/data/pages/findMe.js'
import { blogEntries } from '../src/data/blogPages/index.js'

const esc = (value = '') =>
  String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')

const absolute = (routePath) => `${site.url}${routePath === '/' ? '/' : routePath}`
const categoryLabel = Object.fromEntries(projectCategories.map((c) => [c.key, c.label]))

// ---------- structured data ----------

const personId = `${site.url}/#person`
const websiteId = `${site.url}/#website`

const person = {
  '@type': 'Person',
  '@id': personId,
  name: site.name,
  url: `${site.url}/`,
  image: site.image,
  description: routes.home.description,
  address: { '@type': 'PostalAddress', addressRegion: 'GA', addressCountry: 'US' },
  knowsAbout: [
    'PCB design',
    'KiCad',
    'Embedded systems',
    'RP2040',
    'STM32',
    'Robotics',
    'VEX IQ',
    'Game development',
    'Godot',
    'Onshape CAD',
    'Web development',
  ],
  award: 'VEX IQ Robotics World Championship Innovate Award',
  memberOf: { '@type': 'Organization', name: 'Hack Club', url: 'https://hackclub.com' },
  sameAs: [site.github, site.itch],
}

const website = {
  '@type': 'WebSite',
  '@id': websiteId,
  url: `${site.url}/`,
  name: site.name,
  inLanguage: 'en',
  author: { '@id': personId },
}

const projectSchemaType = { hardware: 'CreativeWork', games: 'VideoGame' }

function projectNode(project) {
  const type = projectSchemaType[project.category] ?? 'SoftwareSourceCode'
  const node = {
    '@type': type,
    name: project.title,
    description: project.description,
    url: project.link ?? project.repoUrl,
    author: { '@id': personId },
  }
  if (type === 'SoftwareSourceCode') node.codeRepository = project.repoUrl
  else node.sameAs = project.repoUrl
  return node
}

function jsonLd(routeKey, meta) {
  const graph = [person, website]
  const page = {
    '@id': `${absolute(meta.path)}#webpage`,
    url: absolute(meta.path),
    name: meta.title,
    description: meta.description,
    isPartOf: { '@id': websiteId },
  }

  if (routeKey === 'home' || routeKey === 'about') {
    graph.push({ '@type': 'ProfilePage', ...page, mainEntity: { '@id': personId } })
  } else if (routeKey === 'projects') {
    graph.push({
      '@type': 'CollectionPage',
      ...page,
      mainEntity: {
        '@type': 'ItemList',
        itemListElement: projects.map((project, index) => ({
          '@type': 'ListItem',
          position: index + 1,
          item: projectNode(project),
        })),
      },
    })
  } else if (routeKey === 'blog-post') {
    graph.push({
      '@type': 'BlogPosting',
      ...page,
      headline: meta.post.title,
      author: { '@id': personId },
      datePublished: new Date(meta.post.date).toISOString().slice(0, 10),
    })
  } else {
    graph.push({ '@type': 'WebPage', ...page })
  }

  const json = JSON.stringify({ '@context': 'https://schema.org', '@graph': graph })
  JSON.parse(json) // fail the build on bad data rather than ship broken JSON-LD
  return json.replace(/</g, '\\u003c')
}

// ---------- head rewriting ----------

function setTag(html, pattern, replacement) {
  if (!pattern.test(html)) throw new Error(`prerender: template is missing ${pattern}`)
  return html.replace(pattern, replacement)
}

function renderPage(template, markup, { routeKey, meta, canonicalPath = meta.path }) {
  const url = absolute(canonicalPath)
  let html = template
  html = setTag(html, /<title>[^<]*<\/title>/, `<title>${esc(meta.title)}</title>`)
  html = setTag(html, /(<meta\s+name="description"\s+content=")[^"]*(")/, `$1${esc(meta.description)}$2`)
  html = setTag(html, /(<link rel="canonical" href=")[^"]*(")/, `$1${url}$2`)
  html = setTag(html, /(<meta property="og:url" content=")[^"]*(")/, `$1${url}$2`)
  html = setTag(html, /(<meta property="og:title" content=")[^"]*(")/, `$1${esc(meta.title)}$2`)
  html = setTag(html, /(<meta\s+property="og:description"\s+content=")[^"]*(")/, `$1${esc(meta.description)}$2`)
  html = setTag(html, /(<meta name="twitter:title" content=")[^"]*(")/, `$1${esc(meta.title)}$2`)
  html = setTag(html, /(<meta\s+name="twitter:description"\s+content=")[^"]*(")/, `$1${esc(meta.description)}$2`)
  html = setTag(
    html,
    /<script type="application\/ld\+json">[\s\S]*?<\/script>/,
    `<script type="application/ld+json">${jsonLd(routeKey, meta)}</script>`,
  )
  if (meta.noindex) html = html.replace('</head>', '    <meta name="robots" content="noindex" />\n  </head>')
  // A function, so a "$" in the page text is not read as a replacement pattern.
  html = setTag(html, /<div id="root"><\/div>/, () => `<div id="root">${markup}</div>`)
  return html
}

// ---------- text outputs for AI agents ----------

function projectLine(p) {
  const extra = p.link ? ` (${p.linkLabel ?? 'demo'}: ${p.link})` : ''
  return `- [${p.title}](${p.repoUrl}): ${p.description}${extra}`
}

function llmsTxt() {
  const groups = projectCategories
    .filter((c) => c.key !== 'all')
    .map(
      (c) =>
        `### ${c.label}\n\n${projects
          .filter((p) => p.category === c.key)
          .map(projectLine)
          .join('\n')}`,
    )
    .join('\n\n')

  return `# ${site.name}

> ${routes.home.description}

- High school student in Georgia, US.
- VEX IQ: qualified for the VEX IQ Robotics World Championship and won the Innovate Award there. FRC is next.
- Builds most projects through Hack Club programs (Hackpad, OneKey, Arcade, Advent, Hackcraft).
- Competes in FBLA speaking events and the Optimist Oratorical contest, placing top 3 at state and national level.
- Also does Science Olympiad (Engineering CAD) and USACO.

Currently building: ${getBuildingProjects()
    .map((p) => `${p.title} (${p.description})`)
    .join('; ')}

## Pages

- [Home](${site.url}/): overview, current builds, favorite projects
- [Projects](${site.url}/projects): every project with repo and demo links
- [About](${site.url}/about): background, robotics, Hack Club, speaking, goals
- [Find me](${site.url}/find-me): contact links

## Projects

${groups}

## Contact

${findMePageData.links.map((l) => `- ${l.label}: ${l.href.replace(/\?.*$/, '')}`).join('\n')}

## Optional

- [Full site text](${site.url}/llms-full.txt): every page as plain markdown
`
}

function llmsFullTxt() {
  const about = aboutPageData.sections
    .map((s) => {
      const blocks = s.blocks
        .map((b) => {
          if (b.type === 'paragraph') return b.text
          if (b.type === 'subheading') return `### ${b.text}`
          if (b.type === 'badges') return b.items.join(', ')
          if (b.type === 'list') return b.items.map((i) => `- ${i}`).join('\n')
          return ''
        })
        .join('\n\n')
      return `## ${s.title}\n\n${blocks}`
    })
    .join('\n\n')

  const projectText = projects
    .map(
      (p) =>
        `### ${p.title}\n\nCategory: ${categoryLabel[p.category]}${p.building ? ' (in progress)' : ''}\n\n${p.description}\n\nRepo: ${p.repoUrl}${p.link ? `\n${p.linkLabel ?? 'Demo'}: ${p.link}` : ''}`,
    )
    .join('\n\n')

  const posts = blogEntries
    .map((p) => `## ${p.title}\n\n${p.date}\n\n${p.markdown}`)
    .join('\n\n')

  return `${llmsTxt()}
---

# About

${about}

---

# All projects

${projectText}
${posts ? `\n---\n\n# Blog\n\n${posts}\n` : ''}`
}

function sitemap(entries) {
  const today = new Date().toISOString().slice(0, 10)
  const urls = entries
    .filter((e) => !e.meta.noindex && e.inSitemap !== false)
    .map((e) => `  <url><loc>${absolute(e.meta.path)}</loc><lastmod>${today}</lastmod></url>`)
    .join('\n')
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`
}

// ---------- plugin ----------

export default function prerender() {
  let outDir = 'dist'
  return {
    name: 'site-prerender',
    apply: 'build',
    configResolved(config) {
      outDir = path.resolve(config.root, config.build.outDir)
    },
    async closeBundle() {
      const templatePath = path.join(outDir, 'index.html')
      const template = fs.readFileSync(templatePath, 'utf8')

      const entries = [
        { file: 'index.html', routeKey: 'home', meta: routes.home },
        // /home is a duplicate of / and points its canonical there.
        { file: 'home.html', routeKey: 'home', meta: routes.home, inSitemap: false },
        { file: 'projects.html', routeKey: 'projects', meta: routes.projects },
        { file: 'about.html', routeKey: 'about', meta: routes.about },
        { file: 'find-me.html', routeKey: 'find-me', meta: routes['find-me'] },
        { file: 'terminal.html', routeKey: 'terminal', meta: routes.terminal },
        { file: 'blog.html', routeKey: 'blog', meta: routes.blog },
        ...blogEntries.map((post) => ({
          file: `blog/${post.slug}.html`,
          routeKey: 'blog-post',
          meta: getPostMeta(post.slug),
        })),
        ...projects
          .map(demoPath)
          .filter(Boolean)
          .map((path) => ({
            file: `${path.slice(1)}.html`,
            routeKey: path.split('/')[1],
            meta: getDemoMeta(path),
          })),
      ]

      // A short-lived Vite server compiles the JSX so Node can render the pages.
      const vite = await createServer({
        server: { middlewareMode: true, hmr: false, watch: null },
        appType: 'custom',
        logLevel: 'error',
      })
      const { render } = await vite.ssrLoadModule('/src/entry-server.jsx')

      // GitHub Pages serves /projects from projects.html without a redirect,
      // so URLs stay slash-free and match the canonical tags.
      for (const entry of entries) {
        const target = path.join(outDir, entry.file)
        fs.mkdirSync(path.dirname(target), { recursive: true })
        fs.writeFileSync(target, renderPage(template, render(entry.meta.path), entry))
      }
      await vite.close()

      fs.writeFileSync(path.join(outDir, 'sitemap.xml'), sitemap(entries))
      fs.writeFileSync(path.join(outDir, 'llms.txt'), llmsTxt())
      fs.writeFileSync(path.join(outDir, 'llms-full.txt'), llmsFullTxt())
    },
  }
}
