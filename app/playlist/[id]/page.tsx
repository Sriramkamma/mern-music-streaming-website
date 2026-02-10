"use client"

import { useState, useEffect } from "react"
import Image from "next/image"
import { Play, Heart, MoreHorizontal, Download, Clock, Plus } from "lucide-react"

import { Button } from "@/components/ui/button"
import MusicPlayer from "@/components/music-player"
import { useMusic } from "@/context/music-context"
import type { Playlist, Track } from "@/types/music"
import { fetchPlaylistTracks } from "@/lib/api"

interface PlaylistPageProps {
  params: {
    id: string
  }
}

export default function PlaylistPage({ params }: PlaylistPageProps) {
  const [playlist, setPlaylist] = useState<Playlist | null>(null)
  const [tracks, setTracks] = useState<Track[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const { playTrack } = useMusic()

  useEffect(() => {
    const loadPlaylistData = async () => {
      setIsLoading(true)
      try {
        // Mock playlist data
        const mockPlaylist: Playlist = {
          id: params.id,
          name: "Workout Mix",
          coverUrl: "/placeholder.svg?height=400&width=400",
          trackCount: 5,
          createdBy: "You",
        }

        const playlistTracks = await fetchPlaylistTracks(params.id)

        setPlaylist(mockPlaylist)
        setTracks(playlistTracks)
      } catch (error) {
        console.error("Error loading playlist data:", error)
      } finally {
        setIsLoading(false)
      }
    }

    loadPlaylistData()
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

  if (!playlist) {
    return (
      <div className="flex flex-col min-h-screen">
        <main className="flex-1 flex items-center justify-center">
          <div className="text-center">
            <h1 className="text-2xl font-bold mb-2">Playlist not found</h1>
            <p className="text-muted-foreground">The playlist you're looking for doesn't exist.</p>
          </div>
        </main>
        <MusicPlayer />
      </div>
    )
  }

  const totalDuration = tracks.reduce((acc, track) => {
    const [minutes, seconds] = (track.duration || "0:00").split(":").map(Number)
    return acc + minutes * 60 + seconds
  }, 0)

  const formatTotalDuration = (seconds: number) => {
    const hours = Math.floor(seconds / 3600)
    const mins = Math.floor((seconds % 3600) / 60)
    if (hours > 0) {
      return `${hours} hr ${mins} min`
    }
    return `${mins} min`
  }

  return (
    <div className="flex flex-col min-h-screen">
      <main className="flex-1">
        {/* Header Section */}
        <div className="relative h-80 bg-gradient-to-b from-indigo-600 to-purple-800">
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
          <div className="absolute bottom-0 left-0 p-6 container">
            <div className="flex items-end gap-6">
              <div className="relative w-60 h-60 rounded-lg overflow-hidden shadow-2xl">
                <Image
                  src={playlist.coverUrl || "/placeholder.svg"}
                  alt={playlist.name}
                  fill
                  className="object-cover"
                />
              </div>
              <div className="text-white">
                <p className="text-sm font-medium mb-2">Playlist</p>
                <h1 className="text-5xl font-bold mb-4">{playlist.name}</h1>
                <div className="flex items-center gap-2 text-sm">
                  <span className="font-medium">{playlist.createdBy}</span>
                  <span>•</span>
                  <span>{tracks.length} songs</span>
                  <span>•</span>
                  <span>{formatTotalDuration(totalDuration)}</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Controls Section */}
        <div className="container px-4 py-6">
          <div className="flex items-center gap-4 mb-8">
            <Button
              size="lg"
              className="rounded-full h-14 w-14 p-0"
              onClick={() => tracks.length > 0 && playTrack(tracks[0])}
              disabled={tracks.length === 0}
            >
              <Play className="h-6 w-6" />
            </Button>
            <Button variant="ghost" size="icon" className="h-10 w-10">
              <Heart className="h-5 w-5" />
            </Button>
            <Button variant="ghost" size="icon" className="h-10 w-10">
              <Download className="h-5 w-5" />
            </Button>
            <Button variant="ghost" size="icon" className="h-10 w-10">
              <MoreHorizontal className="h-5 w-5" />
            </Button>
          </div>

          {/* Songs List */}
          {tracks.length === 0 ? (
            <div className="text-center py-12">
              <Plus className="h-16 w-16 mx-auto text-muted-foreground mb-4" />
              <h3 className="text-2xl font-semibold mb-2">Your playlist is empty</h3>
              <p className="text-muted-foreground mb-6">Add some songs to get started.</p>
              <Button>Find Songs</Button>
            </div>
          ) : (
            <div className="rounded-md">
              <div className="grid grid-cols-12 gap-4 p-4 text-sm font-medium text-muted-foreground border-b border-border/40">
                <div className="col-span-1">#</div>
                <div className="col-span-5">Title</div>
                <div className="col-span-3">Album</div>
                <div className="col-span-2">Date added</div>
                <div className="col-span-1 flex justify-end">
                  <Clock className="h-4 w-4" />
                </div>
              </div>

              <div className="divide-y divide-border/40">
                {tracks.map((track, index) => (
                  <div
                    key={track.id}
                    className="grid grid-cols-12 gap-4 p-4 items-center hover:bg-accent/50 transition-colors group"
                  >
                    <div className="col-span-1">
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
                    </div>
                    <div className="col-span-5 flex items-center gap-3">
                      <div className="relative w-10 h-10 rounded overflow-hidden flex-shrink-0">
                        <Image
                          src={track.coverUrl || "/placeholder.svg"}
                          alt={track.title}
                          fill
                          className="object-cover"
                        />
                      </div>
                      <div className="min-w-0">
                        <div className="font-medium truncate">{track.title}</div>
                        <div className="text-sm text-muted-foreground truncate">{track.artist}</div>
                      </div>
                    </div>
                    <div className="col-span-3 text-muted-foreground truncate">{track.album}</div>
                    <div className="col-span-2 text-muted-foreground">{track.dateAdded || "3 days ago"}</div>
                    <div className="col-span-1 flex justify-end items-center gap-2">
                      <Button variant="ghost" size="icon" className="h-8 w-8 opacity-0 group-hover:opacity-100">
                        <Heart className="h-4 w-4" />
                      </Button>
                      <div className="text-muted-foreground text-sm w-12 text-right">{track.duration}</div>
                      <Button variant="ghost" size="icon" className="h-8 w-8 opacity-0 group-hover:opacity-100">
                        <MoreHorizontal className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </main>
      <MusicPlayer />
    </div>
  )
}
