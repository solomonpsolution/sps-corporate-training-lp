import { tc } from "@/lib/titleCase";

export type WhyCard = [title: string, detail: string];

// Sources: solomonpeoplesolutions.com /about, /founder, /consulting and the client logos (read Monday 21 December 2026).
export const WHY_SINCE_2006: WhyCard = ["Work across Dubai, Abu Dhabi, the UAE and the GCC since 2006", "SPS was founded in Dubai in 2006 as Solomon Management Consultants, and has worked with organisations across the UAE and the GCC for 20 years."];
export const WHY_EXPERIENCE: WhyCard = ["Experience across 25+ industries and 30+ countries", "More than 350 consulting and learning engagements across the GCC, Asia, Africa and North America, from engineering and manufacturing to retail and services."];
const LED_BY_TRAINER: WhyCard = ["Led by Solomon Vijayanand, 30+ years in HR and training", "Our founder leads SPS. His credentials include CPD Certified Master Trainer for Trainers (UK), Advisor for the Investors in People Award (UK) and Certified Predictive Index Analyst (USA)."];
const TRAINING_CLIENT_NAMES: WhyCard = ["Trusted by leading companies", "Our training clients include Almarai, Emirates NBD, ADNOC, DP World, Dubai Holding and Qatar Airways."];
const ONE_FIRM: WhyCard = ["Training, consulting and recruitment in one firm", "When your company also needs HR consulting or new hires for key roles, SPS can deliver those too, so you work with one firm."];

export const WHY_CORPORATE: WhyCard[] = [
  LED_BY_TRAINER,
  WHY_SINCE_2006,
  ["Practical training your team can use at work, not just theory", "We look at your team's needs first and build the training around them. You see the full course outline before you commit, and we support your team during and after the training."],
  ONE_FIRM,
  TRAINING_CLIENT_NAMES,
  WHY_EXPERIENCE,
];

export const WHY_WORKSHOPS: WhyCard[] = [
  LED_BY_TRAINER,
  WHY_SINCE_2006,
  ["Practical sessions, not just theory", "The 4 days are built around the tasks you do in your job, so you leave with tools you can start using when you are back."],
  ONE_FIRM,
  TRAINING_CLIENT_NAMES,
  WHY_EXPERIENCE,
];

export const WHY_COURSES: WhyCard[] = [
  LED_BY_TRAINER,
  WHY_SINCE_2006,
  ["Online or classroom, with support to exam day", "Choose the format that suits you. We share the course outline and dates before you book, and support you from your first enquiry to exam day."],
  ONE_FIRM,
  TRAINING_CLIENT_NAMES,
  WHY_EXPERIENCE,
];

/** "Why Choose SPS" as numbered boxes: the same look on every landing page. `onCard`: the section sits on the card colour. */
export function WhySps({ title, items, onCard = false, id }: { title: string; items: WhyCard[]; onCard?: boolean; id?: string }) {
  return (
    <section id={id} className={`scroll-mt-20 py-20 ${onCard ? "bg-card" : ""}`} style={{ contentVisibility: "auto" }}>
      <div className="mx-auto max-w-6xl px-5">
        <h2 className="font-display text-3xl md:text-4xl">{tc(title)}</h2>
        <ul className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {items.map(([t, detail], k) => (
            <li key={t} className={`rounded-2xl border border-border p-6 ${onCard ? "bg-background" : "bg-card"}`}>
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-primary text-sm font-bold text-primary-foreground">{k + 1}</span>
              <h3 className="mt-4 font-display text-xl">{tc(t)}</h3>
              <p className="mt-2 text-muted-foreground">{detail}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
