"use client"

import { useState } from "react"
import { Bell, Download, Music, Shield, User, Volume2 } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Slider } from "@/components/ui/slider"
import { Separator } from "@/components/ui/separator"
import MusicPlayer from "@/components/music-player"
import { useUser } from "@/context/user-context"

export default function SettingsPage() {
  const { user } = useUser()
  const [settings, setSettings] = useState({
    notifications: {
      newReleases: true,
      recommendations: true,
      friendActivity: false,
      emailUpdates: true,
    },
    playback: {
      autoplay: true,
      crossfade: false,
      normalizeVolume: true,
      showUnavailable: false,
    },
    privacy: {
      publicProfile: true,
      showRecentlyPlayed: true,
      showTopArtists: true,
      allowRecommendations: true,
    },
    audio: {
      quality: "high",
      volume: [80],
    },
  })

  const updateSetting = (category: string, key: string, value: any) => {
    setSettings((prev) => ({
      ...prev,
      [category]: {
        ...prev[category as keyof typeof prev],
        [key]: value,
      },
    }))
  }

  if (!user) {
    return (
      <div className="flex flex-col min-h-screen">
        <main className="flex-1 container px-4 py-6 md:px-6 md:py-8">
          <div className="text-center py-12">
            <h1 className="text-2xl font-bold mb-4">Sign in to access settings</h1>
            <p className="text-muted-foreground">You need to be logged in to view your settings</p>
          </div>
        </main>
        <MusicPlayer />
      </div>
    )
  }

  return (
    <div className="flex flex-col min-h-screen">
      <main className="flex-1 container px-4 py-6 md:px-6 md:py-8">
        <div className="grid gap-6 md:gap-8 max-w-4xl">
          <h1 className="text-3xl font-bold tracking-tight">Settings</h1>

          {/* Account Settings */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <User className="h-5 w-5" />
                Account
              </CardTitle>
              <CardDescription>Manage your account information and preferences</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label>Name</Label>
                  <p className="text-sm text-muted-foreground mt-1">{user.name}</p>
                </div>
                <div>
                  <Label>Email</Label>
                  <p className="text-sm text-muted-foreground mt-1">{user.email}</p>
                </div>
              </div>
              <Separator />
              <div className="flex justify-between items-center">
                <div>
                  <Label>Language</Label>
                  <p className="text-sm text-muted-foreground">Choose your preferred language</p>
                </div>
                <Select defaultValue="en">
                  <SelectTrigger className="w-32">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="en">English</SelectItem>
                    <SelectItem value="es">Español</SelectItem>
                    <SelectItem value="fr">Français</SelectItem>
                    <SelectItem value="de">Deutsch</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </CardContent>
          </Card>

          {/* Notifications */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Bell className="h-5 w-5" />
                Notifications
              </CardTitle>
              <CardDescription>Control how you receive notifications</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex justify-between items-center">
                <div>
                  <Label>New releases</Label>
                  <p className="text-sm text-muted-foreground">Get notified about new music from artists you follow</p>
                </div>
                <Switch
                  checked={settings.notifications.newReleases}
                  onCheckedChange={(checked) => updateSetting("notifications", "newReleases", checked)}
                />
              </div>
              <Separator />
              <div className="flex justify-between items-center">
                <div>
                  <Label>Recommendations</Label>
                  <p className="text-sm text-muted-foreground">Receive personalized music recommendations</p>
                </div>
                <Switch
                  checked={settings.notifications.recommendations}
                  onCheckedChange={(checked) => updateSetting("notifications", "recommendations", checked)}
                />
              </div>
              <Separator />
              <div className="flex justify-between items-center">
                <div>
                  <Label>Friend activity</Label>
                  <p className="text-sm text-muted-foreground">See what your friends are listening to</p>
                </div>
                <Switch
                  checked={settings.notifications.friendActivity}
                  onCheckedChange={(checked) => updateSetting("notifications", "friendActivity", checked)}
                />
              </div>
              <Separator />
              <div className="flex justify-between items-center">
                <div>
                  <Label>Email updates</Label>
                  <p className="text-sm text-muted-foreground">Receive updates and news via email</p>
                </div>
                <Switch
                  checked={settings.notifications.emailUpdates}
                  onCheckedChange={(checked) => updateSetting("notifications", "emailUpdates", checked)}
                />
              </div>
            </CardContent>
          </Card>

          {/* Playback Settings */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Music className="h-5 w-5" />
                Playback
              </CardTitle>
              <CardDescription>Configure your music playback experience</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex justify-between items-center">
                <div>
                  <Label>Autoplay</Label>
                  <p className="text-sm text-muted-foreground">Automatically play similar songs when your music ends</p>
                </div>
                <Switch
                  checked={settings.playback.autoplay}
                  onCheckedChange={(checked) => updateSetting("playback", "autoplay", checked)}
                />
              </div>
              <Separator />
              <div className="flex justify-between items-center">
                <div>
                  <Label>Crossfade</Label>
                  <p className="text-sm text-muted-foreground">Seamlessly transition between songs</p>
                </div>
                <Switch
                  checked={settings.playback.crossfade}
                  onCheckedChange={(checked) => updateSetting("playback", "crossfade", checked)}
                />
              </div>
              <Separator />
              <div className="flex justify-between items-center">
                <div>
                  <Label>Normalize volume</Label>
                  <p className="text-sm text-muted-foreground">Keep a consistent volume level across all tracks</p>
                </div>
                <Switch
                  checked={settings.playback.normalizeVolume}
                  onCheckedChange={(checked) => updateSetting("playback", "normalizeVolume", checked)}
                />
              </div>
            </CardContent>
          </Card>

          {/* Audio Quality */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Volume2 className="h-5 w-5" />
                Audio Quality
              </CardTitle>
              <CardDescription>Adjust audio settings for the best listening experience</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex justify-between items-center">
                <div>
                  <Label>Streaming quality</Label>
                  <p className="text-sm text-muted-foreground">Higher quality uses more data</p>
                </div>
                <Select
                  value={settings.audio.quality}
                  onValueChange={(value) => updateSetting("audio", "quality", value)}
                >
                  <SelectTrigger className="w-32">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="low">Low</SelectItem>
                    <SelectItem value="normal">Normal</SelectItem>
                    <SelectItem value="high">High</SelectItem>
                    <SelectItem value="very-high">Very High</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <Separator />
              <div className="space-y-2">
                <div className="flex justify-between items-center">
                  <Label>Volume level</Label>
                  <span className="text-sm text-muted-foreground">{settings.audio.volume[0]}%</span>
                </div>
                <Slider
                  value={settings.audio.volume}
                  onValueChange={(value) => updateSetting("audio", "volume", value)}
                  max={100}
                  step={1}
                  className="w-full"
                />
              </div>
            </CardContent>
          </Card>

          {/* Privacy Settings */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Shield className="h-5 w-5" />
                Privacy
              </CardTitle>
              <CardDescription>Control your privacy and data sharing preferences</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex justify-between items-center">
                <div>
                  <Label>Public profile</Label>
                  <p className="text-sm text-muted-foreground">Allow others to see your profile and playlists</p>
                </div>
                <Switch
                  checked={settings.privacy.publicProfile}
                  onCheckedChange={(checked) => updateSetting("privacy", "publicProfile", checked)}
                />
              </div>
              <Separator />
              <div className="flex justify-between items-center">
                <div>
                  <Label>Recently played</Label>
                  <p className="text-sm text-muted-foreground">Show your recently played tracks on your profile</p>
                </div>
                <Switch
                  checked={settings.privacy.showRecentlyPlayed}
                  onCheckedChange={(checked) => updateSetting("privacy", "showRecentlyPlayed", checked)}
                />
              </div>
              <Separator />
              <div className="flex justify-between items-center">
                <div>
                  <Label>Top artists and tracks</Label>
                  <p className="text-sm text-muted-foreground">Display your top artists and tracks publicly</p>
                </div>
                <Switch
                  checked={settings.privacy.showTopArtists}
                  onCheckedChange={(checked) => updateSetting("privacy", "showTopArtists", checked)}
                />
              </div>
              <Separator />
              <div className="flex justify-between items-center">
                <div>
                  <Label>Improve recommendations</Label>
                  <p className="text-sm text-muted-foreground">Use your listening data to improve music suggestions</p>
                </div>
                <Switch
                  checked={settings.privacy.allowRecommendations}
                  onCheckedChange={(checked) => updateSetting("privacy", "allowRecommendations", checked)}
                />
              </div>
            </CardContent>
          </Card>

          {/* Storage & Downloads */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Download className="h-5 w-5" />
                Storage & Downloads
              </CardTitle>
              <CardDescription>Manage your downloaded music and storage usage</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex justify-between items-center">
                <div>
                  <Label>Download quality</Label>
                  <p className="text-sm text-muted-foreground">Quality for downloaded music</p>
                </div>
                <Select defaultValue="high">
                  <SelectTrigger className="w-32">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="normal">Normal</SelectItem>
                    <SelectItem value="high">High</SelectItem>
                    <SelectItem value="very-high">Very High</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <Separator />
              <div className="flex justify-between items-center">
                <div>
                  <Label>Storage used</Label>
                  <p className="text-sm text-muted-foreground">Downloaded music storage</p>
                </div>
                <div className="text-right">
                  <p className="text-sm font-medium">2.3 GB</p>
                  <Button variant="outline" size="sm" className="mt-1">
                    Clear Cache
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Account Actions */}
          <Card>
            <CardHeader>
              <CardTitle className="text-destructive">Danger Zone</CardTitle>
              <CardDescription>Irreversible actions for your account</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex justify-between items-center">
                <div>
                  <Label>Delete account</Label>
                  <p className="text-sm text-muted-foreground">Permanently delete your account and all data</p>
                </div>
                <Button variant="destructive">Delete Account</Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </main>
      <MusicPlayer />
    </div>
  )
}
