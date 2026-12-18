import { Alert } from 'react-bootstrap'
import { useParams } from 'react-router-dom'
import Loading from '../components/Loading'
import PageHero from '../components/PageHero'
import TrackList from '../components/TrackList'
import { useGetArtistTracksQuery } from '../store/deezerApi'

function Artist() {
  const { nome = '' } = useParams()
  // currentData è vuoto mentre si passa da un artista all'altro
  const { currentData: tracks, isError } = useGetArtistTracksQuery(nome)

  if (isError) {
    return <Alert variant="danger">Non è stato possibile caricare questo artista.</Alert>
  }
  if (!tracks) return <Loading />
  if (tracks.length === 0) {
    return (
      <>
        <h1 className="mb-4 text-break">{nome}</h1>
        <p>Nessun brano trovato per questo artista.</p>
      </>
    )
  }

  const { artist, album } = tracks[0]

  return (
    <>
      <PageHero
        image={artist.picture_medium ?? album.cover_medium}
        imageAlt={`Foto di ${artist.name}`}
        rounded
        label="Artista"
        title={artist.name}
        tracks={tracks}
      >
        {tracks.length} {tracks.length === 1 ? 'brano' : 'brani'}
      </PageHero>
      <h2 className="h4">Brani</h2>
      <TrackList tracks={tracks} />
    </>
  )
}

export default Artist
