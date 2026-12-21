import { CONSULTING_CLIENTS, TRAINING_CLIENTS } from "@/lib/clients";
import { createFileRoute } from "@tanstack/react-router";
import { ServicePage, type ServicePageContent } from "@/components/sps/ServicePage";
import { WHATSAPP_TEXT_CONSULTING, noindexMeta } from "@/lib/sps";

// HR Consulting landing page for Google Ads.
// Services and wording come from the SPS website page /consulting (read Sunday 20 December 2026).
// Keywords it answers (Keyword Planner, UAE): hr consultancy dubai 720, hr consultancy near me 210,
// hr consultancy abu dhabi 210, best hr consultancy in dubai 90, hr outsourcing dubai 90,
// workforce planning 90, salary benchmarking uae 50.

const SERVICES = [
  "HR Audit",
  "Outsourced HR (HR Retainer)",
  "Organisation Design",
  "Performance Management",
  "Compensation and Benefits",
  "HR Policies and Procedures",
  "Workforce and Manpower Planning",
  "Not sure yet",
];

const C: ServicePageContent = {
  headline: "HR Consultancy in Dubai for growing companies",
  headlines: {
    audit: "HR Audit and HR Assessment in Dubai",
    outsourcing: "Outsourced HR support in Dubai, without a full HR team",
    design: "Organisation Design consulting in Dubai",
    performance: "Performance Management consulting in Dubai",
    compensation: "Compensation, benefits and salary benchmarking in the UAE",
    policies: "HR policies and procedures for UAE companies",
    planning: "Workforce and manpower planning in the UAE",
    "abu-dhabi": "HR Consultancy for companies in Abu Dhabi and Dubai",
  },
  intro: "We find the gaps in your HR, fix the structure and policies, and stay with you while the changes go in.",
  heroPoints: ["We review your HR before we advise", "Practical, built for your company", "We reply within minutes"],
  primaryCta: "Book a free consultation",
  logos: [...CONSULTING_CLIENTS, ...TRAINING_CLIENTS],
  reviewNames: ["Prasad V.", "Premalatha T.", "Remigious K.", "Mohammed M.", "Leo", "Houria R.", "SALEH A.", "Majid M.", "Roshan R."],
  whatsappText: WHATSAPP_TEXT_CONSULTING,
  form: {
    title: "Request an HR consultation",
    topicLabel: "Which service do you need?",
    topicOptions: SERVICES,
    submitLabel: "Request my consultation",
    enquiryType: "HR Consulting",
  },
  topicToForm: {
    audit: "HR Audit",
    outsourcing: "Outsourced HR (HR Retainer)",
    design: "Organisation Design",
    performance: "Performance Management",
    compensation: "Compensation and Benefits",
    policies: "HR Policies and Procedures",
    planning: "Workforce and Manpower Planning",
  },
  servicesTitle: "HR consulting services",
  servicesIntro: "Pick one service or combine them. Every project starts with a review of where your HR stands today.",
  groups: [
    {
      title: "HR Audit",
      intro: "A clear, evidence based view of your HR risks, gaps and priorities before you decide where to invest or change.",
      items: ["HR audit and HR assessment", "Culture, systems and process audits", "Organisational diagnostics", "Employee and leadership surveys"],
    },
    {
      title: "Outsourced HR (HR Retainer)",
      intro: "Senior HR judgement and practical support for growing companies, without building a full HR leadership team.",
      items: ["Ongoing HR advice on retainer", "Support for managers on people issues", "HR set up for new and growing companies", "HR transformation"],
    },
    {
      title: "Organisation Design",
      intro: "Structures, roles and decision rights that match how your company needs to work now.",
      items: ["Organisation structure and reporting lines", "Job analysis and job evaluation", "Role profiles and responsibilities", "Balanced Scorecard"],
    },
    {
      title: "Performance Management",
      intro: "Goals, feedback and accountability your managers actually use, linked to your strategy.",
      items: ["Performance management systems", "KPIs and goal setting", "Competency frameworks", "Talent management and succession planning"],
    },
    {
      title: "Compensation and Benefits",
      intro: "Pay and reward that is fair inside the company and competitive in the market.",
      items: ["Salary structures and grading", "Salary benchmarking", "Benefits review", "Reward policy"],
    },
    {
      title: "HR Policies and Procedures",
      intro: "Clear, consistent people policies that cut manager guesswork and reduce risk.",
      items: ["HR policy and procedure manual", "Employee handbook", "Review of outdated policies", "Policy roll out to managers"],
    },
    {
      title: "Workforce and Manpower Planning",
      intro: "The right people, with the right skills, in the right roles, now and as you grow.",
      items: ["Manpower planning", "Workforce planning", "Training needs analysis", "Learning and development strategy"],
    },
  ],
  steps: [
    ["Understand", "We talk with you about your company, the problem and the people affected."],
    ["Diagnose", "We review your documents, systems and the views of your people."],
    ["Shape", "We design a practical fix around the priorities we agree with you."],
    ["Support", "We stay with you while the changes go in and adjust them where needed."],
  ],
  why: [
    "Led by Solomon Vijayanand, 30+ years in HR consulting and training",
    "Context first: we review your company before we recommend anything",
    "Practical frameworks your managers can use, not reports that sit on a shelf",
    "Consulting, training and recruitment under one roof",
    "Work across Dubai, Abu Dhabi, the UAE and the GCC since 2006",
  ],
  faqs: [
    ["What does an HR consultancy do?", "An HR consultancy helps companies improve workforce planning, people processes, structure, policies and performance through practical advice and hands on support."],
    ["Do you work with small and growing companies?", "Yes. Our outsourced HR retainer is built for companies that need senior HR advice without a full internal HR team."],
    ["Where do you work?", "We are based in Dubai and work with companies across Dubai, Abu Dhabi, the wider UAE and the GCC."],
    ["How does a project start?", "With a short call to understand your situation. We then review where your HR stands and send a proposal with scope, timeline and cost."],
    ["How soon will you reply?", "We reply within minutes during working hours."],
  ],
  closingTitle: "Talk to us about your HR challenge",
  closingText: "Tell us what is not working. We'll come back with how we would approach it.",
  contactTitle: "Tell us what your HR needs.",
  contactText: "Share the challenge and we will reply within minutes during working hours.",
};

export const Route = createFileRoute("/hr-consulting")({
  head: () => ({
    meta: [
      { title: "HR Consultancy in Dubai | Solomon People Solutions" },
      { name: "description", content: "HR audit, outsourced HR, organisation design, performance management, compensation and HR policies for companies in Dubai and the UAE. Rated 4.9 on Google." },
      { property: "og:title", content: "HR Consultancy in Dubai | Solomon People Solutions" },
      { property: "og:description", content: "HR consulting for companies in Dubai and the UAE. Rated 4.9 on Google." },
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
