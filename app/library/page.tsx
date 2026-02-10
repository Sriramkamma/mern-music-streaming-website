"use client"

import { useState, useEffect } from "react"
import Image from "next/image"
import Link from "next/link"
import { Heart, ListMusic, Plus, Search } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import MusicPlayer from "@/components/music-player"
import { useUser } from "@/context/user-context"
import type { Track, Playlist } from "@/types/music"
import { fetchLikedSongs, fetchUserPlaylists } from "@/lib/api"

export default function LibraryPage() {
  const [likedSongs, setLikedSongs] = useState<Track[]>([])
  const [playlists, setPlaylists] = useState<Playlist[]>([])
  const [searchQuery, setSearchQuery] = useState("")
  const [isLoading, setIsLoading] = useState(true)
  const { user } = useUser()

  useEffect(() => {
    const loadLibraryData = async () => {
      if (!user) return

      setIsLoading(true)
      try {
        const [songs, userPlaylists] = await Promise.all([fetchLikedSongs(user.id), fetchUserPlaylists(user.id)])
        setLikedSongs(songs)
        setPlaylists(userPlaylists)
      } catch (error) {
        console.error("Error loading library data:", error)
      } finally {
        setIsLoading(false)
      }
    }

    loadLibraryData()
  }, [user])

  const filteredPlaylists = playlists.filter((playlist) =>
    playlist.name.toLowerCase().includes(searchQuery.toLowerCase()),
  )

  const filteredSongs = likedSongs.filter(
    (song) =>
      song.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      song.artist.toLowerCase().includes(searchQuery.toLowerCase()),
  )

  if (!user) {
    return (
      <div className="flex flex-col min-h-screen">
        <main className="flex-1 container px-4 py-6 md:px-6 md:py-8">
          <div className="text-center py-12">
            <h1 className="text-2xl font-bold mb-4">Sign in to view your library</h1>
            <p className="text-muted-foreground mb-6">Create an account or sign in to access your music library</p>
            <div className="flex gap-4 justify-center">
              <Link href="/login">
                <Button variant="outline">Sign In</Button>
              </Link>
              <Link href="/register">
                <Button>Create Account</Button>
              </Link>
            </div>
          </div>
        </main>
        <MusicPlayer />
      </div>
    )
  }

  return (
    <div className="flex flex-col min-h-screen">
      <main className="flex-1 container px-4 py-6 md:px-6 md:py-8">
        <div className="grid gap-6 md:gap-8">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <h1 className="text-3xl font-bold tracking-tight">Your Library</h1>
            <div className="flex items-center gap-4">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Search in your library..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10 w-full md:w-80"
                />
              </div>
              <Button className="gap-2">
                <Plus className="h-4 w-4" />
                Create Playlist
              </Button>
            </div>
          </div>

          <Tabs defaultValue="all">
            <TabsList>
              <TabsTrigger value="all">All</TabsTrigger>
              <TabsTrigger value="playlists">Playlists</TabsTrigger>
              <TabsTrigger value="liked">Liked Songs</TabsTrigger>
            </TabsList>

            <TabsContent value="all" className="mt-6">
              <div className="grid gap-6">
                {/* Quick Access */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <Link href="/liked">
                    <Card className="overflow-hidden hover:bg-accent/50 transition-colors">
                      <CardContent className="p-0">
                        <div className="flex h-20">
                          <div className="w-20 h-20 bg-gradient-to-br from-purple-600 to-blue-600 flex items-center justify-center">
                            <Heart className="h-8 w-8 text-white" />
                          </div>
                          <div className="flex items-center p-4">
                            <div>
                              <h3 className="font-semibold">Liked Songs</h3>
                              <p className="text-sm text-muted-foreground">{likedSongs.length} songs</p>
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </Link>

                  <Card className="overflow-hidden">
                    <CardContent className="p-0">
                      <div className="flex h-20">
                        <div className="w-20 h-20 bg-gradient-to-br from-green-600 to-emerald-600 flex items-center justify-center">
                          <ListMusic className="h-8 w-8 text-white" />
                        </div>
                        <div className="flex items-center p-4">
                          <div>
                            <h3 className="font-semibold">Recently Played</h3>
                            <p className="text-sm text-muted-foreground">Your recent activity</p>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>

                {/* Playlists Grid */}
                {filteredPlaylists.length > 0 && (
                  <div>
                    <h2 className="text-xl font-semibold mb-4">Playlists</h2>
                    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
                      {filteredPlaylists.map((playlist) => (
                        <Link href={`/playlist/${playlist.id}`} key={playlist.id} className="group">
                          <Card className="overflow-hidden transition-all hover:shadow-md">
                            <CardContent className="p-0">
                              <div className="relative aspect-square">
                                <Image
                                  src={playlist.coverUrl || "/placeholder.svg"}
                                  alt={playlist.name}
                                  fill
                                  className="object-cover transition-transform group-hover:scale-105"
                                />
                              </div>
                              <div className="p-3">
                                <h3 className="font-medium line-clamp-1">{playlist.name}</h3>
                                <p className="text-sm text-muted-foreground">{playlist.trackCount} songs</p>
                              </div>
                            </CardContent>
                          </Card>
                        </Link>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </TabsContent>

            <TabsContent value="playlists" className="mt-6">
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
                {filteredPlaylists.map((playlist) => (
                  <Link href={`/playlist/${playlist.id}`} key={playlist.id} className="group">
                    <Card className="overflow-hidden transition-all hover:shadow-md">
                      <CardContent className="p-0">
                        <div className="relative aspect-square">
                          <Image
                            src={playlist.coverUrl || "/placeholder.svg"}
                            alt={playlist.name}
                            fill
                            className="object-cover transition-transform group-hover:scale-105"
                          />
                        </div>
                        <div className="p-3">
                          <h3 className="font-medium line-clamp-1">{playlist.name}</h3>
                          <p className="text-sm text-muted-foreground">{playlist.trackCount} songs</p>
                        </div>
                      </CardContent>
                    </Card>
                  </Link>
                ))}
              </div>
            </TabsContent>

            <TabsContent value="liked" className="mt-6">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {filteredSongs.map((track) => (
                  <Card key={track.id} className="overflow-hidden">
                    <CardContent className="p-0">
                      <div className="flex h-20">
                        <div className="relative w-20 h-20">
                          <Image
                            src={track.coverUrl || "/placeholder.svg"}
                            alt={track.title}
                            fill
                            className="object-cover"
                          />
                        </div>
                        <div className="flex flex-col justify-center p-3 flex-1">
                          <h4 className="font-medium line-clamp-1">{track.title}</h4>
                          <p className="text-sm text-muted-foreground line-clamp-1">{track.artist}</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </main>
      <MusicPlayer />
    </div>
  )
}
