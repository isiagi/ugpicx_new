import { Header } from "@/components/header";
import { HeroSection } from "@/components/hero-section";
import { CategoryFilter } from "@/components/category-filter";
import { PhotoGrid } from "@/components/photo-grid";
import { SiteFooter } from "@/components/site-footer";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Header />

      <main>
        <HeroSection />

        <section
          aria-labelledby="latest-photos"
          className="container px-4 pb-16"
        >
          <div className="mb-6">
            <h2
              id="latest-photos"
              className="font-display text-2xl font-bold tracking-tight md:text-3xl"
            >
              Latest photos
            </h2>
            <p className="mt-1 text-muted-foreground">
              Fresh from photographers across Uganda
            </p>
          </div>

          <div className="mb-8">
            <CategoryFilter />
          </div>

          <PhotoGrid />
          {/* 
        <div className="text-center mt-12">
          <button className="px-8 py-3 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-colors">
            Load More Photos
          </button>
        </div> */}
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
