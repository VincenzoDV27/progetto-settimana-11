import { Link } from 'react-router-dom'

function NotFound() {
  return (
    <div className="text-center py-5">
      <p className="display-1 fw-bold app-accent mb-0">404</p>
      <h1 className="h3 mb-3">Pagina non trovata</h1>
      <p>L'indirizzo che hai aperto non esiste.</p>
      <Link to="/" className="btn btn-warning">
        Torna alla Home
      </Link>
    </div>
  )
}

export default NotFound
