"use client"

import { useState, useEffect } from "react"
import Image from "next/image"
import Link from "next/link"
import { ListMusic, Plus } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { useUser } from "@/context/user-context"
import type { Playlist } from "@/types/music"
import { fetchUserPlaylists } from "@/lib/api"

export default function UserPlaylists() {
  const [playlists, setPlaylists] = useState<Playlist[]>([])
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

  if (isLoading) {
    return (
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {[...Array(4)].map((_, i) => (
          <div key={i} className="h-[220px] bg-muted animate-pulse rounded-md"></div>
        ))}
      </div>
    )
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-semibold">Your Playlists</h2>
        <Button className="gap-2">
          <Plus className="h-4 w-4" />
          Create Playlist
        </Button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {playlists.length === 0 ? (
          <Card className="col-span-full">
            <CardContent className="flex flex-col items-center justify-center p-6 text-center">
              <ListMusic className="h-12 w-12 text-muted-foreground mb-4" />
              <h3 className="text-xl font-semibold mb-2">No playlists yet</h3>
              <p className="text-muted-foreground mb-4">Create your first playlist to organize your favorite songs</p>
              <Button className="gap-2">
                <Plus className="h-4 w-4" />
                Create Playlist
              </Button>
            </CardContent>
          </Card>
        ) : (
          playlists.map((playlist) => (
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
                    <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                      <Button size="icon" className="rounded-full h-12 w-12">
                        <ListMusic className="h-6 w-6" />
                      </Button>
                    </div>
                  </div>
                  <div className="p-4">
                    <h3 className="font-semibold">{playlist.name}</h3>
                    <p className="text-sm text-muted-foreground">{playlist.trackCount} songs</p>
                  </div>
                </CardContent>
              </Card>
            </Link>
          ))
        )}
      </div>
    </div>
  )
}
