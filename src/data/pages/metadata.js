// Per-route metadata shared by the app (client-side navigation) and the
// build-time prerender in scripts/prerender.js (what crawlers and AI agents see).
import { blogEntries } from '../blogPages/index.js'

export const site = {
  url: 'https://sahildasari.dev',
  name: 'Sahil Dasari',
  image: 'https://sahildasari.dev/og.png',
  imageAlt: 'Sahil Dasari, student and hardware maker',
  github: 'https://github.com/sahilchess',
  itch: 'https://sahilchess.itch.io',
}

export const routes = {
  home: {
    path: '/',
    title: 'Sahil Dasari | PCBs, robots, and games',
    description:
      'Sahil Dasari is a high school maker from Georgia who designs PCBs, builds robots and games, and ships almost all of it on GitHub.',
  },
  projects: {
    path: '/projects',
    title: 'Projects | Sahil Dasari',
    description:
      'Custom PCBs, a mechanical keyboard, an STM32 flight controller, Godot games, and web tools by Sahil Dasari. Most come with a live demo or PCB viewer.',
  },
  about: {
    path: '/about',
    title: 'About | Sahil Dasari',
    description:
      'Sahil Dasari: VEX IQ World Championship qualifier and Innovate Award winner, Hack Club builder, and FBLA and Optimist Oratorical speaker from Georgia.',
  },
  'find-me': {
    path: '/find-me',
    title: 'Find Me | Sahil Dasari',
    description: 'Reach Sahil Dasari on Hack Club Slack, GitHub, itch.io, or by email.',
  },
  blog: {
    path: '/blog',
    title: 'Blog | Sahil Dasari',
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
    title: `${post.title} | Sahil Dasari`,
    description: post.excerpt,
    post,
  }
}

export const notFoundMeta = {
  path: null,
  title: 'Not found | Sahil Dasari',
  description: 'This page does not exist.',
  noindex: true,
}

// Resolves metadata for the page the app is currently showing.
export function getRouteMeta(pageKey, pathname = '/') {
  if (pageKey === 'blog-post') {
    const slug = pathname.split('/').filter(Boolean)[1]
    return getPostMeta(slug) ?? notFoundMeta
  }
  return routes[pageKey] ?? notFoundMeta
}
