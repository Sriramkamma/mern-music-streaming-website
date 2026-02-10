"use client"

import Image from "next/image"
import { Play } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { useMusic } from "@/context/music-context"
import type { Track } from "@/types/music"

interface SearchResultsProps {
  results: Track[]
}

export default function SearchResults({ results }: SearchResultsProps) {
  const { playTrack } = useMusic()

  if (results.length === 0) {
    return (
      <div className="text-center py-12">
        <p className="text-muted-foreground">No results found. Try a different search term.</p>
      </div>
    )
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
      {results.map((track) => (
        <Card key={track.id} className="overflow-hidden">
          <CardContent className="p-0">
            <div className="flex h-[100px]">
              <div className="relative w-[100px] h-full">
                <Image src={track.coverUrl || "/placeholder.svg"} alt={track.title} fill className="object-cover" />
              </div>
              <div className="flex flex-col justify-between p-3 flex-1">
                <div>
                  <h4 className="font-medium line-clamp-1">{track.title}</h4>
                  <p className="text-sm text-muted-foreground line-clamp-1">{track.artist}</p>
                </div>
                <Button variant="ghost" size="sm" className="w-fit px-2 h-8" onClick={() => playTrack(track)}>
                  <Play className="h-4 w-4 mr-1" />
                  Play
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}
