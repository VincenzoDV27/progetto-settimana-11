import type { Track } from './types'

export const API_URL = 'https://striveschool-api.herokuapp.com/api/deezer'

export async function searchTracks(query: string, signal?: AbortSignal): Promise<Track[]> {
  const response = await fetch(`${API_URL}/search?q=${encodeURIComponent(query)}`, { signal })
  if (!response.ok) {
    throw new Error(`Errore ${response.status} nella ricerca dei brani`)
  }

  // Deezer può rispondere 200 anche in caso di errore, senza il campo data
  const body: { data?: Track[] } = await response.json()
  if (!body.data) {
    throw new Error('Risposta non valida dal servizio musicale')
  }
  return body.data
}

export async function getTrack(id: number, signal?: AbortSignal): Promise<Track> {
  const response = await fetch(`${API_URL}/track/${id}`, { signal })
  if (!response.ok) {
    throw new Error(`Errore ${response.status} nel recupero del brano`)
  }

  const body: Partial<Track> = await response.json()
  if (!body.id || !body.preview) {
    throw new Error('Anteprima non disponibile')
  }
  return body as Track
}

// i link audio di Deezer contengono la scadenza, in secondi: "exp=1797583876"
export function isPreviewValid(preview: string): boolean {
  if (!preview) return false
  const expiry = preview.match(/exp=(\d+)/)?.[1]
  return !expiry || Number(expiry) * 1000 > Date.now() + 60_000
}
