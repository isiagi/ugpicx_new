import Link from "next/link";
import { cn } from "@/lib/utils";

const categories = [
  "All",
  "Nature",
  "Architecture",
  "People",
  "Animals",
  "Food",
  "Travel",
  "Technology",
  "Art",
  "Sports",
];

export function CategoryFilter() {
  return (
    <nav
      aria-label="Photo categories"
      className="scrollbar-hide -mx-4 flex gap-2 overflow-x-auto px-4 pb-2"
    >
      {categories.map((category) => {
        const isActive = category === "All";

        return (
          <Link
            key={category}
            href={`/category/${category.toLowerCase()}`}
            aria-current={isActive ? "page" : undefined}
            className={cn(
              "whitespace-nowrap rounded-full px-4 py-2 text-sm font-medium transition-colors",
              isActive
                ? "bg-foreground text-background"
                : "text-muted-foreground hover:bg-muted hover:text-foreground"
            )}
          >
            {category}
          </Link>
        );
      })}
    </nav>
  );
}
