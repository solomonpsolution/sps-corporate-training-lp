import type React from "react";
import { CASE_STUDIES_URL, logoSrc, type ClientLogo } from "@/lib/clients";
import { CLIENTS_SECTION_ID } from "@/components/sps/ClientsAndCaseStudies";

// "Trusted by leading organisations": a grid on computers, one sliding row on phones,
// then a button to the case studies on the main website.
export function ClientLogos({ logos, className = "", onPage = false, caseStudies = true }: { logos: ClientLogo[]; className?: string; onPage?: boolean; caseStudies?: boolean }) {
  return (
  <section className={`py-16 ${className}`}>
    <div className="mx-auto max-w-6xl px-5 text-center">
      <h2 className="text-sm font-semibold uppercase tracking-widest text-muted-foreground">Trusted by Leading Organisations</h2>
      {/* Phones: one row sliding left to right */}
      <div className="mt-8 overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)] md:hidden">
        <ul className="logo-slide flex w-max gap-4">
          {[...logos, ...logos].map((l, k) => (
            <li key={k} aria-hidden={k >= logos.length} className="flex h-20 w-36 shrink-0 items-center justify-center rounded-xl border border-border bg-white p-3">
              <img src={logoSrc(l)} alt={k < logos.length ? `${l.name} logo` : ""} loading="lazy" decoding="async" className="max-h-14 max-w-full object-contain" />
            </li>
          ))}
        </ul>
      </div>
      {/* Tablets and computers: grid */}
      <ul className="mt-8 hidden grid-cols-5 gap-4 md:grid">
        {logos.map((l) => (
          <li key={l.name} className="flex h-24 items-center justify-center rounded-xl border border-border bg-white p-3">
            <img src={logoSrc(l)} alt={`${l.name} logo`} loading="lazy" decoding="async" className="max-h-16 max-w-full object-contain" />
          </li>
        ))}
      </ul>
      <a
        {...(onPage
          ? {
              href: `#${CLIENTS_SECTION_ID}`,
              // Sections lower down are measured only when they come near the screen,
              // so scroll again once they are measured, to land on the section itself.
              onClick: (e: React.MouseEvent) => {
                const el = document.getElementById(CLIENTS_SECTION_ID);
                if (!el) return;
                e.preventDefault();
                history.replaceState(null, "", `#${CLIENTS_SECTION_ID}`);
                el.scrollIntoView();
                setTimeout(() => el.scrollIntoView(), 150);
                setTimeout(() => el.scrollIntoView(), 450);
              },
            }
          : { href: CASE_STUDIES_URL, target: "_blank", rel: "noopener noreferrer" })}
        className="mt-8 inline-block rounded-full border-2 border-primary px-6 py-3 font-semibold text-primary transition hover:bg-primary hover:text-primary-foreground"
      >
        {caseStudies ? "View more clients and case studies" : "View more clients"}
      </a>
    </div>
  </section>
  );
}
