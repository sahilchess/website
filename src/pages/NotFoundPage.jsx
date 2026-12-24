import LostCursor from '../components/LostCursor'
import PageHeader from '../components/PageHeader'
import { notFoundPageData } from '../data/pages/notFound'

export default function NotFoundPage() {
  return (
    <>
      <PageHeader
        description={notFoundPageData.description}
        slim
        title={notFoundPageData.title}
      />

      <section className="section-block">
        <h2 className="section-label">{notFoundPageData.heading}</h2>
        <p className="about-body-text">{notFoundPageData.message}</p>
        <p className="section-more">
          <a href="/home">back home →</a>
        </p>
      </section>

      <section className="section-block">
        <h2 className="section-label">{notFoundPageData.gameHeading}</h2>
        <LostCursor />
      </section>
    </>
  )
}
