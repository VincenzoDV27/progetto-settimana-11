import { useEffect, useState } from 'react'
import { Alert, Button, ButtonGroup } from 'react-bootstrap'
import { useSearchParams } from 'react-router-dom'
import Loading from '../components/Loading'
import TrackGrid from '../components/TrackGrid'
import { useAppDispatch, useAppSelector } from '../store'
import { searchSongs } from '../store/searchSlice'
import type { Track } from '../types'

type SortKey = 'relevance' | 'title' | 'duration'

interface SortOption {
  key: SortKey
  label: string
}

const SORT_OPTIONS: SortOption[] = [
  { key: 'relevance', label: 'Rilevanza' },
  { key: 'title', label: 'Titolo' },
  { key: 'duration', label: 'Durata' },
]

// toSorted crea una copia: i risultati nello store non cambiano
function sortTracks(tracks: Track[], sort: SortKey): Track[] {
  if (sort === 'title') return tracks.toSorted((a, b) => a.title.localeCompare(b.title, 'it'))
  if (sort === 'duration') return tracks.toSorted((a, b) => a.duration - b.duration)
  return tracks
}

function SearchResults() {
  const [searchParams] = useSearchParams()
  const query = searchParams.get('q')?.trim() ?? ''
  const dispatch = useAppDispatch()
  const { results, status } = useAppSelector((state) => state.search)
  const [sort, setSort] = useState<SortKey>('relevance')

  // se cambia la ricerca, quella precedente viene annullata
  useEffect(() => {
    if (!query) return
    const request = dispatch(searchSongs(query))
    return () => request.abort()
  }, [dispatch, query])

  if (!query) {
    return <h1>Scrivi qualcosa da cercare</h1>
  }

  return (
    <>
      <h1 className="mb-4 text-break">Risultati per “{query}”</h1>
      {status === 'loading' && <Loading />}
      {status === 'failed' && <Alert variant="danger">La ricerca non è riuscita. Riprova.</Alert>}
      {status === 'succeeded' && results.length === 0 && <p>Nessun brano trovato.</p>}
      {status === 'succeeded' && results.length > 0 && (
        <>
          <ButtonGroup size="sm" aria-label="Ordina i risultati" className="mb-3">
            {SORT_OPTIONS.map(({ key, label }) => (
              <Button
                key={key}
                variant={sort === key ? 'warning' : 'outline-warning'}
                aria-pressed={sort === key}
                onClick={() => setSort(key)}
              >
                {label}
              </Button>
            ))}
          </ButtonGroup>
          <TrackGrid tracks={sortTracks(results, sort)} />
        </>
      )}
    </>
  )
}

export default SearchResults
