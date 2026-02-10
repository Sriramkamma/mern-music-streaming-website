export interface User {
  id: string
  name: string
  email: string
  avatar?: string
  likedSongs?: string[]
  playlists?: string[]
  following?: string[]
}
