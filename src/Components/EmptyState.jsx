import { Link } from 'react-router'
import '../Styles/EmptyState.css'

function EmptyState({ title, description, actionLabel, actionTo }) {
  return (
    <section className="empty-state">
      <div className="empty-state__icon" aria-hidden="true">
        <svg viewBox="0 0 24 24">
          <path d="M4 7h16v10H4zM8 7V5h8v2" />
        </svg>
      </div>
      <h2 className="t-display-m">{title}</h2>
      {description && <p>{description}</p>}
      {actionLabel && actionTo && <Link className="empty-state__cta" to={actionTo}>{actionLabel}</Link>}
    </section>
  )
}

export default EmptyState
