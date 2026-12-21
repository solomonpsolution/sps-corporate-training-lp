import { CONSULTING_CLIENTS, TRAINING_CLIENTS } from "@/lib/clients";
import { createFileRoute } from "@tanstack/react-router";
import { ServicePage, type ServicePageContent } from "@/components/sps/ServicePage";
import { WHATSAPP_TEXT_CONSULTING, noindexMeta } from "@/lib/sps";

// HR Consulting landing page for Google Ads.
// Services and wording come from the SPS website page /consulting (read Sunday 20 December 2026).
// Hero photo and service photos and texts from the SPS website, Monday 21 December 2026 (see lib/serviceDetails.ts).
// Keywords it answers (Keyword Planner, UAE): hr consultancy dubai 720, hr consultancy near me 210,
// hr consultancy abu dhabi 210, best hr consultancy in dubai 90, hr outsourcing dubai 90,
// workforce planning 90, salary benchmarking uae 50.

const SERVICES = [
  "HR Transformation",
  "Organisation Design",
  "Workforce and Manpower Planning",
  "Organisational Diagnostics",
  "Business Management Tools",
  "Sales and Business Consulting",
  "HR Audit",
  "Outsourced HR (HR Retainer)",
  "HR Policies and Procedures",
  "Job Analysis and Evaluations",
  "Performance Management",
  "Balanced Scorecard",
  "Compensation and Benefits",
  "Talent Management",
  "Succession Planning",
  "Learning and Development",
  "Training Needs Analysis",
  "Competency Frameworks",
  "Competency Profiling and Assessments",
  "Employee Engagement",
  "Employee Surveys",
  "Leadership Surveys",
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
  heroImage: "/corporate-training-lp/services/hero-hr.webp",
  heroImageShiftRight: true,
  heroImageAlt: "SPS HR consultants in a meeting with a client",
  heroLead: "Grow your business by aligning your HR strategy, structure and people with your goals. We stay with you while the changes go in.",
  // Grouped from the 28 services on solomonpeoplesolutions.com/consulting (read Monday 21 December 2026).
  heroPoints: [
    "Strategic HR and HR transformation",
    "Outsourced HR on retainer",
    "HR audits and organisational diagnostics",
    "Organisation design and job evaluation",
    "Performance management and Balanced Scorecard",
    "Compensation and benefits",
    "HR policies and procedures",
    "Talent, succession and competency frameworks",
    "Employee engagement and surveys",
    "Manpower planning and training needs analysis",
  ],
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
  servicesIntro: "Our experienced team gives strategic and hands on HR support to growing companies, government bodies and multinationals in Dubai and the UAE. Open any service to see the full scope.",
  // 22 services from solomonpeoplesolutions.com/consulting, in four boxes (Mr. Solomon, Monday 21 December 2026).
  serviceSections: [
    { title: "Strategy and Structure", image: "/corporate-training-lp/services/organisation-design.webp" },
    { title: "HR Operations", image: "/corporate-training-lp/services/hr-audit.webp" },
    { title: "People, Performance and Pay", image: "/corporate-training-lp/services/performance-management.webp" },
    { title: "Surveys and Assessments", image: "/corporate-training-lp/services/hr-transformation.webp" },
  ],
  groups: [
    {
      title: "HR Transformation",
      intro: "An HR function aligned to your business strategy, with clear roles, processes and capability.",
      image: "/corporate-training-lp/services/organisation-design.webp",
      details: "hr-transformation",
      section: "Strategy and Structure",
    },
    {
      title: "Organisation Design",
      intro: "Structures, roles and decision rights that match how your company needs to work now.",
      image: "/corporate-training-lp/services/organisation-design.webp",
      details: "organisation-design",
      section: "Strategy and Structure",
    },
    {
      title: "Workforce and Manpower Planning",
      intro: "The right people, with the right skills, in the right roles, now and as you grow.",
      image: "/corporate-training-lp/services/manpower-planning.webp",
      details: "manpower-planning",
      section: "Strategy and Structure",
    },
    {
      title: "Organisational Diagnostics",
      intro: "Find the root causes of performance problems before you decide what to change.",
      image: "/corporate-training-lp/services/organisation-design.webp",
      details: "organisational-diagnostics",
      section: "Strategy and Structure",
    },
    {
      title: "Business Management Tools",
      intro: "Choose and set up the right tools for better decisions and productivity.",
      image: "/corporate-training-lp/services/organisation-design.webp",
      details: "business-management-tools",
      section: "Strategy and Structure",
    },
    {
      title: "Sales and Business Consulting",
      intro: "Connect market priorities, sales execution and management routines for steady growth.",
      image: "/corporate-training-lp/services/organisation-design.webp",
      details: "sales-business-consulting",
      section: "Strategy and Structure",
    },
    {
      title: "HR Audit",
      intro: "A clear, evidence based view of your HR risks, gaps and priorities before you decide where to invest or change.",
      image: "/corporate-training-lp/services/hr-audit.webp",
      details: "hr-audit",
      section: "HR Operations",
    },
    {
      title: "Outsourced HR (HR Retainer)",
      intro: "Senior HR judgement and practical support for growing companies, without building a full HR leadership team.",
      image: "/corporate-training-lp/services/outsourced-hr.webp",
      details: "outsourced-hr",
      section: "HR Operations",
    },
    {
      title: "HR Policies and Procedures",
      intro: "Clear, consistent people policies that cut manager guesswork and reduce risk.",
      image: "/corporate-training-lp/services/policies.webp",
      details: "policies",
      section: "HR Operations",
    },
    {
      title: "Job Analysis and Evaluations",
      intro: "Clearly defined roles that support performance, fair pay and an efficient structure.",
      image: "/corporate-training-lp/services/hr-audit.webp",
      details: "job-analysis",
      section: "HR Operations",
    },
    {
      title: "Performance Management",
      intro: "Goals, feedback and accountability your managers actually use, linked to your strategy.",
      image: "/corporate-training-lp/services/performance-management.webp",
      details: "performance-management",
      section: "People, Performance and Pay",
    },
    {
      title: "Balanced Scorecard",
      intro: "Turn your strategy into clear goals and KPIs across the organisation.",
      image: "/corporate-training-lp/services/performance-management.webp",
      details: "balanced-scorecard",
      section: "People, Performance and Pay",
    },
    {
      title: "Compensation and Benefits",
      intro: "Pay and reward that is fair inside the company and competitive in the market.",
      image: "/corporate-training-lp/services/compensation-benefits.webp",
      details: "compensation-benefits",
      section: "People, Performance and Pay",
    },
    {
      title: "Talent Management",
      intro: "Consistent decisions on potential, readiness and development for your critical talent.",
      image: "/corporate-training-lp/services/performance-management.webp",
      details: "talent-management",
      section: "People, Performance and Pay",
    },
    {
      title: "Succession Planning",
      intro: "Leadership continuity, with ready successors for your critical roles.",
      image: "/corporate-training-lp/services/performance-management.webp",
      details: "succession-planning",
      section: "People, Performance and Pay",
    },
    {
      title: "Learning and Development",
      intro: "A clear capability strategy, so training spend goes where it matters.",
      image: "/corporate-training-lp/services/performance-management.webp",
      details: "learning-development",
      section: "People, Performance and Pay",
    },
    {
      title: "Training Needs Analysis",
      intro: "Data driven analysis, so every training matches your goals and performance needs.",
      image: "/corporate-training-lp/services/performance-management.webp",
      details: "training-needs-analysis",
      section: "People, Performance and Pay",
    },
    {
      title: "Competency Frameworks",
      intro: "A shared, practical definition of good performance in your critical roles.",
      image: "/corporate-training-lp/services/hr-transformation.webp",
      details: "competency-frameworks",
      section: "Surveys and Assessments",
    },
    {
      title: "Competency Profiling and Assessments",
      intro: "Define and assess the behaviours and qualities that drive success in each role.",
      image: "/corporate-training-lp/services/hr-transformation.webp",
      details: "competency-assessments",
      section: "Surveys and Assessments",
    },
    {
      title: "Employee Engagement",
      intro: "Engagement feedback linked to leadership behaviour and clear, owned action.",
      image: "/corporate-training-lp/services/hr-transformation.webp",
      details: "employee-engagement",
      section: "Surveys and Assessments",
    },
    {
      title: "Employee Surveys",
      intro: "Survey research that shows what your people think, and what to do about it.",
      image: "/corporate-training-lp/services/hr-transformation.webp",
      details: "employee-surveys",
      section: "Surveys and Assessments",
    },
    {
      title: "Leadership Surveys",
      intro: "Insight into how effective your CEO and managers are, including 360 degree feedback.",
      image: "/corporate-training-lp/services/hr-transformation.webp",
      details: "leadership-surveys",
      section: "Surveys and Assessments",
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
