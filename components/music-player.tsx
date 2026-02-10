"use client"

import { useState, useRef, useEffect } from "react"
import Image from "next/image"
import { Heart, ListMusic, Pause, Play, Repeat, Shuffle, SkipBack, SkipForward, Volume2, VolumeX } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Slider } from "@/components/ui/slider"
import { useMusic } from "@/context/music-context"

export default function MusicPlayer() {
  const { currentTrack, isPlaying, togglePlay, nextTrack, prevTrack } = useMusic()

  const [volume, setVolume] = useState(80)
  const [isMuted, setIsMuted] = useState(false)
  const [currentTime, setCurrentTime] = useState(0)
  const [duration, setDuration] = useState(0)

  const audioRef = useRef<HTMLAudioElement>(null)

  useEffect(() => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.play().catch((error) => {
          console.error("Error playing audio:", error)
        })
      } else {
        audioRef.current.pause()
      }
    }
  }, [isPlaying, currentTrack])

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = isMuted ? 0 : volume / 100
    }
  }, [volume, isMuted])

  const handleTimeUpdate = () => {
    if (audioRef.current) {
      setCurrentTime(audioRef.current.currentTime)
      setDuration(audioRef.current.duration || 0)
    }
  }

  const handleProgressChange = (value: number[]) => {
    if (audioRef.current && value.length) {
      audioRef.current.currentTime = value[0]
      setCurrentTime(value[0])
    }
  }

  const toggleMute = () => {
    setIsMuted(!isMuted)
  }

  const formatTime = (time: number) => {
    if (isNaN(time)) return "0:00"
    const minutes = Math.floor(time / 60)
    const seconds = Math.floor(time % 60)
    return `${minutes}:${seconds.toString().padStart(2, "0")}`
  }

  if (!currentTrack) return null

  return (
    <div className="fixed bottom-0 left-0 right-0 border-t bg-card p-2 md:p-4 z-50">
      <audio ref={audioRef} src={currentTrack.audioUrl} onTimeUpdate={handleTimeUpdate} onEnded={nextTrack} />
      <div className="flex items-center gap-4">
        <div className="hidden sm:flex items-center gap-4 w-1/4">
          <Image
            src={currentTrack.coverUrl || "/placeholder.svg"}
            alt={currentTrack.title}
            width={56}
            height={56}
            className="rounded-md object-cover"
          />
          <div className="flex flex-col overflow-hidden">
            <span className="font-medium truncate">{currentTrack.title}</span>
            <span className="text-sm text-muted-foreground truncate">{currentTrack.artist}</span>
          </div>
          <Button variant="ghost" size="icon" className="ml-auto">
            <Heart className="h-5 w-5" />
          </Button>
        </div>

        <div className="flex flex-col items-center gap-2 flex-1 max-w-xl mx-auto">
          <div className="flex items-center gap-2 md:gap-4">
            <Button variant="ghost" size="icon" className="hidden md:flex">
              <Shuffle className="h-4 w-4" />
            </Button>
            <Button variant="ghost" size="icon" onClick={prevTrack}>
              <SkipBack className="h-5 w-5" />
            </Button>
            <Button
              variant="outline"
              size="icon"
              className="rounded-full h-10 w-10 flex items-center justify-center"
              onClick={togglePlay}
            >
              {isPlaying ? <Pause className="h-5 w-5" /> : <Play className="h-5 w-5" />}
            </Button>
            <Button variant="ghost" size="icon" onClick={nextTrack}>
              <SkipForward className="h-5 w-5" />
            </Button>
            <Button variant="ghost" size="icon" className="hidden md:flex">
              <Repeat className="h-4 w-4" />
            </Button>
          </div>

          <div className="flex items-center gap-2 w-full">
            <span className="text-xs text-muted-foreground w-10 text-right">{formatTime(currentTime)}</span>
            <Slider
              value={[currentTime]}
              max={duration || 100}
              step={0.1}
              onValueChange={handleProgressChange}
              className="flex-1"
            />
            <span className="text-xs text-muted-foreground w-10">{formatTime(duration)}</span>
          </div>
        </div>

        <div className="hidden md:flex items-center gap-2 w-1/4 justify-end">
          <Button variant="ghost" size="icon">
            <ListMusic className="h-4 w-4" />
          </Button>
          <Button variant="ghost" size="icon" onClick={toggleMute}>
            {isMuted ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
          </Button>
          <Slider
            value={[isMuted ? 0 : volume]}
            max={100}
            step={1}
            onValueChange={(value) => setVolume(value[0])}
            className="w-28"
          />
        </div>
      </div>
    </div>
  )
}
