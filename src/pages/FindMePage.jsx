import PageHeader from '../components/PageHeader'
import { findMePageData } from '../data/pages/findMe'

export default function FindMePage() {
  return (
    <>
      <PageHeader
        description={findMePageData.description}
        slim
        title={findMePageData.title}
      />

      <section className="section-block">
        <p className="section-note">{findMePageData.introduction}</p>
        <ul className="link-list">
          {findMePageData.links.map((link, index) => (
            <li key={link.label}>
              <a
                className="link-row"
                href={link.href}
                rel={link.external ? 'noreferrer' : undefined}
                style={{ '--row-index': index }}
                target={link.external ? '_blank' : undefined}
              >
                <span className="link-main">
                  <span className="link-title">
                    {link.label}
                    {link.external ? (
                      <span className="link-arrow" aria-hidden="true">↗</span>
                    ) : null}
                  </span>
                </span>
              </a>
            </li>
          ))}
        </ul>
      </section>
    </>
  )
}
