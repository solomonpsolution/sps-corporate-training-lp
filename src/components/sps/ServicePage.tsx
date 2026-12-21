import { useEffect, useState } from "react";
import { Check, Phone, Star } from "lucide-react";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { LeadForm } from "@/components/sps/LeadForm";
import { Logo, PhoneLink, WhatsAppButton, WhatsAppIcon } from "@/components/sps/Shared";
import { ADDRESS, PHONE_TEL, adsConversion, captureAttribution, pageLabels, pushEvent, whatsappHref } from "@/lib/sps";
import type { ClientLogo } from "@/lib/clients";
import { ClientLogos } from "@/components/sps/ClientLogos";
import { ClientsAndCaseStudies } from "@/components/sps/ClientsAndCaseStudies";
import { REVIEWS, type Review } from "@/lib/reviews";
import { ReviewMarquee } from "@/components/sps/ReviewMarquee";

// Landing page layout for the HR Consulting and Talent Search ads.
// Facts come from the SPS website pages /consulting and /talent-search, and the
// figures and founder details already used on the Corporate Training page.

export type ServiceGroup = { title: string; intro: string; items: string[] };

export type ServicePageContent = {
  /** Default H1, and H1 per ?topic= value (one per ad group). */
  headline: string;
  headlines: Record<string, string>;
  intro: string;
  heroPoints: string[];
  primaryCta: string;
  whatsappText: string;
  form: { title: string; topicLabel: string; topicOptions: string[]; submitLabel: string; enquiryType: string };
  /** ?topic= value to the service preselected in the form. */
  topicToForm: Record<string, string>;
  servicesTitle: string;
  servicesIntro: string;
  groups: ServiceGroup[];
  steps: [string, string][];
  why: string[];
  faqs: [string, string][];
  closingTitle: string;
  closingText: string;
  contactTitle: string;
  contactText: string;
  /** Client logos shown under the numbers, most relevant first. */
  logos: ClientLogo[];
  /** Google reviews to show, by reviewer name as in lib/reviews.ts, most relevant first. */
  reviewNames: string[];
};

const GOOGLE_RATING = "4.9";
const GOOGLE_REVIEWS = "482";

const NUMBERS = [
  ["500+", "Corporate clients"],
  ["30+", "Years of professional experience"],
  ["30+", "Countries served"],
  ["350+", "Consulting and learning engagements"],
  ["5,000+", "Leaders and professionals developed"],
  ["25+", "Industries"],
] as const;

function Stars() {
  return (
    <span className="flex text-highlight" aria-hidden>
      {[1, 2, 3, 4, 5].map((i) => (
        <Star key={i} className="h-4 w-4 fill-current" />
      ))}
    </span>
  );
}

export function ServicePage({ c, topic: urlTopic }: { c: ServicePageContent; topic?: string | undefined }) {
  const key = (urlTopic ?? "").toLowerCase();
  const headline = c.headlines[key] ?? c.headline;
  const [topic, setTopic] = useState(c.topicToForm[key] ?? "");
  const [open, setOpen] = useState(false);
  const formText = c.form;
  const reviews = c.reviewNames.map((n) => REVIEWS.find((r) => r.name === n)).filter((r): r is Review => r !== undefined);

  useEffect(() => {
    captureAttribution();
  }, []);

  const openForm = (t?: string) => {
    if (t) setTopic(t);
    setOpen(true);
  };

  return (
    <div className="bg-background text-foreground">
      <header className="sticky top-0 z-40 border-b border-border bg-background/95 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-3">
          <Logo />
          <div className="flex items-center gap-5">
            <PhoneLink className="hidden text-sm font-semibold text-foreground hover:text-primary sm:inline" />
            <button onClick={() => openForm()} className="rounded-full bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground hover:bg-primary/90">
              Get in touch
            </button>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section className="relative isolate overflow-hidden bg-[oklch(0.18_0.03_262)]">
        <img src="/corporate-training-lp/SPS-3.webp" alt="" aria-hidden width={593} height={400} fetchPriority="high" decoding="async" className="absolute inset-0 h-full w-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-r from-[oklch(0.15_0.03_262)]/90 via-[oklch(0.15_0.03_262)]/65 to-[oklch(0.15_0.03_262)]/20" />
        <div className="relative mx-auto grid min-h-[600px] max-w-6xl content-center items-center gap-10 px-5 py-20 lg:grid-cols-[minmax(0,1fr)_440px] lg:py-12 xl:grid-cols-[minmax(0,1fr)_480px]">
          <div>
            <h1 className="max-w-3xl font-display text-3xl leading-tight text-white [text-shadow:0_2px_12px_rgb(0_0_0/0.55)] md:text-5xl lg:text-4xl xl:text-5xl">{headline}</h1>
            <ul className="mt-7 flex flex-col gap-3 text-white sm:flex-row sm:flex-wrap sm:gap-x-7">
              {c.heroPoints.map((p) => (
                <li key={p} className="flex items-center gap-2 font-medium">
                  <Check className="h-5 w-5 text-highlight" />
                  {p}
                </li>
              ))}
            </ul>
            <p className="mt-6 flex flex-wrap items-center gap-2 text-sm text-white/90">
              <Stars /> {GOOGLE_RATING} on Google from {GOOGLE_REVIEWS} reviews
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:whitespace-nowrap">
              <button onClick={() => openForm()} className="rounded-full bg-primary px-8 py-4 text-base font-semibold text-primary-foreground shadow-lg hover:bg-primary/90">
                {c.primaryCta}
              </button>
              <a
                href={whatsappHref(c.whatsappText)}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => {
                  pushEvent({ event: "whatsapp_click" });
                  adsConversion(pageLabels().whatsapp);
                }}
                className="inline-flex items-center justify-center gap-2 rounded-full border-2 border-white/80 px-8 py-4 text-base font-semibold text-white hover:bg-white hover:text-foreground"
              >
                <WhatsAppIcon className="h-5 w-5" />
                Chat on WhatsApp
              </a>
              <a
                href={PHONE_TEL}
                onClick={() => {
                  pushEvent({ event: "phone_click" });
                  adsConversion(pageLabels().phone);
                }}
                className="inline-flex items-center justify-center gap-2 rounded-full border-2 border-white/80 px-8 py-4 text-base font-semibold text-white hover:bg-white hover:text-foreground sm:hidden"
              >
                <Phone className="h-5 w-5" />
                Call now
              </a>
            </div>
          </div>
          <div className="hidden lg:block">
            <LeadForm topic={topic} id="proposal-form-hero" compact text={formText} />
          </div>
        </div>
      </section>

      {/* Numbers banner, right under the hero */}
      <section className="bg-primary text-primary-foreground">
        <dl className="mx-auto grid max-w-6xl grid-cols-2 gap-y-6 px-5 py-8 text-center sm:grid-cols-3 lg:grid-cols-6">
          {NUMBERS.map(([n, label]) => (
            <div key={label} className="px-2">
              <dt className="sr-only">{label}</dt>
              <dd className="font-sans text-3xl font-extrabold tracking-tight md:text-4xl">{n}</dd>
              <dd className="mt-1 text-sm text-primary-foreground/85">{label}</dd>
            </div>
          ))}
        </dl>
      </section>

      <ClientLogos logos={c.logos} onPage />

      {/* What our clients say: real Google reviews */}
      <section className="overflow-hidden bg-card py-20 [&_figure]:bg-background" style={{ contentVisibility: "auto" }}>
        <div className="mx-auto max-w-6xl px-5">
          <h2 className="font-display text-3xl md:text-4xl">What our clients say</h2>
          <p className="mt-3 flex flex-wrap items-center gap-2 text-muted-foreground">
            <Stars /> {GOOGLE_RATING} on Google from {GOOGLE_REVIEWS} reviews
          </p>
        </div>
        <ReviewMarquee reviews={reviews} />
      </section>

      {/* Services */}
      <section className="mx-auto max-w-6xl px-5 py-20">
        <h2 className="font-display text-3xl md:text-4xl">{c.servicesTitle}</h2>
        <p className="mt-3 max-w-2xl text-muted-foreground">{c.servicesIntro}</p>
        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {c.groups.map((g) => (
            <article key={g.title} className="flex flex-col rounded-2xl border border-border bg-card p-7">
              <h3 className="font-display text-xl">{g.title}</h3>
              <p className="mt-2 text-muted-foreground">{g.intro}</p>
              <ul className="mt-4 flex-1 space-y-2">
                {g.items.map((it) => (
                  <li key={it} className="flex gap-2">
                    <Check className="mt-1 h-4 w-4 shrink-0 text-primary" />
                    {it}
                  </li>
                ))}
              </ul>
              <button onClick={() => openForm(g.title)} className="mt-6 self-start rounded-full border-2 border-primary px-5 py-2 font-semibold text-primary transition hover:bg-primary hover:text-primary-foreground">
                {c.primaryCta}
              </button>
            </article>
          ))}
        </div>
      </section>

      {/* Phones and tablets: the form early on the page */}
      <section id="contact" className="scroll-mt-20 bg-[oklch(0.18_0.03_262)] py-20 lg:hidden">
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-5 md:grid-cols-[1fr_1fr]">
          <div className="text-white">
            <p className="text-sm font-semibold uppercase tracking-widest text-highlight">Contact us</p>
            <h2 className="mt-4 font-display text-3xl leading-tight md:text-5xl">{c.contactTitle}</h2>
            <p className="mt-5 text-lg text-white/80">{c.contactText}</p>
            <p className="mt-6 text-white/80">
              Prefer to talk? Call <PhoneLink className="font-semibold text-white underline" />
            </p>
          </div>
          <LeadForm topic={topic} text={formText} />
        </div>
      </section>

      {/* How it works */}
      <section className="bg-card py-20" style={{ contentVisibility: "auto" }}>
        <div className="mx-auto max-w-6xl px-5">
          <h2 className="font-display text-3xl md:text-4xl">How it works</h2>
          <ol className="mt-10 grid gap-6 md:grid-cols-4">
            {c.steps.map(([t, d], i) => (
              <li key={t} className="rounded-2xl bg-background p-6">
                <span className="font-display text-3xl text-secondary">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="mt-3 text-lg font-semibold">{t}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{d}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Why SPS */}
      <section className="py-20" style={{ contentVisibility: "auto" }}>
        <div className="mx-auto max-w-3xl px-5">
          <h2 className="font-display text-3xl md:text-4xl">Why choose SPS?</h2>
          <ul className="mt-8 space-y-4">
            {c.why.map((w) => (
              <li key={w} className="flex gap-3 text-lg">
                <Check className="mt-1 h-5 w-5 shrink-0 text-primary" />
                {w}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Founder */}
      <section className="bg-[oklch(0.18_0.03_262)] py-20 text-white" style={{ contentVisibility: "auto" }}>
        <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 md:grid-cols-2">
          <div>
            <h2 className="font-display text-3xl md:text-4xl">Led by Solomon Vijayanand</h2>
            <p className="mt-3 text-lg text-highlight">Founder and Managing Director, 30+ years in HR consulting and training</p>
            <p className="mt-6 text-white/85">
              Solomon has spent more than three decades in HR consulting, organisational development and professional training, with work across the GCC, Asia, Africa and North America. His career includes Titan Watches, The Birla Group, BPL and Toyota Kirloskar. He founded SPS in Dubai in 2006.
            </p>
            <a
              href="https://www.solomonpeoplesolutions.com/founder"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-8 inline-block rounded-full border-2 border-white/80 px-6 py-3 font-semibold text-white hover:bg-white hover:text-foreground"
            >
              Read his full profile
            </a>
          </div>
          <img src="/corporate-training-lp/SPS-1.webp" alt="Solomon People Solutions" width={563} height={461} loading="lazy" decoding="async" className="w-full rounded-2xl object-cover shadow-2xl" />
        </div>
      </section>

      <ClientsAndCaseStudies />

      {/* FAQ */}
      <section className="py-20" style={{ contentVisibility: "auto" }}>
        <div className="mx-auto max-w-3xl px-5">
          <h2 className="font-display text-3xl md:text-4xl">Frequently asked questions</h2>
          <Accordion type="single" collapsible className="mt-8">
            {c.faqs.map(([q, a]) => (
              <AccordionItem key={q} value={q}>
                <AccordionTrigger className="text-left text-base font-semibold">{q}</AccordionTrigger>
                <AccordionContent className="text-muted-foreground">{a}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>

      {/* Closing call to action */}
      <section className="bg-[oklch(0.18_0.03_262)] py-14 text-white">
        <div className="mx-auto flex max-w-6xl flex-col items-start gap-6 px-5 md:flex-row md:items-center md:justify-between">
          <div>
            <h2 className="font-display text-2xl md:text-3xl">{c.closingTitle}</h2>
            <p className="mt-2 max-w-xl text-white/80">{c.closingText}</p>
          </div>
          <button onClick={() => openForm()} className="shrink-0 rounded-full bg-primary px-8 py-4 text-base font-semibold text-primary-foreground shadow-lg hover:bg-primary/90">
            {c.primaryCta}
          </button>
        </div>
      </section>

      <footer className="mx-auto max-w-6xl space-y-1 px-5 py-10 pb-24 text-sm text-muted-foreground md:pb-10">
        <p className="font-semibold text-foreground">Solomon People Solutions</p>
        <p>{ADDRESS}</p>
        <p><PhoneLink className="hover:text-primary" /></p>
        <p><a href="https://www.solomonpeoplesolutions.com/privacy-policy" className="underline hover:text-primary">Privacy policy</a></p>
      </footer>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="max-h-[92vh] max-w-lg overflow-y-auto border-0 bg-transparent p-0 shadow-none">
          <DialogTitle className="sr-only">{formText.title}</DialogTitle>
          <LeadForm topic={topic} id="proposal-form-popup" text={formText} />
        </DialogContent>
      </Dialog>

      <WhatsAppButton floating />
    </div>
  );
}
