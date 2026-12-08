import Image from "next/image";
import { MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SearchBar } from "./search-bar";

export function HeroSection() {
  return (
    <section className="container px-4 pb-12 pt-8 md:pb-20 md:pt-14">
      <div className="grid items-center gap-10 md:grid-cols-[1fr_1.1fr] md:gap-14">
        <div className="flex flex-col gap-6">
          <p className="inline-flex w-fit items-center gap-2 rounded-full border bg-card px-3 py-1 text-sm text-muted-foreground">
            <MapPin className="h-4 w-4 text-primary" aria-hidden="true" />
            Proudly Ugandan
          </p>

          <h1 className="font-display text-4xl font-extrabold leading-[1.05] tracking-tight text-balance md:text-6xl">
            Stunning Uganda Images
          </h1>

          <p className="max-w-md text-lg leading-relaxed text-muted-foreground">
            Photos of Uganda&apos;s landscapes, wildlife, culture and people,
            shared by local photographers.
          </p>

          <SearchBar className="h-14 text-lg" />

          {/* <div className="flex flex-wrap justify-center gap-2 text-sm text-muted-foreground mb-6">
          <span>Trending:</span>
          {[
            "uganda wildlife",
            "kampala city",
            "lake victoria",
            "mountain rwenzori",
            "cultural heritage",
            "landscapes",
          ].map((tag) => (
            <Button
              key={tag}
              variant="link"
              className="h-auto p-0 text-sm text-primary hover:underline"
            >
              {tag}
            </Button>
          ))}
        </div> */}

          <ul className="flex flex-wrap gap-x-5 gap-y-2 text-sm text-muted-foreground">
            <li>Supporting local photographers</li>
            <li>Prices in UGX &amp; USD</li>
          </ul>
        </div>

        <div className="relative aspect-[4/3] overflow-hidden rounded-3xl bg-muted md:aspect-[5/4]">
          <Image
            src="/images/hero-uganda.png"
            alt="Golden hour over tea-covered hills with the Rwenzori mountains in the distance"
            fill
            priority
            sizes="(min-width: 768px) 55vw, 100vw"
            className="object-cover"
          />
        </div>
      </div>
    </section>
  );
}
