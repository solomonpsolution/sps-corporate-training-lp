import { TALENT_CLIENTS, TRAINING_CLIENTS } from "@/lib/clients";
import { createFileRoute } from "@tanstack/react-router";
import { ServicePage, type ServicePageContent } from "@/components/sps/ServicePage";
import { WHATSAPP_TEXT_TALENT, noindexMeta } from "@/lib/sps";

// Talent Search landing page for Google Ads. For employers only, not job seekers.
// Services and wording come from the SPS website page /talent-search (read Sunday 20 December 2026).
// Keywords it answers (Keyword Planner, UAE): recruitment services uae 390, headhunters dubai 320,
// executive search dubai 210, hr recruitment companies in dubai 90, executive search firms dubai 40,
// recruitment process outsourcing 30.

const SERVICES = [
  "Executive Search",
  "Headhunting",
  "Permanent Recruitment",
  "Recruitment Process Outsourcing",
  "Candidate Assessment",
  "Not sure yet",
];

const C: ServicePageContent = {
  headline: "Executive Search and Headhunting in Dubai",
  headlines: {
    executive: "Executive Search in Dubai for senior and leadership roles",
    headhunting: "Headhunters in Dubai for specialist and senior roles",
    recruitment: "Recruitment services in the UAE for employers",
    rpo: "Recruitment Process Outsourcing in the UAE",
    assessment: "Candidate assessment and structured interviews in Dubai",
  },
  intro: "We find, assess and bring you leaders and specialists who fit the role, the team and your culture.",
  heroPoints: ["For employers hiring in the UAE and GCC", "Candidates assessed, not just shortlisted", "We reply within minutes"],
  primaryCta: "Book a free consultation",
  logos: [...TALENT_CLIENTS, ...TRAINING_CLIENTS],
  reviewNames: ["Prasad V.", "Premalatha T.", "Remigious K.", "Mohammed M.", "Leo", "SALEH A.", "Anu S.", "Roshan R.", "Saad A."],
  whatsappText: WHATSAPP_TEXT_TALENT,
  form: {
    title: "Tell us about the role",
    topicLabel: "What support do you need?",
    topicOptions: SERVICES,
    submitLabel: "Send my hiring request",
    enquiryType: "Talent Search",
  },
  topicToForm: {
    executive: "Executive Search",
    headhunting: "Headhunting",
    recruitment: "Permanent Recruitment",
    rpo: "Recruitment Process Outsourcing",
    assessment: "Candidate Assessment",
  },
  servicesTitle: "Search and assessment services",
  servicesIntro: "Support at each stage of hiring, from the role brief to the appointment.",
  groups: [
    {
      title: "Executive Search",
      intro: "For senior and strategic appointments that shape strategy, culture and performance.",
      items: ["CEO, director and senior manager roles", "Discreet, confidential search", "Leadership fit assessed against your future needs", "Shortlist with clear evidence for each candidate"],
    },
    {
      title: "Headhunting",
      intro: "Access to passive, highly skilled candidates who are not applying to job adverts.",
      items: ["Specialist headhunting", "Direct, discreet approach to candidates", "Industry networks across the UAE and GCC", "Hard to fill and niche roles"],
    },
    {
      title: "Permanent Recruitment",
      intro: "A dependable route from role requirement to appointment for professional, managerial and operational hiring.",
      items: ["Permanent recruitment", "Project recruitment and mobilisations", "Recruitment and selection", "Clear updates at every stage"],
    },
    {
      title: "Recruitment Process Outsourcing",
      intro: "When hiring demand is bigger than your internal team can handle.",
      items: ["Part or full recruitment outsourcing", "Process, reporting and ownership set up", "Support for your in house recruiters", "Consistent hiring across sites"],
    },
    {
      title: "Candidate Assessment",
      intro: "Lower hiring risk with evidence linked to the role, not first impressions.",
      items: ["Personality and psychometric assessments", "Structured interview support", "Competency based interviews", "Assessment reports for each candidate"],
    },
  ],
  steps: [
    ["Define", "We clarify the role, the team, the context and what matters most in the hire."],
    ["Search", "We find and approach the right candidates through the right channels."],
    ["Assess", "We give you a structured view of each candidate's ability, experience and fit."],
    ["Support", "We keep communication clear through selection, offer and appointment."],
  ],
  why: [
    "Led by Solomon Vijayanand, 30+ years in HR and talent work",
    "Candidates assessed with structured tools, not CVs alone",
    "Discreet approach for confidential and senior roles",
    "Recruitment, HR consulting and training under one roof",
    "Hiring support across Dubai, the UAE and the GCC since 2006",
  ],
  faqs: [
    ["What is executive search?", "Executive search is a targeted way to find senior or strategic leaders, often people who are not actively looking, through a discreet and structured process."],
    ["When should we use headhunting instead of job adverts?", "When the role is senior, specialist or hard to fill, and the best candidates are already employed and not applying."],
    ["Do you recruit across the UAE and GCC?", "Yes. We support employers across Dubai, the UAE and the wider GCC."],
    ["I'm looking for a job. Can I apply here?", "This page is for employers. Job seekers can share their CV through the SPS Talent Network on our main website."],
    ["How soon will you reply?", "We reply within minutes during working hours."],
  ],
  closingTitle: "Have a role to fill?",
  closingText: "Share the role and your timeline. We'll come back with how we would run the search.",
  contactTitle: "Tell us about the role.",
  contactText: "Share the position and hiring context and we will reply within minutes during working hours.",
};

export const Route = createFileRoute("/talent-search")({
  head: () => ({
    meta: [
      { title: "Executive Search and Headhunting in Dubai | Solomon People Solutions" },
      { name: "description", content: "Executive search, headhunting, permanent recruitment and recruitment outsourcing for employers in Dubai and the UAE. Rated 4.9 on Google." },
      { property: "og:title", content: "Executive Search and Headhunting in Dubai | Solomon People Solutions" },
      { property: "og:description", content: "Executive search and headhunting for employers in Dubai and the UAE." },
      ...noindexMeta,
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: C.faqs.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })),
        }),
      },
    ],
  }),
  validateSearch: (s: Record<string, unknown>): Record<string, unknown> & { topic?: string | undefined } => ({
    ...s,
    topic: typeof s["topic"] === "string" ? s["topic"] : undefined,
  }),
  component: Page,
});

function Page() {
  const { topic } = Route.useSearch();
  return <ServicePage c={C} topic={topic} />;
}
