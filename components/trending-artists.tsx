"use client"

import { useState, useEffect } from "react"
import Image from "next/image"
import Link from "next/link"

import { Card, CardContent } from "@/components/ui/card"
import type { Artist } from "@/types/music"
import { fetchTrendingArtists } from "@/lib/api"

export default function TrendingArtists() {
  const [artists, setArtists] = useState<Artist[]>([])

  useEffect(() => {
    const loadTrendingArtists = async () => {
      try {
        const trendingArtists = await fetchTrendingArtists()
        setArtists(trendingArtists)
      } catch (error) {
        console.error("Error loading trending artists:", error)
      }
    }

    loadTrendingArtists()
  }, [])

  if (artists.length === 0) {
    return (
      <div className="space-y-4">
        {[...Array(5)].map((_, i) => (
          <div key={i} className="flex items-center gap-3 animate-pulse">
            <div className="w-10 h-10 rounded-full bg-muted"></div>
            <div className="h-4 bg-muted rounded w-full"></div>
          </div>
        ))}
      </div>
    )
  }

  return (
    <Card>
      <CardContent className="p-4">
        <div className="space-y-4">
          {artists.map((artist) => (
            <Link
              href={`/artist/${artist.id}`}
              key={artist.id}
              className="flex items-center gap-3 hover:bg-accent p-2 rounded-md transition-colors"
            >
              <Image
                src={artist.imageUrl || "/placeholder.svg"}
                alt={artist.name}
                width={40}
                height={40}
                className="rounded-full object-cover"
              />
              <div className="flex-1 min-w-0">
                <p className="font-medium truncate">{artist.name}</p>
                <p className="text-sm text-muted-foreground truncate">{artist.genre}</p>
              </div>
            </Link>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
