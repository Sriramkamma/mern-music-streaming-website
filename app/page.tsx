import Link from "next/link"
import { Music, Search, TrendingUp } from "lucide-react"

import FeaturedMusic from "@/components/featured-music"
import MusicPlayer from "@/components/music-player"
import NewReleases from "@/components/new-releases"
import TrendingArtists from "@/components/trending-artists"

export default function HomePage() {
  return (
    <div className="flex flex-col min-h-screen">
      <main className="flex-1 container px-4 py-6 md:px-6 md:py-8">
        <div className="grid gap-6 md:gap-8">
          <div className="flex items-center justify-between">
            <h1 className="text-3xl font-bold tracking-tight">Discover</h1>
            <div className="flex items-center gap-4">
              <Link
                href="/search"
                className="flex items-center gap-2 text-sm font-medium text-muted-foreground hover:text-primary"
              >
                <Search className="h-4 w-4" />
                Search
              </Link>
            </div>
          </div>
          <FeaturedMusic />
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            <div className="col-span-2">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-2xl font-semibold tracking-tight">New Releases</h2>
                <Link
                  href="/new-releases"
                  className="flex items-center gap-1 text-sm font-medium text-muted-foreground hover:text-primary"
                >
                  <Music className="h-4 w-4" />
                  View all
                </Link>
              </div>
              <NewReleases />
            </div>
            <div>
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-2xl font-semibold tracking-tight">Trending Artists</h2>
                <Link
                  href="/trending"
                  className="flex items-center gap-1 text-sm font-medium text-muted-foreground hover:text-primary"
                >
                  <TrendingUp className="h-4 w-4" />
                  View all
                </Link>
              </div>
              <TrendingArtists />
            </div>
          </div>
        </div>
      </main>
      <MusicPlayer />
    </div>
  )
}
