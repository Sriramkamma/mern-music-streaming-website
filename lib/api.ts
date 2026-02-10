import type { Track, Artist, Playlist } from "@/types/music"

// Mock data for the music streaming app
const mockTracks: Track[] = [
  {
    id: "track_1",
    title: "Summer Vibes",
    artist: "Chill Wave",
    album: "Beach Days",
    coverUrl: "/placeholder.svg?height=400&width=400",
    audioUrl: "https://commondatastorage.googleapis.com/codeskulptor-assets/Epoq-Lepidoptera.ogg",
    duration: "3:45",
    type: "song",
  },
  {
    id: "track_2",
    title: "Midnight Dreams",
    artist: "Luna Sky",
    album: "Starlight",
    coverUrl: "/placeholder.svg?height=400&width=400",
    audioUrl: "https://commondatastorage.googleapis.com/codeskulptor-assets/Evillaugh.ogg",
    duration: "4:20",
    type: "song",
  },
  {
    id: "track_3",
    title: "Urban Rhythm",
    artist: "City Beats",
    album: "Downtown",
    coverUrl: "/placeholder.svg?height=400&width=400",
    audioUrl:
      "https://commondatastorage.googleapis.com/codeskulptor-demos/DDR_assets/Kangaroo_MusiQue_-_The_Neverwritten_Role_Playing_Game.mp3",
    duration: "3:10",
    type: "song",
  },
  {
    id: "track_4",
    title: "Electric Pulse",
    artist: "Neon Lights",
    album: "Glow",
    coverUrl: "/placeholder.svg?height=400&width=400",
    audioUrl: "https://commondatastorage.googleapis.com/codeskulptor-assets/Epoq-Lepidoptera.ogg",
    duration: "2:55",
    type: "song",
  },
  {
    id: "track_5",
    title: "Acoustic Morning",
    artist: "Wooden Strings",
    album: "Sunrise",
    coverUrl: "/placeholder.svg?height=400&width=400",
    audioUrl:
      "https://commondatastorage.googleapis.com/codeskulptor-demos/DDR_assets/Kangaroo_MusiQue_-_The_Neverwritten_Role_Playing_Game.mp3",
    duration: "3:30",
    type: "song",
  },
  {
    id: "track_6",
    title: "Jazz Cafe",
    artist: "Smooth Sax",
    album: "Late Night",
    coverUrl: "/placeholder.svg?height=400&width=400",
    audioUrl: "https://commondatastorage.googleapis.com/codeskulptor-assets/Evillaugh.ogg",
    duration: "5:15",
    type: "song",
  },
]

const mockArtists: Artist[] = [
  {
    id: "artist_1",
    name: "Chill Wave",
    imageUrl: "/placeholder.svg?height=200&width=200",
    genre: "Electronic",
    followers: 45000,
  },
  {
    id: "artist_2",
    name: "Luna Sky",
    imageUrl: "/placeholder.svg?height=200&width=200",
    genre: "Pop",
    followers: 32000,
  },
  {
    id: "artist_3",
    name: "City Beats",
    imageUrl: "/placeholder.svg?height=200&width=200",
    genre: "Hip Hop",
    followers: 28000,
  },
  {
    id: "artist_4",
    name: "Neon Lights",
    imageUrl: "/placeholder.svg?height=200&width=200",
    genre: "EDM",
    followers: 50000,
  },
  {
    id: "artist_5",
    name: "Wooden Strings",
    imageUrl: "/placeholder.svg?height=200&width=200",
    genre: "Folk",
    followers: 15000,
  },
]

const mockPlaylists: Playlist[] = [
  {
    id: "playlist_1",
    name: "Workout Mix",
    coverUrl: "/placeholder.svg?height=300&width=300",
    trackCount: 12,
    createdBy: "user_1",
  },
  {
    id: "playlist_2",
    name: "Chill Vibes",
    coverUrl: "/placeholder.svg?height=300&width=300",
    trackCount: 8,
    createdBy: "user_1",
  },
  {
    id: "playlist_3",
    name: "Road Trip",
    coverUrl: "/placeholder.svg?height=300&width=300",
    trackCount: 15,
    createdBy: "user_1",
  },
]

// API functions
export async function fetchFeaturedTracks(): Promise<Track[]> {
  // Simulate API delay
  await new Promise((resolve) => setTimeout(resolve, 800))
  return [mockTracks[0]]
}

export async function fetchNewReleases(): Promise<Track[]> {
  // Simulate API delay
  await new Promise((resolve) => setTimeout(resolve, 1000))
  return mockTracks.slice(0, 4)
}

export async function fetchTrendingArtists(): Promise<Artist[]> {
  // Simulate API delay
  await new Promise((resolve) => setTimeout(resolve, 1200))
  return mockArtists
}

export async function searchTracks(query: string): Promise<Track[]> {
  // Simulate API delay
  await new Promise((resolve) => setTimeout(resolve, 1000))

  // Simple search implementation
  const lowercaseQuery = query.toLowerCase()
  return mockTracks.filter(
    (track) =>
      track.title.toLowerCase().includes(lowercaseQuery) ||
      track.artist.toLowerCase().includes(lowercaseQuery) ||
      (track.album && track.album.toLowerCase().includes(lowercaseQuery)),
  )
}

export async function fetchLikedSongs(userId: string): Promise<Track[]> {
  // Simulate API delay
  await new Promise((resolve) => setTimeout(resolve, 1000))

  // For demo purposes, return some mock tracks
  return mockTracks.slice(0, 3)
}

export async function fetchUserPlaylists(userId: string): Promise<Playlist[]> {
  // Simulate API delay
  await new Promise((resolve) => setTimeout(resolve, 1000))

  // For demo purposes, return mock playlists
  return mockPlaylists
}

export async function fetchPlaylistTracks(playlistId: string): Promise<Track[]> {
  // Simulate API delay
  await new Promise((resolve) => setTimeout(resolve, 1000))

  // For demo purposes, return some mock tracks
  return mockTracks.slice(0, 5)
}
