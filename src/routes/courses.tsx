import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { Check, Phone, Star } from "lucide-react";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { CourseDetails } from "@/components/sps/CourseDetails";
import { CourseForm } from "@/components/sps/CourseForm";
import { COURSES, DEFAULT_COURSE_HEADLINE, courseFor } from "@/lib/courses";
import { Logo, PhoneLink, WhatsAppButton, WhatsAppIcon } from "@/components/sps/Shared";
import { reviewsFor, type Review } from "@/lib/reviews";
import { ADDRESS, CERT_PHONE_LABEL, CERT_WHATSAPP_LABEL, PHONE_TEL, whatsappHref, whatsappTextForCourse, adsConversion, captureAttribution, noindexMeta, pushEvent } from "@/lib/sps";

const GOOGLE_RATING = "4.9";
const GOOGLE_REVIEWS = "476";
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
  ["When does the next batch start?", "Batches run through the year. Send an enquiry or WhatsApp us and we'll share the next dates and timings."],
  ["Can I study online?", "Yes. Most courses are available online or in a classroom in Dubai. Tell us which suits you."],
  ["Can I pay in instalments?", "Yes, with Tabby or Tamara, subject to their approval and terms. Send an enquiry or WhatsApp us for details."],
  ["Do I get a certificate?", "Train the Trainer and Certified Training Function Manager are CPD UK accredited. For PMP, CISA, CISM, CISSP and CFPS, our training prepares you for the official exam, and the certification is awarded by the exam body when you pass."],
  ["Who are the trainers?", "Experienced trainers led by Solomon Vijayanand, a CPD Certified Master Trainer with 30+ years in training."],
  ["How soon will you reply?", "We reply to your enquiry within minutes during working hours."],
] as const;

const STEPS = [
  ["Send an enquiry", "Tell us the course you are interested in."],
  ["Get the course details", "We share the outline, dates, timings and format."],
  ["Book your seat", "Choose the batch and format that suits you."],
  ["Learn and prepare", "Practical sessions led by expert trainers."],
] as const;

const WHY = [
  "30+ years of training experience, led by Solomon Vijayanand",
  "Rated 4.9 on Google from 476 reviews",
  "Online and classroom options",
  "Course outline and dates shared before you book",
  "Support from enquiry to exam day",
] as const;

export const Route = createFileRoute("/courses")({
  head: () => ({
    meta: [
      { title: "Certification Courses in Dubai | Solomon People Solutions" },
      { name: "description", content: "PMP, CISA, CISM, CISSP, CFPS, Train the Trainer and more. Online or classroom courses in Dubai, rated 4.9 on Google." },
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
const STAR_PATH =
  "M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z";

function ReviewIconSprite() {
  return (
    <svg width="0" height="0" className="absolute" aria-hidden focusable="false">
      <symbol id="sps-star" viewBox="0 0 24 24">
        <path d={STAR_PATH} fill="currentColor" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      </symbol>
      <symbol id="sps-google" viewBox="0 0 48 48">
        <path fill="#FFC107" d="M43.6 20.5H42V20H24v8h11.3C33.7 32.7 29.2 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 12.9 4 4 12.9 4 24s8.9 20 20 20 20-8.9 20-20c0-1.3-.1-2.4-.4-3.5z" />
        <path fill="#FF3D00" d="M6.3 14.7l6.6 4.8C14.7 15.1 19 12 24 12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 16.3 4 9.7 8.3 6.3 14.7z" />
        <path fill="#4CAF50" d="M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2C29.2 35.1 26.7 36 24 36c-5.2 0-9.6-3.3-11.3-8l-6.5 5C9.5 39.6 16.2 44 24 44z" />
        <path fill="#1976D2" d="M43.6 20.5H42V20H24v8h11.3c-.8 2.2-2.2 4.2-4.1 5.6l6.2 5.2C37 39.2 44 34 44 24c0-1.3-.1-2.4-.4-3.5z" />
      </symbol>
    </svg>
  );
}

function CardStars() {
  return (
    <span className="flex text-highlight" aria-hidden>
      {[1, 2, 3, 4, 5].map((i) => (
        <svg key={i} className="h-4 w-4">
          <use href="#sps-star" />
        </svg>
      ))}
    </span>
  );
}

function ReviewCard({ r }: { r: Review }) {
  return (
    <figure className="flex w-[300px] shrink-0 flex-col rounded-2xl border border-border bg-card p-6 md:w-[340px]">
      <div className="flex items-center justify-between">
        <CardStars />
        <svg className="h-5 w-5 shrink-0" aria-label="Google review" role="img">
          <use href="#sps-google" />
        </svg>
      </div>
      <blockquote className="mt-4 line-clamp-6 flex-1 text-[15px] leading-relaxed text-foreground">"{r.text}"</blockquote>
      <figcaption className="mt-4 text-sm">
        <span className="font-semibold text-foreground">{r.name}</span>
        <span className="text-muted-foreground"> · {r.date}</span>
      </figcaption>
    </figure>
  );
}

function ReviewMarquee({ topic }: { topic: string }) {
  const row = reviewsFor(topic, true);
  const ref = useRef<HTMLDivElement>(null);
  const paused = useRef(false);
  const resumeTimer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  // Slides slowly on its own, and visitors can also swipe or drag it left and right.
  // The row holds every review twice, so wrapping at the halfway point looks seamless.
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let raf = 0;
    let last = performance.now();
    let pos = el.scrollLeft;
    // Measure the row once (and on resize), not on every frame.
    let half = el.scrollWidth / 2;
    const onResize = () => (half = el.scrollWidth / 2);
    window.addEventListener("resize", onResize);
    const tick = (t: number) => {
      if (half > 0) {
        if (!paused.current && !reduce) {
          pos += ((t - last) / 1000) * (half / 280);
          el.scrollLeft = pos;
        } else {
          pos = el.scrollLeft;
        }
        if (pos >= half) pos -= half;
        else if (pos <= 0 && paused.current) pos += half;
        if (Math.abs(el.scrollLeft - pos) > 1) el.scrollLeft = pos;
      }
      last = t;
      raf = requestAnimationFrame(tick);
    };
    // Only animate while the reviews are on screen, so taps elsewhere stay instant.
    const obs = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(raf);
      if (entry?.isIntersecting) {
        last = performance.now();
        raf = requestAnimationFrame(tick);
      }
    });
    obs.observe(el);
    return () => {
      obs.disconnect();
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", onResize);
    };
  }, []);

  const pause = () => {
    paused.current = true;
    clearTimeout(resumeTimer.current);
  };
  const resumeSoon = () => {
    clearTimeout(resumeTimer.current);
    resumeTimer.current = setTimeout(() => (paused.current = false), 2500);
  };
  const nudge = (dir: 1 | -1) => {
    pause();
    ref.current?.scrollBy({ left: dir * 344, behavior: "smooth" });
    resumeSoon();
  };

  return (
    <div className="review-marquee relative mt-10">
      <ReviewIconSprite />
      <div
        ref={ref}
        onPointerEnter={pause}
        onPointerLeave={resumeSoon}
        onTouchStart={pause}
        onTouchEnd={resumeSoon}
        onWheel={() => {
          pause();
          resumeSoon();
        }}
        className="overflow-x-auto [scrollbar-width:none] [mask-image:linear-gradient(to_right,transparent,black_6%,black_94%,transparent)] [&::-webkit-scrollbar]:hidden"
      >
        <div className="flex w-max gap-6 px-[6%]">
          {[...row, ...row].map((r, k) => (
            <div key={k} aria-hidden={k >= row.length}>
              <ReviewCard r={r} />
            </div>
          ))}
        </div>
      </div>
      <div className="mt-6 flex justify-center gap-3">
        <button type="button" aria-label="Previous reviews" onClick={() => nudge(-1)} className="flex h-10 w-10 items-center justify-center rounded-full border border-border bg-card text-xl text-foreground hover:bg-accent">
          ‹
        </button>
        <button type="button" aria-label="Next reviews" onClick={() => nudge(1)} className="flex h-10 w-10 items-center justify-center rounded-full border border-border bg-card text-xl text-foreground hover:bg-accent">
          ›
        </button>
      </div>
    </div>
  );
}

function Courses() {
  const { course: urlCourse } = Route.useSearch();
  const current = courseFor(urlCourse);
  const headline = current?.headline ?? DEFAULT_COURSE_HEADLINE;
  const topicKey = current?.key ?? "";
  const [topic, setTopic] = useState(current?.name ?? "");
  const [open, setOpen] = useState(false);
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

  const openForm = (t?: string) => {
    if (t) setTopic(t);
    markEngaged();
    setOpen(true);
  };

  const showDetails = () => document.getElementById("course-details")?.scrollIntoView({ behavior: "smooth" });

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
              Get in touch
            </button>
          </div>
        </div>
      </header>

      {/* Hero with sliding photos */}
      <section className="relative isolate overflow-hidden bg-[oklch(0.18_0.03_262)]">
        <HeroSlides />
        <div className="relative mx-auto grid min-h-[620px] max-w-6xl content-center items-center gap-10 px-5 py-20 md:min-h-[680px] lg:grid-cols-[minmax(0,1fr)_400px] lg:py-12 xl:grid-cols-[minmax(0,1fr)_420px]">
          <div>
          <h1 className="max-w-3xl font-display text-3xl leading-tight text-white [text-shadow:0_2px_12px_rgb(0_0_0/0.55)] md:text-5xl lg:text-4xl xl:text-5xl">{headline}</h1>
          <p className="mt-6 max-w-2xl text-lg text-white/90 [text-shadow:0_1px_8px_rgb(0_0_0/0.6)]">
            {current?.intro ?? "PMP, CISA, CISM, CISSP, CFPS, CFM, CTFM, Train the Trainer, communication and management courses. Online or in a classroom in Dubai, led by experienced trainers."}
          </p>
          <ul className="mt-7 flex flex-col gap-3 text-white sm:flex-row sm:flex-wrap sm:gap-x-7">
            {[current?.badge ?? "Online or classroom", "Led by expert trainers", "We reply within minutes", "Pay in instalments with Tabby or Tamara"].map((c) => (
              <li key={c} className="flex items-center gap-2 font-medium">
                <Check className="h-5 w-5 text-highlight" />
                {c}
              </li>
            ))}
          </ul>
          {current?.eligibility && (
            <p className="mt-6 max-w-2xl rounded-xl bg-white/10 px-4 py-3 text-sm text-white [text-shadow:0_1px_6px_rgb(0_0_0/0.5)] md:text-base">
              {current.eligibility}
            </p>
          )}
          <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:whitespace-nowrap">
            <button
              onClick={() => (current?.details ? showDetails() : openForm())}
              className="rounded-full bg-primary px-8 py-4 text-base font-semibold text-primary-foreground shadow-lg hover:bg-primary/90"
            >
              Get course details
            </button>
            <a
              href={whatsappHref(whatsappTextForCourse(current?.name))}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => {
                pushEvent({ event: "whatsapp_click" });
                adsConversion(CERT_WHATSAPP_LABEL);
              }}
              className="inline-flex items-center justify-center gap-2 rounded-full border-2 border-white/80 px-8 py-4 text-base font-semibold text-white hover:bg-white hover:text-foreground"
            >
              <WhatsAppIcon className="h-5 w-5" />
              Chat on WhatsApp
            </a>
            {/* Phones only: the header number is hidden below the sm breakpoint. */}
            <a
              href={PHONE_TEL}
              onClick={() => {
                pushEvent({ event: "phone_click" });
                adsConversion(CERT_PHONE_LABEL);
              }}
              className="inline-flex items-center justify-center gap-2 rounded-full border-2 border-white/80 px-8 py-4 text-base font-semibold text-white hover:bg-white hover:text-foreground sm:hidden"
            >
              <Phone className="h-5 w-5" />
              Call now
            </a>
          </div>
          </div>
          <div className="hidden lg:block">
            <CourseForm course={topic} id="enquiry-form-hero" />
          </div>
        </div>
      </section>

      {/* What participants say: real Google reviews, scrolling */}
      <section id="testimonials" className="scroll-mt-20 overflow-hidden py-20" style={{ contentVisibility: "auto" }}>
        <div className="mx-auto max-w-6xl px-5">
          <h2 className="font-display text-3xl md:text-4xl">What participants say</h2>
          <p className="mt-3 flex flex-wrap items-center gap-2 text-muted-foreground">
            <Stars /> {GOOGLE_RATING} on Google from {GOOGLE_REVIEWS} reviews
          </p>
        </div>
        <ReviewMarquee topic={topicKey} />
      </section>

      {/* Phones and tablets: the form is the third block, because Clarity showed visitors rarely scroll far.
          On wide screens it sits beside the headline in the hero instead. */}
      <section id="contact" className="scroll-mt-20 bg-[oklch(0.18_0.03_262)] py-20 lg:hidden">
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-5 md:grid-cols-[1fr_1fr]">
          <div className="text-white">
            <p className="flex items-center gap-3 text-sm font-semibold uppercase tracking-widest text-highlight">
              Contact us
            </p>
            <h2 className="mt-4 font-display text-3xl leading-tight md:text-5xl">Ask about the next batch.</h2>
            <p className="mt-5 text-lg text-white/80">Tell us the course you want. We reply with dates, timings and format within minutes during working hours.</p>
            <p className="mt-6 text-white/80">
              Prefer to talk? Call <PhoneLink className="font-semibold text-white underline" />
            </p>
          </div>
          <CourseForm course={topic} />
        </div>
      </section>

      {/* Our experience in numbers */}
      <section className="border-b border-border bg-card py-20" style={{ contentVisibility: "auto" }}>
        <div className="mx-auto max-w-6xl px-5 text-center">
          <h2 className="font-display text-3xl md:text-4xl">Our experience in numbers</h2>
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
                <dd className="mt-2 text-sm text-muted-foreground md:text-base">{label}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {current?.details && <CourseDetails title={current.name} details={current.details} onAsk={() => openForm(current.name)} />}

      {/* Why SPS */}
      <section id="why" className="scroll-mt-20 bg-card py-20" style={{ contentVisibility: "auto" }}>
        <div className="mx-auto max-w-3xl px-5">
          <h2 className="font-display text-3xl md:text-4xl">Why choose SPS?</h2>
          <ul className="mt-8 space-y-4">
            {WHY.map((w) => (
              <li key={w} className="flex gap-3 text-lg">
                <Check className="mt-1 h-5 w-5 shrink-0 text-primary" />
                {w}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Courses */}
      <section id="courses" className="mx-auto max-w-6xl scroll-mt-20 px-5 py-20" style={{ contentVisibility: "auto" }}>
        <h2 className="font-display text-3xl md:text-4xl">Our courses</h2>
        <p className="mt-3 max-w-2xl text-muted-foreground">Online or classroom options. Ask us for the next batch dates.</p>
        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {/* Phone: only the searched course until "See all". Desktop: the first 6. */}
          {[...(current ? [current] : []), ...COURSES.filter((c) => c !== current)].map((c, i) => (
            <article
              key={c.key}
              className={`flex-col rounded-2xl border border-border bg-card p-7 ${
                showAll || !current || i === 0 ? "flex" : i < 6 ? "hidden md:flex" : "hidden"
              }`}
            >
              <h3 className="font-display text-xl">{c.name}</h3>
              {c.badge && <p className="mt-1 text-sm font-semibold text-primary">{c.badge}</p>}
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
            See all {COURSES.length} courses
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
              Read his full profile
            </a>
          </div>
          <img src="/corporate-training-lp/SPS-1.webp" alt="Solomon People Solutions certificate presentation" width={563} height={461} loading="lazy" decoding="async" className="w-full rounded-2xl object-cover shadow-2xl" />
        </div>
      </section>

      {/* How we work */}
      <section id="steps" className="scroll-mt-20 bg-card py-20" style={{ contentVisibility: "auto" }}>
        <div className="mx-auto max-w-6xl px-5">
          <h2 className="font-display text-3xl md:text-4xl">How we work</h2>
          <p className="mt-3 max-w-2xl text-muted-foreground">From enquiry to your first session in four simple steps.</p>
          <ol className="mt-10 grid gap-6 md:grid-cols-4">
            {STEPS.map(([t, d], i) => (
              <li key={t} className="rounded-2xl bg-background p-6">
                <span className="font-display text-3xl text-secondary">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="mt-3 text-lg font-semibold">{t}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{d}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="scroll-mt-20 py-20" style={{ contentVisibility: "auto" }}>
        <div className="mx-auto max-w-3xl px-5">
          <h2 className="font-display text-3xl md:text-4xl">Frequently asked questions</h2>
          <Accordion type="single" collapsible className="mt-8">
            {FAQS.map(([q, a]) => (
              <AccordionItem key={q} value={q}>
                <AccordionTrigger className="text-left text-base font-semibold">{q}</AccordionTrigger>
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
            <h2 className="font-display text-2xl md:text-3xl">Get the next batch dates and course outline</h2>
            <p className="mt-2 max-w-xl text-white/80">Send an enquiry and we'll share the dates, timings and format within minutes during working hours.</p>
          </div>
          <button onClick={() => openForm()} className="shrink-0 rounded-full bg-primary px-8 py-4 text-base font-semibold text-primary-foreground shadow-lg hover:bg-primary/90">
            Enquire now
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
          <DialogTitle className="sr-only">Enquire about a course</DialogTitle>
          <CourseForm course={topic} id="enquiry-form-popup" />
        </DialogContent>
      </Dialog>

      <Dialog open={exitOpen} onOpenChange={setExitOpen}>
        <DialogContent className="max-w-md rounded-2xl border-0 bg-card p-8 text-center">
          <DialogTitle className="font-display text-2xl font-normal text-foreground">Before you go</DialogTitle>
          <p className="text-muted-foreground">
            Get the next batch dates and course outline. We reply within minutes during working hours.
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
            Yes, send me the details
          </button>
          <button onClick={() => setExitOpen(false)} className="text-sm text-muted-foreground underline hover:text-foreground">
            No thanks
          </button>
        </DialogContent>
      </Dialog>

      <WhatsAppButton floating />
    </div>
  );
}
