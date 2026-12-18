import { Card } from 'react-bootstrap'
import { Link } from 'react-router-dom'
import type { Track } from '../types'
import LikeButton from './LikeButton'
import PlayButton from './PlayButton'

interface TrackCardProps {
  track: Track
  onPlay: () => void
}

function TrackCard({ track, onPlay }: TrackCardProps) {
  return (
    <Card className="h-100 border-0 shadow-sm">
      <div className="position-relative">
        <Card.Img
          variant="top"
          src={track.album.cover_medium}
          alt={`Copertina di ${track.album.title}`}
        />
        <PlayButton
          track={track}
          className="position-absolute bottom-0 start-0 m-2 shadow"
          onPlay={onPlay}
        />
      </div>
      <Card.Body className="p-2">
        <div className="d-flex align-items-center justify-content-between gap-1 mb-1">
          <Card.Title as="h3" className="fs-6 text-truncate mb-0" title={track.title}>
            {track.title}
          </Card.Title>
          <LikeButton track={track} />
        </div>
        <Link
          to={`/artista/${encodeURIComponent(track.artist.name)}`}
          className="app-link d-block small text-truncate"
        >
          {track.artist.name}
        </Link>
        <Link to={`/album/${track.album.id}`} className="app-link d-block small text-truncate">
          {track.album.title}
        </Link>
      </Card.Body>
    </Card>
  )
}

export default TrackCard
