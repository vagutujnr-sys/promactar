import { useEffect, useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight, Images, Video } from "lucide-react";
import { PageHeader } from "@/components/PageHeader";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "@/components/ui/pagination";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import paving from "@/assets/paving.jpg";
import driveway from "@/assets/driveway.jpg";
import tennis from "@/assets/tennis-court.jpg";
import industrial from "@/assets/industrial.jpg";
import actual1 from "@/assets/WhatsApp_Image_2026-09-10_at_08.43.29.jpeg";
import actual2 from "@/assets/WhatsApp_Image_2026-09-10_at_08.43.29_1.jpeg";
import actual3 from "@/assets/WhatsApp_Image_2026-09-10_at_08.43.30.jpeg";
import actual4 from "@/assets/WhatsApp_Image_2026-09-10_at_08.43.31_1.jpeg";
import actual5 from "@/assets/WhatsApp_Image_2026-09-10_at_08.43.32_3.jpeg";
import actual6 from "@/assets/WhatsApp_Image_2026-09-10_at_08.43.33.jpeg";

export const Route = createFileRoute("/gallery")({
  head: () => ({
    meta: [
      { title: "Project Gallery | Pro Mactar Construction" },
      {
        name: "description",
        content:
          "A selection of our construction and surface-development works: roads, paving, driveways, tennis courts and industrial surfaces.",
      },
      { property: "og:title", content: "Pro Mactar Project Gallery" },
      {
        property: "og:description",
        content: "A selection of our construction and surface-development works.",
      },
    ],
    links: [{ rel: "canonical", href: "https://www.promactar.co.za/gallery" }],
  }),
  component: Gallery,
});

const shots = [
  { img: actual1, alt: "ProMactar road milling works" },
  { img: actual2, alt: "ProMactar road works with milling machine" },
  { img: actual3, alt: "ProMactar crew preparing a road base" },
  { img: actual4, alt: "ProMactar asphalt compaction works" },
  { img: actual5, alt: "ProMactar asphalt paving crew" },
  { img: actual6, alt: "ProMactar road roller compacting asphalt" },
  { img: paving, alt: "Brick paving being laid" },
  { img: driveway, alt: "Completed residential paved driveway" },
  { img: tennis, alt: "Newly surfaced tennis court" },
  { img: industrial, alt: "Industrial yard surface" },
];

const projectImages = import.meta.glob<string>(
  "../assets/project*/**/*.{jpg,jpeg,png,webp,gif,avif}",
  { eager: true, query: "?url", import: "default" },
);

const projectVideos = import.meta.glob<string>("../assets/project*/**/*.{mp4,webm,mov,m4v}", {
  eager: true,
  query: "?url",
  import: "default",
});

const uploadedImages = Object.entries(projectImages).map(([path, src], index) => {
  const project = path.match(/project([^/\\]+)/i)?.[1];

  return {
    src,
    alt: project ? `Photo ${index + 1} from Project ${project}` : `Project photo ${index + 1}`,
  };
});

const images = [...shots.map(({ img, alt }) => ({ src: img, alt })), ...uploadedImages];
const videos = Object.entries(projectVideos).map(([path, src], index) => {
  const project = path.match(/project([^/\\]+)/i)?.[1];

  return {
    src,
    title: project ? `Project ${project} video ${index + 1}` : `Project video ${index + 1}`,
  };
});
const videosPerPage = 6;

function Gallery() {
  const [selectedImage, setSelectedImage] = useState<number | null>(null);
  const [currentVideoPage, setCurrentVideoPage] = useState(1);
  const videoPageCount = Math.ceil(videos.length / videosPerPage);
  const paginatedVideos = videos.slice(
    (currentVideoPage - 1) * videosPerPage,
    currentVideoPage * videosPerPage,
  );

  useEffect(() => {
    if (selectedImage === null) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "ArrowRight") {
        setSelectedImage((current) => (current === null ? null : (current + 1) % images.length));
      } else if (event.key === "ArrowLeft") {
        setSelectedImage((current) =>
          current === null ? null : (current - 1 + images.length) % images.length,
        );
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [selectedImage]);

  const showPreviousImage = () => {
    setSelectedImage((current) =>
      current === null ? null : (current - 1 + images.length) % images.length,
    );
  };

  const showNextImage = () => {
    setSelectedImage((current) => (current === null ? null : (current + 1) % images.length));
  };

  return (
    <>
      <PageHeader
        eyebrow="Our work"
        title="Project gallery"
        intro="A selection of our construction and surface-development works."
        compact
      />

      <section className="mx-auto max-w-6xl px-4 py-8 md:py-10">
        <Tabs defaultValue="photos">
          <TabsList className="mb-8 h-auto gap-1 rounded-xl p-1">
            <TabsTrigger value="photos" className="gap-2 px-5 py-3">
              <Images className="h-4 w-4" />
              Photos <span className="text-xs text-muted-foreground">({images.length})</span>
            </TabsTrigger>
            <TabsTrigger value="videos" className="gap-2 px-5 py-3">
              <Video className="h-4 w-4" />
              Videos <span className="text-xs text-muted-foreground">({videos.length})</span>
            </TabsTrigger>
          </TabsList>

          <TabsContent value="photos">
            <div className="columns-1 gap-5 sm:columns-2 lg:columns-3 [&>*]:mb-5">
              {images.map((image, index) => (
                <button
                  key={`${image.src}-${index}`}
                  type="button"
                  aria-label={`View ${image.alt}`}
                  onClick={() => setSelectedImage(index)}
                  className="group block w-full break-inside-avoid cursor-zoom-in overflow-hidden rounded-2xl bg-muted text-left"
                >
                  <img
                    src={image.src}
                    alt={image.alt}
                    loading="lazy"
                    className="w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                </button>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="videos">
            {videos.length > 0 ? (
              <>
                <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                  {paginatedVideos.map((video) => (
                    <figure
                      key={`${video.src}-${video.title}`}
                      className="overflow-hidden rounded-2xl bg-asphalt"
                    >
                      <video
                        src={video.src}
                        controls
                        preload="none"
                        aria-label={video.title}
                        className="aspect-video w-full bg-black object-contain"
                      />
                      <figcaption className="px-4 py-3 text-sm font-semibold text-asphalt-foreground">
                        <span className="block">{video.title}</span>
                        <span className="mt-1 block text-xs font-normal text-asphalt-foreground/65">
                          This footage is ProMactar at work.
                        </span>
                      </figcaption>
                    </figure>
                  ))}
                </div>
                <Pagination className="mt-8">
                  <PaginationContent>
                    <PaginationItem>
                      <PaginationPrevious
                        href="#videos"
                        aria-disabled={currentVideoPage === 1}
                        className={currentVideoPage === 1 ? "pointer-events-none opacity-50" : ""}
                        onClick={(event) => {
                          event.preventDefault();
                          setCurrentVideoPage((page) => Math.max(1, page - 1));
                        }}
                      />
                    </PaginationItem>
                    {Array.from({ length: videoPageCount }, (_, index) => index + 1).map((page) => (
                      <PaginationItem key={page}>
                        <PaginationLink
                          href="#videos"
                          isActive={page === currentVideoPage}
                          aria-label={`Go to page ${page}`}
                          className="cursor-pointer"
                          onClick={(event) => {
                            event.preventDefault();
                            setCurrentVideoPage(page);
                          }}
                        >
                          {page}
                        </PaginationLink>
                      </PaginationItem>
                    ))}
                    <PaginationItem>
                      <PaginationNext
                        href="#videos"
                        aria-disabled={currentVideoPage === videoPageCount}
                        className={
                          currentVideoPage === videoPageCount
                            ? "pointer-events-none opacity-50"
                            : ""
                        }
                        onClick={(event) => {
                          event.preventDefault();
                          setCurrentVideoPage((page) => Math.min(videoPageCount, page + 1));
                        }}
                      />
                    </PaginationItem>
                  </PaginationContent>
                </Pagination>
              </>
            ) : (
              <p className="rounded-2xl border border-dashed p-8 text-center text-muted-foreground">
                Project videos will appear here.
              </p>
            )}
          </TabsContent>
        </Tabs>

        <Dialog
          open={selectedImage !== null}
          onOpenChange={(open) => {
            if (!open) setSelectedImage(null);
          }}
        >
          <DialogContent className="w-[calc(100vw-1rem)] max-w-6xl border-none bg-asphalt p-4 text-asphalt-foreground sm:w-[calc(100vw-2rem)] sm:rounded-2xl sm:p-6 [&>button]:z-20 [&>button]:text-asphalt-foreground">
            {selectedImage !== null && (
              <>
                <DialogTitle className="sr-only">Project photo viewer</DialogTitle>
                <DialogDescription className="sr-only">
                  Use the previous and next buttons or your keyboard arrow keys to browse photos.
                </DialogDescription>
                <div className="flex items-center justify-between gap-4 pr-8 text-sm text-asphalt-foreground/75">
                  <span>{images[selectedImage]?.alt}</span>
                  <span className="shrink-0">
                    {selectedImage + 1} / {images.length}
                  </span>
                </div>
                <div className="flex min-h-[50dvh] items-center justify-center gap-2 sm:gap-6">
                  <button
                    type="button"
                    aria-label="Previous photo"
                    onClick={showPreviousImage}
                    className="shrink-0 rounded-full p-2 transition-colors hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary sm:p-3"
                  >
                    <ArrowLeft className="h-5 w-5 sm:h-6 sm:w-6" />
                  </button>
                  <img
                    src={images[selectedImage]?.src}
                    alt={images[selectedImage]?.alt ?? ""}
                    className="max-h-[70dvh] max-w-[calc(100%-5rem)] object-contain sm:max-w-[calc(100%-8rem)]"
                  />
                  <button
                    type="button"
                    aria-label="Next photo"
                    onClick={showNextImage}
                    className="shrink-0 rounded-full p-2 transition-colors hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary sm:p-3"
                  >
                    <ArrowRight className="h-5 w-5 sm:h-6 sm:w-6" />
                  </button>
                </div>
              </>
            )}
          </DialogContent>
        </Dialog>

        <div className="mt-12 border-l-4 border-primary bg-card p-6">
          <h2 className="text-lg">Special note</h2>
          <p className="mt-3 text-sm text-muted-foreground">
            The photographs featured in our corporate profile gallery were captured by members of
            our project teams during ongoing works. As a result, image quality and resolution may
            vary. The selection represents only a small sample of the projects and work undertaken
            by the ProMactar Team.
          </p>
        </div>

        <Link
          to="/contact"
          className="mt-10 inline-flex items-center gap-2 font-bold uppercase tracking-wide text-primary"
        >
          Start your project <ArrowRight className="h-4 w-4" />
        </Link>
      </section>
    </>
  );
}
