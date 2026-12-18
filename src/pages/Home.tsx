import { useEffect } from 'react'
import { Alert } from 'react-bootstrap'
import Loading from '../components/Loading'
import TrackGrid from '../components/TrackGrid'
import { useAppDispatch, useAppSelector } from '../store'
import { fetchSection, SECTIONS } from '../store/homeSlice'
import { selectRecentTracks } from '../store/recentSlice'

function Home() {
  const dispatch = useAppDispatch()
  const sections = useAppSelector((state) => state.home)
  const recentTracks = useAppSelector(selectRecentTracks)

  useEffect(() => {
    SECTIONS.forEach((name) => dispatch(fetchSection(name)))
  }, [dispatch])

  return (
    <>
      <h1 className="mb-4">Home</h1>
      {recentTracks.length > 0 && (
        <section className="mb-5">
          <h2 className="h4 mb-3">Riprodotti di recente</h2>
          <TrackGrid tracks={recentTracks} />
        </section>
      )}
      {SECTIONS.map((name) => {
        const { status, tracks } = sections[name]
        return (
          <section key={name} className="mb-5">
            <h2 className="h4 mb-3">{name}</h2>
            {status === 'loading' && <Loading />}
            {status === 'failed' && (
              <Alert variant="danger">Non è stato possibile caricare questi brani.</Alert>
            )}
            {status === 'succeeded' && <TrackGrid tracks={tracks} />}
          </section>
        )
      })}
    </>
  )
}

export default Home
