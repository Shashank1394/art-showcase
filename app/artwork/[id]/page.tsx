import { getArtworkById, getImageUrl } from "@/lib/api";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { notFound } from "next/navigation";

interface PageProps {
  params: Promise<{ id: string }>;
}

export default async function ArtworkPage({ params }: PageProps) {
  const { id } = await params;
  const artwork = await getArtworkById(parseInt(id));

  if (!artwork) {
    notFound();
  }

  return (
    <main className="min-h-screen bg-background text-foreground pb-20">
      <div className="container mx-auto px-4 py-8">
        <Link 
          href="/" 
          className="inline-flex items-center text-muted-foreground hover:text-primary transition-colors mb-8 group"
        >
          <ArrowLeft className="w-4 h-4 mr-2 group-hover:-translate-x-1 transition-transform" />
          Back to Gallery
        </Link>

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          <div className="relative rounded-lg overflow-hidden bg-secondary shadow-2xl">
            <img
              src={getImageUrl(artwork.image_id, "1200,")}
              alt={artwork.title}
              className="w-full h-auto object-contain max-h-[80vh]"
            />
          </div>

          <div className="space-y-8 pt-4">
            <div>
              <h1 className="text-3xl md:text-5xl font-serif font-bold text-primary mb-4 leading-tight">
                {artwork.title}
              </h1>
              <p className="text-xl text-muted-foreground font-medium">
                {artwork.artist_display}
              </p>
            </div>

            <div className="space-y-4 border-t border-muted pt-8">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <h3 className="text-sm uppercase tracking-widest text-muted-foreground mb-1">Date</h3>
                  <p className="text-lg">{artwork.date_display}</p>
                </div>
                <div>
                  <h3 className="text-sm uppercase tracking-widest text-muted-foreground mb-1">Medium</h3>
                  <p className="text-lg">{artwork.medium_display}</p>
                </div>
              </div>
            </div>

            {artwork.description && (
              <div className="prose prose-invert max-w-none pt-4">
                <div dangerouslySetInnerHTML={{ __html: artwork.description }} />
              </div>
            )}
          </div>
        </div>
      </div>
    </main>
  );
}
