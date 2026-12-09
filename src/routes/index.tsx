import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, ShieldCheck, Handshake, Clock, HardHat, Quote } from "lucide-react";
import heroRoad from "@/assets/hero-road.jpg";
import { ChristmasSpecialDialog } from "@/components/ChristmasSpecialDialog";
import { servicePages } from "@/lib/service-pages";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Pro Mactar | Paving & Road Construction in Gauteng" },
      {
        name: "description",
        content:
          "Established 2013, Pro Mactar delivers brick paving, road construction, driveways and tennis courts for residential, commercial and industrial clients.",
      },
      { property: "og:title", content: "Pro Mactar | Where Quality Meets Construction" },
      {
        property: "og:description",
        content:
          "Brick paving, asphalt and road construction, driveways and tennis courts across Gauteng.",
      },
    ],
  }),
  component: Home,
});

const values = [
  {
    icon: ShieldCheck,
    title: "Quality",
    text: "We believe quality should be evident in every stage of our work.",
  },
  {
    icon: Handshake,
    title: "Integrity",
    text: "We conduct our business with honesty, accountability and professionalism.",
  },
  {
    icon: Clock,
    title: "Reliability",
    text: "Our clients need a construction partner they can depend on.",
  },
  {
    icon: HardHat,
    title: "Professionalism",
    text: "We approach our work with discipline, attention to detail and respect for our clients.",
  },
];

const testimonials = [
  {
    name: "Thabo Mokoena",
    location: "Johannesburg, Gauteng",
    role: "Commercial Property Developer",
    quote:
      "Promactar delivered excellent workmanship on our asphalt surfacing project. Their team demonstrated professionalism throughout, from site preparation to the final finish. We were particularly impressed by their attention to detail and commitment to quality.",
  },
  {
    name: "Lerato Nkosi",
    location: "Pretoria, Gauteng",
    role: "Property Management",
    quote:
      "We were impressed by the quality of service provided by Promactar. The parking area resurfacing was handled efficiently, and the finished surface gave our property a much-improved appearance. A reliable team that takes pride in its work.",
  },
  {
    name: "Michael van der Merwe",
    location: "Centurion, Gauteng",
    role: "Sports Facility Manager",
    quote:
      "Promactar did a fantastic job with our tennis court surfacing project. The attention to detail and quality of the finished playing surface exceeded our expectations. Their team was professional and responsive throughout.",
  },
  {
    name: "Sipho Dlamini",
    location: "Durban, KwaZulu-Natal",
    role: "School Administrator",
    quote:
      "Our artificial sports pitch project required a contractor who understood the importance of quality and proper execution. Promactar approached the work professionally, and we appreciated their dedication to delivering a quality facility for our learners.",
  },
  {
    name: "Anathi Jacobs",
    location: "Cape Town, Western Cape",
    role: "Commercial Property Owner",
    quote:
      "We had a very positive experience working with Promactar. Their asphalt paving team demonstrated good workmanship and maintained a professional approach throughout the project. We are pleased with the finished results.",
  },
  {
    name: "Kabelo Molefe",
    location: "Rustenburg, North West",
    role: "Construction Project Manager",
    quote:
      "Promactar proved to be a dependable contractor. Their understanding of civil works, project coordination and commitment to delivering quality results made working with them a smooth experience. We would certainly consider them for future projects.",
  },
  {
    name: "Nomsa Khumalo",
    location: "Pietermaritzburg, KwaZulu-Natal",
    role: "Recreation Facility Manager",
    quote:
      "The transformation of our sports court has been impressive. Promactar paid attention to the finishing and overall presentation of the surface. Their team was professional, and we appreciate the quality of the completed work.",
  },
  {
    name: "Pieter Botha",
    location: "Bloemfontein, Free State",
    role: "Infrastructure Development Client",
    quote:
      "From the initial discussions to project completion, Chris And Team maintained a professional standard. Their team demonstrated commitment, good workmanship and an understanding of our requirements. We are happy with the overall project experience.",
  },
];

function Home() {
  return (
    <>
      <section className="relative isolate overflow-hidden surface-dark">
        <img
          src={heroRoad}
          alt="Road roller compacting a newly laid asphalt road at sunset"
          width={1920}
          height={1088}
          className="animate-slow-zoom absolute inset-0 h-full w-full object-cover opacity-45"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-asphalt via-asphalt/80 to-transparent" />
        <div className="relative mx-auto flex max-w-6xl flex-col justify-center px-4 py-10 md:py-14">
          <p className="animate-rise text-xs font-bold uppercase tracking-[0.35em] text-primary">
            Est. 2013 &middot; Alberton, Gauteng
          </p>
          <h1
            className="animate-rise mt-4 max-w-3xl text-4xl leading-tight md:text-6xl"
            style={{ animationDelay: "120ms" }}
          >
            Building surfaces.
            <span className="block text-primary">Building confidence.</span>
          </h1>
          <p
            className="animate-rise mt-6 max-w-xl text-lg text-asphalt-foreground/80"
            style={{ animationDelay: "240ms" }}
          >
            Road construction, brick paving, tennis courts and domestic &amp; industrial driveways
            for residential, commercial, industrial and infrastructure environments.
          </p>
          <div
            className="animate-rise mt-9 flex flex-wrap gap-3"
            style={{ animationDelay: "360ms" }}
          >
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 rounded-md bg-primary px-6 py-3 font-bold uppercase tracking-wide text-primary-foreground transition-transform hover:scale-105"
            >
              Get in touch <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              to="/services"
              className="inline-flex items-center gap-2 rounded-md border border-white/30 px-6 py-3 font-bold uppercase tracking-wide transition-colors hover:border-primary hover:text-primary"
            >
              Our services
            </Link>
            <ChristmasSpecialDialog />
          </div>
        </div>
        <div className="road-dashes relative opacity-40" />
      </section>

      <section className="mx-auto max-w-6xl px-4 py-20">
        <div className="grid gap-12 md:grid-cols-2">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.3em] text-primary">About us</p>
            <h2 className="mt-3 text-3xl md:text-4xl">More than completing a project</h2>
            <p className="mt-5 text-muted-foreground">
              ProMactar is a construction and surface-development company established in 2013,
              providing practical and professional construction solutions across residential,
              commercial, industrial and infrastructure environments, with a particular focus on
              road construction, paving, driveways, tennis courts and related surface works.
            </p>
            <p className="mt-4 text-muted-foreground">
              From preparation and groundwork through to construction, finishing and completion, our
              objective is to deliver work that meets the needs and expectations of our clients.
            </p>
            <Link
              to="/about"
              className="mt-6 inline-flex items-center gap-2 font-bold uppercase tracking-wide text-primary"
            >
              Read our story <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          <div className="grid grid-cols-2 gap-4">
            {values.map((v) => (
              <div key={v.title} className="rounded-2xl border border-border bg-card p-5">
                <v.icon className="h-6 w-6 text-primary" />
                <h3 className="mt-3 text-base">{v.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{v.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="surface-dark">
        <div className="mx-auto max-w-6xl px-4 py-20">
          <p className="text-xs font-bold uppercase tracking-[0.3em] text-primary">What we do</p>
          <h2 className="mt-3 text-3xl md:text-4xl">Construction services</h2>
          <p className="mt-4 max-w-2xl text-asphalt-foreground/70">
            Explore the work we do and follow each service to a dedicated guide for planning your
            project.
          </p>
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {Object.values(servicePages).map((service) => (
              <article
                key={service.href}
                className="group overflow-hidden rounded-2xl border border-white/10 bg-white/5"
              >
                <Link to={service.href} className="block overflow-hidden">
                  <img
                    src={service.image}
                    alt={service.imageAlt}
                    width={1200}
                    height={900}
                    loading="lazy"
                    className="h-52 w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </Link>
                <div className="p-5">
                  <h3 className="text-lg">
                    <Link to={service.href} className="transition-colors hover:text-primary">
                      {service.title}
                    </Link>
                  </h3>
                  <p className="mt-2 text-sm text-asphalt-foreground/70">{service.summary}</p>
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
        </div>
      </section>

      <section className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-20 md:grid-cols-2">
        <img
          src={servicePages.roadConstruction.image}
          alt={servicePages.roadConstruction.imageAlt}
          width={1200}
          height={900}
          loading="lazy"
          className="rounded-2xl object-cover"
        />
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.3em] text-primary">We are into</p>
          <h2 className="mt-3 text-3xl md:text-4xl">Asphalt &amp; road construction</h2>
          <p className="mt-5 text-muted-foreground">
            Building the roads that move people, business and communities. Our asphalt and road
            construction work combines proper site preparation, quality workmanship and precise
            surface finishing to deliver roads designed for dependable everyday performance.
          </p>
          <Link
            to="/road-construction"
            className="mt-6 inline-flex items-center gap-2 rounded-md bg-primary px-6 py-3 font-bold uppercase tracking-wide text-primary-foreground transition-transform hover:scale-105"
          >
            Explore road works <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>

      <section className="surface-dark overflow-hidden">
        <div className="mx-auto max-w-6xl px-4 py-20">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.3em] text-primary">
                Client testimonials
              </p>
              <h2 className="mt-3 max-w-2xl text-3xl md:text-4xl">
                Trusted across South Africa
              </h2>
              <p className="mt-4 max-w-xl text-asphalt-foreground/70">
                Feedback from clients who have trusted Promactar with their paving,
                surfacing and civil construction projects.
              </p>
            </div>
          </div>

          <Carousel
            opts={{ align: "start", loop: true }}
            className="mt-10"
            aria-label="Client testimonials"
          >
            <CarouselContent className="-ml-4">
              {testimonials.map((testimonial) => (
                <CarouselItem
                  key={testimonial.name}
                  className="pl-4 md:basis-1/2 lg:basis-1/3"
                >
                  <article className="relative flex h-full min-h-96 flex-col rounded-2xl border border-white/10 bg-white/[0.07] p-6 transition-colors hover:border-primary/60">
                    <Quote
                      className="h-9 w-9 text-primary"
                      fill="currentColor"
                      strokeWidth={1.5}
                      aria-hidden="true"
                    />
                    <blockquote className="mt-5 flex-1 text-base leading-relaxed text-asphalt-foreground/85">
                      &ldquo;{testimonial.quote}&rdquo;
                    </blockquote>
                    <footer className="mt-7 border-t border-white/10 pt-5">
                      <p className="font-bold uppercase tracking-wide text-asphalt-foreground">
                        {testimonial.name}
                      </p>
                      <p className="mt-1 text-sm font-semibold text-primary">{testimonial.role}</p>
                      <p className="mt-1 text-xs text-asphalt-foreground/55">
                        {testimonial.location}
                      </p>
                    </footer>
                  </article>
                </CarouselItem>
              ))}
            </CarouselContent>
            <div className="mt-8 flex justify-end gap-3">
              <CarouselPrevious className="static h-11 w-11 translate-y-0 rounded-full border-white/20 bg-transparent text-asphalt-foreground hover:border-primary hover:bg-primary hover:text-primary-foreground" />
              <CarouselNext className="static h-11 w-11 translate-y-0 rounded-full border-white/20 bg-transparent text-asphalt-foreground hover:border-primary hover:bg-primary hover:text-primary-foreground" />
            </div>
          </Carousel>
        </div>
      </section>

      <section className="hazard-stripe">
        <div className="bg-asphalt/90 px-4 py-16 text-center text-asphalt-foreground">
          <h2 className="text-3xl md:text-4xl">Where quality meets construction</h2>
          <p className="mx-auto mt-4 max-w-xl text-asphalt-foreground/75">
            Tell us about your surface, driveway, paving or road project and we will advise on the
            right construction approach.
          </p>
          <Link
            to="/contact"
            className="mt-7 inline-flex items-center gap-2 rounded-md bg-primary px-7 py-3 font-bold uppercase tracking-wide text-primary-foreground transition-transform hover:scale-105"
          >
            Contact Pro Mactar <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>
    </>
  );
}
