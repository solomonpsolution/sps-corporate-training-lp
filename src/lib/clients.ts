// Client logos, copied from the SPS website (/corporate-training, /consulting, /talent-search).
export type ClientLogo = { name: string; file: string };

const BASE = "/corporate-training-lp/clients/";

export const TRAINING_CLIENTS: ClientLogo[] = [
  { name: "Almarai", file: "almarai.png" },
  { name: "Emirates NBD", file: "emirates-nbd.jpg" },
  { name: "ADNOC", file: "adnoc.png" },
  { name: "DP World", file: "dp-world.jpg" },
  { name: "Dubai Holding", file: "dubai-holding.png" },
  { name: "Qatar Airways", file: "qatar-airways.png" },
  { name: "Sharjah Asset Management", file: "sharjah-asset-management.png" },
  { name: "Galfar", file: "galfar.png" },
  { name: "Scientechnic", file: "scientechnic.png" },
  { name: "Dulsco", file: "dulsco.jpg" },
];

export const CONSULTING_CLIENTS: ClientLogo[] = [
  { name: "Nestle", file: "nestle.png" },
  { name: "Oman Oil Company", file: "oman-oil.png" },
  { name: "Al Tayer Travel", file: "al-tayer-travel.jpg" },
  { name: "Dalma Energy", file: "dalma-energy.png" },
  { name: "PGI Group", file: "pgi-group.jpg" },
  { name: "Dhamani", file: "dhamani.jpg" },
  { name: "Revitalife Compounding Pharmacy", file: "revitalife.png" },
  { name: "Faham Doors", file: "faham-doors.jpg" },
  { name: "Al Tannan", file: "al-tannan.png" },
  { name: "ADV Advanced Facilities Management", file: "adv-facilities.jpg" },
];

export const TALENT_CLIENTS: ClientLogo[] = [
  { name: "DAMAC", file: "damac.png" },
  { name: "Lals Group", file: "lals-group.png" },
  { name: "Bhatia Brothers", file: "bhatia-brothers.jpg" },
  { name: "SOLAS Marine Services Group", file: "solas-marine.jpg" },
  { name: "Tech Group", file: "tech-group.jpg" },
  { name: "Eriango", file: "eriango.jpg" },
  { name: "Aura Interiors", file: "aura-interiors.png" },
  { name: "Frayland", file: "frayland.png" },
  { name: "Alpha Visual Merchandising and Store Design", file: "alpha-visual.jpg" },
  { name: "Shopfit Interior", file: "shopfit-interior.jpg" },
];

export const logoSrc = (l: ClientLogo) => BASE + l.file;

export const CASE_STUDIES_URL = "https://www.solomonpeoplesolutions.com/insights/case-studies";

// The 3 case studies published on the SPS website (insights/case-studies), copied word for word.
export type CaseStudy = { title: string; place: string; challenge: string; approach: string; outcomes: string[] };
export const CASE_STUDIES: CaseStudy[] = [
  {
    title: "Government Case Study 1",
    place: "Government · UAE",
    challenge:
      "The organisation required a structured review of job roles and responsibilities to support role clarity, consistency and appropriate job evaluation.",
    approach:
      "Solomon People Solutions provided consultancy support in developing and reviewing job descriptions and conducting job evaluations, focusing on role responsibilities, position requirements and job alignment.",
    outcomes: [
      "Improved clarity of job roles and responsibilities.",
      "More consistent documentation of positions.",
      "A structured foundation for job evaluation and organisational role alignment.",
    ],
  },
  {
    title: "Government Case Study 2",
    place: "Government · Oman",
    challenge:
      "The organisation required a structured way to understand managerial styles and identify how managers approach leadership, decision-making and team management.",
    approach:
      "Solomon People Solutions supported the development and application of a Managerial Style Assessment System to assess managerial approaches and provide insights into individual management styles.",
    outcomes: [
      "Greater visibility of individual managerial styles.",
      "Clearer understanding of management strengths and development areas.",
      "A structured basis for identifying leadership development priorities.",
    ],
  },
  {
    title: "Service Case Study 1",
    place: "Service · Oman",
    challenge:
      "The organisation required a structured approach to gather feedback and insights on the CEO's leadership, including leadership effectiveness and areas for further development.",
    approach:
      "Solomon People Solutions conducted a CEO Leadership Survey to gather relevant feedback and assess perceptions of leadership across key areas.",
    outcomes: [
      "Consolidated feedback on leadership effectiveness.",
      "Identification of leadership strengths and potential development areas.",
      "Insights to support leadership reflection and continuous improvement.",
    ],
  },
];
