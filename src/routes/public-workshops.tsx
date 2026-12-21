import { useEffect, useState } from "react";
import { CallbackButton } from "@/components/sps/CallbackButton";
import { createFileRoute } from "@tanstack/react-router";
import { CalendarDays, Check, Clock, MapPin, Phone, Star, Wallet } from "lucide-react";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { LeadForm, type LeadFormText } from "@/components/sps/LeadForm";
import { Logo, PhoneLink, WhatsAppButton, WhatsAppIcon } from "@/components/sps/Shared";
import { ClientLogos } from "@/components/sps/ClientLogos";
import { ClientsAndCaseStudies } from "@/components/sps/ClientsAndCaseStudies";
import { ReviewMarquee } from "@/components/sps/ReviewMarquee";
import { reviewsFor } from "@/lib/reviews";
import { TRAINING_CLIENTS, CONSULTING_CLIENTS } from "@/lib/clients";
import { DURATION, FEE, LANGUAGE, NEXT_DATES, WORKSHOPS, workshopFor, type Workshop } from "@/lib/workshops";
import { ADDRESS, PHONE_TEL, adsConversion, captureAttribution, noindexMeta, pageLabels, pushEvent, whatsappHref, whatsappTextForWorkshop } from "@/lib/sps";

// Public Workshops landing page. One page, one version per workshop (?topic=hr-courses,
// public-speaking, sales, train-the-trainer), like Tuscan's one page per public programme.
// Without ?topic it shows all 4 workshops. For companies; individuals can also join.

const GOOGLE_RATING = "4.9";
const GOOGLE_REVIEWS = "482";
const DARK = "bg-[oklch(0.18_0.03_262)]";

function Stars() {
  return (
    <span className="flex text-highlight" aria-hidden>
      {[1, 2, 3, 4, 5].map((i) => (
        <Star key={i} className="h-4 w-4 fill-current" />
      ))}
    </span>
  );
}

function Ticks({ items, className = "" }: { items: string[]; className?: string }) {
  return (
    <ul className={`space-y-3 ${className}`}>
      {items.map((t) => (
        <li key={t} className="flex gap-3">
          <Check className="mt-1 h-5 w-5 shrink-0 text-primary" aria-hidden />
          <span>{t}</span>
        </li>
      ))}
    </ul>
  );
}

const formText = (w: Workshop | undefined): LeadFormText => ({
  title: "Get the next dates and fee",
  topicLabel: "Workshop",
  topicOptions: [...WORKSHOPS.map((x) => x.name), "Not sure yet"],
  submitLabel: "Send me the dates",
  enquiryType: w ? `Public Workshop: ${w.name}` : "Public Workshop",
  audienceChoice: true,
});

function Page() {
  const { topic: urlTopic } = Route.useSearch();
  const w = workshopFor(urlTopic);
  const [topic, setTopic] = useState(w?.name ?? "");
  const [open, setOpen] = useState(false);
  const text = formText(w);
  const others = WORKSHOPS.filter((x) => x.key !== w?.key);
  const reviews = reviewsFor(w?.key ?? "general", true);

  useEffect(() => {
    captureAttribution();
  }, []);

  const openForm = (t?: string) => {
    if (t) setTopic(t);
    setOpen(true);
  };

  const facts: [typeof CalendarDays, string, string][] = [
    [CalendarDays, "Next dates", NEXT_DATES],
    [Clock, "Duration", `${DURATION}, ${LANGUAGE}`],
    [MapPin, "Format", w?.format ?? "Classroom in Dubai, Train the Trainer also online"],
    [Wallet, "Fee", FEE],
  ];

  const faqs: [string, string][] = [
    ["Who can join?", "Public workshops are open to anyone working in the topic. Companies send one or more staff, and individuals can register for themselves."],
    ["When is the next workshop?", "The 2027 dates are being confirmed. Leave your details and we will send you the next dates and the fee."],
    ["How long is each workshop?", "Each workshop runs for 2 days, 16 hours in total, in English."],
    ["Can you run it for our team only?", "Yes. We run the same workshop for your team, at your office or ours, on dates that suit you."],
    ...(w?.extraFaqs ?? []),
    ["How soon will you reply?", "We reply within minutes during working hours."],
  ];

  return (
    <div className="bg-background text-foreground">
      <header className="sticky top-0 z-40 border-b border-border bg-background/95 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-3">
          <Logo />
          <div className="flex items-center gap-5">
            <PhoneLink className="hidden text-sm font-semibold text-foreground hover:text-primary sm:inline" />
            <button onClick={() => openForm()} className="rounded-full bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground hover:bg-primary/90">
              Get the dates
            </button>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section className={`relative isolate overflow-hidden ${DARK}`}>
        <img src="/corporate-training-lp/SPS-2.webp" alt="" aria-hidden width={593} height={400} fetchPriority="high" decoding="async" className="absolute inset-0 h-full w-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-r from-[oklch(0.15_0.03_262)]/90 via-[oklch(0.15_0.03_262)]/65 to-[oklch(0.15_0.03_262)]/20" />
        <div className="relative mx-auto grid min-h-[600px] max-w-6xl content-center items-center gap-10 px-5 py-20 lg:grid-cols-[minmax(0,1fr)_440px] lg:py-12 xl:grid-cols-[minmax(0,1fr)_480px]">
          <div>
            <p className="text-sm font-semibold uppercase tracking-widest text-highlight">Public workshop · Dubai</p>
            <h1 className="mt-4 max-w-3xl font-display text-3xl leading-tight text-white [text-shadow:0_2px_12px_rgb(0_0_0/0.55)] md:text-5xl lg:text-4xl xl:text-5xl">
              {w?.h1 ?? "Public Workshops in Dubai"}
            </h1>
            <ul className="mt-7 flex flex-col gap-3 text-white sm:flex-row sm:flex-wrap sm:gap-x-7">
              {(w?.heroPoints ?? ["2 day workshops, in English", "For companies, individuals can also join", "HR, presentation, sales and Train the Trainer"]).map((p) => (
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
                Get the next dates and fee
              </button>
              <a
                href={whatsappHref(whatsappTextForWorkshop(w?.name))}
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
              <CallbackButton topics={text.topicOptions ?? []} defaultTopic={topic} topicLabel="Workshop" enquiryType={text.enquiryType ?? "Public Workshop"} />
            </div>
          </div>
          <div className="hidden lg:block">
            <LeadForm topic={topic} id="workshop-form-hero" compact text={text} />
          </div>
        </div>
      </section>

      {/* Key facts, like Tuscan's dates / venue / format / investment band */}
      <section className="bg-primary text-primary-foreground">
        <dl className="mx-auto grid max-w-6xl grid-cols-2 gap-6 px-5 py-8 md:grid-cols-4">
          {facts.map(([Icon, label, value]) => (
            <div key={label} className="flex gap-3">
              <Icon className="mt-1 h-5 w-5 shrink-0 text-primary-foreground/80" aria-hidden />
              <div>
                <dt className="text-xs font-semibold uppercase tracking-widest text-primary-foreground/80">{label}</dt>
                <dd className="mt-1 text-lg font-semibold">{value}</dd>
              </div>
            </div>
          ))}
        </dl>
      </section>

      <ClientLogos logos={[...TRAINING_CLIENTS, ...CONSULTING_CLIENTS]} onPage />

      {w ? (
        <>
          {/* What you will learn */}
          <section className="bg-card py-20" style={{ contentVisibility: "auto" }}>
            <div className="mx-auto max-w-3xl px-5">
              <h2 className="font-display text-3xl md:text-4xl">What you will learn</h2>
              <Ticks items={w.learn} className="mt-8 text-lg" />
            </div>
          </section>

          {/* What the 2 days cover */}
          <section className="py-20" style={{ contentVisibility: "auto" }}>
            <div className="mx-auto max-w-3xl px-5">
              <h2 className="font-display text-3xl md:text-4xl">What the 2 days cover</h2>
              <Accordion type="single" collapsible defaultValue={w.parts[0]?.title} className="mt-8">
                {w.parts.map((p, i) => (
                  <AccordionItem key={p.title} value={p.title}>
                    <AccordionTrigger className="text-left text-base font-semibold">
                      <span className="flex items-center gap-3">
                        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-primary text-sm text-primary-foreground">{i + 1}</span>
                        {p.title}
                      </span>
                    </AccordionTrigger>
                    <AccordionContent>
                      <ul className="list-disc space-y-1 pl-14 text-muted-foreground">
                        {p.items.map((it) => (
                          <li key={it}>{it}</li>
                        ))}
                      </ul>
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </div>
          </section>

          {/* Who it is for, and what you and your company get */}
          <section className="bg-card py-20" style={{ contentVisibility: "auto" }}>
            <div className="mx-auto grid max-w-6xl gap-6 px-5 md:grid-cols-3">
              <article className="rounded-2xl bg-background p-7">
                <h2 className="font-display text-2xl">Who it is for</h2>
                <Ticks items={w.who} className="mt-5" />
              </article>
              {w.youGet.length > 0 && (
                <article className="rounded-2xl bg-background p-7">
                  <h2 className="font-display text-2xl">What you take away</h2>
                  <Ticks items={w.youGet} className="mt-5" />
                </article>
              )}
              {w.companyGets.length > 0 && (
                <article className="rounded-2xl bg-background p-7">
                  <h2 className="font-display text-2xl">What your company gets</h2>
                  <Ticks items={w.companyGets} className="mt-5" />
                </article>
              )}
            </div>
          </section>
        </>
      ) : (
        /* All 4 workshops */
        <section className="bg-card py-20">
          <div className="mx-auto max-w-6xl px-5">
            <h2 className="font-display text-3xl md:text-4xl">Our public workshops</h2>
            <WorkshopCards list={WORKSHOPS} onAsk={openForm} />
          </div>
        </section>
      )}

      {/* Phones and tablets: the form */}
      <section id="contact" className={`scroll-mt-20 ${DARK} py-20 lg:hidden`}>
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-5 md:grid-cols-[1fr_1fr]">
          <div className="text-white">
            <p className="text-sm font-semibold uppercase tracking-widest text-highlight">Next dates</p>
            <h2 className="mt-4 font-display text-3xl leading-tight md:text-5xl">Get the dates and fee.</h2>
            <p className="mt-5 text-lg text-white/80">For your company or for yourself. We reply within minutes during working hours.</p>
            <p className="mt-6 text-white/80">
              Prefer to talk? Call <PhoneLink className="font-semibold text-white underline" />
            </p>
          </div>
          <LeadForm topic={topic} id="workshop-form" text={text} />
        </div>
      </section>

      {/* In house option, like Tuscan's "Or run it for your own team" */}
      <section className="py-20" style={{ contentVisibility: "auto" }}>
        <div className="mx-auto max-w-3xl px-5 text-center">
          <h2 className="font-display text-3xl md:text-4xl">Or run it for your own team</h2>
          <p className="mx-auto mt-4 max-w-xl text-lg text-muted-foreground">
            The same workshop for your team only, at your office or ours, on dates that suit you, built around your company.
          </p>
          <button onClick={() => openForm(w?.name)} className="mt-8 rounded-full border-2 border-primary px-6 py-3 font-semibold text-primary transition hover:bg-primary hover:text-primary-foreground">
            Ask about a team workshop
          </button>
        </div>
      </section>

      {/* What our clients say */}
      <section className="overflow-hidden bg-card py-20 [&_figure]:bg-background" style={{ contentVisibility: "auto" }}>
        <div className="mx-auto max-w-6xl px-5">
          <h2 className="font-display text-3xl md:text-4xl">What our clients say</h2>
          <p className="mt-3 flex flex-wrap items-center gap-2 text-muted-foreground">
            <Stars /> {GOOGLE_RATING} on Google from {GOOGLE_REVIEWS} reviews
          </p>
        </div>
        <ReviewMarquee reviews={reviews} />
      </section>

      {/* Trainer */}
      <section className={`${DARK} py-20 text-white`} style={{ contentVisibility: "auto" }}>
        <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 md:grid-cols-2">
          <div>
            <h2 className="font-display text-3xl md:text-4xl">Led by Solomon Vijayanand</h2>
            <p className="mt-3 text-lg text-highlight">Founder and Managing Director, 30+ years in HR and training</p>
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

      {w && (
        <section className="py-20" style={{ contentVisibility: "auto" }}>
          <div className="mx-auto max-w-6xl px-5">
            <h2 className="font-display text-3xl md:text-4xl">Other public workshops</h2>
            <WorkshopCards list={others} onAsk={openForm} />
          </div>
        </section>
      )}

      {/* FAQ */}
      <section className={`${w ? "bg-card" : ""} py-20`} style={{ contentVisibility: "auto" }}>
        <div className="mx-auto max-w-3xl px-5">
          <h2 className="font-display text-3xl md:text-4xl">Frequently asked questions</h2>
          <Accordion type="single" collapsible className="mt-8">
            {faqs.map(([q, a]) => (
              <AccordionItem key={q} value={q}>
                <AccordionTrigger className="text-left text-base font-semibold">{q}</AccordionTrigger>
                <AccordionContent className="text-muted-foreground">{a}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>

      {/* Closing call to action */}
      <section className={`${DARK} py-14 text-white`}>
        <div className="mx-auto flex max-w-6xl flex-col items-start gap-6 px-5 md:flex-row md:items-center md:justify-between">
          <div>
            <h2 className="font-display text-2xl md:text-3xl">Save your seat for the next workshop</h2>
            <p className="mt-2 max-w-xl text-white/80">Tell us which workshop. We will send the dates and fee.</p>
          </div>
          <button onClick={() => openForm()} className="shrink-0 rounded-full bg-primary px-8 py-4 text-base font-semibold text-primary-foreground shadow-lg hover:bg-primary/90">
            Get the next dates and fee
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
          <DialogTitle className="sr-only">{text.title}</DialogTitle>
          <LeadForm topic={topic} id="workshop-form-popup" text={text} />
        </DialogContent>
      </Dialog>

      <WhatsAppButton floating />
    </div>
  );
}

// Meirc style cards: name, short line, dates, duration, and a button.
function WorkshopCards({ list, onAsk }: { list: Workshop[]; onAsk: (t?: string) => void }) {
  return (
    <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
      {list.map((x) => (
        <article key={x.key} className="flex flex-col rounded-2xl border border-border bg-background p-6">
          <h3 className="font-display text-xl">{x.name}</h3>
          <p className="mt-2 flex-1 text-sm text-muted-foreground">{x.short}</p>
          <ul className="mt-4 space-y-1 text-sm">
            <li className="flex items-center gap-2"><CalendarDays className="h-4 w-4 text-primary" aria-hidden /> {NEXT_DATES}</li>
            <li className="flex items-center gap-2"><Clock className="h-4 w-4 text-primary" aria-hidden /> {DURATION}</li>
            <li className="flex items-center gap-2"><MapPin className="h-4 w-4 text-primary" aria-hidden /> {x.format}</li>
          </ul>
          <a href={`?topic=${x.key}`} className="mt-5 font-semibold text-primary underline underline-offset-4">
            See the full outline
          </a>
          <button onClick={() => onAsk(x.name)} className="mt-3 rounded-full bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground hover:bg-primary/90">
            Get dates and fee
          </button>
        </article>
      ))}
    </div>
  );
}

export const Route = createFileRoute("/public-workshops")({
  head: () => ({
    meta: [
      { title: "Public Workshops in Dubai | Solomon People Solutions" },
      { name: "description", content: "2 day public workshops in Dubai: HR, public speaking and presentation skills, sales, and Train the Trainer. For companies, individuals can also join. Rated 4.9 on Google." },
      { property: "og:title", content: "Public Workshops in Dubai | Solomon People Solutions" },
      { property: "og:description", content: "2 day public workshops in Dubai. Rated 4.9 on Google." },
      ...noindexMeta,
    ],
  }),
  validateSearch: (s: Record<string, unknown>): Record<string, unknown> & { topic?: string | undefined } => ({
    ...s,
    topic: typeof s["topic"] === "string" ? s["topic"] : undefined,
  }),
  component: Page,
});
