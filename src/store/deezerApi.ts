import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react'
import { API_URL } from '../api'
import type { Album, Track } from '../types'

// Deezer può rispondere 200 anche in caso di errore: si controlla anche il contenuto
const isValid = (response: Response, body: { error?: unknown } | null) =>
  response.ok && body !== null && !body.error

export const deezerApi = createApi({
  reducerPath: 'deezerApi',
  baseQuery: fetchBaseQuery({ baseUrl: API_URL }),
  endpoints: (build) => ({
    getArtistTracks: build.query<Track[], string>({
      query: (name) => ({
        url: `/search?q=${encodeURIComponent(name)}`,
        validateStatus: isValid,
      }),
      // la ricerca può includere altri artisti: restano solo i brani di quello richiesto
      transformResponse: (body: { data: Track[] }, _meta, name) =>
        body.data.filter((track) => track.artist.name.toLowerCase() === name.toLowerCase()),
    }),
    getAlbum: build.query<Album, string>({
      query: (id) => ({
        url: `/album/${encodeURIComponent(id)}`,
        validateStatus: isValid,
      }),
    }),
  }),
})

export const { useGetArtistTracksQuery, useGetAlbumQuery } = deezerApi
