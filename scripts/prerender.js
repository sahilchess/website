// Build-time prerender for crawlers and AI agents.
//
// The site is a client-rendered SPA, so without this every route ships an
// empty <div id="root">, and deep links only work through the 404.html
// redirect (which GitHub Pages serves with a 404 status). This plugin writes
// a real HTML file per route with its own <head> metadata, JSON-LD, and a
// plain-markup copy of the page content. React replaces that markup on load,
// so visitors see the normal app.
//
// It also generates sitemap.xml, llms.txt, and llms-full.txt from src/data.
import fs from 'node:fs'
import path from 'node:path'
import { routes, site, getPostMeta } from '../src/data/pages/metadata.js'
import { homePageData, homeSections } from '../src/data/pages/home.js'
import {
  projects,
  projectCategories,
  projectsPageData,
  getBuildingProjects,
  getFeaturedProjects,
} from '../src/data/pages/projects.js'
import { aboutPageData } from '../src/data/pages/about.js'
import { findMePageData } from '../src/data/pages/findMe.js'
import { navItems } from '../src/data/pages/navigation.js'
import { blogEntries } from '../src/data/blogPages/index.js'
import { renderMarkdownToHtml } from '../src/lib/markdown.js'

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

// ---------- static page markup (mirrors the React components' classes) ----------

const header = (title, description, slim = true) => `
<header class="hero-panel${slim ? ' hero-panel-slim' : ''}"><div class="hero-copy">
<h1 class="page-title${slim ? ' page-title-slim' : ''}">${esc(title)}<span class="title-cursor" aria-hidden="true"></span></h1>
${description ? `<p class="hero-text">${esc(description)}</p>` : ''}
</div></header>`

const projectRow = (project) => `
<li class="home-row${project.link ? ' has-demo' : ''}"><a class="link-row" href="${esc(project.repoUrl)}" rel="noreferrer" target="_blank"><span class="link-main"><span class="link-title">${esc(project.title)}</span><span class="link-desc">${esc(project.description)}</span></span></a>${
  project.link
    ? `<a class="project-demo row-demo" href="${esc(project.link)}" rel="noreferrer" target="_blank">${esc(project.linkLabel ?? 'try')}</a>`
    : ''
}</li>`

function homeBody() {
  const building = getBuildingProjects()
  const featured = getFeaturedProjects().filter((p) => !p.building)
  const column = (section, items, extra = '') => `
<section class="home-column"><h2 class="section-label">${esc(section.label)}</h2><p class="section-note">${esc(section.note)}</p>
${items.length ? `<ul class="link-list">${items.map(projectRow).join('')}</ul>` : ''}${extra}</section>`
  return `<div class="home-page-shell">${header(homePageData.title, homePageData.description, false)}
<div class="home-columns">
${column(homeSections.building, building)}
${column(homeSections.projects, featured, '<p class="section-more"><a href="/projects">all projects →</a></p>')}
${column(homeSections.writing, [])}
</div></div>`
}

function projectsBody() {
  const groups = projectCategories
    .filter((c) => c.key !== 'all')
    .map((category) => {
      const items = projects.filter((p) => p.category === category.key)
      return `<h2 class="section-label">${esc(category.label)}</h2><ul class="link-list">${items.map(projectRow).join('')}</ul>`
    })
    .join('')
  return `${header(projectsPageData.title, projectsPageData.description)}<section class="section-block">${groups}</section>`
}

function aboutBlock(block) {
  if (block.type === 'paragraph') return `<p>${esc(block.text)}</p>`
  if (block.type === 'subheading') return `<h3 class="about-subheading">${esc(block.text)}</h3>`
  if (block.type === 'badges')
    return `<ul class="tag-list">${block.items.map((i) => `<li class="language-badge"><span class="language-signature">${esc(i)}</span></li>`).join('')}</ul>`
  if (block.type === 'list')
    return `<ul class="${esc(block.className ?? 'about-list')}">${block.items.map((i) => `<li>${esc(i)}</li>`).join('')}</ul>`
  return ''
}

function aboutBody() {
  const sections = aboutPageData.sections
    .map(
      (s) =>
        `<section class="about-section"><h2 class="section-label">${esc(s.title)}</h2>${s.blocks.map(aboutBlock).join('')}</section>`,
    )
    .join('')
  return `${header(aboutPageData.title, aboutPageData.description)}<div class="about-body">${sections}</div>`
}

function findMeBody() {
  const links = findMePageData.links
    .map(
      (l) =>
        `<li><a class="link-row" href="${esc(l.href)}"${l.external ? ' rel="noreferrer" target="_blank"' : ''}><span class="link-main"><span class="link-title">${esc(l.label)}</span></span></a></li>`,
    )
    .join('')
  return `${header(findMePageData.title, findMePageData.description)}<section class="section-block"><p class="section-note">${esc(findMePageData.introduction)}</p><ul class="link-list">${links}</ul></section>`
}

function blogBody() {
  if (blogEntries.length === 0) {
    return `${header('blog', 'notes, experiments, and the occasional reflection from the workbench and the terminal.')}<section class="section-block"><div class="coming-soon"><p class="coming-soon-title">coming soon</p><p class="coming-soon-text">i'm restarting the blog. posts will live here once the dust settles.</p></div></section>`
  }
  const items = blogEntries
    .map(
      (p) =>
        `<li><a class="link-row" href="/blog/${esc(p.slug)}"><span class="link-main"><span class="link-title">${esc(p.title)}</span><span class="link-desc">${esc(p.excerpt)}</span></span></a></li>`,
    )
    .join('')
  return `${header('blog', 'notes, experiments, and the occasional reflection from the workbench and the terminal.')}<section class="section-block"><ul class="link-list">${items}</ul></section>`
}

function postBody(post) {
  return `<section class="section-block"><div class="blog-article-shell"><article class="blog-article-main"><h1 class="blog-article-title">${esc(post.title)}</h1><div class="blog-article-body">${renderMarkdownToHtml(post.markdown)}</div></article></div></section>`
}

function shell(pageKey, body) {
  const nav = navItems
    .map((item) => {
      const active = item.href === `/${pageKey}` || (pageKey === 'blog-post' && item.href === '/blog')
      return `<a${active ? ' class="active"' : ''} href="${item.href}"><span class="nav-label">${esc(item.label)}</span></a>`
    })
    .join('')
  return `<main class="app-shell"><nav class="topnav" aria-label="Primary navigation">${nav}</nav><div class="site-frame">${body}</div></main>`
}

// ---------- head rewriting ----------

function setTag(html, pattern, replacement) {
  if (!pattern.test(html)) throw new Error(`prerender: template is missing ${pattern}`)
  return html.replace(pattern, replacement)
}

function renderPage(template, { routeKey, meta, body, canonicalPath = meta.path }) {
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
  html = setTag(html, /<div id="root"><\/div>/, `<div id="root">${shell(routeKey, body)}</div>`)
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
    closeBundle() {
      const templatePath = path.join(outDir, 'index.html')
      const template = fs.readFileSync(templatePath, 'utf8')

      const entries = [
        { file: 'index.html', routeKey: 'home', meta: routes.home, body: homeBody() },
        // /home is a duplicate of / and points its canonical there.
        { file: 'home.html', routeKey: 'home', meta: routes.home, body: homeBody(), inSitemap: false },
        { file: 'projects.html', routeKey: 'projects', meta: routes.projects, body: projectsBody() },
        { file: 'about.html', routeKey: 'about', meta: routes.about, body: aboutBody() },
        { file: 'find-me.html', routeKey: 'find-me', meta: routes['find-me'], body: findMeBody() },
        { file: 'blog.html', routeKey: 'blog', meta: routes.blog, body: blogBody() },
        ...blogEntries.map((post) => ({
          file: `blog/${post.slug}.html`,
          routeKey: 'blog-post',
          meta: getPostMeta(post.slug),
          body: postBody(post),
        })),
      ]

      // GitHub Pages serves /projects from projects.html without a redirect,
      // so URLs stay slash-free and match the canonical tags.
      for (const entry of entries) {
        const target = path.join(outDir, entry.file)
        fs.mkdirSync(path.dirname(target), { recursive: true })
        fs.writeFileSync(target, renderPage(template, entry))
      }

      fs.writeFileSync(path.join(outDir, 'sitemap.xml'), sitemap(entries))
      fs.writeFileSync(path.join(outDir, 'llms.txt'), llmsTxt())
      fs.writeFileSync(path.join(outDir, 'llms-full.txt'), llmsFullTxt())
    },
  }
}
