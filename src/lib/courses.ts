// One entry per course. The page reads ?course=<key> and shows that course.
// Only facts published on solomonpeoplesolutions.com or in SPS's own past ads.
export type Course = {
  key: string;
  name: string; // shown in the form and the lead email
  headline: string;
  intro: string;
  points: readonly string[];
  badge?: string;
  eligibility?: string; // short "who can take the exam" line shown in the first screen
  /** Next batch, as sent by the SPS team on Monday 21 December 2026. */
  nextBatch?: string;
  /** Brochure PDF, given after the brochure form. */
  brochure?: string;
  details?: CourseDetailsContent;
};

export type DetailBlock = { title: string; intro?: string; items: readonly string[] };
export type CourseDetailsContent = readonly DetailBlock[];

// Taken from the PMP page on solomonpeoplesolutions.com.
const PMP_DETAILS: CourseDetailsContent = [
  {
    title: "What you will learn",
    items: [
      "The core project management processes of scope, cost and time",
      "The facilitating processes of quality, risk, resources, communication and procurement",
      "Project integration management and the professional responsibilities of a project manager",
      "How to evaluate the risk factors in a project and manage them effectively",
      "How to use communication and business tools to accomplish your company's project goals",
      "How to control and plan the overall cost and budget of a project",
    ],
  },
  {
    title: "Course topics",
    items: [
      "Foundations: what a project and project management are; project, program and portfolio; project life cycle; the project manager's roles and responsibilities; trends; agile considerations; the PMO; types of organisation; stakeholders and other influences",
      "Integration: project charter, project management plan, direct and manage project work, project knowledge, monitor and control, integrated change control, close project or phase",
      "Scope: plan scope management, collect requirements, define scope, create WBS, validate and control scope",
      "Schedule: plan schedule management, define and sequence activities, estimate durations, develop and control the schedule",
      "Cost: plan cost management, estimate costs, determine the budget, control costs",
      "Quality: plan, manage and control quality",
      "Resources: plan resource management, estimate and acquire resources, develop and manage the team, control resources",
      "Communications: plan, manage and monitor communications",
      "Risk: plan risk management, identify risks, qualitative and quantitative analysis, plan and implement responses, monitor risks",
      "Procurement: plan, conduct and control procurements",
      "Stakeholders: identify stakeholders, plan, manage and monitor stakeholder engagement",
    ],
  },
  {
    title: "Who it is for",
    intro: "People with at least 2 years of experience managing projects, such as:",
    items: ["Program managers", "Project managers", "Associate project managers", "Project executives", "Project leaders", "PMO leads", "Project engineers", "Team managers and team leads"],
  },
  {
    title: "Requirements for the certification",
    intro: "To go ahead with certification you need one of these:",
    items: [
      "Option 1: a secondary degree (high school diploma, associate's degree or equivalent), 60 months of leading and directing projects, and 35 hours of formal project management education or CAPM certification",
      "Option 2: a four year degree, 36 months of leading and directing projects, and 35 hours of formal project management education or CAPM certification",
    ],
  },
  {
    title: "Exam information",
    items: ["Exam: Project Management Professional (PMP)", "Multiple choice questions, computer based", "180 questions", "240 minutes", "There is no set guideline on the pass percentage required"],
  },
  {
    title: "How it helps you",
    items: [
      "Enhanced skills: a thorough understanding of project management principles, methods and best practices that apply across industries",
      "More job opportunities: many organisations prefer or require PMP certified professionals for project management roles",
      "Community: local PMI chapters and events for further development and networking",
      "Effective project management: finish projects on time, within scope and within budget",
    ],
  },
];

// The blocks below come from each course page on solomonpeoplesolutions.com. Exam fees and exam
// figures are left out: visitors ask for the fee, and some website figures are out of date.
const CISA_DETAILS: CourseDetailsContent = [
  {
    title: "What you will learn",
    intro: "A 5 day programme covering:",
    items: [
      "Information system auditing standards, risk based audit planning, audit project management, data analytics and sampling, audit reporting and quality assurance",
      "Governance and management of IT: governance frameworks, enterprise architecture, resource and performance monitoring, risk and compliance, service providers",
      "Systems acquisition, development and implementation: project governance and feasibility, SDLC methods, control design and testing, post implementation review",
      "IT operations and business resilience: asset and configuration management, job scheduling, data governance, incidents and SLAs, business continuity and disaster recovery",
      "Protection of information assets: security frameworks and access controls, encryption and PKI, mobile, IoT and endpoint security, incident response and forensics",
    ],
  },
  {
    title: "Who it is for",
    intro: "Professionals in IT security, governance, risk and compliance, such as:",
    items: [
      "IT managers",
      "Security consultants and auditors",
      "Network architects",
      "Auditing professionals",
      "Security architects and analysts",
      "Security systems engineers",
      "Anyone seeking a career in information systems auditing",
    ],
  },
  {
    title: "Requirements for the certification",
    items: [
      "At least 5 years of professional experience in information systems auditing, IT security or control",
      "Waiver: 1 year of non IS auditing or information systems experience counts for 1 year",
      "Waiver: a 2 or 4 year degree counts for 1 or 2 years",
      "Waiver: a master's in information systems or technology counts for 1 year",
    ],
  },
  {
    title: "How it helps you",
    items: [
      "A globally respected credential recognised by leading organisations",
      "Qualify for senior roles in auditing, security analysis and risk assessment",
      "Practical and theoretical knowledge to manage IS audits and compliance",
      "Opens doors across IT governance, cybersecurity and audit",
    ],
  },
];

const CISM_DETAILS: CourseDetailsContent = [
  {
    title: "What you will learn",
    intro: "A 5 day intensive programme covering:",
    items: [
      "Information security governance: organisational culture and structure, legal and contractual requirements, roles, security strategy, governance frameworks",
      "Risk management and compliance: threat and vulnerability analysis, risk assessment, mitigation, ownership, monitoring and reporting",
      "Security programme development: policies and frameworks, programme roadmap, control design, awareness training, communication and reporting",
      "Incident management: business impact analysis, continuity and disaster recovery plans, detection, investigation, containment and post incident review",
    ],
  },
  {
    title: "Who it is for",
    items: [
      "IT managers",
      "Information security managers",
      "Security consultants, auditors and analysts",
      "System security architects",
      "Chief compliance officers",
      "IT governance and risk professionals",
      "ISO and auditing professionals",
    ],
  },
  {
    title: "Requirements for the certification",
    items: [
      "At least 5 years of work experience in three or more domains of information security management",
      "Waiver of up to 2 years: CISA, CISSP or a postgraduate degree in information security or a related field",
      "Waiver of 1 year: one year in information systems management or IT security, or specialised certifications such as MCSE or CBCP",
    ],
  },
  {
    title: "How it helps you",
    items: [
      "An internationally recognised credential in information security governance and risk management",
      "Opens doors to security management roles in IT governance, compliance and risk",
      "Skills to run enterprise security programmes and align security with business goals",
      "Access to ISACA member resources and a global network",
    ],
  },
];

const CISSP_DETAILS: CourseDetailsContent = [
  {
    title: "What you will learn",
    intro: "The eight domains of the CISSP common body of knowledge:",
    items: [
      "Security and risk management",
      "Asset security",
      "Security architecture and engineering",
      "Communication and network security",
      "Identity and access management",
      "Security assessment and testing",
      "Security operations",
      "Software development security",
    ],
  },
  {
    title: "Who it is for",
    intro: "Mid to senior level information security professionals, such as:",
    items: [
      "Chief information security officers",
      "IT security managers and directors",
      "Security analysts and consultants",
      "Security and network architects",
      "Systems engineers",
      "IT auditors and risk managers",
    ],
  },
  {
    title: "Requirements for the certification",
    items: [
      "At least 5 years of cumulative, paid, full time work experience in two or more of the eight domains",
      "A 1 year waiver with a four year college degree or an approved credential from the ISC2 list",
      "Pass the exam without the experience and you can become an Associate of ISC2, with 6 years to earn it",
    ],
  },
  {
    title: "How it helps you",
    items: [
      "A globally recognised credential respected by employers across industries",
      "Opportunities in risk management, cybersecurity architecture and information assurance",
      "A broad skill set for managing enterprise level cybersecurity",
      "Ongoing growth through continuing education",
    ],
  },
];

const CFPS_DETAILS: CourseDetailsContent = [
  {
    title: "What you will learn",
    intro: "Preparation for the CFPS examination, covering:",
    items: [
      "Built environment and fire safety fundamentals: construction, occupancy, fire protection features, codes and standards",
      "Fire chemistry and dynamics: combustion, fire growth, heat release, flame spread and smoke",
      "Fire loss investigation and analysis",
      "Human behaviour and egress design",
      "Fire hazards, systems and protection: prevention, building systems, hazardous processes, materials and storage",
      "Fire service, risk and facility management: risk assessments, property inspections, emergency preparedness, water supply and access",
      "Occupancy classification and life safety, including high rise and special occupancies",
      "Fire service operations and community risk planning",
    ],
  },
  {
    title: "Who it is for",
    items: [
      "Project engineers and managers",
      "Risk engineers and managers",
      "Loss control and prevention specialists",
      "Fire officers, marshals and inspectors",
      "Fire and safety engineers and managers",
      "Safety consultants and designers",
      "Code enforcers and facility managers",
    ],
  },
  {
    title: "Requirements for the certification",
    intro: "To take the CFPS exam you need to show one of these on your application:",
    items: [
      "A bachelor's degree in engineering, technology or a related discipline plus 2 years of verifiable fire loss reduction work experience",
      "Or an associate's degree in a related discipline plus 4 years of that experience",
      "Or a high school diploma plus 6 years of that experience",
    ],
  },
];

const TTT_DETAILS: CourseDetailsContent = [
  {
    title: "What you will learn",
    intro: "A 16 hour course, taught in English.",
    items: [
      "Adult learning principles: design and deliver training using proven theories",
      "Create engaging training materials for different learning styles",
      "Presentation and public speaking skills for trainers",
      "Interactive techniques that boost engagement and retention",
      "Assess training impact, gather feedback and improve future sessions",
    ],
  },
  {
    title: "Course topics",
    items: [
      "Designing effective programmes: learning objectives, session structure, presentations, handouts and activities",
      "Effective delivery: engaging participants, group dynamics, questions and facilitation",
      "Interactive training: group activities, role play and simulations",
      "Assessment and evaluation: quizzes, practical exercises, measuring outcomes and feedback",
      "Using technology: training tools, e-learning, virtual and hybrid training",
      "Practical application: hands on sessions, peer feedback and your own mini training session",
      "Final assessment and certification",
    ],
  },
  {
    title: "Who it is for",
    items: [
      "Current trainers who want to refine their skills",
      "Team leaders and managers who train their teams",
      "HR and learning and development professionals",
      "New and aspiring trainers",
    ],
  },
  {
    title: "How it helps you and your company",
    items: [
      "Confidence and skills to run high impact training",
      "Hands on practice in planning, designing and delivering sessions",
      "Consistent training methods across departments",
      "Less reliance on external trainers",
    ],
  },
];

const COMMUNICATION_DETAILS: CourseDetailsContent = [
  {
    title: "Course modules",
    intro: "A 16 hour, two day course taught in English.",
    items: [
      "Understanding communication",
      "Verbal communication and active listening",
      "Nonverbal communication and body language",
      "Written communication: emails, reports, tone and clarity",
      "Interpersonal communication, empathy and trust",
      "Team communication and productive meetings",
      "Presentation skills and public speaking",
      "Cross cultural communication",
      "Digital communication: Teams, Zoom, Slack and professional networking",
      "Feedback and personal action planning",
    ],
  },
  {
    title: "Who it is for",
    items: [
      "Managers and leaders",
      "Sales and customer support professionals",
      "HR and people managers",
      "Project leads and coordinators",
      "Professionals at any level",
    ],
  },
  {
    title: "How it helps you and your company",
    items: [
      "Practical skills you can apply immediately",
      "More confidence in speaking, writing and listening",
      "Better handling of difficult conversations and feedback",
      "Stronger collaboration and fewer misunderstandings",
    ],
  },
];

const MANAGEMENT_DETAILS: CourseDetailsContent = [
  {
    title: "What you will learn",
    intro: "A multi module programme, typically delivered over 8 to 12 weeks with practice at work between sessions.",
    items: [
      "The role of the manager in workforce performance",
      "Leading yourself and adapting your leadership style",
      "Setting expectations, goals and accountability",
      "Communication, feedback and difficult conversations",
      "Coaching for capability and performance",
      "Delegation, decision making and prioritisation",
      "Leading change and sustaining team performance",
      "Workplace application and action planning",
    ],
  },
  {
    title: "Who it is for",
    items: [
      "New and recently appointed managers",
      "Experienced managers who need a consistent foundation",
      "Technical specialists moving into people leadership",
      "Team leaders and supervisors",
      "Managers leading change or wider responsibilities",
    ],
  },
  {
    title: "Delivery options",
    items: [
      "In person facilitated learning",
      "Virtual instructor led learning",
      "Blended learning journey",
      "Optional manager briefings and coaching",
    ],
  },
];

// Taken from the IFMA CFM page on solomonpeoplesolutions.com (read 18 Dec 2026).
const CFM_DETAILS: CourseDetailsContent = [
  {
    title: "What you will learn",
    intro: "Training aligned with the facility management standards of IFMA, covering:",
    items: [
      "Workplace environment: managing effective workplaces, productivity and employee well-being",
      "Occupant services: delivering effective services and improving service quality and satisfaction",
      "Health, safety and security: occupant health and safety, emergency preparedness and workplace security",
      "Buildings, building systems, infrastructure and grounds, including energy, water and waste management",
      "Risk management, quality management and performance management",
      "Strategic planning, leadership and change management",
      "Operational and capital budgeting, procurement, contracting and financial reporting",
      "Real estate strategies, space management and major projects, from planning to delivery",
    ],
  },
  {
    title: "Who it is for",
    items: [
      "Facility managers and supervisors",
      "Facility coordinators",
      "Project facility managers and engineers",
      "Electrical, HVAC and MEP engineers",
      "Real estate and project finance professionals",
      "Safety professionals",
      "Anyone directly or indirectly involved in facility management",
    ],
  },
  {
    title: "Requirements for the certification",
    intro: "To take the CFM exam you need one of these:",
    items: [
      "A bachelor's or master's degree in facility management plus 3 years of facility management work experience",
      "Or 5 years of facility management work experience without a facility management degree",
      "Internships do not count toward the work experience",
    ],
  },
  {
    title: "Exam information",
    items: [
      "180 multiple choice questions in 240 minutes, in English",
      "Exam fee: USD 550 for IFMA members, USD 815 for non members",
    ],
  },
];

const CTFM_DETAILS: CourseDetailsContent = [
  {
    title: "What you will learn",
    intro: "A CPD UK approved programme designed by SPS, covering:",
    items: [
      "Learning and development strategy, linked to business goals",
      "Training needs analysis: finding skill and performance gaps",
      "Training programme design, adult learning and blended learning",
      "Managing delivery: trainers, vendors, logistics, classroom and virtual",
      "Competency frameworks and competency based learning",
      "Measuring training impact and ROI",
      "Training budgets and cost control",
      "Learning technology: LMS, e learning, microlearning and AI in learning",
    ],
  },
  {
    title: "Who it is for",
    items: [
      "Training managers and L&D managers",
      "HR managers, HR business partners and HR executives",
      "Training coordinators and training officers",
      "Talent and organisational development specialists",
      "Corporate trainers and learning consultants",
      "Professionals moving into an L&D role",
    ],
  },
  {
    title: "For companies and individuals",
    items: [
      "Companies: nominate your training, L&D or HR staff to build a stronger training function",
      "Individuals: enrol yourself to move from coordinating training to leading it",
      "Certificate: CPD UK approved",
    ],
  },
];

export const COURSES: readonly Course[] = [
  {
    key: "pmp",
    name: "PMP Certification",
    headline: "PMP certification training in Dubai",
    intro: "Prepare for the PMI Project Management Professional exam with structured, PMBOK based training led by experienced trainers.",
    points: ["PMBOK based exam preparation", "Covers the 180 question, 240 minute PMP exam", "Online or classroom sessions in Dubai"],
    badge: "Exam prep for PMI's PMP",
    nextBatch: "Next batch: 9 January to 6 February 2027, 5 Saturdays, online",
    brochure: "/corporate-training-lp/brochures/SPS-PMP-Brochure.pdf",
    details: PMP_DETAILS,
  },
  {
    key: "cisa",
    name: "CISA Certification",
    headline: "CISA certification training in Dubai",
    intro: "Prepare for ISACA's Certified Information Systems Auditor exam with focused training for audit, control and assurance professionals.",
    points: ["Exam focused preparation for ISACA's CISA", "Built for IT audit and assurance roles", "Online or classroom sessions in Dubai"],
    badge: "Exam prep for ISACA's CISA",
    details: CISA_DETAILS,
  },
  {
    key: "cism",
    name: "CISM Certification",
    headline: "CISM certification training in Dubai",
    intro: "Prepare for ISACA's Certified Information Security Manager exam with training for security managers and leads.",
    points: ["Exam focused preparation for ISACA's CISM", "Built for information security managers", "Online or classroom sessions in Dubai"],
    badge: "Exam prep for ISACA's CISM",
    details: CISM_DETAILS,
  },
  {
    key: "cissp",
    name: "CISSP Certification",
    headline: "CISSP certification training in Dubai",
    intro: "Prepare for the ISC2 Certified Information Systems Security Professional exam with structured training across all CISSP domains.",
    points: ["Exam focused preparation for ISC2's CISSP", "Built for experienced security professionals", "Online or classroom sessions in Dubai"],
    badge: "Exam prep for ISC2's CISSP",
    details: CISSP_DETAILS,
  },
  {
    key: "ttt",
    name: "Train the Trainer",
    headline: "CPD accredited Train the Trainer course in Dubai",
    intro: "Learn to design and deliver training that people remember. Also available: Certified Training Function Manager, a CPD course designed by SPS.",
    points: ["CPD UK accredited certificate", "Design and deliver engaging sessions", "Present with confidence and handle difficult participants"],
    badge: "CPD UK accredited",
    details: TTT_DETAILS,
  },
  {
    key: "cfps",
    name: "CFPS (NFPA)",
    headline: "NFPA CFPS certification training in Dubai",
    intro: "Prepare for the NFPA Certified Fire Protection Specialist exam. Also available: NFPA Certified Fire Inspector 1 (CFI-1).",
    points: ["Exam preparation for NFPA's CFPS", "For fire protection and safety professionals", "Online or classroom sessions in Dubai"],
    badge: "Exam prep for NFPA's CFPS",
    details: CFPS_DETAILS,
  },
  {
    key: "cfm",
    name: "CFM Certification (IFMA)",
    headline: "IFMA CFM certification training in Dubai",
    intro: "Prepare for IFMA's Certified Facility Manager exam with training for facility managers, FM engineers and operations professionals.",
    points: ["Exam preparation for IFMA's CFM", "For facility management professionals", "Covers the 180 question, 240 minute CFM exam"],
    badge: "Exam prep for IFMA's CFM",
    eligibility: "Who can take the CFM exam: a facility management degree plus 3 years of FM work, or 5 years of FM work without the degree.",
    nextBatch: "Next batch: 10 January to 7 February 2027, 5 Sundays, online",
    brochure: "/corporate-training-lp/brochures/SPS-CFM-Brochure.pdf",
    details: CFM_DETAILS,
  },
  {
    key: "ctfm",
    name: "CTFM (Certified Training Function Manager)",
    headline: "Certified Training Function Manager (CTFM) course in Dubai",
    intro: "Run your company's training like a business function. A CPD UK approved course for training managers, L&D and HR professionals.",
    points: ["CPD UK approved certificate", "Training needs analysis, budgets and ROI", "For companies nominating staff and for individuals"],
    badge: "CPD UK approved",
    eligibility: "Companies nominate their training and HR teams. Individuals can enrol directly.",
    nextBatch: "Next batch: 23 January to 13 February 2027, 4 Saturdays, online",
    brochure: "/corporate-training-lp/brochures/SPS-CTFM-Brochure.pdf",
    details: CTFM_DETAILS,
  },
  {
    key: "communication",
    name: "Communication Skills",
    headline: "Communication skills course in Dubai",
    intro: "Improve how you speak, write and present at work, in a practical 16 hour course.",
    points: ["Verbal, non verbal and written communication", "Presentation and meeting skills", "Practical, interactive sessions"],
    details: COMMUNICATION_DETAILS,
  },
  {
    key: "management",
    name: "Management Development",
    headline: "Management development course in Dubai",
    intro: "Build the skills to lead a team, delegate and communicate clearly as a manager. Ideal for new and growing managers.",
    points: ["Lead and motivate a team", "Delegate, give feedback and coach", "Make decisions and manage priorities"],
    details: MANAGEMENT_DETAILS,
  },
];

export const COURSE_OPTIONS = [...COURSES.map((c) => c.name), "Certified Training Function Manager", "Other / not sure yet"];
export const DEFAULT_COURSE_HEADLINE = "Professional certification courses in Dubai";

export function courseFor(key: string | null | undefined): Course | undefined {
  return key ? COURSES.find((c) => c.key === key.toLowerCase()) : undefined;
}

