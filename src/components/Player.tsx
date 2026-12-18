import { useEffect, useRef, useState } from 'react'
import { Button, Col, Row } from 'react-bootstrap'
import {
  PauseFill,
  PlayFill,
  Repeat,
  Repeat1,
  Shuffle,
  SkipEndFill,
  SkipStartFill,
  VolumeMuteFill,
  VolumeUpFill,
} from 'react-bootstrap-icons'
import { Link } from 'react-router-dom'
import { getTrack, isPreviewValid } from '../api'
import { useAppDispatch, useAppSelector } from '../store'
import {
  cycleRepeat,
  nextTrack,
  playbackFailed,
  previousTrack,
  selectCurrentTrack,
  selectPlayer,
  setPlaying,
  togglePlay,
  toggleShuffle,
  trackEnded,
  trackStarted,
  type RepeatMode,
} from '../store/playerSlice'
import { formatDuration } from '../utils'
import LikeButton from './LikeButton'
import Slider from './Slider'

interface AudioSource {
  url: string
  playId: number
}

const REPEAT_LABELS: Record<RepeatMode, string> = {
  off: 'Ripetizione spenta',
  all: 'Ripeti tutta la coda',
  one: 'Ripeti questo brano',
}

function Player() {
  const dispatch = useAppDispatch()
  const { queue, currentIndex, playId, isPlaying, failed, shuffle, repeat } =
    useAppSelector(selectPlayer)
  const track = useAppSelector(selectCurrentTrack)

  const audioRef = useRef<HTMLAudioElement>(null)
  const [source, setSource] = useState<AudioSource | null>(null)
  const [currentTime, setCurrentTime] = useState(0)
  const [duration, setDuration] = useState(0)
  const [volume, setVolume] = useState(0.8)

  // prepara il link audio e, se è scaduto, ne chiede uno nuovo
  useEffect(() => {
    if (!track) return

    const controller = new AbortController()
    const { signal } = controller

    const prepare = async () => {
      let url = track.preview
      if (!isPreviewValid(url)) {
        audioRef.current?.pause()
        url = (await getTrack(track.id, signal)).preview
      }
      if (!signal.aborted) setSource({ url, playId })
    }

    prepare().catch(() => {
      if (!signal.aborted) dispatch(playbackFailed())
    })
    return () => controller.abort()
  }, [dispatch, track, playId])

  // ogni nuova partenza comincia dall'inizio
  useEffect(() => {
    if (audioRef.current && source) audioRef.current.currentTime = 0
  }, [source])

  // allinea l'elemento audio allo stato di Redux
  const isReady = source?.playId === playId
  useEffect(() => {
    const audio = audioRef.current
    if (!audio || !isReady) return
    if (!isPlaying) {
      audio.pause()
      return
    }
    audio.play().catch((error: unknown) => {
      // AbortError: play interrotto da una pausa o da un altro brano
      const aborted = error instanceof DOMException && error.name === 'AbortError'
      if (!aborted) dispatch(setPlaying(false))
    })
  }, [dispatch, isPlaying, isReady, source])

  useEffect(() => {
    if (audioRef.current) audioRef.current.volume = volume
  }, [volume])

  const seek = (seconds: number) => {
    if (!audioRef.current) return
    audioRef.current.currentTime = seconds
    setCurrentTime(seconds)
  }

  const isLast = currentIndex >= queue.length - 1

  return (
    <footer className="app-player p-2 px-lg-3">
      <audio
        ref={audioRef}
        src={source?.url}
        onTimeUpdate={(event) => setCurrentTime(event.currentTarget.currentTime)}
        onLoadedMetadata={(event) => setDuration(event.currentTarget.duration)}
        onEnded={() => dispatch(trackEnded())}
        onPause={(event) => {
          // pausa arrivata da fuori, per esempio dai tasti multimediali
          if (isReady && !event.currentTarget.ended) dispatch(setPlaying(false))
        }}
        onPlay={() => dispatch(setPlaying(true))}
        onPlaying={() => {
          if (isReady && track) dispatch(trackStarted(track))
        }}
        onError={() => dispatch(playbackFailed())}
      />

      <Row className="align-items-center gx-2">
        <Col xs={5} lg={4} className="d-flex align-items-center gap-2 text-body">
          {track ? (
            <>
              <img src={track.album.cover_medium} alt="" width={48} height={48} className="rounded flex-shrink-0" />
              <div className="overflow-hidden">
                <p className="small fw-semibold text-truncate mb-0">{track.title}</p>
                {failed ? (
                  <p role="alert" className="small app-accent text-truncate mb-0">
                    Anteprima non disponibile
                  </p>
                ) : (
                  <Link
                    to={`/artista/${encodeURIComponent(track.artist.name)}`}
                    className="app-link d-block small text-truncate"
                  >
                    {track.artist.name}
                  </Link>
                )}
              </div>
              <div className="d-none d-md-block">
                <LikeButton track={track} />
              </div>
            </>
          ) : (
            <p className="small text-body-secondary mb-0">Scegli un brano da ascoltare</p>
          )}
        </Col>

        <Col xs={7} lg={4}>
          <div className="d-flex align-items-center justify-content-center gap-1 gap-md-3">
            <Button
              variant="link"
              className={`p-1 lh-1 ${shuffle ? 'app-accent' : 'text-body-secondary'}`}
              aria-label="Riproduzione casuale"
              aria-pressed={shuffle}
              onClick={() => dispatch(toggleShuffle(queue, currentIndex))}
            >
              <Shuffle aria-hidden="true" />
            </Button>
            <Button
              variant="link"
              className="text-body fs-5 p-1 lh-1"
              aria-label="Brano precedente"
              disabled={!track}
              onClick={() => {
                // dopo i primi 3 secondi torna all'inizio del brano
                if (currentTime > 3) seek(0)
                else dispatch(previousTrack())
              }}
            >
              <SkipStartFill aria-hidden="true" />
            </Button>
            <Button
              variant="warning"
              className="rounded-circle fs-5 p-2 lh-1 d-inline-flex"
              aria-label={isPlaying ? 'Pausa' : 'Riproduci'}
              disabled={!track}
              onClick={() => dispatch(togglePlay())}
            >
              {isPlaying ? <PauseFill aria-hidden="true" /> : <PlayFill aria-hidden="true" />}
            </Button>
            <Button
              variant="link"
              className="text-body fs-5 p-1 lh-1"
              aria-label="Brano successivo"
              disabled={!track || (isLast && repeat !== 'all')}
              onClick={() => dispatch(nextTrack())}
            >
              <SkipEndFill aria-hidden="true" />
            </Button>
            <Button
              variant="link"
              className={`p-1 lh-1 ${repeat === 'off' ? 'text-body-secondary' : 'app-accent'}`}
              aria-label={REPEAT_LABELS[repeat]}
              title={REPEAT_LABELS[repeat]}
              onClick={() => dispatch(cycleRepeat())}
            >
              {repeat === 'one' ? <Repeat1 aria-hidden="true" /> : <Repeat aria-hidden="true" />}
            </Button>
          </div>
          <div className="d-flex align-items-center gap-2 mt-1 text-body-secondary app-time">
            <span>{formatDuration(currentTime)}</span>
            <Slider
              label="Avanzamento del brano"
              className="flex-grow-1"
              value={currentTime}
              max={duration || 1}
              step={0.1}
              valueText={`${formatDuration(currentTime)} di ${formatDuration(duration)}`}
              disabled={!track}
              onChange={seek}
            />
            <span>{formatDuration(duration)}</span>
          </div>
        </Col>

        <Col lg={4} className="d-none d-lg-flex align-items-center justify-content-end gap-2 text-body-secondary">
          {volume === 0 ? <VolumeMuteFill aria-hidden="true" /> : <VolumeUpFill aria-hidden="true" />}
          <Slider label="Volume" value={volume} max={1} step={0.05} onChange={setVolume} />
        </Col>
      </Row>
    </footer>
  )
}

export default Player
