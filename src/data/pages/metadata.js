// Per-route metadata shared by the app (client-side navigation) and the
// build-time prerender in scripts/prerender.js (what crawlers and AI agents see).
import { blogEntries } from '../blogPages/index.js'
import { demoPath, projects } from './projects.js'

export const site = {
  url: 'https://sahildasari.dev',
  name: 'Sahil Dasari',
  image: 'https://sahildasari.dev/og.png',
  imageAlt: 'Sahil Dasari, student and hardware maker',
  github: 'https://github.com/sahildasari',
  itch: 'https://sahilchess.itch.io',
  // Hackatime user (the Slack member ID), used for the public coding-time stats.
  hackatime: 'U05D9BJD4UC',
}

export const routes = {
  home: {
    path: '/',
    title: 'Sahil Dasari | Home',
    description:
      'Sahil Dasari is a high school maker from Georgia who designs PCBs, builds robots and games, and ships almost all of it on GitHub.',
  },
  projects: {
    path: '/projects',
    title: 'Sahil Dasari | Projects',
    description:
      'Custom PCBs, a mechanical keyboard, an STM32 flight controller, Godot games, and web tools by Sahil Dasari. Most come with a live demo or PCB viewer.',
  },
  about: {
    path: '/about',
    title: 'Sahil Dasari | About',
    description:
      'Sahil Dasari: VEX IQ World Championship qualifier and Innovate Award winner, Hack Club builder, and FBLA and Optimist Oratorical speaker from Georgia.',
  },
  'find-me': {
    path: '/find-me',
    title: 'Sahil Dasari | Find Me',
    description: 'Reach Sahil Dasari on Hack Club Slack, GitHub, itch.io, or by email.',
  },
  terminal: {
    path: '/terminal',
    title: 'Sahil Dasari | Terminal',
    description:
      "A small terminal for exploring Sahil Dasari's projects. Try ls, cat, open, and neofetch.",
  },
  blog: {
    path: '/blog',
    title: 'Sahil Dasari | Blog',
    description: 'Notes from Sahil Dasari on hardware, code, and building things.',
    // Nothing to index until posts exist.
    noindex: blogEntries.length === 0,
  },
}

export function getPostMeta(slug) {
  const post = blogEntries.find((entry) => entry.slug === slug)
  if (!post) return null
  return {
    path: `/blog/${post.slug}`,
    title: `Sahil Dasari | ${post.title}`,
    description: post.excerpt,
    post,
  }
}

// Pages for demos shown on the site: playable games and circuit board viewers.
export function getDemoMeta(path) {
  const project = projects.find((entry) => demoPath(entry) === path)
  if (!project) return null
  return project.embed
    ? {
        path,
        title: `Sahil Dasari | Play ${project.title}`,
        description: `Play ${project.title} in your browser. ${project.description}`,
      }
    : {
        path,
        title: `Sahil Dasari | ${project.title} PCB`,
        description: `Pan and zoom the ${project.title} circuit board in your browser. ${project.description}`,
      }
}

export const notFoundMeta = {
  path: null,
  title: 'Sahil Dasari | Not Found',
  description: 'This page does not exist.',
  noindex: true,
}

// Resolves metadata for the page the app is currently showing.
export function getRouteMeta(pageKey, pathname = '/') {
  const slug = pathname.split('/').filter(Boolean)[1]
  if (pageKey === 'blog-post') return getPostMeta(slug) ?? notFoundMeta
  if (pageKey === 'play' || pageKey === 'pcb') {
    return getDemoMeta(`/${pageKey}/${slug}`) ?? notFoundMeta
  }
  return routes[pageKey] ?? notFoundMeta
}
