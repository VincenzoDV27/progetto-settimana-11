import { Spinner } from 'react-bootstrap'

function Loading() {
  return (
    <Spinner animation="border" className="app-accent" role="status">
      <span className="visually-hidden">Caricamento in corso</span>
    </Spinner>
  )
}

export default Loading
