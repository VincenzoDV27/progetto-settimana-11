import { Col, Row } from 'react-bootstrap'
import { useAppDispatch } from '../store'
import { playQueue } from '../store/playerSlice'
import type { Track } from '../types'
import TrackCard from './TrackCard'

interface TrackGridProps {
  tracks: Track[]
}

function TrackGrid({ tracks }: TrackGridProps) {
  const dispatch = useAppDispatch()

  return (
    <Row xs={2} md={3} lg={4} xl={6} className="g-3">
      {tracks.map((track, index) => (
        <Col key={track.id}>
          <TrackCard track={track} onPlay={() => dispatch(playQueue(tracks, index))} />
        </Col>
      ))}
    </Row>
  )
}

export default TrackGrid
