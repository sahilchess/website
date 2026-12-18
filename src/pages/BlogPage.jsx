import PageHeader from '../components/PageHeader'

export default function BlogPage() {
  return (
    <>
      <PageHeader
        description="notes, experiments, and the occasional reflection from the workbench and the terminal."
        slim
        title="blog"
      />

      <section className="section-block">
        <div className="coming-soon">
          <p className="coming-soon-title">coming soon</p>
          <p className="coming-soon-text">
            i&apos;m restarting the blog. posts will live here once the dust settles.
          </p>
        </div>
      </section>
    </>
  )
}
