"use client"

import { useState, useEffect } from "react"
import Image from "next/image"
import { Play } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { useMusic } from "@/context/music-context"
import type { Track } from "@/types/music"
import { fetchFeaturedTracks } from "@/lib/api"

export default function FeaturedMusic() {
  const [featuredTrack, setFeaturedTrack] = useState<Track | null>(null)
  const { playTrack } = useMusic()

  useEffect(() => {
    const loadFeaturedTrack = async () => {
      try {
        const tracks = await fetchFeaturedTracks()
        if (tracks && tracks.length > 0) {
          setFeaturedTrack(tracks[0])
        }
      } catch (error) {
        console.error("Error loading featured track:", error)
      }
    }

    loadFeaturedTrack()
  }, [])

  if (!featuredTrack) {
    return (
      <Card className="w-full h-[300px] animate-pulse bg-muted">
        <CardContent className="p-0 h-full"></CardContent>
      </Card>
    )
  }

  return (
    <Card className="w-full overflow-hidden">
      <CardContent className="p-0 relative">
        <div className="relative h-[300px] w-full">
          <Image
            src={featuredTrack.coverUrl || "/placeholder.svg"}
            alt={featuredTrack.title}
            fill
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
          <div className="absolute bottom-0 left-0 p-6 w-full">
            <div className="flex flex-col gap-2">
              <div className="text-sm font-medium text-primary">Featured Track</div>
              <h3 className="text-2xl md:text-3xl font-bold text-white">{featuredTrack.title}</h3>
              <p className="text-white/80">{featuredTrack.artist}</p>
              <div className="flex gap-4 mt-2">
                <Button className="gap-2" onClick={() => playTrack(featuredTrack)}>
                  <Play className="h-4 w-4" />
                  Play Now
                </Button>
              </div>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
