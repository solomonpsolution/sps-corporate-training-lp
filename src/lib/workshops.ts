// The 4 public workshops and their dates, as sent by the SPS team on Monday 21 December 2026.
// All 4 run Monday to Thursday, 4 days. SPS gave no hours per day, so the pages say "4 days" only.
// Content: Train the Trainer from the SPS programme page; Presentation from the SPS article
// "Advanced presentation skills training in Dubai"; Sales Leadership from the SPS article
// "Performance management is more than an annual appraisal" plus common modules on Meirc's sales courses;
// AI in HR from the SPS article "How artificial intelligence is changing recruitment and people management"
// plus common modules on Meirc's AI for HR course (all read 21 December 2026). Drafted for Solomon's approval.

export type Workshop = {
  key: string;
  name: string;
  h1: string;
  /** One line for the workshop cards. */
  short: string;
  heroPoints: string[];
  /** "Next batch" line in the first screen, like the PMP, CFM and CTFM pages. */
  nextBatch?: string;
  /** Short "who can join" line shown in the first screen. */
  whoCanJoin?: string;
  /** Dates sent by the SPS team. */
  dates: string;
  format: string;
  /** "Confirmed": SPS says the date will run. "Filling up": only when people have really registered for it. */
  status?: "Confirmed" | "Filling up";
  learn: string[];
  /** What the 4 days cover. */
  parts: { title: string; items: string[] }[];
  who: string[];
  youGet: string[];
  companyGets: string[];
  extraFaqs: [string, string][];
};

/** Overview page: the first date. */
export const NEXT_DATES = "From 18 January 2027";
export const FEE = "On request";
export const DURATION = "4 days";
export const LANGUAGE = "English";

export const WORKSHOPS: Workshop[] = [
  {
    key: "train-the-trainer",
    dates: "18 to 21 January 2027",
    status: "Confirmed",
    name: "CPD UK Certified Train the Trainer",
    h1: "CPD UK Certified Train the Trainer (TTT) Course",
    short: "Adult learning, training design, delivery, facilitation and evaluation, with a mini session you deliver.",
    heroPoints: ["CPD UK certified", "In person or online"],
    nextBatch: "Next batch: 18 to 21 January 2027, 4 days",
    whoCanJoin: "Who can join the TTT course: trainers, new trainers, HR and learning professionals, and managers who train their teams. Companies can send their team.",
    format: "In person or online",
    learn: [
      "Design and deliver training using adult learning principles",
      "Create training materials for different learning styles",
      "Present with confidence as a trainer",
      "Use interactive methods that keep people engaged",
      "Measure training results and improve the next session",
    ],
    parts: [
      { title: "Adult learning principles", items: ["Key principles of adult learning", "Learning styles and how to adapt"] },
      { title: "Designing training programmes", items: ["Clear learning objectives", "Structuring sessions", "Presentations, handouts and activities"] },
      { title: "Delivering training", items: ["Presentation skills for trainers", "Interactive techniques", "Group dynamics and questions"] },
      { title: "Facilitation", items: ["Group activities and exercises", "Role plays and simulations"] },
      { title: "Assessment and evaluation", items: ["Quizzes, tests and practical exercises", "Measuring learning outcomes", "Using feedback to improve"] },
      { title: "Technology in training", items: ["Training tools and e learning", "Virtual and hybrid training"] },
      { title: "Practical application", items: ["Case studies", "You develop and deliver a mini training session", "Final assessment and certification"] },
    ],
    who: ["Current trainers", "Team leaders and managers who train their teams", "HR and learning professionals", "New trainers"],
    youGet: ["Confidence to run high impact sessions", "Skills that help your career", "Hands on practice designing and delivering training", "Contacts with other trainers"],
    companyGets: ["The same training standard across departments", "More engaged employees", "Lower cost, with less need for outside trainers"],
    extraFaqs: [
      ["Is the certificate accredited?", "Yes. Train the Trainer comes with a CPD accredited certificate after the final assessment."],
    ],
  },
  {
    key: "sales-leadership",
    dates: "25 to 28 January 2027",
    status: "Confirmed",
    name: "Sales Leadership and Performance Management",
    h1: "Sales Leadership and Performance Management Training Course",
    short: "Lead a sales team: culture, targets, pipeline, KPIs, coaching, feedback and performance reviews.",
    heroPoints: ["4 days, 25 to 28 January 2027", "For sales managers and sales leaders", "In person or online"],
    format: "In person or online",
    learn: [
      "Move from top seller to leader of a sales team",
      "Build a sales culture where people want to hit target",
      "Set clear targets and KPIs for every salesperson",
      "Manage the pipeline and forecast with more accuracy",
      "Coach your salespeople and give feedback that changes results",
      "Handle underperformance early and fairly",
      "Run reviews that link results to development",
    ],
    parts: [
      { title: "Day 1: The sales leader's role and culture", items: ["From top seller to sales leader", "What a high performing sales culture looks like", "Motivation and a can do attitude in the team"] },
      { title: "Day 2: Targets, pipeline and KPIs", items: ["Setting SMART sales targets", "Pipeline management and forecasting", "Sales KPIs and dashboards that matter"] },
      { title: "Day 3: Managing sales performance", items: ["Continuous feedback and one to ones", "Coaching salespeople", "Recognition and rewards", "Dealing with underperformance"] },
      { title: "Day 4: Results and your plan", items: ["Performance reviews linked to development", "Leading negotiations and big deals", "Managing pressure in high performing teams", "Your 90 day sales leadership plan"] },
    ],
    who: ["Sales managers and sales directors", "Sales team leaders and supervisors", "Senior salespeople moving into a leadership role", "Business development managers", "Business owners who lead their own sales team"],
    youGet: ["A clear way to lead and coach your team", "KPIs and a review routine you can use straight away", "Confidence handling difficult performance talks", "A 90 day plan for your own team"],
    companyGets: ["A sales team that hits target more often", "More accurate forecasts", "Lower turnover of good salespeople", "Managers who coach instead of chase"],
    extraFaqs: [],
  },
  {
    key: "public-speaking",
    dates: "1 to 4 February 2027",
    status: "Confirmed",
    name: "Advanced Presentation Skills and Public Speaking",
    h1: "Advanced Presentation Skills and Public Speaking Course",
    short: "Structure, storytelling, slides, voice and body language, persuasion and tough questions, with video feedback.",
    heroPoints: ["4 days, 1 to 4 February 2027", "You practise on video and get feedback", "In person or online"],
    format: "In person or online",
    learn: [
      "Manage nerves and present with confidence",
      "Structure a presentation with a strong opening, message and close",
      "Use stories that make your message stick",
      "Design slides and visuals that support you, not replace you",
      "Use your voice and body language to hold attention",
      "Persuade and influence decision makers",
      "Handle questions, objections and criticism calmly",
    ],
    parts: [
      { title: "Day 1: Confidence and structure", items: ["Overcoming presentation anxiety", "Structuring a presentation", "Openings and closings that engage"] },
      { title: "Day 2: Content, stories and visuals", items: ["Storytelling for business", "Persuasive key messages", "Visual aids and PowerPoint design"] },
      { title: "Day 3: Delivery and influence", items: ["Body language", "Voice and delivery", "Audience engagement", "Persuasion and influence"] },
      { title: "Day 4: Leadership presentations and practice", items: ["Handling questions and objections", "Presentation skills for leaders", "Practice with video feedback, peer review and simulations"] },
    ],
    who: ["Managers, supervisors and team leaders", "Sales, marketing and business development professionals", "HR professionals and project managers", "Executives and entrepreneurs", "Anyone who presents to clients or senior management"],
    youGet: ["Confidence in front of any audience", "A clear method to build any presentation", "Feedback on your own delivery, on video", "Skills that help your career"],
    companyGets: ["Clearer meetings and presentations", "Stronger pitches to clients", "Leaders who communicate with impact"],
    extraFaqs: [],
  },
  {
    key: "ai-in-hr",
    dates: "8 to 11 February 2027",
    status: "Confirmed",
    name: "AI in Human Resources Management",
    h1: "AI in Human Resources Management Training Course",
    short: "Use AI in recruitment, workforce planning and people analytics, safely and fairly.",
    heroPoints: ["4 days, 8 to 11 February 2027", "Practical exercises with AI tools for HR", "In person or online"],
    format: "In person or online",
    learn: [
      "Understand what AI can and cannot do for HR",
      "Use AI to write job descriptions, screen CVs and schedule interviews",
      "Keep people in charge of hiring decisions",
      "Use AI for workforce planning, skills analysis and learning",
      "Read people analytics and survey feedback with AI",
      "Manage bias, privacy and transparency",
      "Plan how to bring AI into your own HR team",
    ],
    parts: [
      { title: "Day 1: AI basics for HR", items: ["What AI and machine learning are, in plain words", "Generative AI tools for HR work", "Where AI fits in the HR cycle"] },
      { title: "Day 2: AI in recruitment", items: ["Job descriptions and job adverts", "CV screening and interview scheduling", "Candidate chatbots", "Keeping humans in the hiring decision"] },
      { title: "Day 3: AI in people management", items: ["Workforce planning and skills analysis", "Learning recommendations", "People analytics", "Sentiment analysis of surveys and feedback"] },
      { title: "Day 4: Responsible AI and your plan", items: ["Bias, privacy and transparency", "Questions to ask before adopting an AI tool", "Human skills that matter more with AI", "Your AI in HR action plan"] },
    ],
    who: ["HR managers and HR directors", "HR business partners", "Recruitment and talent acquisition specialists", "Learning and development professionals", "HR teams starting to use AI"],
    youGet: ["Hands on practice with AI for real HR tasks", "A clear view of the risks and how to manage them", "An action plan for your own HR team", "Skills that keep your HR career current"],
    companyGets: ["Faster hiring with less admin", "Fairer, better documented decisions", "Better use of people data", "An HR team ready for AI"],
    extraFaqs: [],
  },
];

// Old links from before the SPS team's list of 21 December 2026.
const OLD_KEYS: Record<string, string> = { "hr-courses": "ai-in-hr", sales: "sales-leadership" };

/** Old Train the Trainer links go to its public workshop page. Ad tracking in the link is kept. */
export const TTT_WORKSHOP_KEY = "train-the-trainer";

export function workshopFor(key: string | undefined): Workshop | undefined {
  const k = (key ?? "").toLowerCase();
  return WORKSHOPS.find((w) => w.key === (OLD_KEYS[k] ?? k));
}
