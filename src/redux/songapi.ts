import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react'
import type { AlbumDetail, ArtistSummary, DeezerError, SongList } from '../types/deezer'

const songApi = createApi({
  reducerPath: 'songApi',
  baseQuery: fetchBaseQuery({
    baseUrl: 'https://striveschool-api.herokuapp.com/api/deezer/',
  }),
  endpoints: (builder) => ({
    getResearchSong: builder.query<SongList, string>({
      query: (songName) => ({
        url: 'search',
        params: {
          q: encodeURIComponent(songName),
        },
      }),
    }),
    // getResearchSong: builder.query<SongList, string>({
    //   query: (songName) => `search?q=${encodeURIComponent(songName)}`,
    // }),
    getArtistDetail: builder.query<ArtistSummary | DeezerError, number>({
      query: (artistId) => `artist/${artistId}`,
    }),
    getArtistTopSongs: builder.query<SongList, number>({
      query: (artistId) => `artist/${artistId}/top?limit=10`,
    }),
    getAlbumDetail: builder.query<AlbumDetail | DeezerError, string>({
      query: (albumId) => `album/${albumId}`,
    }),
    getpop: builder.query<SongList, void>({
      query: () => 'search?q=pop',
    }),
    getrock: builder.query<SongList, void>({
      query: () => 'search?q=rock',
    }),
    gethiphop: builder.query<SongList, void>({
      query: () => 'search?q=hiphop',
    }),
  }),
})

export const {
  useGetResearchSongQuery,
  useGetArtistDetailQuery,
  useGetArtistTopSongsQuery,
  useGetAlbumDetailQuery,
  useGetpopQuery,
  useGetrockQuery,
  useGethiphopQuery,
} = songApi

export default songApi
