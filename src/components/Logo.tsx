import { Link } from 'react-router-dom'

function Logo() {
  return (
    <Link
      to="/"
      className="d-inline-flex align-items-center gap-2 text-body text-decoration-none fw-bold fs-4"
    >
      <svg className="app-logo" viewBox="0 0 28 28" width="28" height="28" aria-hidden="true">
        <rect x="2" y="3" width="24" height="6" rx="3" />
        <rect x="2" y="11" width="15" height="6" rx="3" />
        <rect x="2" y="19" width="20" height="6" rx="3" />
      </svg>
      Epify
    </Link>
  )
}

export default Logo
