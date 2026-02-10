"use client"

import { useState, useEffect } from "react"
import Image from "next/image"
import { Calendar, Play } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import MusicPlayer from "@/components/music-player"
import { useMusic } from "@/context/music-context"
import type { Track } from "@/types/music"
import { fetchNewReleases } from "@/lib/api"

export default function NewReleasesPage() {
  const [newReleases, setNewReleases] = useState<Track[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const { playTrack } = useMusic()

  useEffect(() => {
    const loadNewReleases = async () => {
      setIsLoading(true)
      try {
        // For demo, we'll get more tracks by calling the API multiple times
        const releases = await fetchNewReleases()
        // Simulate more releases by duplicating with different IDs
        const moreReleases = releases.map((track, index) => ({
          ...track,
          id: `${track.id}_extended_${index}`,
          title: `${track.title} (Extended)`,
        }))
        setNewReleases([...releases, ...moreReleases])
      } catch (error) {
        console.error("Error loading new releases:", error)
      } finally {
        setIsLoading(false)
      }
    }

    loadNewReleases()
  }, [])

  if (isLoading) {
    return (
      <div className="flex flex-col min-h-screen">
        <main className="flex-1 container px-4 py-6 md:px-6 md:py-8">
          <div className="space-y-6">
            <div className="h-12 bg-muted animate-pulse rounded-md w-64"></div>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
              {[...Array(10)].map((_, i) => (
                <div key={i} className="space-y-3">
                  <div className="aspect-square bg-muted animate-pulse rounded-md"></div>
                  <div className="h-4 bg-muted animate-pulse rounded w-3/4"></div>
                  <div className="h-3 bg-muted animate-pulse rounded w-1/2"></div>
                </div>
              ))}
            </div>
          </div>
        </main>
        <MusicPlayer />
      </div>
    )
  }

  const thisWeek = newReleases.slice(0, 4)
  const lastWeek = newReleases.slice(4, 8)
  const allReleases = newReleases

  return (
    <div className="flex flex-col min-h-screen">
      <main className="flex-1 container px-4 py-6 md:px-6 md:py-8">
        <div className="grid gap-6 md:gap-8">
          <div className="flex items-center gap-4">
            <Calendar className="h-8 w-8 text-primary" />
            <h1 className="text-3xl font-bold tracking-tight">New Releases</h1>
          </div>

          <Tabs defaultValue="all">
            <TabsList>
              <TabsTrigger value="all">All</TabsTrigger>
              <TabsTrigger value="this-week">This Week</TabsTrigger>
              <TabsTrigger value="last-week">Last Week</TabsTrigger>
            </TabsList>

            <TabsContent value="all" className="mt-6">
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
                {allReleases.map((track) => (
                  <Card key={track.id} className="group overflow-hidden">
                    <CardContent className="p-0">
                      <div className="relative aspect-square">
                        <Image
                          src={track.coverUrl || "/placeholder.svg"}
                          alt={track.title}
                          fill
                          className="object-cover transition-transform group-hover:scale-105"
                        />
                        <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                          <Button size="icon" className="rounded-full h-12 w-12" onClick={() => playTrack(track)}>
                            <Play className="h-6 w-6" />
                          </Button>
                        </div>
                      </div>
                      <div className="p-4">
                        <h3 className="font-semibold line-clamp-1">{track.title}</h3>
                        <p className="text-sm text-muted-foreground line-clamp-1">{track.artist}</p>
                        <p className="text-xs text-muted-foreground mt-1">{track.album}</p>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>

            <TabsContent value="this-week" className="mt-6">
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
                {thisWeek.map((track) => (
                  <Card key={track.id} className="group overflow-hidden">
                    <CardContent className="p-0">
                      <div className="relative aspect-square">
                        <Image
                          src={track.coverUrl || "/placeholder.svg"}
                          alt={track.title}
                          fill
                          className="object-cover transition-transform group-hover:scale-105"
                        />
                        <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                          <Button size="icon" className="rounded-full h-12 w-12" onClick={() => playTrack(track)}>
                            <Play className="h-6 w-6" />
                          </Button>
                        </div>
                      </div>
                      <div className="p-4">
                        <h3 className="font-semibold line-clamp-1">{track.title}</h3>
                        <p className="text-sm text-muted-foreground line-clamp-1">{track.artist}</p>
                        <p className="text-xs text-muted-foreground mt-1">New this week</p>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>

            <TabsContent value="last-week" className="mt-6">
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
                {lastWeek.map((track) => (
                  <Card key={track.id} className="group overflow-hidden">
                    <CardContent className="p-0">
                      <div className="relative aspect-square">
                        <Image
                          src={track.coverUrl || "/placeholder.svg"}
                          alt={track.title}
                          fill
                          className="object-cover transition-transform group-hover:scale-105"
                        />
                        <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                          <Button size="icon" className="rounded-full h-12 w-12" onClick={() => playTrack(track)}>
                            <Play className="h-6 w-6" />
                          </Button>
                        </div>
                      </div>
                      <div className="p-4">
                        <h3 className="font-semibold line-clamp-1">{track.title}</h3>
                        <p className="text-sm text-muted-foreground line-clamp-1">{track.artist}</p>
                        <p className="text-xs text-muted-foreground mt-1">Last week</p>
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
