export interface Track {
  id: string
  title: string
  artist: string
  album?: string
  coverUrl: string
  audioUrl: string
  duration?: string
  type?: "song" | "artist" | "album"
  dateAdded?: string
}

export interface Artist {
  id: string
  name: string
  imageUrl: string
  genre?: string
  followers?: number
}

export interface Playlist {
  id: string
  name: string
  coverUrl: string
  trackCount: number
  createdBy?: string
  tracks?: Track[]
}
