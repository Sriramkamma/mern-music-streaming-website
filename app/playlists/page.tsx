"use client"

import { useState, useEffect } from "react"
import Image from "next/image"
import Link from "next/link"
import { Plus, Search, Grid3X3, List } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import MusicPlayer from "@/components/music-player"
import { useUser } from "@/context/user-context"
import type { Playlist } from "@/types/music"
import { fetchUserPlaylists } from "@/lib/api"

export default function PlaylistsPage() {
  const [playlists, setPlaylists] = useState<Playlist[]>([])
  const [searchQuery, setSearchQuery] = useState("")
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid")
  const [isLoading, setIsLoading] = useState(true)
  const { user } = useUser()

  useEffect(() => {
    const loadPlaylists = async () => {
      if (!user) return

      setIsLoading(true)
      try {
        const userPlaylists = await fetchUserPlaylists(user.id)
        setPlaylists(userPlaylists)
      } catch (error) {
        console.error("Error loading playlists:", error)
      } finally {
        setIsLoading(false)
      }
    }

    loadPlaylists()
  }, [user])

  const filteredPlaylists = playlists.filter((playlist) =>
    playlist.name.toLowerCase().includes(searchQuery.toLowerCase()),
  )

  if (!user) {
    return (
      <div className="flex flex-col min-h-screen">
        <main className="flex-1 container px-4 py-6 md:px-6 md:py-8">
          <div className="text-center py-12">
            <h1 className="text-2xl font-bold mb-4">Sign in to view your playlists</h1>
            <p className="text-muted-foreground mb-6">Create an account to start creating playlists</p>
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
            <h1 className="text-3xl font-bold tracking-tight">Your Playlists</h1>
            <div className="flex items-center gap-4">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Search playlists..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10 w-full md:w-80"
                />
              </div>
              <div className="flex items-center gap-2">
                <Button
                  variant={viewMode === "grid" ? "default" : "ghost"}
                  size="icon"
                  onClick={() => setViewMode("grid")}
                >
                  <Grid3X3 className="h-4 w-4" />
                </Button>
                <Button
                  variant={viewMode === "list" ? "default" : "ghost"}
                  size="icon"
                  onClick={() => setViewMode("list")}
                >
                  <List className="h-4 w-4" />
                </Button>
              </div>
              <Button className="gap-2">
                <Plus className="h-4 w-4" />
                Create Playlist
              </Button>
            </div>
          </div>

          {isLoading ? (
            <div
              className={
                viewMode === "grid"
                  ? "grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6"
                  : "space-y-4"
              }
            >
              {[...Array(8)].map((_, i) => (
                <div key={i} className={viewMode === "grid" ? "space-y-3" : "h-20"}>
                  <div
                    className={
                      viewMode === "grid"
                        ? "aspect-square bg-muted animate-pulse rounded-md"
                        : "h-full bg-muted animate-pulse rounded-md"
                    }
                  ></div>
                  {viewMode === "grid" && (
                    <>
                      <div className="h-4 bg-muted animate-pulse rounded w-3/4"></div>
                      <div className="h-3 bg-muted animate-pulse rounded w-1/2"></div>
                    </>
                  )}
                </div>
              ))}
            </div>
          ) : filteredPlaylists.length === 0 ? (
            <div className="text-center py-12">
              <Plus className="h-16 w-16 mx-auto text-muted-foreground mb-4" />
              <h3 className="text-2xl font-semibold mb-2">
                {searchQuery ? "No playlists found" : "Create your first playlist"}
              </h3>
              <p className="text-muted-foreground mb-6">
                {searchQuery
                  ? "Try searching for something else"
                  : "Start organizing your favorite songs into playlists"}
              </p>
              {!searchQuery && (
                <Button className="gap-2">
                  <Plus className="h-4 w-4" />
                  Create Playlist
                </Button>
              )}
            </div>
          ) : (
            <div
              className={
                viewMode === "grid"
                  ? "grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6"
                  : "space-y-2"
              }
            >
              {filteredPlaylists.map((playlist) => (
                <Link href={`/playlist/${playlist.id}`} key={playlist.id} className="group">
                  {viewMode === "grid" ? (
                    <Card className="overflow-hidden transition-all hover:shadow-md">
                      <CardContent className="p-0">
                        <div className="relative aspect-square">
                          <Image
                            src={playlist.coverUrl || "/placeholder.svg"}
                            alt={playlist.name}
                            fill
                            className="object-cover transition-transform group-hover:scale-105"
                          />
                          <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                            <Button size="icon" className="rounded-full h-12 w-12">
                              <Plus className="h-6 w-6" />
                            </Button>
                          </div>
                        </div>
                        <div className="p-4">
                          <h3 className="font-semibold line-clamp-1">{playlist.name}</h3>
                          <p className="text-sm text-muted-foreground">{playlist.trackCount} songs</p>
                        </div>
                      </CardContent>
                    </Card>
                  ) : (
                    <Card className="transition-colors hover:bg-accent">
                      <CardContent className="p-0">
                        <div className="flex items-center gap-4 p-4">
                          <div className="relative w-16 h-16 rounded overflow-hidden flex-shrink-0">
                            <Image
                              src={playlist.coverUrl || "/placeholder.svg"}
                              alt={playlist.name}
                              fill
                              className="object-cover"
                            />
                          </div>
                          <div className="flex-1 min-w-0">
                            <h3 className="font-semibold line-clamp-1">{playlist.name}</h3>
                            <p className="text-sm text-muted-foreground">{playlist.trackCount} songs</p>
                          </div>
                          <div className="text-sm text-muted-foreground">Created by {playlist.createdBy}</div>
                        </div>
                      </CardContent>
                    </Card>
                  )}
                </Link>
              ))}
            </div>
          )}
        </div>
      </main>
      <MusicPlayer />
    </div>
  )
}
