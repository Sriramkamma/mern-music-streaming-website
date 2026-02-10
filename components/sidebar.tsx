"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { Heart, Home, Library, ListMusic, LogIn, Music, Search, UserPlus } from "lucide-react"

import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { Separator } from "@/components/ui/separator"
import { useUser } from "@/context/user-context"

export default function Sidebar() {
  const pathname = usePathname()
  const { user } = useUser()

  return (
    <div className="hidden md:flex flex-col w-64 border-r bg-card h-screen sticky top-0">
      <div className="flex items-center gap-2 p-6">
        <Music className="h-6 w-6 text-primary" />
        <span className="text-xl font-bold">Mucify</span>
      </div>
      <div className="flex-1 px-4">
        <div className="space-y-1 py-2">
          <h2 className="text-lg font-semibold tracking-tight mb-4">Navigation</h2>
          <nav className="space-y-1">
            <Link href="/" passHref>
              <Button
                variant="ghost"
                className={cn("w-full justify-start gap-2", pathname === "/" && "bg-accent text-accent-foreground")}
              >
                <Home className="h-4 w-4" />
                Home
              </Button>
            </Link>
            <Link href="/search" passHref>
              <Button
                variant="ghost"
                className={cn(
                  "w-full justify-start gap-2",
                  pathname === "/search" && "bg-accent text-accent-foreground",
                )}
              >
                <Search className="h-4 w-4" />
                Search
              </Button>
            </Link>
            <Link href="/library" passHref>
              <Button
                variant="ghost"
                className={cn(
                  "w-full justify-start gap-2",
                  pathname === "/library" && "bg-accent text-accent-foreground",
                )}
              >
                <Library className="h-4 w-4" />
                Your Library
              </Button>
            </Link>
          </nav>
        </div>
        <Separator className="my-4" />
        <div className="space-y-1 py-2">
          <h2 className="text-lg font-semibold tracking-tight mb-4">Your Music</h2>
          <nav className="space-y-1">
            <Link href="/liked" passHref>
              <Button
                variant="ghost"
                className={cn(
                  "w-full justify-start gap-2",
                  pathname === "/liked" && "bg-accent text-accent-foreground",
                )}
              >
                <Heart className="h-4 w-4" />
                Liked Songs
              </Button>
            </Link>
            <Link href="/playlists" passHref>
              <Button
                variant="ghost"
                className={cn(
                  "w-full justify-start gap-2",
                  pathname === "/playlists" && "bg-accent text-accent-foreground",
                )}
              >
                <ListMusic className="h-4 w-4" />
                Playlists
              </Button>
            </Link>
          </nav>
        </div>
      </div>
      <div className="p-4 border-t">
        {user ? (
          <Link href="/profile" passHref>
            <Button variant="outline" className="w-full">
              View Profile
            </Button>
          </Link>
        ) : (
          <div className="flex flex-col gap-2">
            <Link href="/login" passHref>
              <Button variant="outline" className="w-full gap-2">
                <LogIn className="h-4 w-4" />
                Login
              </Button>
            </Link>
            <Link href="/register" passHref>
              <Button variant="default" className="w-full gap-2">
                <UserPlus className="h-4 w-4" />
                Register
              </Button>
            </Link>
          </div>
        )}
      </div>
    </div>
  )
}
