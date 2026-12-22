import { tc } from "@/lib/titleCase";
import { useEffect, useState } from "react";
import { CallbackButton } from "@/components/sps/CallbackButton";
import { Link, createFileRoute, useNavigate } from "@tanstack/react-router";
import { CalendarDays, Check, Clock, MapPin, Phone, Star, Wallet } from "lucide-react";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { ForYouOrTeam, type JoinAs } from "@/components/sps/ForYouOrTeam";
import { LeadForm, type LeadFormText } from "@/components/sps/LeadForm";
import { Logo, PhoneLink, WhatsAppButton, WhatsAppIcon } from "@/components/sps/Shared";
import { StatusBadge } from "@/components/sps/StatusBadge";
import { WHY_WORKSHOPS, WhySps } from "@/components/sps/WhySps";
import { ClientLogos } from "@/components/sps/ClientLogos";
import { ClientsAndCaseStudies } from "@/components/sps/ClientsAndCaseStudies";
import { ReviewMarquee } from "@/components/sps/ReviewMarquee";
import { reviewsFor } from "@/lib/reviews";
import { TRAINING_CLIENTS, CONSULTING_CLIENTS } from "@/lib/clients";
import { DURATION, FEE, LANGUAGE, NEXT_DATES, WORKSHOPS, workshopFor, type Workshop } from "@/lib/workshops";
import { ADDRESS, PHONE_TEL, adsConversion, captureAttribution, noindexMeta, pageLabels, pushEvent, whatsappHref, whatsappTextForWorkshop } from "@/lib/sps";

// Public Workshops landing page. One page, one version per workshop (?topic=train-the-trainer,
// sales-leadership, public-speaking, ai-in-hr), like Tuscan's one page per public programme.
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
  const [joinAs, setJoinAs] = useState<JoinAs | null>(null);
  const text = formText(w);
  // "For your team" opens the form for a team proposal. "For yourself" goes to the registration page.
  const popupText: LeadFormText = joinAs === "Company" ? { ...text, startAs: "Company", title: "Ask for a team proposal", submitLabel: "Send my request" } : text;
  const navigate = useNavigate();
  const others = WORKSHOPS.filter((x) => x.key !== w?.key);
  const reviews = reviewsFor(w?.key ?? "general", true);

  useEffect(() => {
    captureAttribution();
  }, []);

  const openForm = (t?: string, as: JoinAs | null = null) => {
    if (t) setTopic(t);
    setJoinAs(as);
    setOpen(true);
  };

  const facts: [typeof CalendarDays, string, string][] = [
    [CalendarDays, "Next dates", w?.dates ?? NEXT_DATES],
    [Clock, "Duration", `${DURATION}, ${LANGUAGE}`],
    [MapPin, "Where", w?.format ?? "In person or online"],
    [Wallet, "Fee", FEE],
  ];

  const faqs: [string, string][] = [
    ["Who can join?", "The workshops are open to anyone working in the topic. Register yourself, or register several people together."],
    ["Can I join online?", "Yes. You can join in person or online. We share the venue or the online link after you register."],
    ["When is the next workshop?", w ? `The next ${w.name} workshop runs ${w.dates}, Monday to Thursday.` : "Train the Trainer 18 to 21 January, Sales Leadership 25 to 28 January, Presentation Skills 1 to 4 February, AI in HR 8 to 11 February 2027."],
    ["How long is each workshop?", "Each workshop runs for 4 days, Monday to Thursday, in English."],
    ["Can you run it for our team only?", "Yes. We run the same workshop for your team, at your office or ours, on dates that suit you."],
    ...(w?.extraFaqs ?? []),
    ["How soon will you reply?", "We reply within minutes during working hours."],
  ];

  return (
    <div className="bg-background text-foreground">
      <header className="sticky top-0 z-40 border-b border-border bg-[oklch(0.86_0.02_82)]/95 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-3">
          <Logo />
          <div className="flex items-center gap-5">
            <PhoneLink className="hidden text-sm font-semibold text-foreground hover:text-primary sm:inline" />
            <button onClick={() => openForm()} className="rounded-full bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground hover:bg-primary/90">
              Get the Dates
            </button>
          </div>
        </div>
      </header>

      {/* Hero: the photo fills the whole banner on every screen, under a see-through navy cover (darker on the left,
          behind the white text), so people and room stay visible. The form opens from the buttons. */}
      <section className="relative isolate overflow-hidden bg-[oklch(0.25_0.06_255)]">
        <img src="/corporate-training-lp/workshop-hero.webp" alt="Participants at an SPS workshop" width={1280} height={960} fetchPriority="high" decoding="async" className="absolute inset-0 -z-10 h-full w-full object-cover object-[62%_center] lg:object-center" />
        <div aria-hidden className="absolute inset-0 -z-10 bg-[linear-gradient(to_right,oklch(0.27_0.07_255/0.9)_0%,oklch(0.29_0.07_255/0.78)_45%,oklch(0.32_0.06_235/0.38)_100%)]" />
        <div className="mx-auto flex min-h-[560px] max-w-6xl flex-col justify-center px-5 py-14 text-white">
          <h1 className="max-w-2xl font-display text-4xl leading-tight [text-shadow:0_2px_12px_rgb(0_0_0/0.45)] md:text-5xl">{tc(w?.h1 ?? "Training programmes for trainers, managers and HR teams")}</h1>
          {!w && <p className="mt-4 max-w-xl text-lg text-white/90">Choose your training, pick a date and register.</p>}
          <ul className="mt-6 grid gap-y-2.5 text-sm">
            {(w?.heroPoints ?? ["Train the Trainer, sales leadership, presentation and AI in HR", "In person or online, in English", "Confirmed dates in January and February 2027"]).map((p) => (
              <li key={p} className="flex items-start gap-2 font-medium">
                <Check className="mt-0.5 h-4 w-4 shrink-0 text-highlight" />
                {tc(p)}
              </li>
            ))}
          </ul>
          <p className="mt-6 flex flex-wrap items-center gap-2 text-sm text-white/90">
            <Stars /> {GOOGLE_RATING} on Google from {GOOGLE_REVIEWS} reviews
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:whitespace-nowrap">
            <button onClick={() => openForm()} className="rounded-full bg-primary px-8 py-4 text-base font-semibold text-primary-foreground shadow-lg hover:bg-primary/90">
              Get the Next Dates and Fee
            </button>
            <CallbackButton topics={text.topicOptions ?? []} defaultTopic={topic} topicLabel="Workshop" enquiryType={text.enquiryType ?? "Public Workshop"} />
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
                {label === "Next dates" && w?.status && <dd className="mt-2"><StatusBadge status={w.status} /></dd>}
              </div>
            </div>
          ))}
        </dl>
      </section>

      <ForYouOrTeam
        className="bg-card"
        onPick={(as) => (as === "Individual" ? navigate({ to: "/register", search: { workshop: w?.key } }) : openForm(w?.name, as))}
        self={{
          title: w ? "Join the next workshop" : "Join a workshop",
          text: w ? `${DURATION}, ${w.dates}. Register and we reply with the fee and the details to join.` : "Pick one of our 4 workshops and register. We reply with the fee and the details to join.",
          button: w ? "Register for this date" : "Register for a workshop",
        }}
        team={{
          title: "Train your team together",
          text: "The same workshop for your team only, at your office or ours, on dates that suit you.",
          button: "Ask for a team proposal",
        }}
      />

      <ClientLogos logos={[...TRAINING_CLIENTS, ...CONSULTING_CLIENTS]} onPage caseStudies={false} />

      {/* What our clients say */}
      <section className="overflow-hidden bg-card py-20 [&_figure]:bg-background" style={{ contentVisibility: "auto" }}>
        <div className="mx-auto max-w-6xl px-5">
          <h2 className="font-display text-3xl md:text-4xl">What Our Clients Say</h2>
          <p className="mt-3 flex flex-wrap items-center gap-2 text-muted-foreground">
            <Stars /> {GOOGLE_RATING} on Google from {GOOGLE_REVIEWS} reviews
          </p>
        </div>
        <ReviewMarquee reviews={reviews} />
      </section>

      {w ? (
        <>
          {/* What you will learn */}
          <section className="py-20" style={{ contentVisibility: "auto" }}>
            <div className="mx-auto max-w-3xl px-5">
              <h2 className="font-display text-3xl md:text-4xl">What You Will Learn</h2>
              <Ticks items={w.learn} className="mt-8 text-lg" />
            </div>
          </section>
        </>
      ) : (
        /* All 4 workshops */
        <section className="py-20">
          <div className="mx-auto max-w-6xl px-5">
            <h2 className="font-display text-3xl md:text-4xl">Choose Your Training</h2>
            <WorkshopCards list={WORKSHOPS} />
          </div>
        </section>
      )}

      {/* Phones and tablets: the form */}
      <section id="contact" className={`scroll-mt-20 ${DARK} py-20 lg:hidden`}>
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-5 md:grid-cols-[1fr_1fr]">
          <div className="text-white">
            <p className="text-sm font-semibold uppercase tracking-widest text-highlight">Next dates</p>
            <h2 className="mt-4 font-display text-3xl leading-tight md:text-5xl">Get the Dates and Fee.</h2>
            <p className="mt-5 text-lg text-white/80">For your company or for yourself. We reply within minutes during working hours.</p>
            <p className="mt-6 text-white/80">
              Prefer to talk? Call <PhoneLink className="font-semibold text-white underline" />
            </p>
          </div>
          <LeadForm topic={topic} id="workshop-form" text={text} />
        </div>
      </section>

      {w && (
        <>
          {/* What the 4 days cover */}
          <section className="bg-card py-20" style={{ contentVisibility: "auto" }}>
            <div className="mx-auto max-w-3xl px-5">
              <h2 className="font-display text-3xl md:text-4xl">What the 4 Days Cover</h2>
              <Accordion type="single" collapsible defaultValue={w.parts[0]?.title} className="mt-8">
                {w.parts.map((p, i) => (
                  <AccordionItem key={p.title} value={p.title}>
                    <AccordionTrigger className="text-left text-base font-semibold">
                      <span className="flex items-center gap-3">
                        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-primary text-sm text-primary-foreground">{i + 1}</span>
                        {tc(p.title)}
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
          <section className="py-20" style={{ contentVisibility: "auto" }}>
            <div className="mx-auto grid max-w-6xl gap-6 px-5 md:grid-cols-3">
              <article className="rounded-2xl bg-card p-7">
                <h2 className="font-display text-2xl">Who It Is For</h2>
                <Ticks items={w.who} className="mt-5" />
              </article>
              {w.youGet.length > 0 && (
                <article className="rounded-2xl bg-card p-7">
                  <h2 className="font-display text-2xl">What You Take Away</h2>
                  <Ticks items={w.youGet} className="mt-5" />
                </article>
              )}
              {w.companyGets.length > 0 && (
                <article className="rounded-2xl bg-card p-7">
                  <h2 className="font-display text-2xl">What Your Company Gets</h2>
                  <Ticks items={w.companyGets} className="mt-5" />
                </article>
              )}
            </div>
          </section>
        </>
      )}

      {/* In house option, like Tuscan's "Or run it for your own team" */}
      <section className="bg-card py-20" style={{ contentVisibility: "auto" }}>
        <div className="mx-auto max-w-3xl px-5 text-center">
          <h2 className="font-display text-3xl md:text-4xl">Or Run It for Your Own Team</h2>
          <p className="mx-auto mt-4 max-w-xl text-lg text-muted-foreground">
            The same workshop for your team only, at your office or ours, on dates that suit you, built around your company.
          </p>
          <button onClick={() => openForm(w?.name, "Company")} className="mt-8 rounded-full border-2 border-primary px-6 py-3 font-semibold text-primary transition hover:bg-primary hover:text-primary-foreground">
            Ask About a Team Workshop
          </button>
        </div>
      </section>

      {/* Why SPS */}
      <WhySps title="Why choose SPS for your training?" items={WHY_WORKSHOPS} />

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
              Read His Full Profile
            </a>
          </div>
          <img src="/corporate-training-lp/SPS-1.webp" alt="Solomon People Solutions" width={563} height={461} loading="lazy" decoding="async" className="w-full rounded-2xl object-cover shadow-2xl" />
        </div>
      </section>

      {/* No case studies (the 3 SPS case studies are consulting work), and only the training clients. */}
      <ClientsAndCaseStudies caseStudies={false} only="Corporate training" />

      {w && (
        <section className="py-20" style={{ contentVisibility: "auto" }}>
          <div className="mx-auto max-w-6xl px-5">
            <h2 className="font-display text-3xl md:text-4xl">Other Workshops</h2>
            <WorkshopCards list={others} />
          </div>
        </section>
      )}

      {/* FAQ */}
      <section className={`${w ? "bg-card" : ""} py-20`} style={{ contentVisibility: "auto" }}>
        <div className="mx-auto max-w-3xl px-5">
          <h2 className="font-display text-3xl md:text-4xl">Frequently Asked Questions</h2>
          <Accordion type="single" collapsible className="mt-8">
            {faqs.map(([q, a]) => (
              <AccordionItem key={q} value={q}>
                <AccordionTrigger className="text-left text-base font-semibold">{tc(q)}</AccordionTrigger>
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
            <h2 className="font-display text-2xl md:text-3xl">Save Your Seat for the Next Workshop</h2>
            <p className="mt-2 max-w-xl text-white/80">Tell us which workshop. We will send the dates and fee.</p>
          </div>
          <button onClick={() => openForm()} className="shrink-0 rounded-full bg-primary px-8 py-4 text-base font-semibold text-primary-foreground shadow-lg hover:bg-primary/90">
            Get the Next Dates and Fee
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
          <DialogTitle className="sr-only">{tc(popupText.title ?? "")}</DialogTitle>
          <LeadForm topic={topic} id="workshop-form-popup" text={popupText} />
        </DialogContent>
      </Dialog>

      <WhatsAppButton floating />
    </div>
  );
}

// Meirc style cards: name, short line, dates, duration, and a button.
function WorkshopCards({ list }: { list: Workshop[] }) {
  return (
    <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
      {list.map((x) => (
        <article key={x.key} className="flex flex-col rounded-2xl border border-border bg-card p-6">
          {x.status && <p className="mb-3"><StatusBadge status={x.status} /></p>}
          <h3 className="font-display text-xl">{tc(x.name)}</h3>
          <p className="mt-2 flex-1 text-sm text-muted-foreground">{x.short}</p>
          <ul className="mt-4 space-y-1 text-sm">
            <li className="flex items-center gap-2"><CalendarDays className="h-4 w-4 text-primary" aria-hidden /> {x.dates}</li>
            <li className="flex items-center gap-2"><Clock className="h-4 w-4 text-primary" aria-hidden /> {DURATION}</li>
            <li className="flex items-center gap-2"><MapPin className="h-4 w-4 text-primary" aria-hidden /> {x.format}</li>
          </ul>
          <a href={`?topic=${x.key}`} className="mt-5 font-semibold text-primary underline underline-offset-4">
            See the Full Outline
          </a>
          <Link to="/register" search={{ workshop: x.key }} className="mt-3 rounded-full bg-primary px-5 py-2.5 text-center text-sm font-semibold text-primary-foreground hover:bg-primary/90">
            Register
          </Link>
        </article>
      ))}
    </div>
  );
}

export const Route = createFileRoute("/public-workshops")({
  head: () => ({
    meta: [
      { title: "Training Programmes, In Person or Online | Solomon People Solutions" },
      { name: "description", content: "4 day training workshops: Train the Trainer, Sales Leadership, Advanced Presentation Skills and Public Speaking, and AI in HR. In person or online. Rated 4.9 on Google." },
      { property: "og:title", content: "Training Programmes, In Person or Online | Solomon People Solutions" },
      { property: "og:description", content: "4 day training workshops with confirmed dates, in person or online. Rated 4.9 on Google." },
      ...noindexMeta,
    ],
  }),
  validateSearch: (s: Record<string, unknown>): Record<string, unknown> & { topic?: string | undefined } => ({
    ...s,
    topic: typeof s["topic"] === "string" ? s["topic"] : undefined,
  }),
  component: Page,
});
