import { Alert } from 'react-bootstrap'
import { Link, useParams } from 'react-router-dom'
import Loading from '../components/Loading'
import PageHero from '../components/PageHero'
import TrackList from '../components/TrackList'
import { useGetAlbumQuery } from '../store/deezerApi'
import { formatDuration } from '../utils'

function Album() {
  const { id = '' } = useParams()
  const { currentData: album, isError } = useGetAlbumQuery(id)

  if (isError) {
    return <Alert variant="danger">Non è stato possibile caricare questo album.</Alert>
  }
  if (!album) return <Loading />

  const tracks = album.tracks.data

  return (
    <>
      <PageHero
        image={album.cover_medium}
        imageAlt={`Copertina di ${album.title}`}
        label="Album"
        title={album.title}
        tracks={tracks}
      >
        <Link to={`/artista/${encodeURIComponent(album.artist.name)}`} className="app-link fw-semibold">
          {album.artist.name}
        </Link>
        {' · '}
        {album.release_date.slice(0, 4)}
        {' · '}
        {tracks.length} {tracks.length === 1 ? 'brano' : 'brani'}
        {' · '}
        {formatDuration(album.duration)}
      </PageHero>
      <h2 className="h4">Brani</h2>
      <TrackList tracks={tracks} />
    </>
  )
}

export default Album
