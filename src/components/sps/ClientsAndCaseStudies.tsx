import { tc } from "@/lib/titleCase";
import { Check } from "lucide-react";
import { CASE_STUDIES, CONSULTING_CLIENTS, TALENT_CLIENTS, TRAINING_CLIENTS, logoSrc, type ClientLogo } from "@/lib/clients";

export const CLIENTS_SECTION_ID = "clients-and-case-studies";

const GROUPS: [string, ClientLogo[]][] = [
  ["Corporate training", TRAINING_CLIENTS],
  ["HR consulting", CONSULTING_CLIENTS],
  ["Talent search", TALENT_CLIENTS],
];

// Every client logo and case study from the SPS website, lower on the page.
// The "View more clients and case studies" button jumps here.
export function ClientsAndCaseStudies({ className = "", caseStudies = true, casesTitle = "Case Studies", only }: { className?: string; caseStudies?: boolean; casesTitle?: string; only?: string }) {
  return (
    <section id={CLIENTS_SECTION_ID} className={`scroll-mt-20 bg-card py-20 ${className}`}>
      <div className="mx-auto max-w-6xl px-5">
        <h2 className="font-display text-3xl md:text-4xl">{caseStudies ? "Our Clients and Case Studies" : "Our Clients"}</h2>

        {GROUPS.filter(([label]) => !only || label === only).map(([label, logos]) => (
          <div key={label} className="mt-10">
            <h3 className="text-sm font-semibold uppercase tracking-widest text-muted-foreground">{tc(label)}</h3>
            <ul className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-5">
              {logos.map((l) => (
                <li key={l.name} className="flex h-20 items-center justify-center rounded-xl border border-border bg-white p-3">
                  <img src={logoSrc(l)} alt={`${l.name} logo`} loading="lazy" decoding="async" className="max-h-14 max-w-full object-contain" />
                </li>
              ))}
            </ul>
          </div>
        ))}

        {caseStudies && (
          <>
        <h3 className={casesTitle === "Case Studies" ? "mt-14 text-sm font-semibold uppercase tracking-widest text-muted-foreground" : "mt-16 font-display text-2xl md:text-3xl"}>{tc(casesTitle)}</h3>
        <div className="mt-4 grid gap-5 md:grid-cols-3">
          {CASE_STUDIES.map((cs) => (
            <article key={cs.title} className="rounded-2xl border border-border bg-background p-6">
              <p className="text-xs font-semibold uppercase tracking-widest text-primary">{cs.place}</p>
              <h4 className="mt-2 font-display text-xl">{tc(cs.title)}</h4>
              <p className="mt-4 text-sm font-semibold">The challenge</p>
              <p className="mt-1 text-sm text-muted-foreground">{cs.challenge}</p>
              <p className="mt-4 text-sm font-semibold">The approach</p>
              <p className="mt-1 text-sm text-muted-foreground">{cs.approach}</p>
              <p className="mt-4 text-sm font-semibold">Measured outcome</p>
              <ul className="mt-2 space-y-2">
                {cs.outcomes.map((o) => (
                  <li key={o} className="flex gap-2 text-sm">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden />
                    {o}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
        <p className="mt-6 text-sm text-muted-foreground">
          SPS respects client confidentiality and shares engagement information only where publication has been expressly approved.
        </p>
          </>
        )}
      </div>
    </section>
  );
}
