import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { PageHeader } from "@/components/PageHeader";
import { servicePages } from "@/lib/service-pages";

export const Route = createFileRoute("/services")({
  head: () => ({
    meta: [
      { title: "Our Services | Brick Paving, Driveways & Tennis Courts" },
      {
        name: "description",
        content:
          "Brick paving, earthworks and site preparation, domestic driveways, tennis courts and industrial surfaces by Pro Mactar.",
      },
      { property: "og:title", content: "Pro Mactar Services" },
      {
        property: "og:description",
        content:
          "Construction and surface-development services for residential, commercial, industrial and infrastructure clients.",
      },
    ],
    links: [{ rel: "canonical", href: "https://www.promactar.co.za/services" }],
  }),
  component: Services,
});

function Services() {
  return (
    <>
      <PageHeader
        eyebrow="Our services / What we do"
        title="Construction solutions"
        intro="At ProMactar, we provide a range of construction and surface-development services designed to meet the needs of residential, commercial, industrial and infrastructure clients."
      />

      <section className="mx-auto max-w-6xl px-4 py-20">
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {Object.values(servicePages).map((service) => (
            <article
              key={service.href}
              className="group overflow-hidden rounded-2xl border border-border bg-card"
            >
              <Link to={service.href} className="block overflow-hidden">
                <img
                  src={service.image}
                  alt={service.imageAlt}
                  width={1200}
                  height={900}
                  loading="lazy"
                  className="h-56 w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </Link>
              <div className="border-t-4 border-primary p-6">
                <h2 className="text-lg">
                  <Link to={service.href} className="transition-colors hover:text-primary">
                    {service.title}
                  </Link>
                </h2>
                <p className="mt-2 text-sm text-muted-foreground">{service.summary}</p>
                <Link
                  to={service.href}
                  className="mt-4 inline-flex items-center gap-2 text-sm font-bold uppercase tracking-wide text-primary"
                >
                  Explore service <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
