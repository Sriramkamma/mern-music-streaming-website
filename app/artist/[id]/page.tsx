"use client"

import { useState, useEffect } from "react"
import Image from "next/image"
import { Play, Heart, MoreHorizontal, Shuffle, Users } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import MusicPlayer from "@/components/music-player"
import { useMusic } from "@/context/music-context"
import type { Artist, Track } from "@/types/music"

interface ArtistPageProps {
  params: {
    id: string
  }
}

export default function ArtistPage({ params }: ArtistPageProps) {
  const [artist, setArtist] = useState<Artist | null>(null)
  const [popularTracks, setPopularTracks] = useState<Track[]>([])
  const [albums, setAlbums] = useState<any[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const { playTrack } = useMusic()

  useEffect(() => {
    const loadArtistData = async () => {
      setIsLoading(true)
      try {
        // Mock artist data
        const mockArtist: Artist = {
          id: params.id,
          name: "Chill Wave",
          imageUrl: "/placeholder.svg?height=400&width=400",
          genre: "Electronic",
          followers: 45000,
        }

        const mockTracks: Track[] = [
          {
            id: "track_1",
            title: "Summer Vibes",
            artist: "Chill Wave",
            album: "Beach Days",
            coverUrl: "/placeholder.svg?height=400&width=400",
            audioUrl: "https://commondatastorage.googleapis.com/codeskulptor-assets/Epoq-Lepidoptera.ogg",
            duration: "3:45",
          },
          {
            id: "track_2",
            title: "Ocean Breeze",
            artist: "Chill Wave",
            album: "Beach Days",
            coverUrl: "/placeholder.svg?height=400&width=400",
            audioUrl: "https://commondatastorage.googleapis.com/codeskulptor-assets/Evillaugh.ogg",
            duration: "4:20",
          },
          {
            id: "track_3",
            title: "Sunset Dreams",
            artist: "Chill Wave",
            album: "Midnight Sessions",
            coverUrl: "/placeholder.svg?height=400&width=400",
            audioUrl:
              "https://commondatastorage.googleapis.com/codeskulptor-demos/DDR_assets/Kangaroo_MusiQue_-_The_Neverwritten_Role_Playing_Game.mp3",
            duration: "3:30",
          },
        ]

        setArtist(mockArtist)
        setPopularTracks(mockTracks)
        setAlbums([
          { id: 1, name: "Beach Days", year: 2023, tracks: 12 },
          { id: 2, name: "Midnight Sessions", year: 2022, tracks: 8 },
        ])
      } catch (error) {
        console.error("Error loading artist data:", error)
      } finally {
        setIsLoading(false)
      }
    }

    loadArtistData()
  }, [params.id])

  if (isLoading) {
    return (
      <div className="flex flex-col min-h-screen">
        <main className="flex-1">
          <div className="h-80 bg-muted animate-pulse"></div>
          <div className="container px-4 py-6 space-y-6">
            <div className="h-8 bg-muted animate-pulse rounded w-64"></div>
            <div className="space-y-4">
              {[...Array(5)].map((_, i) => (
                <div key={i} className="h-16 bg-muted animate-pulse rounded-md"></div>
              ))}
            </div>
          </div>
        </main>
        <MusicPlayer />
      </div>
    )
  }

  if (!artist) {
    return (
      <div className="flex flex-col min-h-screen">
        <main className="flex-1 flex items-center justify-center">
          <div className="text-center">
            <h1 className="text-2xl font-bold mb-2">Artist not found</h1>
            <p className="text-muted-foreground">The artist you're looking for doesn't exist.</p>
          </div>
        </main>
        <MusicPlayer />
      </div>
    )
  }

  return (
    <div className="flex flex-col min-h-screen">
      <main className="flex-1">
        {/* Hero Section */}
        <div className="relative h-80 bg-gradient-to-b from-blue-600 to-purple-800">
          <div className="absolute inset-0">
            <Image
              src={artist.imageUrl || "/placeholder.svg"}
              alt={artist.name}
              fill
              className="object-cover opacity-30"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
          </div>
          <div className="absolute bottom-0 left-0 p-6 container">
            <div className="flex items-end gap-6">
              <div className="relative w-60 h-60 rounded-full overflow-hidden shadow-2xl border-4 border-white/20">
                <Image src={artist.imageUrl || "/placeholder.svg"} alt={artist.name} fill className="object-cover" />
              </div>
              <div className="text-white">
                <Badge className="mb-2">Artist</Badge>
                <h1 className="text-5xl font-bold mb-4">{artist.name}</h1>
                <div className="flex items-center gap-4 text-sm">
                  <div className="flex items-center gap-1">
                    <Users className="h-4 w-4" />
                    <span>{artist.followers?.toLocaleString()} followers</span>
                  </div>
                  <span>•</span>
                  <span>{artist.genre}</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Controls */}
        <div className="container px-4 py-6">
          <div className="flex items-center gap-4 mb-8">
            <Button
              size="lg"
              className="rounded-full h-14 w-14 p-0"
              onClick={() => popularTracks.length > 0 && playTrack(popularTracks[0])}
            >
              <Play className="h-6 w-6" />
            </Button>
            <Button variant="outline" size="icon" className="h-10 w-10">
              <Heart className="h-5 w-5" />
            </Button>
            <Button variant="ghost" size="icon" className="h-10 w-10">
              <MoreHorizontal className="h-5 w-5" />
            </Button>
          </div>

          <Tabs defaultValue="popular">
            <TabsList>
              <TabsTrigger value="popular">Popular</TabsTrigger>
              <TabsTrigger value="albums">Albums</TabsTrigger>
              <TabsTrigger value="about">About</TabsTrigger>
            </TabsList>

            <TabsContent value="popular" className="mt-6">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <h2 className="text-xl font-semibold">Popular</h2>
                  <Button variant="ghost" className="gap-2">
                    <Shuffle className="h-4 w-4" />
                    Shuffle
                  </Button>
                </div>

                <div className="space-y-2">
                  {popularTracks.map((track, index) => (
                    <div
                      key={track.id}
                      className="flex items-center gap-4 p-3 rounded-lg hover:bg-accent transition-colors group"
                    >
                      <div className="relative">
                        <span className="text-muted-foreground group-hover:hidden">{index + 1}</span>
                        <Button
                          variant="ghost"
                          size="icon"
                          className="absolute -top-2 -left-2 h-8 w-8 hidden group-hover:flex"
                          onClick={() => playTrack(track)}
                        >
                          <Play className="h-4 w-4" />
                        </Button>
                      </div>
                      <div className="relative w-10 h-10 rounded overflow-hidden">
                        <Image
                          src={track.coverUrl || "/placeholder.svg"}
                          alt={track.title}
                          fill
                          className="object-cover"
                        />
                      </div>
                      <div className="flex-1 min-w-0">
                        <h3 className="font-medium truncate">{track.title}</h3>
                        <p className="text-sm text-muted-foreground truncate">{track.album}</p>
                      </div>
                      <div className="text-sm text-muted-foreground">{track.duration}</div>
                      <Button variant="ghost" size="icon" className="h-8 w-8 opacity-0 group-hover:opacity-100">
                        <MoreHorizontal className="h-4 w-4" />
                      </Button>
                    </div>
                  ))}
                </div>
              </div>
            </TabsContent>

            <TabsContent value="albums" className="mt-6">
              <div className="space-y-4">
                <h2 className="text-xl font-semibold">Albums</h2>
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                  {albums.map((album) => (
                    <div key={album.id} className="group cursor-pointer">
                      <div className="relative aspect-square rounded-lg overflow-hidden mb-3">
                        <Image
                          src="/placeholder.svg?height=300&width=300"
                          alt={album.name}
                          fill
                          className="object-cover transition-transform group-hover:scale-105"
                        />
                        <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                          <Button size="icon" className="rounded-full h-12 w-12">
                            <Play className="h-6 w-6" />
                          </Button>
                        </div>
                      </div>
                      <h3 className="font-semibold">{album.name}</h3>
                      <p className="text-sm text-muted-foreground">
                        {album.year} • {album.tracks} tracks
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </TabsContent>

            <TabsContent value="about" className="mt-6">
              <div className="space-y-6">
                <h2 className="text-xl font-semibold">About {artist.name}</h2>
                <div className="prose prose-neutral dark:prose-invert max-w-none">
                  <p>
                    {artist.name} is a renowned artist in the {artist.genre} genre, known for their unique sound and
                    captivating performances. With over {artist.followers?.toLocaleString()} followers, they have
                    established themselves as a major force in the music industry.
                  </p>
                  <p>
                    Their music blends traditional elements with modern production techniques, creating a distinctive
                    style that has garnered critical acclaim and a devoted fanbase worldwide.
                  </p>
                </div>
                <div className="flex items-center gap-4 pt-4">
                  <div className="text-center">
                    <div className="text-2xl font-bold">{artist.followers?.toLocaleString()}</div>
                    <div className="text-sm text-muted-foreground">Followers</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold">{albums.length}</div>
                    <div className="text-sm text-muted-foreground">Albums</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold">{popularTracks.length}</div>
                    <div className="text-sm text-muted-foreground">Popular Tracks</div>
                  </div>
                </div>
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </main>
      <MusicPlayer />
    </div>
  )
}
