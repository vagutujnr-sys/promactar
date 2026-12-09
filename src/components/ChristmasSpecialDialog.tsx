import { useState } from "react";
import { Gift } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { buildQuoteWhatsAppUrl } from "@/lib/quote-whatsapp";
import asphaltProject from "@/assets/project1001/WhatsApp Image 2026-12-08 at 09.49.27.jpeg";

const asphaltOfferUrl = buildQuoteWhatsAppUrl({
  name: "",
  phone: "",
  email: "",
  service: "Asphalt & Road Construction",
  location: "",
  details:
    "I am interested in the December asphalt surfacing special at approximately R120 per square metre. Please confirm the site scope and offer details.",
});

const drivewayOfferUrl = buildQuoteWhatsAppUrl({
  name: "",
  phone: "",
  email: "",
  service: "Domestic Driveways",
  location: "",
  details:
    "I am interested in the December fixed-price standard driveway special at R16,000. Please confirm whether my driveway qualifies and what the scope includes.",
});

export function ChristmasSpecialDialog() {
  const [open, setOpen] = useState(false);

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button
          type="button"
          variant="outline"
          className="border-white/30 bg-transparent px-6 py-3 font-bold uppercase tracking-wide text-asphalt-foreground hover:bg-white/10 hover:text-asphalt-foreground"
        >
          <Gift className="h-4 w-4" />
          Christmas specials
        </Button>
      </DialogTrigger>
      <DialogContent className="max-h-[min(92dvh,880px)] w-[calc(100vw-1rem)] max-w-lg overflow-y-auto rounded-2xl p-0 sm:w-full [&>button]:z-20 [&>button]:rounded-full [&>button]:bg-background/90 [&>button]:p-1">
        <img
          src={asphaltProject}
          alt="Freshly surfaced road from the Pro Mactar project gallery"
          className="h-32 w-full object-cover sm:h-36"
        />
        <div className="p-5">
          <DialogHeader className="text-left">
            <p className="text-[11px] font-bold uppercase tracking-[0.3em] text-primary">
              December 2026
            </p>
            <DialogTitle className="mt-1 text-2xl">Christmas construction specials</DialogTitle>
            <DialogDescription className="mt-1 text-sm">
              Talk to our team about these December offers and confirm your project requirements.
            </DialogDescription>
          </DialogHeader>

          <div className="mt-4 grid gap-3">
            <article className="rounded-xl border border-border bg-card p-4">
              <div className="flex items-center justify-between gap-3">
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-primary">
                    Asphalt surfacing
                  </p>
                  <p className="mt-1 text-2xl font-extrabold">Approx. R120/m²</p>
                </div>
                <Button asChild size="sm" className="shrink-0 font-bold uppercase tracking-wide">
                  <a href={asphaltOfferUrl} target="_blank" rel="noreferrer">
                    Let&apos;s get started
                  </a>
                </Button>
              </div>
              <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
                December special rate. Final rate and scope depend on site conditions and the
                requirements of the work.
              </p>
            </article>

            <article className="rounded-xl border border-border bg-card p-4">
              <div className="flex items-center justify-between gap-3">
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-primary">
                    Standard domestic driveway
                  </p>
                  <p className="mt-1 text-2xl font-extrabold">R16,000 fixed</p>
                </div>
                <Button asChild size="sm" className="shrink-0 font-bold uppercase tracking-wide">
                  <a href={drivewayOfferUrl} target="_blank" rel="noreferrer">
                    Let&apos;s get started
                  </a>
                </Button>
              </div>
              <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
                December special for qualifying standard driveways. We&apos;ll confirm dimensions,
                preparation, access and inclusions before accepting the offer.
              </p>
            </article>
          </div>

          <p className="mt-4 text-[11px] leading-relaxed text-muted-foreground">
            Offers available until 31 December 2026, subject to site assessment and a written
            quotation. VAT treatment, exact inclusions and project eligibility will be confirmed
            with your quote.
          </p>
        </div>
      </DialogContent>
    </Dialog>
  );
}
