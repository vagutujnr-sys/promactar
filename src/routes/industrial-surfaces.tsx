import { createFileRoute } from "@tanstack/react-router";
import { ServiceDetailPage } from "@/components/ServiceDetailPage";
import { servicePages } from "@/lib/service-pages";

const service = servicePages.industrialSurfaces;

export const Route = createFileRoute("/industrial-surfaces")({
  head: () => ({
    meta: [
      { title: service.seoTitle },
      { name: "description", content: service.seoDescription },
      { property: "og:title", content: service.seoTitle },
      { property: "og:description", content: service.seoDescription },
    ],
    links: [{ rel: "canonical", href: "https://www.promactar.co.za/industrial-surfaces" }],
  }),
  component: () => <ServiceDetailPage service={service} />,
});
