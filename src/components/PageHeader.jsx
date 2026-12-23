// Page hero: the big title with its blinking cursor, plus an optional description.
export default function PageHeader({ title, description, slim = false }) {
  return (
    <header className="hero-panel">
      <div className="hero-copy">
        <h1 className={slim ? 'page-title page-title-slim' : 'page-title'}>
          {title}
          <span className="title-cursor" aria-hidden="true" />
        </h1>
        {description ? <p className="hero-text">{description}</p> : null}
      </div>
    </header>
  )
}
