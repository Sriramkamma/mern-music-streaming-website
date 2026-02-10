import type React from "react"
import type { Metadata } from "next"
import { Inter } from "next/font/google"

import { ThemeProvider } from "@/components/theme-provider"
import { Toaster } from "@/components/ui/toaster"
import { MusicProvider } from "@/context/music-context"
import { UserProvider } from "@/context/user-context"
import Sidebar from "@/components/sidebar"
import Header from "@/components/header"

import "./globals.css"

const inter = Inter({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "Mucify - Music Streaming Platform",
  description: "A clean and modern music streaming platform",
    generator: 'v0.dev'
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${inter.className} antialiased`}>
        <ThemeProvider attribute="class" defaultTheme="dark">
          <UserProvider>
            <MusicProvider>
              <div className="flex min-h-screen">
                <Sidebar />
                <div className="flex flex-col flex-1">
                  <Header />
                  {children}
                </div>
              </div>
              <Toaster />
            </MusicProvider>
          </UserProvider>
        </ThemeProvider>
      </body>
    </html>
  )
}
