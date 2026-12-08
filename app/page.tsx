import { Header } from "@/components/header";
import { CategoryFilter } from "@/components/category-filter";
import { PhotoGrid } from "@/components/photo-grid";
import { SiteFooter } from "@/components/site-footer";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Header />

      <main className="container px-4 pb-16 pt-6">
        <h1 className="sr-only">Uganda photos from local photographers</h1>

        <div className="mb-6">
          <CategoryFilter />
        </div>

        <PhotoGrid />
        {/* 
        <div className="text-center mt-12">
          <button className="px-8 py-3 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-colors">
            Load More Photos
          </button>
        </div> */}
      </main>

      <SiteFooter />
    </div>
  );
}
