"use client"

import type React from "react"

import { useState } from "react"
import { Search } from "lucide-react"

import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import MusicPlayer from "@/components/music-player"
import SearchResults from "@/components/search-results"
import type { Track } from "@/types/music"
import { searchTracks } from "@/lib/api"

export default function SearchPage() {
  const [query, setQuery] = useState("")
  const [results, setResults] = useState<Track[]>([])
  const [isSearching, setIsSearching] = useState(false)

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!query.trim()) return

    setIsSearching(true)
    try {
      const searchResults = await searchTracks(query)
      setResults(searchResults)
    } catch (error) {
      console.error("Error searching tracks:", error)
    } finally {
      setIsSearching(false)
    }
  }

  return (
    <div className="flex flex-col min-h-screen">
      <main className="flex-1 container px-4 py-6 md:px-6 md:py-8">
        <div className="grid gap-6 md:gap-8">
          <div>
            <h1 className="text-3xl font-bold tracking-tight mb-4">Search</h1>
            <form onSubmit={handleSearch} className="flex gap-2 max-w-xl">
              <Input
                type="search"
                placeholder="Search for songs, artists, or albums..."
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                className="flex-1"
              />
              <Button type="submit" disabled={isSearching}>
                <Search className="h-4 w-4 mr-2" />
                {isSearching ? "Searching..." : "Search"}
              </Button>
            </form>
          </div>

          <Tabs defaultValue="all">
            <TabsList>
              <TabsTrigger value="all">All</TabsTrigger>
              <TabsTrigger value="songs">Songs</TabsTrigger>
              <TabsTrigger value="artists">Artists</TabsTrigger>
              <TabsTrigger value="albums">Albums</TabsTrigger>
            </TabsList>
            <TabsContent value="all" className="mt-6">
              <SearchResults results={results} />
            </TabsContent>
            <TabsContent value="songs" className="mt-6">
              <SearchResults results={results.filter((track) => track.type === "song")} />
            </TabsContent>
            <TabsContent value="artists" className="mt-6">
              <SearchResults results={results.filter((track) => track.type === "artist")} />
            </TabsContent>
            <TabsContent value="albums" className="mt-6">
              <SearchResults results={results.filter((track) => track.type === "album")} />
            </TabsContent>
          </Tabs>
        </div>
      </main>
      <MusicPlayer />
    </div>
  )
}
