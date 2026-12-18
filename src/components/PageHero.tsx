import type { ReactNode } from 'react'
import { Button, Col, Row } from 'react-bootstrap'
import { PlayFill } from 'react-bootstrap-icons'
import { useAppDispatch } from '../store'
import { playQueue } from '../store/playerSlice'
import type { Track } from '../types'

interface PageHeroProps {
  image: string
  imageAlt: string
  rounded?: boolean
  label: string
  title: string
  tracks: Track[]
  children: ReactNode
}

function PageHero({ image, imageAlt, rounded, label, title, tracks, children }: PageHeroProps) {
  const dispatch = useAppDispatch()

  return (
    <Row className="align-items-center text-center text-md-start g-4 mb-4">
      <Col xs={12} md="auto">
        <img
          src={image}
          alt={imageAlt}
          width={200}
          height={200}
          className={`object-fit-cover shadow ${rounded ? 'rounded-circle' : 'rounded-3'}`}
        />
      </Col>
      <Col xs={12} md>
        <p className="small text-body-secondary mb-1">{label}</p>
        <h1 className="fw-bold text-break">{title}</h1>
        <div className="text-body-secondary mb-3">{children}</div>
        <Button
          variant="warning"
          className="d-inline-flex align-items-center gap-1"
          disabled={tracks.length === 0}
          onClick={() => dispatch(playQueue(tracks))}
        >
          <PlayFill aria-hidden="true" />
          Riproduci
        </Button>
      </Col>
    </Row>
  )
}

export default PageHero
