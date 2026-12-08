"use client";

import { Heart, Download } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { handlePhotoDownload } from "./download-handler";
import { useSearch } from "./search-provider";
import { convertPrice, formatPrice } from "@/lib/currency";

interface PhotoCardProps {
  id: string;
  src: string;
  alt: string;
  width: number;
  height: number;
  photographer: {
    name: string;
    username: string;
    avatar: string;
  };
  likes: number;
  downloads: number;
  tags: string[];
  price?: number; // Price in USD
  isPremium?: boolean;
}

const buildOptimizedUrl = (src: string, width = 800, quality = 75) => {
  // 1. Your custom Cloudflare domain (must be proxied via Cloudflare DNS)
  const CLOUDFLARE_DOMAIN = "https://www.ugpicxdb.work";

  // 2. Extract the relative path after domain (e.g. /user_xyz/image.jpg)
  const relativePath = src.replace(CLOUDFLARE_DOMAIN, "");

  // 3. Construct the optimized URL with Cloudflare transform params
  return `${CLOUDFLARE_DOMAIN}/cdn-cgi/image/width=${width},quality=${quality},format=auto${relativePath}`;
};

export function PhotoCard({
  id,
  src,
  alt,
  photographer,
  likes,
  downloads,
  tags,
  price,
  isPremium,
  onPhotoClick,
}: PhotoCardProps & { onPhotoClick?: (id: string) => void }) {
  const { currency } = useSearch();

  const displayPrice = price ? convertPrice(price, "USD", currency) : undefined;

  const handleAction = (event: React.MouseEvent) => {
    event.stopPropagation();
    // Use original src for download, not optimized URL
    handlePhotoDownload({ id, src, alt, isPremium, price });
  };

  return (
    <article className="group relative overflow-hidden rounded-2xl bg-muted has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-ring has-[:focus-visible]:ring-offset-2 has-[:focus-visible]:ring-offset-background">
      <button
        type="button"
        onClick={() => onPhotoClick?.(id)}
        aria-label={`View ${alt} by ${photographer.name}`}
        className="block w-full focus:outline-none"
      >
        <img
          src={buildOptimizedUrl(src) || "/placeholder.svg"}
          alt={alt}
          loading="lazy"
          className="h-auto w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
        />
      </button>

      <div className="absolute right-3 top-3 flex gap-2 opacity-0 transition-opacity duration-300 group-focus-within:opacity-100 group-hover:opacity-100">
        <Button
          type="button"
          size="icon"
          variant="secondary"
          aria-label={`Like ${alt}`}
          className="h-9 w-9 rounded-full bg-background/90 text-foreground shadow-sm hover:bg-background"
        >
          <Heart className="h-4 w-4" />
        </Button>
        <Button
          type="button"
          size="icon"
          variant="secondary"
          aria-label={price ? `Buy ${alt}` : `Download ${alt}`}
          className="h-9 w-9 rounded-full bg-background/90 text-foreground shadow-sm hover:bg-background"
          onClick={handleAction}
        >
          {price ? (
            <span className="text-xs font-bold">
              {currency === "UGX" ? "UGX" : "$"}
            </span>
          ) : (
            <Download className="h-4 w-4" />
          )}
        </Button>
      </div>

      <div className="pointer-events-none absolute inset-x-0 bottom-0 flex flex-col gap-2 bg-gradient-to-t from-media/80 via-media/30 to-transparent p-4 pt-12 text-media-foreground opacity-0 transition-opacity duration-300 group-focus-within:opacity-100 group-hover:opacity-100">
        <div className="flex items-center justify-between gap-3">
          <div className="flex min-w-0 items-center gap-2">
            <Avatar className="h-7 w-7 shrink-0">
              <AvatarImage
                src={photographer.avatar || "/placeholder.svg"}
                alt=""
              />
              <AvatarFallback className="text-xs">
                {photographer.name.charAt(0)}
              </AvatarFallback>
            </Avatar>
            <span className="truncate text-sm font-medium">
              {photographer.name}
            </span>
          </div>
          {isPremium && displayPrice && (
            <span className="shrink-0 rounded-full bg-primary px-2.5 py-1 text-xs font-bold text-primary-foreground">
              {formatPrice(displayPrice, currency)}
            </span>
          )}
        </div>

        <div className="flex items-center gap-3 text-xs">
          <span className="flex items-center gap-1">
            <Heart className="h-3 w-3" aria-hidden="true" />
            {likes}
            <span className="sr-only">likes</span>
          </span>
          <span className="flex items-center gap-1">
            <Download className="h-3 w-3" aria-hidden="true" />
            {downloads}
            <span className="sr-only">downloads</span>
          </span>
        </div>

        {/* {tags.length > 0 && (
          <div className="flex gap-1 mt-2 flex-wrap">
            {tags.slice(0, 3).map((tag) => (
              <Badge
                key={tag}
                variant="secondary"
                className="text-xs bg-white/20 text-white border-0"
              >
                {tag}
              </Badge>
            ))}
          </div>
        )} */}
      </div>
    </article>
  );
}
