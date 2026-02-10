"use client"
import Image from "next/image"
import { useRouter } from "next/navigation"
import { Edit, Heart, ListMusic, User } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { useUser } from "@/context/user-context"
import MusicPlayer from "@/components/music-player"
import LikedSongs from "@/components/liked-songs"
import UserPlaylists from "@/components/user-playlists"

export default function ProfilePage() {
  const { user, isLoading } = useUser()
  const router = useRouter()

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary"></div>
      </div>
    )
  }

  if (!user) {
    router.push("/login")
    return null
  }

  return (
    <div className="flex flex-col min-h-screen">
      <main className="flex-1 container px-4 py-6 md:px-6 md:py-8">
        <div className="grid gap-6 md:gap-8">
          <Card>
            <CardContent className="p-6">
              <div className="flex flex-col md:flex-row gap-6 items-center">
                <div className="relative">
                  <div className="w-32 h-32 rounded-full overflow-hidden bg-muted">
                    {user.avatar ? (
                      <Image src={user.avatar || "/placeholder.svg"} alt={user.name} fill className="object-cover" />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center">
                        <User className="h-16 w-16 text-muted-foreground" />
                      </div>
                    )}
                  </div>
                  <Button size="icon" variant="outline" className="absolute bottom-0 right-0 rounded-full">
                    <Edit className="h-4 w-4" />
                  </Button>
                </div>
                <div className="text-center md:text-left">
                  <h1 className="text-2xl font-bold">{user.name}</h1>
                  <p className="text-muted-foreground">{user.email}</p>
                  <div className="flex flex-wrap gap-4 mt-4 justify-center md:justify-start">
                    <div className="text-center">
                      <p className="text-2xl font-bold">{user.likedSongs?.length || 0}</p>
                      <p className="text-sm text-muted-foreground">Liked Songs</p>
                    </div>
                    <div className="text-center">
                      <p className="text-2xl font-bold">{user.playlists?.length || 0}</p>
                      <p className="text-sm text-muted-foreground">Playlists</p>
                    </div>
                    <div className="text-center">
                      <p className="text-2xl font-bold">{user.following?.length || 0}</p>
                      <p className="text-sm text-muted-foreground">Following</p>
                    </div>
                  </div>
                </div>
                <div className="md:ml-auto">
                  <Button>Edit Profile</Button>
                </div>
              </div>
            </CardContent>
          </Card>

          <Tabs defaultValue="liked">
            <TabsList>
              <TabsTrigger value="liked" className="flex gap-2">
                <Heart className="h-4 w-4" />
                Liked Songs
              </TabsTrigger>
              <TabsTrigger value="playlists" className="flex gap-2">
                <ListMusic className="h-4 w-4" />
                Playlists
              </TabsTrigger>
            </TabsList>
            <TabsContent value="liked" className="mt-6">
              <LikedSongs />
            </TabsContent>
            <TabsContent value="playlists" className="mt-6">
              <UserPlaylists />
            </TabsContent>
          </Tabs>
        </div>
      </main>
      <MusicPlayer />
    </div>
  )
}
