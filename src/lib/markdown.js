export function renderMarkdownToHtml(markdown) {
  const lines = markdown.split('\n')
  const htmlParts = []
  const headingIds = new Map()
  let paragraph = []
  let listItems = []
  let blockquote = []

  function getHeadingId(text) {
    const baseId = text
      .toLowerCase()
      .trim()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-|-$/g, '')
    const occurrence = headingIds.get(baseId) ?? 0
    headingIds.set(baseId, occurrence + 1)
    return occurrence === 0 ? baseId : `${baseId}-${occurrence + 1}`
  }

  function flushParagraph() {
    if (paragraph.length > 0) {
      htmlParts.push(`<p>${paragraph.join(' ')}</p>`)
      paragraph = []
    }
  }

  function flushList() {
    if (listItems.length > 0) {
      htmlParts.push(`<ul>${listItems.map((item) => `<li>${item}</li>`).join('')}</ul>`)
      listItems = []
    }
  }

  function flushQuote() {
    if (blockquote.length > 0) {
      htmlParts.push(`<blockquote>${blockquote.join(' ')}</blockquote>`)
      blockquote = []
    }
  }

  lines.forEach((line) => {
    const trimmed = line.trim()

    if (!trimmed) {
      flushParagraph()
      flushList()
      flushQuote()
      return
    }

    if (trimmed.startsWith('# ')) {
      flushParagraph()
      flushList()
      flushQuote()
      return
    }

    if (trimmed.startsWith('## ')) {
      flushParagraph()
      flushList()
      flushQuote()
      const text = trimmed.replace(/^##\s*/, '')
      htmlParts.push(`<h2 id="${getHeadingId(text)}">${text}</h2>`)
      return
    }

    if (trimmed.startsWith('### ')) {
      flushParagraph()
      flushList()
      flushQuote()
      const text = trimmed.replace(/^###\s*/, '')
      htmlParts.push(`<h3 id="${getHeadingId(text)}">${text}</h3>`)
      return
    }

    if (trimmed.startsWith('- ')) {
      flushParagraph()
      flushQuote()
      listItems.push(trimmed.replace(/^-\s*/, ''))
      return
    }

    if (trimmed.startsWith('> ')) {
      flushParagraph()
      flushList()
      blockquote.push(trimmed.replace(/^>\s*/, ''))
      return
    }

    paragraph.push(trimmed)
  })

  flushParagraph()
  flushList()
  flushQuote()

  return htmlParts.join('')
}

export function getMarkdownOutline(markdown) {
  const outline = []
  const headingIds = new Map()

  markdown.split('\n').forEach((line) => {
    const trimmed = line.trim()
    const level = trimmed.startsWith('## ') ? 2 : trimmed.startsWith('### ') ? 3 : 0

    if (!level) {
      return
    }

    const text = trimmed.replace(/^#{2,3}\s*/, '')
    const baseId = text
      .toLowerCase()
      .trim()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-|-$/g, '')
    const occurrence = headingIds.get(baseId) ?? 0
    headingIds.set(baseId, occurrence + 1)
    const heading = {
      id: occurrence === 0 ? baseId : `${baseId}-${occurrence + 1}`,
      text,
    }

    if (level === 2) {
      outline.push({ ...heading, children: [] })
    } else if (outline.length > 0) {
      outline[outline.length - 1].children.push(heading)
    }
  })

  return outline
}
