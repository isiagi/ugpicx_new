"use client";

import { Camera, User, LogOut, Settings } from "lucide-react";
import { useUser, SignInButton, useClerk } from "@clerk/nextjs";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { SearchBar } from "./search-bar";
import Link from "next/link";
import Image from "next/image";

export function Header() {
  const { isSignedIn, user } = useUser();
  const { signOut, openUserProfile } = useClerk();

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background">
      <div className="container flex h-16 items-center gap-4 px-4">
        <Link
          href="/"
          aria-label="UgPicx home"
          className="relative block h-10 w-44 shrink-0 overflow-hidden"
        >
          <Image
            src="/ug.png"
            alt=""
            fill
            priority
            sizes="176px"
            className="object-cover"
          />
        </Link>

        <div className="hidden flex-1 justify-center sm:flex">
          <div className="w-full max-w-xl">
            <SearchBar />
          </div>
        </div>

        <div className="ml-auto flex items-center gap-2 sm:gap-3">
          <Button asChild size="sm" className="rounded-full">
            <Link href="/submit" aria-label="Submit a photo">
              <Camera className="h-4 w-4" aria-hidden="true" />
              <span className="hidden sm:inline">Submit a photo</span>
            </Link>
          </Button>

          {isSignedIn ? (
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button
                  variant="ghost"
                  size="icon"
                  className="rounded-full p-0"
                  aria-label="Account menu"
                >
                  <Avatar className="h-8 w-8">
                    <AvatarImage
                      src={user?.imageUrl || "/placeholder.svg"}
                      alt={user?.fullName || "User"}
                    />
                    <AvatarFallback>
                      <User className="h-4 w-4" />
                    </AvatarFallback>
                  </Avatar>
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-56">
                <div className="flex items-center justify-start gap-2 p-2">
                  <div className="flex flex-col space-y-1 leading-none">
                    {user?.fullName && (
                      <p className="font-medium">{user.fullName}</p>
                    )}
                    {user?.primaryEmailAddress && (
                      <p className="w-[200px] truncate text-sm text-muted-foreground">
                        {user.primaryEmailAddress.emailAddress}
                      </p>
                    )}
                  </div>
                </div>
                <DropdownMenuSeparator />
                <DropdownMenuItem asChild>
                  <a href="/profile" className="cursor-pointer">
                    <User className="mr-2 h-4 w-4" />
                    Profile
                  </a>
                </DropdownMenuItem>
                <DropdownMenuItem
                  onClick={() => openUserProfile()}
                  className="cursor-pointer"
                >
                  <Settings className="mr-2 h-4 w-4" />
                  Account Settings
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem
                  onClick={() => signOut()}
                  className="cursor-pointer text-destructive focus:text-destructive"
                >
                  <LogOut className="mr-2 h-4 w-4" />
                  Sign out
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          ) : (
            <SignInButton mode="modal">
              <Button variant="ghost" size="icon" className="rounded-full" aria-label="Sign in">
                <User className="h-5 w-5" />
              </Button>
            </SignInButton>
          )}
        </div>
      </div>

      <div className="border-t px-4 py-3 sm:hidden">
        <SearchBar />
      </div>
    </header>
  );
}
