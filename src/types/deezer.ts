export interface ArtistSummary {
  id: number
  name: string
  picture?: string
  picture_small?: string
  picture_medium?: string
}

export interface AlbumSummary {
  id: number
  title: string
  cover?: string
  cover_medium?: string
}

export interface Song {
  id: number
  title: string
  duration: number
  preview?: string
  artist?: ArtistSummary
  album?: AlbumSummary
}

export interface SongList {
  data: Song[]
}

export interface AlbumDetail extends AlbumSummary {
  artist?: ArtistSummary
  duration?: number
  release_date?: string
  tracks?: SongList
}

export interface DeezerError {
  error: {
    message: string
  }
}
