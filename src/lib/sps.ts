// Shared config and pure helpers for the Solomon People Solutions ads landing page.

// Tracking. Leave empty until the real IDs exist; nothing loads while empty.
export const GTM_ID = ""; // e.g. "GTM-ABC1234"
export const GOOGLE_ADS_ID = "AW-925863685";
export const GA4_ID = "G-R62XT61J3J"; // same GA4 property as the main website
export const LIVE_HOST = "www.solomonpeoplesolutions.com"; // GA4 counts visits on this address only
export const GOOGLE_ADS_LEAD_LABEL = "8SiyCMiNoLYdEIWevrkD"; // SPS NEW CT LP - FORM SUBMIT (primary)
export const GOOGLE_ADS_WHATSAPP_LABEL = "qlVkCMuNoLYdEIWevrkD"; // SPS NEW CT LP - WHATSAPP CLICK (secondary)
export const GOOGLE_ADS_PHONE_LABEL = "R-RcCM6NoLYdEIWevrkD"; // SPS NEW CT LP - PHONE CLICK (secondary)
// Courses page (/corporate-training-lp/courses) has its own conversion actions.
export const CERT_LEAD_LABEL = "v5FjCIiEnr8dEIWevrkD"; // SPS CERT LP - FORM SUBMIT
export const CERT_WHATSAPP_LABEL = "B26pCIuEnr8dEIWevrkD"; // SPS CERT LP - WHATSAPP CLICK
export const CERT_PHONE_LABEL = "SCv1CI6Enr8dEIWevrkD"; // SPS CERT LP - PHONE CLICK
export const CERT_BROCHURE_LABEL = "Mk-xCM-tuMYdEIWevrkD"; // SPS CERT LP - BROCHURE REQUEST (primary)

export const GOOGLE_ADS_CALLBACK_LABEL = "dLKFCPmN3NMdEIWevrkD"; // SPS NEW CT LP - CALLBACK REQUEST (primary)
export const CATALOGUE_LABEL = "ZaBvCMrf2tMdEIWevrkD"; // SPS NEW CT LP - CATALOGUE REQUEST (primary)
export const CATALOGUE_ENQUIRY = "Course catalogue download";
export const CERT_CALLBACK_LABEL = "wl26COqN3NMdEIWevrkD"; // SPS CERT LP - CALLBACK REQUEST (primary)

/** Conversion labels for the page the visitor is on. */
export function pageLabels() {
  const courses = typeof window !== "undefined" && window.location.pathname.includes("/courses");
  return courses
    ? { lead: CERT_LEAD_LABEL, whatsapp: CERT_WHATSAPP_LABEL, phone: CERT_PHONE_LABEL, callback: CERT_CALLBACK_LABEL }
    : { lead: GOOGLE_ADS_LEAD_LABEL, whatsapp: GOOGLE_ADS_WHATSAPP_LABEL, phone: GOOGLE_ADS_PHONE_LABEL, callback: GOOGLE_ADS_CALLBACK_LABEL };
}

/** The one Google Ads conversion a submitted request counts as: callback, brochure, catalogue or form. */
export function submitLabel(stored: Record<string, unknown>): string {
  if (stored["lead_quality"] === "callback") return pageLabels().callback;
  if (stored["request_type"] === "brochure") return CERT_BROCHURE_LABEL;
  if (stored["enquiry_type"] === CATALOGUE_ENQUIRY) return CATALOGUE_LABEL;
  return pageLabels().lead;
}
export const CLARITY_ID = "zh0l06j1pj"; // Microsoft Clarity project "sps"

// Leads are emailed to LEAD_EMAIL through FormSubmit (formsubmit.co), with a copy to LEAD_CC.
// The first submission to a new LEAD_EMAIL sends an activation email to that inbox; click it once.
// Until it is activated, leads fall back to LEAD_CC (already active) so no enquiry is lost.
export const LEAD_EMAIL = "info@solomonpeoplesolutions.com";
export const LEAD_CC = "mercyget4@gmail.com";
export const LEAD_CC_TEAM = "ayush@solomonpeoplesolutions.com"; // also copied on every lead (corporate and courses)
export const ZOHO_BOOKINGS_URL = "https://PLACEHOLDER-zoho-bookings-link"; // PLACEHOLDER
export const WHATSAPP_NUMBER = "971552815948";
export const WHATSAPP_URL = `https://wa.me/${WHATSAPP_NUMBER}`;
export const PHONE_DISPLAY = "+971 55 281 5948";
export const PHONE_TEL = "tel:+971552815948";
export const ADDRESS =
  "Office #51, 9th & 10th Floor, Crystal Tower, Millennium Central Downtown, Al Asayel St, Marasi Drive, Downtown Dubai, UAE";

export const TOPICS = [
  "Leadership and Management",
  "Sales and Customer Service",
  "Communication and Soft Skills",
  "HR Training",
] as const;
export const TOPIC_OPTIONS = [...TOPICS, "Not sure yet"];
export const COMPANY_SIZES = ["1 to 50", "51 to 200", "201 to 500", "501 to 1,000", "1,000+"];

export const HEADLINES: Record<string, string> = {
  leadership: "When leadership slips, results follow. Training built for your managers in Dubai",
  sales: "Sales and customer service training that lifts team performance",
  employee: "Employee and staff training that builds skills your team uses at work",
  communication: "Communication and soft skills training for your employees in Dubai",
  "hr-training": "HR training for HR teams and people managers in Dubai",
};
export const DEFAULT_HEADLINE = "Corporate training programmes built around your team";
export const URL_TOPIC_TO_FORM: Record<string, string> = {
  leadership: TOPICS[0],
  sales: TOPICS[1],
  communication: TOPICS[2],
  "hr-training": TOPICS[3],
};

export function headlineFor(topic: string | null | undefined) {
  return (topic && HEADLINES[topic.toLowerCase()]) || DEFAULT_HEADLINE;
}

/** Real-looking name: at least 2 letters, and not one letter repeated ("Hh", "aaaa"). */
export function nameError(name: string): string {
  const letters = name.toLowerCase().replace(/[^\p{L}]/gu, "");
  if (letters.length < 2) return "Please enter your full name";
  if (new Set(letters).size < 2) return "Please enter your real name";
  return "";
}

// Common misspellings of real email endings, e.g. gmail.vom or yahoo.con.
const BAD_TLDS = ["vom", "con", "cpm", "xom", "cim", "comm", "nett", "ner"];
const BAD_DOMAINS = ["gmial.com", "gmai.com", "gamil.com", "gnail.com", "gmail.co", "hotmial.com", "hotmal.com", "yaho.com", "outlok.com"];

export function emailError(email: string): string {
  const e = email.trim().toLowerCase();
  if (!/^[^\s@]+@[^\s@]+\.[a-z]{2,}$/.test(e)) return "Please enter a valid email";
  const [user = "", domain = ""] = e.split("@");
  const tld = domain.split(".").pop() ?? "";
  if (BAD_TLDS.includes(tld) || BAD_DOMAINS.includes(domain)) return "Please check your email address";
  if (new Set(user.replace(/[^a-z0-9]/g, "")).size < 2) return "Please check your email address";
  return "";
}

/** UAE numbers in any usual form, or another country's number written with its country code. */
export function isValidPhone(phone: string) {
  const d = phone.replace(/[\s\-().]/g, "");
  if (/^(\+971|00971|0)?(5\d{8}|[2-9]\d{7})$/.test(d)) return true;
  const intl = d.match(/^(?:\+|00)([1-9]\d{7,14})$/)?.[1];
  // A wrong +971 number stays wrong, and one repeated digit is junk.
  return !!intl && !intl.startsWith("971") && !/^(\d)\1+$/.test(intl.slice(2));
}

export const PHONE_ERROR = "Please enter a valid number with country code, e.g. +971 50 123 4567";

/** Qualified = company with 51 or more staff. */
export function leadQuality(size: string): "qualified" | "standard" {
  return COMPANY_SIZES.indexOf(size) >= 1 ? "qualified" : "standard";
}

// ---- Tracking (browser only) ----
export const TRACK_KEYS = ["gclid", "gbraid", "wbraid", "utm_source", "utm_medium", "utm_campaign", "utm_term", "topic", "course"] as const;
const COOKIE = "sps_attr";

export function readAttribution(): Record<string, string> {
  if (typeof document === "undefined") return {};
  const m = document.cookie.match(new RegExp(`(?:^|; )${COOKIE}=([^;]*)`));
  try {
    return m ? JSON.parse(decodeURIComponent(m[1] ?? "")) : {};
  } catch {
    return {};
  }
}

export function captureAttribution() {
  const params = new URLSearchParams(window.location.search);
  const current = readAttribution();
  let changed = false;
  for (const k of TRACK_KEYS) {
    const v = params.get(k);
    if (v) {
      current[k] = v;
      changed = true;
    }
  }
  // Remember where the first visit came from (e.g. google.com, or empty for a direct visit).
  if (!("referrer" in current)) {
    current["referrer"] = document.referrer ? new URL(document.referrer).hostname : "direct";
    changed = true;
  }
  if (changed) {
    document.cookie = `${COOKIE}=${encodeURIComponent(JSON.stringify(current))}; max-age=${60 * 60 * 24 * 90}; path=/; SameSite=Lax`;
  }
  return current;
}

/** Plain-language source for the lead email. */
export function adSource(attr: Record<string, string>): string {
  if (attr["gclid"] || attr["gbraid"] || attr["wbraid"]) return "Google Ads click";
  if (attr["utm_source"]) return `Tagged link: ${attr["utm_source"]}`;
  return `Not from an ad (came from: ${attr["referrer"] || "unknown"})`;
}

declare global {
  interface Window {
    dataLayer?: Record<string, unknown>[];
  }
}
async function postLead(to: string, cc: string, lead: Record<string, string>) {
  const res = await fetch(`https://formsubmit.co/ajax/${to}`, {
    method: "POST",
    headers: { "Content-Type": "application/json", Accept: "application/json" },
    // keepalive lets the request finish even if the visitor closes the tab.
    keepalive: true,
    body: JSON.stringify({
      _subject: lead["callback"] ? `Callback request (1 minute): ${lead["training_topic"] ?? lead["course"] ?? ""} (${lead["full_name"] ?? ""}, ${lead["phone"] ?? ""})` : lead["request_type"] ? `Brochure request: ${lead["course"] ?? ""} (${lead["full_name"] ?? ""})` : lead["course"] ? `New course enquiry: ${lead["course"]} (${lead["full_name"] ?? ""})` : lead["enquiry_type"] ? `New ${lead["enquiry_type"]} lead: ${lead["company"] ?? ""} (${lead["lead_quality"] ?? ""})` : `New training lead: ${lead["company"] ?? ""} (${lead["lead_quality"] ?? ""})`,
      _template: "table",
      _captcha: "false",
      ...(cc ? { _cc: cc } : {}),
      ...lead,
    }),
  });
  const json = (await res.json().catch(() => ({}))) as { success?: string | boolean; message?: string };
  if (!res.ok || String(json.success) !== "true") throw new Error(json.message || `status ${res.status}`);
}

export async function sendLeadEmail(lead: Record<string, string>) {
  try {
    await postLead(LEAD_EMAIL, `${LEAD_CC},${LEAD_CC_TEAM}`, lead);
  } catch {
    // Main inbox not activated yet or temporarily failing: send to the backup inbox instead.
    await postLead(LEAD_CC, `${LEAD_EMAIL},${LEAD_CC_TEAM}`, lead);
  }
}

/**
 * Saves the Corporate enquiry as a lead in Zoho CRM (Web-to-Lead form "Corporate Enquiry").
 * Sent alongside the enquiry email; a failure here does not stop the email or the thank-you page.
 * The keys below are the public identifiers of the Zoho form, as in its embed code.
 */
/** The Google Ads keyword from the ad link (utm_term), if the ad passed one. */
function searchKeyword(): string {
  return readAttribution()["utm_term"] ?? "";
}

const ZOHO_LEAD_URL = "https://crm.zoho.com/crm/WebToLeadForm";
const ZOHO_FORM_KEYS = {
  xnQsjsdp: "aeb3ad99e83266b1f2dff09d0df77a98de2d930c1038f6d295539ebf08e75ef4",
  xmIwtLD: "e5f67b7ac8f2f5c1c8e17f5531b0ead5526dab96d60201b5a5354ef95b00e2ab8162c65ca8b8ac1bdb7e688307a00034",
  actionType: "TGVhZHM=",
};

/** The Channel choice in Zoho. Each text must match the choice in Zoho exactly. */
export function zohoChannel(lead: Record<string, string>, brochure = false): string {
  if (lead["callback"]) return "Call Back Request";
  if (brochure) return "Brochure Request";
  if (lead["enquiry_type"] === CATALOGUE_ENQUIRY) return "Catalogue Request";
  return "Form";
}

/** The Campaign choice in Zoho for company leads. The HR page (form and callback) sends "HR Consulting". */
export function zohoCampaign(lead: Record<string, string>): string {
  return (lead["enquiry_type"] ?? "").endsWith("HR Consulting") ? "HR Consulting" : "Corporate Training";
}

export async function sendLeadToZoho(lead: Record<string, string>) {
  const body = new URLSearchParams({
    ...ZOHO_FORM_KEYS,
    returnURL: "https://www.solomonpeoplesolutions.com/corporate-training-lp/thankyou",
    "Last Name": lead["full_name"] ?? "",
    Email: lead["work_email"] ?? "",
    Phone: lead["phone"] ?? "",
    Company: lead["company"] ?? "",
    // Company Size pick list: its options match COMPANY_SIZES exactly ("1 to 50", ..., "1,000+").
    LEADCF27: lead["company_size"] ?? "",
    // Training Topic (text field).
    LEADCF28: lead["training_topic"] ?? "",
    "Lead Source": "Google Ads",
    "Lead Status": "Not Contacted",
    LEADCF22: "New", // Lead Stage
    LEADCF26: zohoChannel(lead), // Channel pick list
    LEADCF31: zohoCampaign(lead), // Campaign pick list: Corporate Training / HR Consulting / PMP / Certifications
    LEADCF30: searchKeyword(), // Search Keyword (text field)
  });
  // no-cors: the browser cannot read Zoho's reply, but the lead is still received.
  await fetch(ZOHO_LEAD_URL, { method: "POST", mode: "no-cors", body });
}

/**
 * Saves a course enquiry (PMP and certifications pages) as a lead in Zoho CRM ("Course Enquiry" form).
 * Brochure requests are tagged with Channel = "brochure" so they can be told apart from enquiries.
 */
const ZOHO_COURSE_KEYS = {
  xnQsjsdp: "6777d71e45c1fe3231e6f3c8e34da03c37f9ecceaab499aaafbd218eed8277f5",
  xmIwtLD: "c99bdd2dead5c2126f85379f566028520655413decaa59fd17e1c59ed9618806bce1fcd0364e4dae102fa081c8e1d7bc",
  actionType: "TGVhZHM=",
};

export async function sendCourseLeadToZoho(lead: Record<string, string>, brochure: boolean) {
  const body = new URLSearchParams({
    ...ZOHO_COURSE_KEYS,
    returnURL: "https://www.solomonpeoplesolutions.com/corporate-training-lp/courses-thankyou",
    "Last Name": lead["full_name"] ?? "",
    Email: lead["email"] ?? "",
    Phone: lead["phone"] ?? "",
    LEADCF29: lead["course"] ?? "", // Course Interest (text field)
    "Lead Source": "Google Ads",
    "Lead Status": "Not Contacted",
    LEADCF22: "New", // Lead Stage
    LEADCF26: zohoChannel(lead, brochure), // Channel pick list
    LEADCF31: (lead["course"] ?? "").startsWith("PMP") ? "PMP" : "Certifications", // Campaign pick list
    LEADCF30: searchKeyword(), // Search Keyword (text field)
  });
  await fetch(ZOHO_LEAD_URL, { method: "POST", mode: "no-cors", body });
}

/**
 * Resolves as soon as the lead reached one place: the enquiry email or Zoho.
 * Rejects only when both failed, so an outage of the email service does not
 * show an error to the visitor or lose the conversion (FormSubmit was down on 29 December 2026).
 */
export function leadDelivered(email: Promise<unknown>, zoho: Promise<unknown>): Promise<void> {
  return new Promise((resolve, reject) => {
    let failed = 0;
    const fail = (e: unknown) => {
      failed += 1;
      if (failed === 2) reject(e);
    };
    email.then(() => resolve(), fail);
    zoho.then(() => resolve(), fail);
  });
}

// One person, one lead in Google Ads. The browser remembers for 30 days (times only, no personal
// details) whether this visitor already sent a request or used WhatsApp or the phone.
export const COUNTED_KEY = "sps_counted";
export const COUNTED_MS = 30 * 24 * 60 * 60 * 1000;
/** request = form, brochure, catalogue or callback; contact = WhatsApp or phone click. */
export type LeadKind = "request" | "contact";

/**
 * Whether this action still counts as a lead, and remembers it if so:
 * - a request counts even after a WhatsApp or phone click, but only once;
 * - a WhatsApp or phone click counts only when nothing was counted before.
 * When the browser blocks storage, the lead is counted. The early script in server.ts
 * follows the same rule for clicks made before the app is running.
 */
export function countLead(kind: LeadKind, now = Date.now()): boolean {
  try {
    const seen = (JSON.parse(localStorage.getItem(COUNTED_KEY) || "{}") || {}) as Partial<Record<LeadKind, number>>;
    const recent = (k: LeadKind) => now - (Number(seen[k]) || 0) < COUNTED_MS;
    if (recent("request") || (kind === "contact" && recent("contact"))) return false;
    localStorage.setItem(COUNTED_KEY, JSON.stringify({ ...seen, [kind]: now }));
  } catch {
    // Storage blocked or unreadable: better to count twice than to miss a lead.
  }
  return true;
}

/** Sends a Google Ads conversion for the given label, if the tag is loaded and the person was not counted yet. */
export function adsConversion(label: string, kind: LeadKind) {
  if (typeof window === "undefined" || !GOOGLE_ADS_ID || !label) return;
  const w = window as unknown as { gtag?: (...a: unknown[]) => void };
  if (!w.gtag || !countLead(kind)) return;
  w.gtag("event", "conversion", { send_to: `${GOOGLE_ADS_ID}/${label}` });
}

export function pushEvent(data: Record<string, unknown>) {
  if (typeof window === "undefined") return;
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push(data);
}

export const noindexMeta = [
  { name: "robots", content: "noindex, nofollow" },
  { property: "og:type", content: "website" },
  { name: "twitter:card", content: "summary" },
];

/**
 * Enhanced conversions: give the Google tag the lead's email and phone before the
 * conversion fires. The tag hashes them (SHA-256) in the browser; Google never gets
 * them in plain text. Helps match conversions that cookies miss (e.g. iPhones).
 */
export function setEnhancedUserData(email: unknown, phone: unknown) {
  if (typeof window === "undefined") return;
  const w = window as unknown as { gtag?: (...a: unknown[]) => void };
  const data: Record<string, string> = {};
  if (typeof email === "string" && email) data["email"] = email.trim().toLowerCase();
  if (typeof phone === "string") {
    const d = phone.replace(/[^\d+]/g, "").replace(/^00/, "+");
    const e164 = d.startsWith("+") ? d : d.startsWith("0") ? "+971" + d.slice(1) : "+971" + d;
    if (e164.length >= 11) data["phone_number"] = e164;
  }
  if (Object.keys(data).length) w.gtag?.("set", "user_data", data);
}

/** WhatsApp link with a pre-filled first message. */
export function whatsappHref(text: string) {
  return `${WHATSAPP_URL}?text=${encodeURIComponent(text)}`;
}
export const WHATSAPP_TEXT_CORPORATE = "Hi, I'd like a training proposal for my team.";
export const WHATSAPP_TEXT_CONSULTING = "Hi, I'd like to discuss HR consulting support for my company.";
export const WHATSAPP_TEXT_TALENT = "Hi, I'd like to discuss a hiring requirement with your talent search team.";
export function whatsappTextForWorkshop(w?: { name: string; dates: string }) {
  return w ? `Hi, I would like to register for the ${w.name} workshop on ${w.dates}.` : "Hi, I would like to register for one of your workshops.";
}
export function whatsappTextForCourse(courseName?: string, dates?: string) {
  if (courseName && dates) return `Hi, I would like to join the ${courseName} course from ${dates}.`;
  return courseName ? `Hi, I'd like the ${courseName} course details.` : "Hi, I'd like details about your courses.";
}

/** Sends a named event to Microsoft Clarity (shows under Filters > Custom events). */
export function clarityEvent(name: string) {
  if (typeof window === "undefined") return;
  const w = window as unknown as { clarity?: (...a: unknown[]) => void };
  w.clarity?.("event", name);
}
