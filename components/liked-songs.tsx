"use client"

import { useState, useEffect } from "react"
import Image from "next/image"
import { Clock, Heart, MoreHorizontal, Play } from "lucide-react"

import { Button } from "@/components/ui/button"
import { useMusic } from "@/context/music-context"
import { useUser } from "@/context/user-context"
import type { Track } from "@/types/music"
import { fetchLikedSongs } from "@/lib/api"

export default function LikedSongs() {
  const [likedSongs, setLikedSongs] = useState<Track[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const { playTrack } = useMusic()
  const { user } = useUser()

  useEffect(() => {
    const loadLikedSongs = async () => {
      if (!user) return

      setIsLoading(true)
      try {
        const songs = await fetchLikedSongs(user.id)
        setLikedSongs(songs)
      } catch (error) {
        console.error("Error loading liked songs:", error)
      } finally {
        setIsLoading(false)
      }
    }

    loadLikedSongs()
  }, [user])

  if (isLoading) {
    return (
      <div className="space-y-4">
        {[...Array(5)].map((_, i) => (
          <div key={i} className="h-16 bg-muted animate-pulse rounded-md"></div>
        ))}
      </div>
    )
  }

  if (likedSongs.length === 0) {
    return (
      <div className="text-center py-12">
        <Heart className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
        <h3 className="text-xl font-semibold mb-2">No liked songs yet</h3>
        <p className="text-muted-foreground">Start exploring and like songs to build your collection</p>
      </div>
    )
  }

  return (
    <div>
      <div className="flex items-center gap-4 mb-6">
        <Button className="gap-2" onClick={() => playTrack(likedSongs[0])}>
          <Play className="h-4 w-4" />
          Play All
        </Button>
      </div>

      <div className="rounded-md border">
        <div className="grid grid-cols-12 gap-4 p-4 text-sm font-medium text-muted-foreground border-b">
          <div className="col-span-1">#</div>
          <div className="col-span-5">Title</div>
          <div className="col-span-3">Album</div>
          <div className="col-span-2">Date Added</div>
          <div className="col-span-1 flex justify-end">
            <Clock className="h-4 w-4" />
          </div>
        </div>

        <div className="divide-y">
          {likedSongs.map((track, index) => (
            <div
              key={track.id}
              className="grid grid-cols-12 gap-4 p-4 items-center hover:bg-accent/50 transition-colors"
            >
              <div className="col-span-1 text-muted-foreground">{index + 1}</div>
              <div className="col-span-5 flex items-center gap-3">
                <div className="relative w-10 h-10 rounded overflow-hidden">
                  <Image src={track.coverUrl || "/placeholder.svg"} alt={track.title} fill className="object-cover" />
                </div>
                <div>
                  <div className="font-medium">{track.title}</div>
                  <div className="text-sm text-muted-foreground">{track.artist}</div>
                </div>
              </div>
              <div className="col-span-3 text-muted-foreground">{track.album}</div>
              <div className="col-span-2 text-muted-foreground">{track.dateAdded || "2 days ago"}</div>
              <div className="col-span-1 flex justify-end items-center gap-2">
                <div className="text-muted-foreground">{track.duration}</div>
                <Button variant="ghost" size="icon" className="h-8 w-8">
                  <MoreHorizontal className="h-4 w-4" />
                </Button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
