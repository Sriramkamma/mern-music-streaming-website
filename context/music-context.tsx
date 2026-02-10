"use client"

import { createContext, useContext, useState, type ReactNode } from "react"
import type { Track } from "@/types/music"

interface MusicContextType {
  currentTrack: Track | null
  isPlaying: boolean
  queue: Track[]
  playTrack: (track: Track) => void
  togglePlay: () => void
  nextTrack: () => void
  prevTrack: () => void
  addToQueue: (track: Track) => void
}

const MusicContext = createContext<MusicContextType | undefined>(undefined)

export function MusicProvider({ children }: { children: ReactNode }) {
  const [currentTrack, setCurrentTrack] = useState<Track | null>(null)
  const [isPlaying, setIsPlaying] = useState(false)
  const [queue, setQueue] = useState<Track[]>([])

  const playTrack = (track: Track) => {
    setCurrentTrack(track)
    setIsPlaying(true)
  }

  const togglePlay = () => {
    setIsPlaying(!isPlaying)
  }

  const nextTrack = () => {
    if (queue.length > 0) {
      const nextTrack = queue[0]
      const newQueue = queue.slice(1)
      setCurrentTrack(nextTrack)
      setQueue(newQueue)
      setIsPlaying(true)
    }
  }

  const prevTrack = () => {
    // In a real app, we would implement a history stack
    // For now, just a placeholder
    console.log("Previous track")
  }

  const addToQueue = (track: Track) => {
    setQueue([...queue, track])
  }

  return (
    <MusicContext.Provider
      value={{
        currentTrack,
        isPlaying,
        queue,
        playTrack,
        togglePlay,
        nextTrack,
        prevTrack,
        addToQueue,
      }}
    >
      {children}
    </MusicContext.Provider>
  )
}

export function useMusic() {
  const context = useContext(MusicContext)
  if (context === undefined) {
    throw new Error("useMusic must be used within a MusicProvider")
  }
  return context
}
