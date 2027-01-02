import { tc } from "@/lib/titleCase";
import { createFileRoute, redirect } from "@tanstack/react-router";
import { TTT_WORKSHOP_KEY } from "@/lib/workshops";
import { WHY_COURSES, WhySps } from "@/components/sps/WhySps";
import { CallbackButton } from "@/components/sps/CallbackButton";
import { useEffect, useRef, useState } from "react";
import { CalendarDays, Check, Download, Phone, Star } from "lucide-react";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { CourseDetails } from "@/components/sps/CourseDetails";
import { ForYouOrTeam, type JoinAs } from "@/components/sps/ForYouOrTeam";
import { CourseForm } from "@/components/sps/CourseForm";
import { batchDates, COURSES, COURSE_OPTIONS, DEFAULT_COURSE_HEADLINE, courseFor, type Course } from "@/lib/courses";
import { Logo, PhoneLink, WhatsAppButton, WhatsAppIcon } from "@/components/sps/Shared";
import { reviewsFor } from "@/lib/reviews";
import { ReviewMarquee } from "@/components/sps/ReviewMarquee";
import { ADDRESS, CERT_PHONE_LABEL, CERT_WHATSAPP_LABEL, PHONE_TEL, whatsappHref, whatsappTextForCourse, adsConversion, captureAttribution, noindexMeta, pushEvent } from "@/lib/sps";

const GOOGLE_RATING = "4.9";
const GOOGLE_REVIEWS = "482";
// WebP versions of the hero photos (about 30-40 KB each instead of ~120 KB PNG).
// [file, width, height]
const SLIDES = [
  ["SPS-2.webp", 567, 426],
  ["SPS-3.webp", 593, 400],
] as const;

// Figures shown on the SPS main website (latest, confirmed by SPS).
const NUMBERS = [
  ["30+", "Years of professional experience"],
  ["30+", "Countries served"],
  ["350+", "Consulting and learning engagements"],
  ["5,000+", "Leaders and professionals developed"],
  ["25+", "Industries"],
] as const;

const CREDENTIALS = [
  "CPD Certified Master Trainer for Trainers, UK",
  "Advisor for the Investors in People (IIP) Award, UK",
  "Certified Trainer, John Adair's Action Centred Leadership, UK",
  "Certified Tutor for Institute of Leadership & Management courses, UK",
  "Certified Predictive Index Analyst, USA",
] as const;

const FAQS = [
  ["Can I study online?", "Yes. Most courses are available online or in a classroom in Dubai. Tell us which suits you."],
  ["Can I pay in instalments?", "Yes, with Tabby or Tamara, subject to their approval and terms. Send an enquiry or WhatsApp us for details."],
  ["Do I get a certificate?", "Certified Training Function Manager is CPD UK approved. For PMP, CISA, CISM, CISSP and CFPS, our training prepares you for the official exam, and the certification is awarded by the exam body when you pass."],
  ["Who are the trainers?", "Experienced trainers led by Solomon Vijayanand, a CPD Certified Master Trainer with 30+ years in training."],
  ["How soon will you reply?", "We reply to your enquiry within minutes during working hours."],
] as const;

const STEPS = [
  ["Send an enquiry", "Tell us the course you are interested in."],
  ["Get the course details", "We share the outline, format and fee."],
  ["Book your seat", "Confirm your place with our team."],
  ["Learn and prepare", "Practical sessions led by expert trainers."],
] as const;

/** The start date question is only there for a course that has its dates on the page. */
const faqsFor = (c?: Course): (readonly [string, string])[] => {
  const dates = batchDates(c);
  return c && dates ? [["When does the next batch start?", `The next ${c.name} batch runs ${dates}.`], ...FAQS] : [...FAQS];
};

export const Route = createFileRoute("/courses")({
  head: () => ({
    meta: [
      { title: "Certification Courses in Dubai | Solomon People Solutions" },
      { name: "description", content: "PMP, CISA, CISM, CISSP, CFPS, CFM and more. Online or classroom courses in Dubai, rated 4.9 on Google." },
      { property: "og:title", content: "Certification Courses in Dubai | Solomon People Solutions" },
      { property: "og:description", content: "Certification courses in Dubai. Rated 4.9 on Google." },
      ...noindexMeta,
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: FAQS.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })),
        }),
      },
    ],
  }),
  // Read ?course= on the server too, so the right headline is in the first HTML.
  validateSearch: (s: Record<string, unknown>): Record<string, unknown> & { course?: string | undefined } => ({
    ...s,
    course: typeof s["course"] === "string" ? s["course"] : undefined,
  }),
  // Train the Trainer is a public workshop only, so its old course link goes there. Ad tracking is kept.
  beforeLoad: ({ search }) => {
    if (search.course?.toLowerCase() === "ttt") throw redirect({ to: "/public-workshops", search: { ...search, course: undefined, topic: TTT_WORKSHOP_KEY } });
  },
  component: Courses,
});

function Stars() {
  return (
    <span className="flex text-highlight" aria-hidden>
      {[1, 2, 3, 4, 5].map((i) => (
        <Star key={i} className="h-4 w-4 fill-current" />
      ))}
    </span>
  );
}

function HeroSlides() {
  const [active, setActive] = useState(0);
  // Only the first photo is in the initial HTML; the other photo is added after the
  // page has loaded, so they don't compete with the first one on slow phones.
  const [showRest, setShowRest] = useState(false);
  useEffect(() => {
    const show = () => setShowRest(true);
    if (document.readyState === "complete") show();
    else window.addEventListener("load", show, { once: true });
    return () => window.removeEventListener("load", show);
  }, []);
  useEffect(() => {
    if (!showRest || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setInterval(() => setActive((a) => (a + 1) % SLIDES.length), 5000);
    return () => clearInterval(t);
  }, [showRest]);
  return (
    <>
      {SLIDES.map(([f, w, h], i) =>
        i === 0 || showRest ? (
          <img
            key={f}
            src={`/corporate-training-lp/${f}`}
            alt=""
            aria-hidden
            width={w}
            height={h}
            decoding="async"
            fetchPriority={i === 0 ? "high" : "low"}
            className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-1000 ${i === active ? "opacity-100" : "opacity-0"}`}
          />
        ) : null,
      )}
      <div className="absolute inset-0 bg-gradient-to-r from-[oklch(0.15_0.03_262)]/85 via-[oklch(0.15_0.03_262)]/55 to-[oklch(0.15_0.03_262)]/10" />
    </>
  );
}

/** Counts up to a figure like "5,000+" the first time it scrolls into view. */
function CountUp({ value }: { value: string }) {
  const target = Number(value.replace(/[^0-9]/g, ""));
  const suffix = value.replace(/[0-9,]/g, "");
  const [shown, setShown] = useState(value);
  const ref = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || !target || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let raf = 0;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting) return;
        obs.disconnect();
        const start = performance.now();
        const tick = (now: number) => {
          const t = Math.min(1, (now - start) / 1600);
          const eased = 1 - Math.pow(1 - t, 3);
          setShown(Math.round(target * eased).toLocaleString("en-US") + suffix);
          if (t < 1) raf = requestAnimationFrame(tick);
        };
        setShown("0" + suffix);
        raf = requestAnimationFrame(tick);
      },
      { threshold: 0.4 },
    );
    obs.observe(el);
    return () => {
      obs.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [target, suffix]);
  return <span ref={ref}>{shown}</span>;
}

// The review slider renders ~100 cards (each review twice, for the loop). Drawing the
// star and Google icons inline in every card made the page HTML ~400 KB heavier, so the
// cards reuse one shared copy of each icon (<symbol> + <use>). Same look.
function Courses() {
  const { course: urlCourse } = Route.useSearch();
  const current = courseFor(urlCourse);
  const headline = current?.headline ?? DEFAULT_COURSE_HEADLINE;
  const topicKey = current?.key ?? "";
  const [topic, setTopic] = useState(current?.name ?? "");
  const [open, setOpen] = useState(false);
  const [joinAs, setJoinAs] = useState<JoinAs>("Individual");
  const [brochureOpen, setBrochureOpen] = useState(false);
  const [showAll, setShowAll] = useState(false);

  useEffect(() => {
    captureAttribution();
  }, []);

  const [exitOpen, setExitOpen] = useState(false);

  const markEngaged = () => {
    try {
      sessionStorage.setItem("sps_exit_shown", "1");
    } catch {}
  };

  const openForm = (t?: string, as: JoinAs = "Individual") => {
    if (t) setTopic(t);
    setJoinAs(as);
    markEngaged();
    setOpen(true);
  };

  // Sections higher up are measured only when they come near the screen, which pushes the
  // details down, so scroll again once they are measured, to land on the details themselves.
  const showDetails = () => {
    const el = document.getElementById("course-details");
    if (!el) return;
    el.scrollIntoView();
    setTimeout(() => el.scrollIntoView(), 150);
    setTimeout(() => el.scrollIntoView(), 450);
  };

  // Exit popup: laptop and desktop only, once per visit, after 5 seconds on the page.
  useEffect(() => {
    if (!window.matchMedia("(pointer: fine)").matches) return;
    let armed = false;
    const timer = setTimeout(() => (armed = true), 5000);
    // Never interrupt someone who has already started filling in a form.
    let started = false;
    const onStart = (e: Event) => {
      if (e.target instanceof Element && e.target.closest("form")) started = true;
    };
    document.addEventListener("focusin", onStart);
    document.addEventListener("input", onStart);
    const onLeave = (e: MouseEvent) => {
      if (!armed || started || e.relatedTarget || e.clientY > 0) return;
      try {
        if (sessionStorage.getItem("sps_exit_shown")) return;
        sessionStorage.setItem("sps_exit_shown", "1");
      } catch {}
      document.removeEventListener("mouseout", onLeave);
      setExitOpen(true);
    };
    document.addEventListener("mouseout", onLeave);
    return () => {
      clearTimeout(timer);
      document.removeEventListener("focusin", onStart);
      document.removeEventListener("input", onStart);
      document.removeEventListener("mouseout", onLeave);
    };
  }, []);

  return (
    <div className="bg-background text-foreground">
      {/* Stays at the top while scrolling, so "Get in touch" is always one tap away. */}
      <header className="sticky top-0 z-40 border-b border-border bg-background/95 backdrop-blur">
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

      {/* Hero with sliding photos */}
      <section className="relative isolate overflow-hidden bg-[oklch(0.18_0.03_262)]">
        <HeroSlides />
        <div className="relative mx-auto grid min-h-[620px] max-w-6xl content-center items-center gap-10 px-5 py-20 md:min-h-[680px] lg:grid-cols-[minmax(0,1fr)_400px] lg:py-12 xl:grid-cols-[minmax(0,1fr)_420px]">
          <div>
          <h1 className="max-w-3xl font-display text-3xl leading-tight text-white [text-shadow:0_2px_12px_rgb(0_0_0/0.55)] md:text-5xl lg:text-4xl xl:text-5xl">{tc(headline)}</h1>
          <p className="mt-6 max-w-2xl text-lg text-white/90 [text-shadow:0_1px_8px_rgb(0_0_0/0.6)]">
            {current?.intro ?? "PMP, CISA, CISM, CISSP, CFPS, CFM, CTFM, communication and management courses. Online or in a classroom in Dubai, led by experienced trainers."}
          </p>
          <ul className="mt-7 flex flex-col gap-3 text-white sm:flex-row sm:flex-wrap sm:gap-x-7">
            {[current?.badge ?? "Online or classroom", "Led by expert trainers", "We reply within minutes", "Pay in instalments with Tabby or Tamara"].map((c) => (
              <li key={c} className="flex items-center gap-2 font-medium">
                <Check className="h-5 w-5 text-highlight" />
                {tc(c)}
              </li>
            ))}
          </ul>
          {current?.nextBatch && (
            <p className="mt-6 inline-flex items-center gap-2 rounded-full bg-highlight px-4 py-2 text-sm font-semibold text-foreground md:text-base">
              <CalendarDays className="h-5 w-5" aria-hidden /> {current.nextBatch}
            </p>
          )}
          {current?.eligibility && (
            <p className="mt-6 max-w-2xl rounded-xl bg-white/10 px-4 py-3 text-sm text-white [text-shadow:0_1px_6px_rgb(0_0_0/0.5)] md:text-base">
              {current.eligibility}
            </p>
          )}
          <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:whitespace-nowrap">
            {current?.details ? (
              // A link, so a tap also works while the page is still loading.
              <a
                href="#course-details"
                onClick={(e) => {
                  e.preventDefault();
                  showDetails();
                }}
                className="rounded-full bg-primary px-8 py-4 text-base font-semibold text-primary-foreground shadow-lg hover:bg-primary/90 text-center"
              >
                Get Course Details
              </a>
            ) : (
              <button onClick={() => openForm()} className="rounded-full bg-primary px-8 py-4 text-base font-semibold text-primary-foreground shadow-lg hover:bg-primary/90">
                Get Course Details
              </button>
            )}
            <CallbackButton topics={COURSE_OPTIONS} defaultTopic={topic} topicLabel="Course" enquiryType="Course" kind="course" />
            {current?.brochure && (
              <button
                onClick={() => {
                  markEngaged();
                  setBrochureOpen(true);
                }}
                className="inline-flex items-center justify-center gap-2 rounded-full border-2 border-white/80 px-8 py-4 text-base font-semibold text-white hover:bg-white/10"
              >
                <Download className="h-5 w-5" aria-hidden /> Download the Brochure
              </button>
            )}
          </div>
          </div>
          <div className="hidden lg:block">
            <CourseForm course={topic} id="enquiry-form-hero" />
          </div>
        </div>
      </section>

      <ForYouOrTeam
        className="bg-card"
        onPick={(as) => openForm(current?.name, as)}
        self={{
          title: batchDates(current) ? "Join the next batch" : "Join a course",
          text: batchDates(current) ? `${batchDates(current)}. Leave your details and we reply with the fee.` : "Online or classroom. Leave your details and we reply with the outline and fee.",
          button: current ? "Join this course" : "Enquire now",
        }}
        team={{
          title: "Send people from your company",
          text: "Leave your company details. We reply with the format and a price for your group.",
          button: "Ask for a team price",
        }}
      />

      {/* What our clients say: real Google reviews, scrolling */}
      <section id="testimonials" className="scroll-mt-20 overflow-hidden py-20" style={{ contentVisibility: "auto", containIntrinsicSize: "auto 444px" }}>
        <div className="mx-auto max-w-6xl px-5">
          <h2 className="font-display text-3xl md:text-4xl">What Our Clients Say</h2>
          <p className="mt-3 flex flex-wrap items-center gap-2 text-muted-foreground">
            <Stars /> {GOOGLE_RATING} on Google from {GOOGLE_REVIEWS} reviews
          </p>
        </div>
        <ReviewMarquee reviews={reviewsFor(topicKey, true)} />
      </section>

      {/* Phones and tablets: the form is the third block, because Clarity showed visitors rarely scroll far.
          On wide screens it sits beside the headline in the hero instead. */}
      <section id="contact" className="scroll-mt-20 bg-[oklch(0.18_0.03_262)] py-20 lg:hidden">
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-5 md:grid-cols-[1fr_1fr]">
          <div className="text-white">
            <p className="flex items-center gap-3 text-sm font-semibold uppercase tracking-widest text-highlight">
              Contact us
            </p>
            <h2 className="mt-4 font-display text-3xl leading-tight md:text-5xl">{current ? "Enquire About This Course" : "Enquire About a Course"}</h2>
            <p className="mt-5 text-lg text-white/80">Tell us the course you want. We reply with the outline and fee within minutes during working hours.</p>
            <p className="mt-6 text-white/80">
              Prefer to talk? Call <PhoneLink className="font-semibold text-white underline" />
            </p>
          </div>
          <CourseForm course={topic} />
        </div>
      </section>

      {/* Our experience in numbers */}
      <section className="border-b border-border bg-card py-20">
        <div className="mx-auto max-w-6xl px-5 text-center">
          <h2 className="font-display text-3xl md:text-4xl">Our Experience in Numbers</h2>
          <p className="mx-auto mt-4 max-w-2xl text-muted-foreground">
            Since 2006, SPS has helped organisations across the Middle East, Africa and Asia build stronger leaders and teams.
          </p>
          <dl className="mt-12 grid grid-cols-2 gap-y-10 md:grid-cols-5">
            {NUMBERS.map(([n, label]) => (
              <div key={label} className="px-2">
                <dt className="sr-only">{label}</dt>
                <dd className="font-sans text-4xl font-extrabold tracking-tight text-primary md:text-6xl">
                  <CountUp value={n} />
                </dd>
                <dd className="mt-2 text-sm text-muted-foreground md:text-base">{tc(label)}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {current?.details && <CourseDetails title={current.name} details={current.details} onAsk={() => openForm(current.name)} />}

      {/* Why SPS */}
      <WhySps id="why" title="Why choose SPS for your course?" items={WHY_COURSES} onCard />

      {/* Courses */}
      <section id="courses" className="mx-auto max-w-6xl scroll-mt-20 px-5 py-20" style={{ contentVisibility: "auto" }}>
        <h2 className="font-display text-3xl md:text-4xl">Our Courses</h2>
        <p className="mt-3 max-w-2xl text-muted-foreground">Online or classroom options, led by experienced trainers.</p>
        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {/* Phone: only the searched course until "See all". Desktop: the first 6. */}
          {[...(current ? [current] : []), ...COURSES.filter((c) => c !== current)].map((c, i) => (
            <article
              key={c.key}
              className={`flex-col rounded-2xl border border-border bg-card p-7 ${
                showAll || !current || i === 0 ? "flex" : i < 6 ? "hidden md:flex" : "hidden"
              }`}
            >
              <h3 className="font-display text-xl">{tc(c.name)}</h3>
              {c.badge && <p className="mt-1 text-sm font-semibold text-primary">{c.badge}</p>}
              {c.nextBatch && <p className="mt-2 text-sm font-medium text-foreground">{c.nextBatch}</p>}
              <ul className="mt-4 flex-1 space-y-2 text-muted-foreground">
                {c.points.map((pt) => (
                  <li key={pt} className="flex gap-2">
                    <Check className="mt-1 h-4 w-4 shrink-0 text-primary" />
                    {pt}
                  </li>
                ))}
              </ul>
              <button onClick={() => openForm(c.name)} className="mt-6 self-start rounded-full border-2 border-primary px-5 py-2 font-semibold text-primary transition hover:bg-primary hover:text-primary-foreground">
                Enquire
              </button>
            </article>
          ))}
        </div>
        {current && !showAll && (
          <button onClick={() => setShowAll(true)} className="mt-6 rounded-full border-2 border-primary px-6 py-2.5 font-semibold text-primary transition hover:bg-primary hover:text-primary-foreground">
            See All {COURSES.length} Courses
          </button>
        )}
      </section>

      {/* Founder credibility */}
      <section id="founder" className="scroll-mt-20 bg-[oklch(0.18_0.03_262)] py-20 text-white" style={{ contentVisibility: "auto" }}>
        <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 md:grid-cols-2">
          <div>
            <h2 className="font-display text-3xl md:text-4xl">Led by Solomon Vijayanand</h2>
            <p className="mt-3 text-lg text-highlight">Founder and Managing Director, 30+ years in HR and training</p>
            <p className="mt-6 text-white/85">
              Solomon has spent more than three decades in HR consulting, organisational development and professional training, with work across the GCC, Asia, Africa and North America. His career includes Titan Watches, The Birla Group, BPL and Toyota Kirloskar. He founded SPS in Dubai in 2006.
            </p>
            <ul className="mt-6 space-y-2 text-white/85">
              {CREDENTIALS.map((c) => (
                <li key={c} className="flex gap-2">
                  <Check className="mt-1 h-4 w-4 shrink-0 text-highlight" />
                  {c}
                </li>
              ))}
            </ul>
            <a
              href="https://www.solomonpeoplesolutions.com/founder"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-8 inline-block rounded-full border-2 border-white/80 px-6 py-3 font-semibold text-white hover:bg-white hover:text-foreground"
            >
              Read His Full Profile
            </a>
          </div>
          <img src="/corporate-training-lp/SPS-1.webp" alt="Solomon People Solutions certificate presentation" width={563} height={461} loading="lazy" decoding="async" className="w-full rounded-2xl object-cover shadow-2xl" />
        </div>
      </section>

      {/* How we work */}
      <section id="steps" className="scroll-mt-20 bg-card py-20" style={{ contentVisibility: "auto" }}>
        <div className="mx-auto max-w-6xl px-5">
          <h2 className="font-display text-3xl md:text-4xl">How We Work</h2>
          <p className="mt-3 max-w-2xl text-muted-foreground">From enquiry to your first session in four simple steps.</p>
          <ol className="mt-10 grid gap-6 md:grid-cols-4">
            {STEPS.map(([t, d], i) => (
              <li key={t} className="rounded-2xl bg-background p-6">
                <span className="font-display text-3xl text-secondary">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="mt-3 text-lg font-semibold">{tc(t)}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{d}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="scroll-mt-20 py-20" style={{ contentVisibility: "auto" }}>
        <div className="mx-auto max-w-3xl px-5">
          <h2 className="font-display text-3xl md:text-4xl">Frequently Asked Questions</h2>
          <Accordion type="single" collapsible className="mt-8">
            {faqsFor(current).map(([q, a]) => (
              <AccordionItem key={q} value={q}>
                <AccordionTrigger className="text-left text-base font-semibold">{tc(q)}</AccordionTrigger>
                <AccordionContent className="text-muted-foreground">{a}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>

      {/* Closing call to action for visitors who read to the end */}
      <section className="bg-[oklch(0.18_0.03_262)] py-14 text-white">
        <div className="mx-auto flex max-w-6xl flex-col items-start gap-6 px-5 md:flex-row md:items-center md:justify-between">
          <div>
            <h2 className="font-display text-2xl md:text-3xl">Get the Course Outline and Fee</h2>
            <p className="mt-2 max-w-xl text-white/80">Send an enquiry and we'll share the outline and fee within minutes during working hours.</p>
          </div>
          <button onClick={() => openForm()} className="shrink-0 rounded-full bg-primary px-8 py-4 text-base font-semibold text-primary-foreground shadow-lg hover:bg-primary/90">
            Enquire Now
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
          <DialogTitle className="sr-only">Enquire About a Course</DialogTitle>
          <CourseForm startAs={joinAs} course={topic} id="enquiry-form-popup" />
        </DialogContent>
      </Dialog>

      {current?.brochure && (
        <Dialog open={brochureOpen} onOpenChange={setBrochureOpen}>
          <DialogContent className="max-h-[92vh] max-w-lg overflow-y-auto border-0 bg-transparent p-0 shadow-none">
            <DialogTitle className="sr-only">Download the Brochure</DialogTitle>
            <CourseForm course={current.name} id="brochure-form" brochure brochureUrl={current.brochure} />
          </DialogContent>
        </Dialog>
      )}

      <Dialog open={exitOpen} onOpenChange={setExitOpen}>
        <DialogContent className="max-w-md rounded-2xl border-0 bg-card p-8 text-center">
          <DialogTitle className="font-display text-2xl font-normal text-foreground">Before You Go</DialogTitle>
          <p className="text-muted-foreground">
            Get the course outline and fee. We reply within minutes during working hours.
          </p>
          <div className="mt-2 flex items-center justify-center gap-2 text-sm font-semibold">
            <Stars />
            <span>
              {GOOGLE_RATING} on Google from {GOOGLE_REVIEWS} reviews
            </span>
          </div>
          <button
            onClick={() => {
              setExitOpen(false);
              openForm();
            }}
            className="mt-4 w-full rounded-full bg-primary px-6 py-3.5 font-semibold text-primary-foreground hover:bg-primary/90"
          >
            Yes, Send Me the Details
          </button>
          <button onClick={() => setExitOpen(false)} className="text-sm text-muted-foreground underline hover:text-foreground">
            No Thanks
          </button>
        </DialogContent>
      </Dialog>

      <WhatsAppButton floating />
    </div>
  );
}
