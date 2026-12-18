import { useState } from 'react'
import { Button, Modal } from 'react-bootstrap'
import TrackGrid from '../components/TrackGrid'
import { useAppDispatch, useAppSelector } from '../store'
import { clearLiked, selectLikedDuration, selectLikedTracks } from '../store/likedSlice'
import { playQueue } from '../store/playerSlice'
import { formatDuration } from '../utils'

function Favorites() {
  const dispatch = useAppDispatch()
  const tracks = useAppSelector(selectLikedTracks)
  const duration = useAppSelector(selectLikedDuration)
  const [showConfirm, setShowConfirm] = useState(false)

  if (tracks.length === 0) {
    return (
      <>
        <h1 className="mb-4">Preferiti</h1>
        <p>Non hai ancora preferiti. Tocca il cuore su un brano per aggiungerlo.</p>
      </>
    )
  }

  return (
    <>
      <h1>Preferiti</h1>
      <div className="d-flex flex-wrap align-items-center justify-content-between gap-2 mb-4">
        <p className="text-body-secondary mb-0">
          {tracks.length} {tracks.length === 1 ? 'brano' : 'brani'} · {formatDuration(duration)}
        </p>
        <div className="d-flex gap-2">
          <Button variant="warning" size="sm" onClick={() => dispatch(playQueue(tracks))}>
            Riproduci tutti
          </Button>
          <Button variant="outline-warning" size="sm" onClick={() => setShowConfirm(true)}>
            Svuota
          </Button>
        </div>
      </div>

      <TrackGrid tracks={tracks} />

      <Modal show={showConfirm} onHide={() => setShowConfirm(false)} centered>
        <Modal.Header closeButton>
          <Modal.Title>Svuotare i preferiti?</Modal.Title>
        </Modal.Header>
        <Modal.Body>Tutti i brani salvati verranno tolti dai preferiti.</Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={() => setShowConfirm(false)}>
            Annulla
          </Button>
          <Button
            variant="warning"
            onClick={() => {
              dispatch(clearLiked())
              setShowConfirm(false)
            }}
          >
            Svuota
          </Button>
        </Modal.Footer>
      </Modal>
    </>
  )
}

export default Favorites
