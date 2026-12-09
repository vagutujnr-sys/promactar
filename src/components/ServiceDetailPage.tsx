import { Link } from "@tanstack/react-router";
import { ArrowRight, MapPin, Phone } from "lucide-react";
import { PageHeader } from "@/components/PageHeader";
import { servicePages, type ServicePageData } from "@/lib/service-pages";

export function ServiceDetailPage({ service }: { service: ServicePageData }) {
  const relatedServices = Object.values(servicePages)
    .filter((related) => related.href !== service.href)
    .slice(0, 3);

  return (
    <>
      <PageHeader eyebrow="Our services / What we do" title={service.title} intro={service.intro} />

      <section className="mx-auto max-w-6xl px-4 py-12 md:py-16">
        <div className="grid items-start gap-10 lg:grid-cols-[1.05fr_0.95fr]">
          <figure className="overflow-hidden rounded-2xl bg-muted">
            <img
              src={service.image}
              alt={service.imageAlt}
              width={1200}
              height={900}
              className="max-h-[34rem] w-full object-cover"
            />
            <figcaption className="border-t border-border bg-card px-4 py-3 text-xs text-muted-foreground">
              Selected project imagery from the Pro Mactar gallery
            </figcaption>
          </figure>

          <div className="lg:pt-3">
            <p className="text-xs font-bold uppercase tracking-[0.3em] text-primary">
              Plan the right scope
            </p>
            <h2 className="mt-3 text-3xl md:text-4xl">{service.title} for your site</h2>
            <p className="mt-5 leading-relaxed text-muted-foreground">{service.overview}</p>
            <div className="mt-7 space-y-3">
              <p className="flex items-start gap-3 text-sm text-muted-foreground">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                Based in Alberton and serving projects across Gauteng.
              </p>
              <p className="flex items-start gap-3 text-sm text-muted-foreground">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                Call{" "}
                <a
                  className="font-semibold text-foreground hover:text-primary"
                  href="tel:+27742878233"
                >
                  +27 74 287 8233
                </a>{" "}
                to discuss your project.
              </p>
            </div>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                to="/site-visit"
                className="inline-flex items-center gap-2 rounded-md bg-primary px-5 py-3 text-sm font-bold uppercase tracking-wide text-primary-foreground transition-colors hover:bg-primary/90"
              >
                Request a site visit <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                to="/gallery"
                className="inline-flex items-center gap-2 rounded-md border border-border px-5 py-3 text-sm font-bold uppercase tracking-wide transition-colors hover:border-primary hover:text-primary"
              >
                View project gallery
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="surface-dark">
        <div className="mx-auto max-w-6xl px-4 py-14 md:py-16">
          <p className="text-xs font-bold uppercase tracking-[0.3em] text-primary">
            Where it can help
          </p>
          <h2 className="mt-3 text-3xl md:text-4xl">Common project applications</h2>
          <div className="mt-8 grid gap-5 md:grid-cols-3">
            {service.applications.map((application) => (
              <article
                key={application.title}
                className="rounded-2xl border border-white/10 bg-white/5 p-6"
              >
                <h3 className="text-lg text-asphalt-foreground">{application.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-asphalt-foreground/70">
                  {application.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto grid max-w-6xl gap-12 px-4 py-14 md:grid-cols-2 md:py-16">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.3em] text-primary">
            A clear process
          </p>
          <h2 className="mt-3 text-3xl md:text-4xl">From site review to agreed scope</h2>
          <ol className="mt-8 space-y-6">
            {service.process.map((step, index) => (
              <li key={step.title} className="flex gap-4">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-primary text-sm font-bold text-primary-foreground">
                  {index + 1}
                </span>
                <div>
                  <h3 className="text-base">{step.title}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                    {step.description}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </div>

        <aside className="rounded-2xl border border-border bg-card p-6 md:p-8">
          <p className="text-xs font-bold uppercase tracking-[0.3em] text-primary">
            Before we quote
          </p>
          <h2 className="mt-3 text-2xl">What shapes the project scope?</h2>
          <ul className="mt-6 space-y-4">
            {service.planningFactors.map((factor) => (
              <li key={factor} className="flex gap-3 text-sm leading-relaxed text-muted-foreground">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                {factor}
              </li>
            ))}
          </ul>
          <p className="mt-6 border-t border-border pt-5 text-xs leading-relaxed text-muted-foreground">
            Final pricing, inclusions and timelines are confirmed in a written quotation after the
            site and project requirements have been assessed.
          </p>
        </aside>
      </section>

      <section className="surface-dark">
        <div className="mx-auto max-w-6xl px-4 py-14 md:py-16">
          <p className="text-xs font-bold uppercase tracking-[0.3em] text-primary">
            Questions & answers
          </p>
          <h2 className="mt-3 text-3xl md:text-4xl">Things to know before you start</h2>
          <div className="mt-8 grid gap-4 md:grid-cols-2">
            {service.questions.map((item) => (
              <details
                key={item.question}
                className="group rounded-xl border border-white/10 bg-white/5 p-5"
              >
                <summary className="cursor-pointer font-semibold text-asphalt-foreground marker:text-primary">
                  {item.question}
                </summary>
                <p className="mt-3 text-sm leading-relaxed text-asphalt-foreground/70">
                  {item.answer}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-14 md:py-16">
        <div className="rounded-2xl border border-border bg-card p-7 md:flex md:items-center md:justify-between md:gap-8 md:p-9">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.3em] text-primary">
              Start with the site
            </p>
            <h2 className="mt-3 text-2xl md:text-3xl">
              Talk through your {service.title.toLowerCase()} project
            </h2>
            <p className="mt-3 max-w-2xl text-sm text-muted-foreground">
              Share the location, what you need done and any photos or plans you have. We can then
              discuss the right next step.
            </p>
          </div>
          <Link
            to="/site-visit"
            className="mt-6 inline-flex shrink-0 items-center gap-2 rounded-md bg-primary px-5 py-3 text-sm font-bold uppercase tracking-wide text-primary-foreground transition-colors hover:bg-primary/90 md:mt-0"
          >
            Arrange a site visit <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>

      <section className="border-t border-border">
        <div className="mx-auto max-w-6xl px-4 py-12">
          <h2 className="text-xl">Explore related services</h2>
          <div className="mt-5 flex flex-wrap gap-3">
            {relatedServices.map((related) => (
              <Link
                key={related.href}
                to={related.href}
                className="inline-flex items-center gap-2 rounded-full border border-border px-4 py-2 text-sm font-semibold transition-colors hover:border-primary hover:text-primary"
              >
                {related.title} <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
