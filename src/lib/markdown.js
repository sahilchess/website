// A small Markdown renderer for blog posts: ## and ### headings, paragraphs,
// - lists, and > quotes. Posts are written by hand, so text is not escaped.

// Gives each heading a unique id, numbering repeats (intro, intro-2, ...).
function createHeadingIds() {
  const seen = new Map()

  return (text) => {
    const base = text
      .toLowerCase()
      .trim()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-|-$/g, '')
    const count = (seen.get(base) ?? 0) + 1
    seen.set(base, count)
    return count === 1 ? base : `${base}-${count}`
  }
}

export function renderMarkdownToHtml(markdown) {
  const html = []
  const headingId = createHeadingIds()
  let block = null // the paragraph, list, or quote currently being collected

  function flush() {
    if (!block) return
    const { tag, lines } = block
    html.push(
      tag === 'ul'
        ? `<ul>${lines.map((line) => `<li>${line}</li>`).join('')}</ul>`
        : `<${tag}>${lines.join(' ')}</${tag}>`,
    )
    block = null
  }

  function collect(tag, text) {
    if (block?.tag !== tag) {
      flush()
      block = { tag, lines: [] }
    }
    block.lines.push(text)
  }

  for (const line of markdown.split('\n')) {
    const trimmed = line.trim()
    const heading = trimmed.match(/^(#{1,3})\s+(.*)$/)

    if (!trimmed) {
      flush()
    } else if (heading) {
      flush()
      // The page renders the post title itself, so the single # line is dropped.
      const [, { length: level }, text] = heading
      if (level > 1) html.push(`<h${level} id="${headingId(text)}">${text}</h${level}>`)
    } else if (trimmed.startsWith('- ')) {
      collect('ul', trimmed.slice(2).trim())
    } else if (trimmed.startsWith('> ')) {
      collect('blockquote', trimmed.slice(2).trim())
    } else {
      collect('p', trimmed)
    }
  }

  flush()
  return html.join('')
}

// The ## sections of a post, each with its ### subsections, for the contents sidebar.
export function getMarkdownOutline(markdown) {
  const outline = []
  const headingId = createHeadingIds()

  for (const line of markdown.split('\n')) {
    const match = line.trim().match(/^(#{2,3})\s+(.*)$/)
    if (!match) continue

    const heading = { id: headingId(match[2]), text: match[2] }
    if (match[1].length === 2) {
      outline.push({ ...heading, children: [] })
    } else {
      outline.at(-1)?.children.push(heading)
    }
  }

  return outline
}
