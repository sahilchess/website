import PageHeader from '../components/PageHeader'
import { aboutPageData } from '../data/pages/about'

function renderAboutBlock(block, index) {
  if (block.type === 'paragraph') {
    return <p key={index}>{block.text}</p>
  }

  if (block.type === 'subheading') {
    return <h3 className="about-subheading" key={index}>{block.text}</h3>
  }

  if (block.type === 'badges') {
    return (
      <ul className="tag-list" key={index}>
        {block.items.map((signature) => (
          <li className="language-badge" key={signature}>
            <span className="language-signature">{signature}</span>
          </li>
        ))}
      </ul>
    )
  }

  if (block.type === 'list') {
    return (
      <ul className={block.className ?? 'about-list'} key={index}>
        {block.items.map((item) => <li key={item}>{item}</li>)}
      </ul>
    )
  }

  return null
}

export default function AboutPage() {
  return (
    <>
      <PageHeader
        description={aboutPageData.description}
        slim
        title={aboutPageData.title}
      />

      <div className="about-body">
        {aboutPageData.sections.map((section) => (
          <section className="about-section" key={section.title}>
            <h2 className="section-label">{section.title}</h2>
            {section.blocks.map(renderAboutBlock)}
          </section>
        ))}
      </div>
    </>
  )
}
