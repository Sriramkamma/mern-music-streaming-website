"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { Bell, Heart, Home, Library, LogIn, Menu, Music, Search, UserPlus } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet"
import { useUser } from "@/context/user-context"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"

export default function Header() {
  const pathname = usePathname()
  const { user, logout } = useUser()

  return (
    <header className="sticky top-0 z-10 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-14 items-center">
        <div className="md:hidden mr-2">
          <Sheet>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon">
                <Menu className="h-5 w-5" />
                <span className="sr-only">Toggle menu</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="left" className="flex flex-col">
              <div className="flex items-center gap-2 mb-6">
                <Music className="h-6 w-6 text-primary" />
                <span className="text-xl font-bold">Mucify</span>
              </div>
              <div className="flex-1">
                <nav className="grid gap-2 text-lg font-medium">
                  <Link href="/" passHref>
                    <Button variant="ghost" className="justify-start gap-2 w-full">
                      <Home className="h-5 w-5" />
                      Home
                    </Button>
                  </Link>
                  <Link href="/search" passHref>
                    <Button variant="ghost" className="justify-start gap-2 w-full">
                      <Search className="h-5 w-5" />
                      Search
                    </Button>
                  </Link>
                  <Link href="/library" passHref>
                    <Button variant="ghost" className="justify-start gap-2 w-full">
                      <Library className="h-5 w-5" />
                      Library
                    </Button>
                  </Link>
                  <Link href="/liked" passHref>
                    <Button variant="ghost" className="justify-start gap-2 w-full">
                      <Heart className="h-5 w-5" />
                      Liked Songs
                    </Button>
                  </Link>
                </nav>
              </div>
              <div className="mt-auto">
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
            </SheetContent>
          </Sheet>
        </div>
        <div className="flex items-center gap-2 md:hidden">
          <Music className="h-6 w-6 text-primary" />
          <span className="font-bold">Mucify</span>
        </div>
        <div className="flex-1" />
        <div className="flex items-center gap-2">
          {user ? (
            <>
              <Button variant="ghost" size="icon" className="relative">
                <Bell className="h-5 w-5" />
                <span className="absolute top-1 right-1 w-2 h-2 bg-primary rounded-full" />
              </Button>
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" size="icon" className="rounded-full">
                    <Avatar className="h-8 w-8">
                      <AvatarImage src={user.avatar || ""} alt={user.name} />
                      <AvatarFallback>{user.name.charAt(0)}</AvatarFallback>
                    </Avatar>
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end">
                  <DropdownMenuLabel>My Account</DropdownMenuLabel>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem asChild>
                    <Link href="/profile">Profile</Link>
                  </DropdownMenuItem>
                  <DropdownMenuItem asChild>
                    <Link href="/settings">Settings</Link>
                  </DropdownMenuItem>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem onClick={logout}>Logout</DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </>
          ) : (
            <div className="hidden sm:flex items-center gap-2">
              <Link href="/login" passHref>
                <Button variant="ghost" size="sm">
                  Login
                </Button>
              </Link>
              <Link href="/register" passHref>
                <Button size="sm">Register</Button>
              </Link>
            </div>
          )}
        </div>
      </div>
    </header>
  )
}
