"use client";

import { Camera, Heart, User, LogOut, Settings, ChevronDown } from "lucide-react";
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
import { CurrencySelector } from "./currency-selector";
import { MobileNav } from "./mobile-nav";
import Link from "next/link";
import Image from "next/image";

const categories = [
  { name: "Nature", href: "/category/nature" },
  { name: "Architecture", href: "/category/architecture" },
  { name: "People", href: "/category/people" },
  { name: "Animals", href: "/category/animals" },
  { name: "Food", href: "/category/food" },
  { name: "Travel", href: "/category/travel" },
];

export function Header() {
  const { isSignedIn, user } = useUser();
  const { signOut, openUserProfile } = useClerk();

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/85 backdrop-blur-md supports-[backdrop-filter]:bg-background/75">
      <div className="container flex h-16 items-center gap-4 px-4">
        <div className="flex items-center gap-2">
          <MobileNav />
          <Link
            href="/"
            aria-label="UgPicx home"
            className="relative block h-10 w-44 overflow-hidden"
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
        </div>

        <nav
          aria-label="Primary"
          className="hidden items-center gap-6 text-sm font-medium md:flex"
        >
          <Link href="/" className="text-foreground transition-colors hover:text-primary">
            Home
          </Link>
          <div className="group relative">
            <button
              type="button"
              className="flex items-center gap-1 text-muted-foreground transition-colors hover:text-primary"
            >
              Categories
              <ChevronDown className="h-4 w-4" aria-hidden="true" />
            </button>
            <div className="invisible absolute left-0 top-full z-50 mt-3 w-48 translate-y-1 rounded-xl border bg-popover p-2 text-popover-foreground opacity-0 shadow-lg transition-all duration-200 group-focus-within:visible group-focus-within:translate-y-0 group-focus-within:opacity-100 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100">
              {categories.map((category) => (
                <Link
                  key={category.name}
                  href={category.href}
                  className="block rounded-md px-3 py-2 text-sm transition-colors hover:bg-muted"
                >
                  {category.name}
                </Link>
              ))}
            </div>
          </div>
          {/* <a
            href="#"
            className="text-muted-foreground hover:text-primary transition-colors"
          >
            Community
          </a> */}
        </nav>

        <div className="ml-auto flex items-center gap-2 sm:gap-3">
          <div className="hidden md:block">
            <CurrencySelector />
          </div>

          <Button asChild size="sm" className="rounded-full">
            <Link href="/submit" aria-label="Submit a photo">
              <Camera className="h-4 w-4" aria-hidden="true" />
              <span className="hidden sm:inline">Submit a photo</span>
            </Link>
          </Button>

          <Button
            variant="ghost"
            size="icon"
            className="hidden rounded-full sm:flex"
            aria-label="Favorites"
          >
            <Heart className="h-5 w-5" />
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
