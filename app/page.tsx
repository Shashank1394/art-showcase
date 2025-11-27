import { getArtworks } from "@/lib/api";
import MasonryGrid from "@/components/MasonryGrid";

export default async function Home() {
  const artworks = await getArtworks(1, 20);

  return (
    <main className="min-h-screen bg-background text-foreground">
      <header className="relative py-24 md:py-32 text-center overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,var(--color-primary)_0%,transparent_70%)] opacity-10 blur-3xl pointer-events-none" />
        <div className="container mx-auto px-4 relative z-10">
          <h1 className="text-5xl md:text-7xl font-serif font-bold text-primary mb-6 tracking-wider drop-shadow-lg">
            ART SHOWCASE
          </h1>
          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto font-light tracking-wide">
            Discover a curated collection of masterpieces from the{" "}
            <span className="text-foreground font-medium">
              Art Institute of Chicago
            </span>
            .
          </p>
        </div>
      </header>

      <div className="container mx-auto pb-20">
        <MasonryGrid artworks={artworks} />
      </div>
    </main>
  );
}
