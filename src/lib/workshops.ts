// The 4 public workshops chosen in the meeting of Friday 18 December 2026: the corporate
// training topics with the most Google searches (Keyword Planner, UAE, checked Sunday 20 December 2026):
// hr courses in dubai 590, public speaking course dubai 390, sales training dubai 170, train the trainer 140.
// Course content comes from the SPS website programme pages (read Monday 21 December 2026):
// /corporate-training/programmes/human-resource-management, /presentation-skills,
// /professional-selling-skills-training and /train-the-trainer.
// DATES, VENUE and FEE are not published anywhere yet: Surya confirms them (minutes, 18 December).

export type Workshop = {
  key: string;
  name: string;
  h1: string;
  /** One line for the workshop cards. */
  short: string;
  heroPoints: string[];
  /** Placeholder dates until Surya confirms them. */
  dates: string;
  format: string;
  learn: string[];
  /** What the 2 days cover, in the order of the SPS programme page. */
  parts: { title: string; items: string[] }[];
  who: string[];
  youGet: string[];
  companyGets: string[];
  extraFaqs: [string, string][];
};

/** Not confirmed yet. Replace with the real dates when Surya sends them. */
/** Overview page: the first placeholder date. */
export const NEXT_DATES = "From 11 January 2027";
export const FEE = "On request";
export const DURATION = "2 days, 16 hours";
export const LANGUAGE = "English";

export const WORKSHOPS: Workshop[] = [
  {
    key: "hr-courses",
    dates: "11 to 12 January 2027",
    name: "Human Resource Management",
    h1: "HR Course in Dubai: Human Resource Management",
    short: "Recruitment, HR policies, performance management, employee relations and compliance.",
    heroPoints: ["2 days, 16 hours, in English", "For HR teams, managers and business owners", "Practical HR you can apply at work"],
    format: "Dubai, venue shared on registration",
    learn: [
      "Understand the core HR functions: recruitment, performance management and employee relations",
      "Create HR policies that fit your company goals and UAE rules",
      "Attract, interview and hire the right people",
      "Set up a performance management system that supports growth",
      "Handle employee issues, grievances and disputes",
      "Apply the key employment laws and reduce legal risk",
    ],
    parts: [
      {
        title: "Core HR functions and policies",
        items: [
          "Introduction to HRM: key HR functions and roles",
          "Recruitment and selection: job descriptions, interviewing, selection decisions",
          "HR policies and compliance: writing policies, applying employment laws",
          "Performance management: systems, goals and KPIs, appraisals and feedback",
        ],
      },
      {
        title: "Employee relations and advanced topics",
        items: [
          "Employee relations and conflict resolution",
          "Training and development: needs, programmes and measuring results",
          "Compensation and benefits: packages, benefits, links to company goals",
          "Strategic HR: HR metrics and analytics, future trends in HR",
        ],
      },
    ],
    who: ["HR managers, specialists and coordinators", "Team leaders and managers", "Business owners and executives", "People new to HR"],
    youGet: ["Practical HR skills you can use straight away", "A clear view of how HR supports company strategy", "Confidence with difficult HR situations", "Contacts with HR peers"],
    companyGets: ["Better HR practices", "Better hiring and retention", "Lower legal risk through compliance", "More engaged employees"],
    extraFaqs: [],
  },
  {
    key: "public-speaking",
    dates: "18 to 19 January 2027",
    name: "Public Speaking and Presentation Skills",
    h1: "Public Speaking and Presentation Skills Course in Dubai",
    short: "Structure, slides, voice and body language, storytelling, nerves and tough questions.",
    heroPoints: ["2 days, 16 hours, in English", "You practise and get feedback", "Speak with confidence at work"],
    format: "Dubai, venue shared on registration",
    learn: [
      "Communicate ideas clearly and with confidence",
      "Structure a presentation with a strong opening, message and close",
      "Use slides, charts and visuals that support your message",
      "Manage nerves and stay composed in front of an audience",
      "Use body language, voice and storytelling to hold attention",
      "Handle questions, objections and criticism professionally",
    ],
    parts: [
      { title: "Foundations of effective presentations", items: ["Principles of business communication", "Overcoming common communication barriers"] },
      { title: "Structuring your presentation", items: ["Why structure matters", "Organising content", "Openings and closings that engage"] },
      { title: "Content and visual aids", items: ["Persuasive key messages", "Slides and multimedia", "Graphs, charts and visuals"] },
      { title: "Practical session: building your presentation", items: ["Your outline, with trainer feedback", "Peer review"] },
      { title: "Delivery and audience engagement", items: ["Overcoming fear and nerves", "Voice, eye contact and body language", "Keeping the audience's attention"] },
      { title: "Storytelling", items: ["Stories that persuade", "Linking stories to business messages", "Real world examples"] },
      { title: "Questions and feedback", items: ["Difficult questions and objections"] },
    ],
    who: ["Professionals who present to clients and executives", "Managers and team leaders who run meetings", "Sales and marketing professionals", "Entrepreneurs and business owners", "Anyone who wants to speak with more confidence"],
    youGet: [],
    companyGets: [],
    extraFaqs: [],
  },
  {
    key: "sales",
    dates: "25 to 26 January 2027",
    name: "Professional Selling Skills",
    h1: "Sales Training in Dubai: Professional Selling Skills",
    short: "The sales process, customer needs, objections, closing and sales productivity.",
    heroPoints: ["2 days, 16 hours, in English", "For sales teams and business owners", "Techniques you use on the next call"],
    format: "Dubai, venue shared on registration",
    learn: [
      "Understand each stage of the sale, from prospecting to closing",
      "Find the customer's real needs and tailor your approach",
      "Present your offer persuasively",
      "Build trust and keep customers for the long term",
      "Handle objections and close with confidence",
      "Plan your time and sales activities for more results",
    ],
    parts: [
      {
        title: "The sales process and core skills",
        items: ["Introduction to professional selling", "Stages of the sale, qualifying prospects", "Customer needs: active listening and questioning", "Communication and sales presentations"],
      },
      {
        title: "Selling techniques in practice",
        items: ["Building and keeping customer relationships", "Handling objections and turning them into opportunities", "Closing: buying signals and timing", "Time management and sales productivity", "Your personal sales action plan"],
      },
    ],
    who: ["Sales professionals", "Account managers", "Business development managers", "Sales managers and team leaders", "Marketing professionals", "Entrepreneurs and small business owners"],
    youGet: ["Practical techniques that raise conversion", "Sales skills that support promotion", "Confidence in every sales situation", "A wider sales network"],
    companyGets: ["Higher sales revenue", "Happier customers who stay", "An edge over competitors", "A stronger sales team", "More accurate sales forecasts"],
    extraFaqs: [],
  },
  {
    key: "train-the-trainer",
    dates: "1 to 2 February 2027",
    name: "Train the Trainer",
    h1: "Train the Trainer Course in Dubai",
    short: "Adult learning, training design, delivery, facilitation and evaluation, with a mini session you deliver.",
    heroPoints: ["2 days, 16 hours, in English", "CPD accredited certificate", "In person or online"],
    format: "Dubai, venue shared on registration",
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
      ["Can I join online?", "Yes. Train the Trainer runs in person and online."],
    ],
  },
];

export function workshopFor(key: string | undefined): Workshop | undefined {
  return WORKSHOPS.find((w) => w.key === (key ?? "").toLowerCase());
}
