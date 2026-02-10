"use client"

import { useState, useEffect } from "react"
import Image from "next/image"
import Link from "next/link"
import { TrendingUp, Users, Play, Crown } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import MusicPlayer from "@/components/music-player"
import { useMusic } from "@/context/music-context"
import type { Artist, Track } from "@/types/music"
import { fetchTrendingArtists, fetchNewReleases } from "@/lib/api"

export default function TrendingPage() {
  const [trendingArtists, setTrendingArtists] = useState<Artist[]>([])
  const [trendingTracks, setTrendingTracks] = useState<Track[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const { playTrack } = useMusic()

  useEffect(() => {
    const loadTrendingData = async () => {
      setIsLoading(true)
      try {
        const [artists, tracks] = await Promise.all([fetchTrendingArtists(), fetchNewReleases()])
        setTrendingArtists(artists)
        setTrendingTracks(tracks)
      } catch (error) {
        console.error("Error loading trending data:", error)
      } finally {
        setIsLoading(false)
      }
    }

    loadTrendingData()
  }, [])

  if (isLoading) {
    return (
      <div className="flex flex-col min-h-screen">
        <main className="flex-1 container px-4 py-6 md:px-6 md:py-8">
          <div className="space-y-6">
            <div className="h-12 bg-muted animate-pulse rounded-md w-64"></div>
            <div className="grid md:grid-cols-2 gap-8">
              <div className="space-y-4">
                <div className="h-8 bg-muted animate-pulse rounded w-48"></div>
                {[...Array(5)].map((_, i) => (
                  <div key={i} className="h-20 bg-muted animate-pulse rounded-md"></div>
                ))}
              </div>
              <div className="space-y-4">
                <div className="h-8 bg-muted animate-pulse rounded w-48"></div>
                {[...Array(5)].map((_, i) => (
                  <div key={i} className="h-20 bg-muted animate-pulse rounded-md"></div>
                ))}
              </div>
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
          <div className="flex items-center gap-4">
            <TrendingUp className="h-8 w-8 text-primary" />
            <h1 className="text-3xl font-bold tracking-tight">Trending Now</h1>
          </div>

          <div className="grid lg:grid-cols-2 gap-8">
            {/* Trending Artists */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Crown className="h-5 w-5 text-yellow-500" />
                  Top Artists This Week
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {trendingArtists.map((artist, index) => (
                  <Link
                    href={`/artist/${artist.id}`}
                    key={artist.id}
                    className="flex items-center gap-4 p-3 rounded-lg hover:bg-accent transition-colors"
                  >
                    <div className="flex items-center justify-center w-8 h-8 rounded-full bg-primary text-primary-foreground text-sm font-bold">
                      {index + 1}
                    </div>
                    <div className="relative w-12 h-12 rounded-full overflow-hidden">
                      <Image
                        src={artist.imageUrl || "/placeholder.svg"}
                        alt={artist.name}
                        fill
                        className="object-cover"
                      />
                    </div>
                    <div className="flex-1 min-w-0">
                      <h3 className="font-semibold truncate">{artist.name}</h3>
                      <div className="flex items-center gap-2">
                        <p className="text-sm text-muted-foreground">{artist.genre}</p>
                        <Badge variant="secondary" className="text-xs">
                          <Users className="h-3 w-3 mr-1" />
                          {artist.followers?.toLocaleString()}
                        </Badge>
                      </div>
                    </div>
                    {index === 0 && (
                      <Badge className="bg-yellow-500 hover:bg-yellow-600">
                        <Crown className="h-3 w-3 mr-1" />
                        #1
                      </Badge>
                    )}
                  </Link>
                ))}
              </CardContent>
            </Card>

            {/* Trending Tracks */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <TrendingUp className="h-5 w-5 text-green-500" />
                  Hot Tracks
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {trendingTracks.map((track, index) => (
                  <div
                    key={track.id}
                    className="flex items-center gap-4 p-3 rounded-lg hover:bg-accent transition-colors group"
                  >
                    <div className="flex items-center justify-center w-8 h-8 rounded-full bg-green-500 text-white text-sm font-bold">
                      {index + 1}
                    </div>
                    <div className="relative w-12 h-12 rounded overflow-hidden">
                      <Image
                        src={track.coverUrl || "/placeholder.svg"}
                        alt={track.title}
                        fill
                        className="object-cover"
                      />
                    </div>
                    <div className="flex-1 min-w-0">
                      <h3 className="font-semibold truncate">{track.title}</h3>
                      <p className="text-sm text-muted-foreground truncate">{track.artist}</p>
                    </div>
                    <Button
                      variant="ghost"
                      size="icon"
                      className="opacity-0 group-hover:opacity-100 transition-opacity"
                      onClick={() => playTrack(track)}
                    >
                      <Play className="h-4 w-4" />
                    </Button>
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>

          {/* Trending Charts */}
          <Card>
            <CardHeader>
              <CardTitle>Global Charts</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid md:grid-cols-3 gap-6">
                {["Top 50 Global", "Viral 50 Global", "New Music Friday"].map((chart, index) => (
                  <div key={chart} className="group cursor-pointer">
                    <div className="relative aspect-square rounded-lg overflow-hidden mb-3">
                      <div className="absolute inset-0 bg-gradient-to-br from-purple-500 via-pink-500 to-red-500">
                        <div className="absolute inset-0 bg-black/20" />
                        <div className="absolute inset-0 flex items-center justify-center">
                          <div className="text-center text-white">
                            <TrendingUp className="h-12 w-12 mx-auto mb-2" />
                            <h3 className="text-lg font-bold">{chart}</h3>
                          </div>
                        </div>
                      </div>
                      <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                        <Button size="icon" className="rounded-full h-12 w-12">
                          <Play className="h-6 w-6" />
                        </Button>
                      </div>
                    </div>
                    <h3 className="font-semibold">{chart}</h3>
                    <p className="text-sm text-muted-foreground">Updated daily</p>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </main>
      <MusicPlayer />
    </div>
  )
}
