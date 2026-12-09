import { createFileRoute } from "@tanstack/react-router";
import { ServiceDetailPage } from "@/components/ServiceDetailPage";
import { servicePages } from "@/lib/service-pages";

const service = servicePages.paving;

export const Route = createFileRoute("/brick-paving")({
  head: () => ({
    meta: [
      { title: service.seoTitle },
      { name: "description", content: service.seoDescription },
      { property: "og:title", content: service.seoTitle },
      { property: "og:description", content: service.seoDescription },
    ],
    links: [{ rel: "canonical", href: "https://www.promactar.co.za/brick-paving" }],
  }),
  component: () => <ServiceDetailPage service={service} />,
});
