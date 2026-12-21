import { tc } from "@/lib/titleCase";
import { useEffect, useState } from "react";
import { CallbackButton } from "@/components/sps/CallbackButton";
import { ArrowRight, Check, ChevronDown, Phone, Star } from "lucide-react";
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
import { SERVICE_DETAILS } from "@/lib/serviceDetails";

// Landing page layout for the HR Consulting and Talent Search ads.
// Facts come from the SPS website pages /consulting and /talent-search, and the
// figures and founder details already used on the Corporate Training page.

/** One service card. `details` is the key in lib/serviceDetails.ts; `image` is in public/services/. */
export type ServiceGroup = { title: string; intro: string; image: string; details: string; section?: string; featured?: boolean };
/** Optional headings that group the service cards (HR Consulting). Featured cards show; View More opens the rest. */
export type ServiceSection = { title: string; intro?: string };

export type ServicePageContent = {
  /** false hides the case studies (Talent Search: all 3 SPS case studies are consulting work). */
  caseStudies?: boolean;
  /** Default H1, and H1 per ?topic= value (one per ad group). */
  headline: string;
  headlines: Record<string, string>;
  /** Hero photo (public/services/). Fills the banner on laptops, behind a blurred text panel. */
  heroImage: string;
  /** Laptops: start the photo further right, so people in the middle of the photo are not behind the text panel. */
  heroImageShiftRight?: boolean;
  heroImageAlt: string;
  /** One line under the H1. */
  heroLead: string;
  /** The service points in the hero, grouped from the SPS website. */
  heroPoints: string[];
  primaryCta: string;
  whatsappText: string;
  form: { title: string; topicLabel: string; topicOptions: string[]; submitLabel: string; enquiryType: string };
  /** ?topic= value to the service preselected in the form. */
  topicToForm: Record<string, string>;
  servicesTitle: string;
  servicesIntro: string;
  groups: ServiceGroup[];
  serviceSections?: ServiceSection[];
  steps: [string, string][];
  /** Heading of the Why section, per page. */
  whyTitle?: string;
  /** A plain point, or [title, detail] for the longer Tuscan style points. */
  why: (string | [string, string])[];
  /** Optional "How to choose" section: [question, what to look for, our answer]. */
  howToChoose?: { title: string; intro: string; items: [string, string, string][] };
  /** Optional heading over the case studies (HR: the results heading). */
  casesTitle?: string;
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
  ["2006", "Founded in the UAE"],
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
  const [service, setService] = useState<ServiceGroup | null>(null);
  const [openSections, setOpenSections] = useState<string[]>([]);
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
      <header className="sticky top-0 z-40 border-b border-border bg-[oklch(0.9_0.015_85)]/95 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-3">
          <Logo />
          <div className="flex items-center gap-5">
            <PhoneLink className="hidden text-sm font-semibold text-foreground hover:text-primary sm:inline" />
            <button onClick={() => openForm()} className="rounded-full bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground hover:bg-primary/90">
              Get in Touch
            </button>
          </div>
        </div>
      </header>

      {/* Hero: photo fills the whole banner on laptops, softly blurred and lightened (beige) behind the text on the left (NADIA style).
          Phones: photo on top, text under it. The form opens from the buttons. */}
      <section className="relative overflow-hidden bg-background lg:min-h-[560px]">
        <img src={c.heroImage} alt={c.heroImageAlt} width={1200} height={800} fetchPriority="high" decoding="async" className={`h-40 w-full object-cover sm:h-72 lg:absolute lg:inset-y-0 lg:right-0 lg:h-full ${c.heroImageShiftRight ? "lg:w-[72%] lg:[mask-image:linear-gradient(to_right,transparent,black_30%)]" : "lg:w-full"}`} />
        {/* Laptops: blur and lighten the photo softly from the left, fading out to the right. No hard edge. */}
        <div aria-hidden className="absolute inset-0 hidden backdrop-blur-md [mask-image:linear-gradient(to_right,black_30%,transparent_62%)] lg:block" />
        <div aria-hidden className="absolute inset-0 hidden bg-[linear-gradient(to_right,oklch(0.966_0.007_88/0.95)_0%,oklch(0.966_0.007_88/0.85)_38%,oklch(0.966_0.007_88/0.35)_58%,transparent_75%)] lg:block" />
        <div className="relative flex flex-col justify-center px-5 py-8 text-foreground sm:px-10 sm:py-12 lg:min-h-[560px] lg:w-[52%] lg:px-14 lg:py-10">
          {/* Phones: buttons come before the long list of services so they show on the first screen. */}
          <h1 className="order-1 font-display text-3xl leading-tight md:text-5xl lg:text-4xl">{tc(headline)}</h1>
          <p className="order-2 mt-4 max-w-xl text-foreground/80 sm:mt-5 sm:text-lg">{c.heroLead}</p>
          <ul className="order-5 mt-8 grid gap-x-6 gap-y-2.5 text-sm sm:grid-cols-2 lg:order-4 lg:mt-5">
            {c.heroPoints.map((p) => (
              <li key={p} className="flex items-start gap-2 font-medium">
                <Check className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                {tc(p)}
              </li>
            ))}
          </ul>
          <p className="order-3 mt-6 flex flex-wrap items-center gap-2 text-sm text-foreground/80 lg:order-3 lg:mt-5">
            <Stars /> {GOOGLE_RATING} on Google from {GOOGLE_REVIEWS} reviews
          </p>
          <div className="order-4 mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:whitespace-nowrap lg:order-5 lg:mt-8">
            <button onClick={() => openForm()} className="rounded-full bg-primary px-8 py-4 text-base font-semibold text-primary-foreground shadow-lg hover:bg-primary/90">
              {tc(c.primaryCta)}
            </button>
            <CallbackButton topics={formText.topicOptions} defaultTopic={topic} topicLabel={formText.topicLabel} enquiryType={formText.enquiryType} className="border-primary! text-primary! hover:bg-primary! hover:text-primary-foreground!" />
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
              <dd className="mt-1 text-sm text-primary-foreground/85">{tc(label)}</dd>
            </div>
          ))}
        </dl>
      </section>

      <ClientLogos logos={c.logos} onPage caseStudies={c.caseStudies !== false} />

      {/* What our clients say: real Google reviews */}
      <section className="overflow-hidden bg-card py-20 [&_figure]:bg-background" style={{ contentVisibility: "auto" }}>
        <div className="mx-auto max-w-6xl px-5">
          <h2 className="font-display text-3xl md:text-4xl">What Our Clients Say</h2>
          <p className="mt-3 flex flex-wrap items-center gap-2 text-muted-foreground">
            <Stars /> {GOOGLE_RATING} on Google from {GOOGLE_REVIEWS} reviews
          </p>
        </div>
        <ReviewMarquee reviews={reviews} />
      </section>

      {/* Services */}
      <section className="mx-auto max-w-6xl px-5 py-20">
        <h2 className="font-display text-3xl md:text-4xl">{tc(c.servicesTitle)}</h2>
        <p className="mt-3 max-w-2xl text-muted-foreground">{c.servicesIntro}</p>
        {c.serviceSections ? (
          /* Each heading shows its featured photo cards; View More opens the rest of that group. */
          <div className="mt-12 space-y-16">
            {c.serviceSections.map((sec) => {
              const items = c.groups.filter((g) => g.section === sec.title);
              const more = items.filter((g) => !g.featured);
              const open = openSections.includes(sec.title);
              return (
                <div key={sec.title}>
                  <h3 className="font-display text-2xl md:text-3xl">{tc(sec.title)}</h3>
                  {sec.intro && <p className="mt-3 max-w-3xl text-muted-foreground">{sec.intro}</p>}
                  <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                    {items
                      .filter((g) => g.featured)
                      .map((g) => (
                        <article key={g.title} className="flex flex-col overflow-hidden rounded-2xl border border-border bg-card">
                          <img src={g.image} alt={g.title} width={640} height={427} loading="lazy" decoding="async" className="aspect-[3/2] w-full object-cover" />
                          <div className="flex flex-1 flex-col p-6">
                            <h4 className="font-display text-xl">{tc(g.title)}</h4>
                            <p className="mt-2 flex-1 text-muted-foreground">{g.intro}</p>
                            <button
                              onClick={() => {
                                pushEvent({ event: "service_details_open", service: g.title });
                                setService(g);
                              }}
                              className="mt-6 inline-flex items-center gap-2 self-start rounded-full border-2 border-primary px-5 py-2 font-semibold text-primary transition hover:bg-primary hover:text-primary-foreground"
                            >
                              {tc("View service")} <ArrowRight className="h-4 w-4" aria-hidden />
                            </button>
                          </div>
                        </article>
                      ))}
                  </div>
                  {open && (
                    <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                      {more.map((g) => (
                        <div key={g.title} className="flex flex-col rounded-2xl border border-border bg-card p-6">
                          <h4 className="font-display text-xl">{tc(g.title)}</h4>
                          <p className="mt-2 flex-1 text-muted-foreground">{g.intro}</p>
                          <button
                            onClick={() => {
                              pushEvent({ event: "service_details_open", service: g.title });
                              setService(g);
                            }}
                            className="mt-4 inline-flex items-center gap-2 self-start font-semibold text-primary hover:underline"
                          >
                            {tc("View service")} <ArrowRight className="h-4 w-4" aria-hidden />
                          </button>
                        </div>
                      ))}
                    </div>
                  )}
                  {more.length > 0 && (
                    <button
                      onClick={() => setOpenSections((o) => (open ? o.filter((t) => t !== sec.title) : [...o, sec.title]))}
                      aria-expanded={open}
                      className="mt-6 inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 font-semibold text-primary-foreground hover:bg-primary/90"
                    >
                      {open ? tc("Show fewer services") : `${tc("View more services")} (${more.length})`}
                      <ChevronDown className={`h-4 w-4 transition ${open ? "rotate-180" : ""}`} aria-hidden />
                    </button>
                  )}
                </div>
              );
            })}
          </div>
        ) : (
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {c.groups.map((g) => (
              <article key={g.title} className="flex flex-col overflow-hidden rounded-2xl border border-border bg-card">
                <img src={g.image} alt={g.title} width={640} height={427} loading="lazy" decoding="async" className="aspect-[3/2] w-full object-cover" />
                <div className="flex flex-1 flex-col p-6">
                  <h3 className="font-display text-xl">{tc(g.title)}</h3>
                  <p className="mt-2 flex-1 text-muted-foreground">{g.intro}</p>
                  <button
                    onClick={() => {
                      pushEvent({ event: "service_details_open", service: g.title });
                      setService(g);
                    }}
                    className="mt-6 inline-flex items-center gap-2 self-start rounded-full border-2 border-primary px-5 py-2 font-semibold text-primary transition hover:bg-primary hover:text-primary-foreground"
                  >
                    {tc("View service")} <ArrowRight className="h-4 w-4" aria-hidden />
                  </button>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>

      {/* Phones and tablets: the form early on the page */}
      <section id="contact" className="scroll-mt-20 bg-[oklch(0.18_0.03_262)] py-20 lg:hidden">
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-5 md:grid-cols-[1fr_1fr]">
          <div className="text-white">
            <p className="text-sm font-semibold uppercase tracking-widest text-highlight">Contact us</p>
            <h2 className="mt-4 font-display text-3xl leading-tight md:text-5xl">{tc(c.contactTitle)}</h2>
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
          <h2 className="font-display text-3xl md:text-4xl">How It Works</h2>
          <ol className="mt-10 grid gap-6 md:grid-cols-4">
            {c.steps.map(([t, d], i) => (
              <li key={t} className="rounded-2xl bg-background p-6">
                <span className="font-display text-3xl text-secondary">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="mt-3 text-lg font-semibold">{tc(t)}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{d}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Why SPS */}
      <section className="py-20" style={{ contentVisibility: "auto" }}>
        <div className={`mx-auto px-5 ${c.why.some((w) => Array.isArray(w)) ? "max-w-6xl" : "max-w-3xl"}`}>
          <h2 className="font-display text-3xl md:text-4xl">{tc(c.whyTitle ?? "Why Choose SPS?")}</h2>
          {c.why.some((w) => Array.isArray(w)) ? (
            <ul className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
              {c.why.map((w, k) => {
                const [title, detail] = Array.isArray(w) ? w : [w, ""];
                return (
                  <li key={title} className="rounded-2xl border border-border bg-card p-6">
                    <span className="flex h-8 w-8 items-center justify-center rounded-full bg-primary text-sm font-bold text-primary-foreground">{k + 1}</span>
                    <h3 className="mt-4 font-display text-xl">{tc(title)}</h3>
                    {detail && <p className="mt-2 text-muted-foreground">{detail}</p>}
                  </li>
                );
              })}
            </ul>
          ) : (
            <ul className="mt-8 space-y-4">
              {c.why.map((w) => (
                <li key={String(w)} className="flex gap-3 text-lg">
                  <Check className="mt-1 h-5 w-5 shrink-0 text-primary" />
                  {w}
                </li>
              ))}
            </ul>
          )}
        </div>
      </section>

      {/* How to choose (HR Consulting): questions to ask any firm, with what to look for and our answer */}
      {c.howToChoose && (
        <section className="bg-card py-20" style={{ contentVisibility: "auto" }}>
          <div className="mx-auto max-w-6xl px-5">
            <h2 className="font-display text-3xl md:text-4xl">{tc(c.howToChoose.title)}</h2>
            <p className="mt-4 max-w-3xl text-lg text-muted-foreground">{c.howToChoose.intro}</p>
            <ol className="mt-10 grid gap-5 md:grid-cols-2">
              {c.howToChoose.items.map(([q, look, ours], k) => (
                <li key={q} className="rounded-2xl border border-border bg-background p-6">
                  <h3 className="flex gap-3 font-display text-xl">
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary font-sans text-sm font-bold text-primary-foreground">{k + 1}</span>
                    {tc(q)}
                  </h3>
                  <p className="mt-4 text-xs font-semibold uppercase tracking-widest text-muted-foreground">What to look for</p>
                  <p className="mt-1 text-muted-foreground">{look}</p>
                  <p className="mt-4 text-xs font-semibold uppercase tracking-widest text-primary">SPS</p>
                  <p className="mt-1">{ours}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>
      )}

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
              Read His Full Profile
            </a>
          </div>
          <img src="/corporate-training-lp/SPS-1.webp" alt="Solomon People Solutions" width={563} height={461} loading="lazy" decoding="async" className="w-full rounded-2xl object-cover shadow-2xl" />
        </div>
      </section>

      <ClientsAndCaseStudies caseStudies={c.caseStudies !== false} {...(c.casesTitle ? { casesTitle: c.casesTitle } : {})} />

      {/* FAQ */}
      <section className="py-20" style={{ contentVisibility: "auto" }}>
        <div className="mx-auto max-w-3xl px-5">
          <h2 className="font-display text-3xl md:text-4xl">Frequently Asked Questions</h2>
          <Accordion type="single" collapsible className="mt-8">
            {c.faqs.map(([q, a]) => (
              <AccordionItem key={q} value={q}>
                <AccordionTrigger className="text-left text-base font-semibold">{tc(q)}</AccordionTrigger>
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
            <h2 className="font-display text-2xl md:text-3xl">{tc(c.closingTitle)}</h2>
            <p className="mt-2 max-w-xl text-white/80">{c.closingText}</p>
          </div>
          <button onClick={() => openForm()} className="shrink-0 rounded-full bg-primary px-8 py-4 text-base font-semibold text-primary-foreground shadow-lg hover:bg-primary/90">
            {tc(c.primaryCta)}
          </button>
        </div>
      </section>

      <footer className="mx-auto max-w-6xl space-y-1 px-5 py-10 pb-24 text-sm text-muted-foreground md:pb-10">
        <p className="font-semibold text-foreground">Solomon People Solutions</p>
        <p>{ADDRESS}</p>
        <p><PhoneLink className="hover:text-primary" /></p>
        <p><a href="https://www.solomonpeoplesolutions.com/privacy-policy" className="underline hover:text-primary">Privacy policy</a></p>
      </footer>

      {/* Full service text from the SPS website, so visitors stay on this tracked page. */}
      <Dialog open={service !== null} onOpenChange={(o) => !o && setService(null)}>
        <DialogContent className="max-h-[92vh] max-w-2xl overflow-y-auto p-0">
          {service && (
            <div>
              <img src={service.image} alt="" aria-hidden width={640} height={427} className="aspect-[3/1] w-full object-cover" />
              <div className="p-6 md:p-8">
                <DialogTitle className="font-display text-3xl font-normal">{tc(service.title)}</DialogTitle>
                <div className="mt-4 space-y-3 text-muted-foreground">
                  {(SERVICE_DETAILS[service.details] ?? []).map(([t, x], i) =>
                    t === "h" ? (
                      <h3 key={i} className="pt-4 font-display text-xl text-foreground">{tc(x)}</h3>
                    ) : t === "h3" ? (
                      <h4 key={i} className="pt-2 font-semibold text-foreground">{tc(x)}</h4>
                    ) : t === "label" ? (
                      <p key={i} className="pt-4 text-sm font-semibold uppercase tracking-widest text-primary">{x}</p>
                    ) : t === "li" ? (
                      <p key={i} className="flex gap-2">
                        <Check className="mt-1 h-4 w-4 shrink-0 text-primary" />
                        {x}
                      </p>
                    ) : (
                      <p key={i}>{x}</p>
                    ),
                  )}
                </div>
                <button
                  onClick={() => {
                    const t = service.title;
                    setService(null);
                    openForm(t);
                  }}
                  className="mt-8 w-full rounded-full bg-primary px-8 py-4 text-base font-semibold text-primary-foreground hover:bg-primary/90 sm:w-auto"
                >
                  {tc(c.primaryCta)}
                </button>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="max-h-[92vh] max-w-lg overflow-y-auto border-0 bg-transparent p-0 shadow-none">
          <DialogTitle className="sr-only">{tc(formText.title)}</DialogTitle>
          <LeadForm topic={topic} id="proposal-form-popup" text={formText} />
        </DialogContent>
      </Dialog>

      <WhatsAppButton floating />
    </div>
  );
}
