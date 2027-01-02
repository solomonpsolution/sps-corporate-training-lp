import { tc } from "@/lib/titleCase";
import { useEffect, useState } from "react";
import { useNavigate } from "@tanstack/react-router";
import {
  COMPANY_SIZES,
  TOPIC_OPTIONS,
  adSource,
  clarityEvent,
  emailError,
  nameError,
  isValidPhone,
  PHONE_DISPLAY, PHONE_ERROR,
  leadQuality,
  pushEvent,
  readAttribution,
  leadDelivered, sendLeadEmail,
  sendLeadToZoho,
} from "@/lib/sps";

const empty = {
  full_name: "",
  work_email: "",
  phone: "+971 ",
  company: "",
  company_size: "",
  training_topic: "",
};
type Values = typeof empty;

const SEND_WAIT_MS = 4000;

const inputCls =
  "w-full rounded-lg border border-input bg-card px-3 py-2.5 text-[15px] text-foreground outline-none focus:border-primary focus:ring-2 focus:ring-primary/20";

/** enquiryType goes into the lead email subject, e.g. "HR Consulting". */
export type LeadFormText = {
  title?: string;
  topicLabel?: string;
  topicOptions?: string[];
  submitLabel?: string;
  enquiryType?: string;
  /** Show a "Company or Individual" switch (public workshops). Individuals skip the company fields. */
  audienceChoice?: boolean;
  /** Same switch as the course form: Individual first and chosen, and a company is asked only for its name. */
  individualFirst?: boolean;
  /** A file the visitor downloads on the thank-you page, e.g. the course catalogue. */
  downloadUrl?: string;
};
type Audience = "Company" | "Individual";

export function LeadForm({
  topic,
  id = "proposal-form",
  compact = false,
  text = {},
}: {
  topic: string;
  id?: string;
  compact?: boolean;
  text?: LeadFormText;
}) {
  const [v, setV] = useState<Values>(empty);
  const [errors, setErrors] = useState<Partial<Record<keyof Values, string>>>({});
  const [submitError, setSubmitError] = useState("");
  const [loading, setLoading] = useState(false);
  const [audience, setAudience] = useState<Audience>(text.individualFirst ? "Individual" : "Company");
  const individual = text.audienceChoice === true && audience === "Individual";
  // A file download (the course catalogue) does not ask for a training topic.
  const askTopic = !text.downloadUrl;
  const navigate = useNavigate();

  useEffect(() => {
    if (topic) setV((p) => ({ ...p, training_topic: topic }));
  }, [topic]);

  const set = (k: keyof Values) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setV((p) => ({ ...p, [k]: e.target.value }));
    setErrors((p) => ({ ...p, [k]: undefined }));
    setSubmitError("");
  };

  function validate() {
    const e: typeof errors = {};
    const req: (keyof Values)[] = ["full_name", "work_email", "phone"];
    if (!individual) req.push("company"); // company size is optional
    if (askTopic) req.push("training_topic");
    for (const k of req) if (!v[k].trim() || v[k].trim() === "+971") e[k] = "Required";
    if (!e.full_name && nameError(v.full_name)) e.full_name = nameError(v.full_name);
    if (!e.work_email && emailError(v.work_email)) e.work_email = emailError(v.work_email);
    if (!e.phone && !isValidPhone(v.phone)) e.phone = PHONE_ERROR;
    setErrors(e);
    const bad = Object.keys(e);
    if (bad.length) {
      setSubmitError(bad.length === 1 ? "Please fix the highlighted field above." : "Please fix the highlighted fields above.");
      for (const k of bad) clarityEvent(`form_error_${k}`);
    }
    return bad.length === 0;
  }

  async function onSubmit(ev: React.FormEvent) {
    ev.preventDefault();
    setSubmitError("");
    clarityEvent("form_submit_click");
    if (!validate()) return;
    setLoading(true);
    const quality = individual ? "standard" : leadQuality(v.company_size);
    const attr = readAttribution();
    // Keep the topic of the ad when there is one, so the team still sees it.
    const training_topic = v.training_topic || "Not asked (catalogue request)";
    const lead = {
      ...v,
      training_topic,
      ...(individual ? { company: "Individual", company_size: "" } : {}),
      ...(text.audienceChoice ? { enquirer: audience } : {}),
      work_email: v.work_email.trim(),
      lead_quality: quality,
      ...(text.enquiryType ? { enquiry_type: text.enquiryType } : {}),
      ad_source: adSource(attr),
      ...attr,
      page_url: window.location.href,
      submitted_at: new Date().toLocaleString("en-GB", { timeZone: "Asia/Dubai" }),
    };
    const sending = sendLeadEmail(lead);
    // Also save the lead in Zoho. Its failure must not block the enquiry email.
    const saving = sendLeadToZoho(lead);
    // The Google Sheet can be slow to reply. Wait at most SEND_WAIT_MS:
    // a quick failure still shows the error, a slow send carries on in the background
    // (the thank-you page is a client-side route, so the request is not cancelled).
    sending.catch(() => {}); // a failure after we moved on must not surface as an unhandled rejection
    const slow = new Promise<"slow">((r) => setTimeout(() => r("slow"), SEND_WAIT_MS));
    try {
      await Promise.race([leadDelivered(sending, saving), slow]);
      pushEvent({ event: "generate_lead", lead_quality: quality, training_topic, company_size: v.company_size });
      sessionStorage.setItem("sps_lead", JSON.stringify({ training_topic, company_size: v.company_size, lead_quality: quality, email: v.work_email.trim(), phone: v.phone, download_url: text.downloadUrl ?? "", enquiry_type: text.enquiryType ?? "" }));
      navigate({ to: "/thankyou" });
    } catch {
      setSubmitError(`Sorry, we couldn't send your request. Please try again, or call us on ${PHONE_DISPLAY}. Your details are still here.`);
      setLoading(false);
    }
  }

  const field = (k: keyof Values, label: string, el: React.ReactNode, optional = false) => (
    <label className="block">
      <span className="mb-1 block text-sm font-medium text-foreground">
        {label} {optional && <span className="font-normal text-muted-foreground">(optional)</span>}
      </span>
      {el}
      {errors[k] && <span className="mt-1 block text-sm text-destructive">{errors[k]}</span>}
    </label>
  );
  const select = (k: keyof Values, opts: string[]) => (
    <select className={inputCls} value={v[k]} onChange={set(k)} aria-invalid={!!errors[k]}>
      <option value="">Select…</option>
      {opts.map((o) => (
        <option key={o}>{o}</option>
      ))}
    </select>
  );

  return (
    <form id={id} onSubmit={onSubmit} noValidate className="scroll-mt-6 rounded-2xl border border-border bg-card p-6 shadow-xl shadow-foreground/5 md:p-7">
      <h2 className="font-display text-2xl text-foreground">{tc(text.title ?? "Request a training proposal")}</h2>
      {text.audienceChoice && (
        <div role="radiogroup" aria-label="Who is joining?" className="mt-4 grid grid-cols-2 gap-2 rounded-full bg-muted p-1">
          {(text.individualFirst ? (["Individual", "Company"] as const) : (["Company", "Individual"] as const)).map((a) => (
            <button
              key={a}
              type="button"
              role="radio"
              aria-checked={audience === a}
              onClick={() => {
                setAudience(a);
                setErrors(({ company: _c, company_size: _s, ...rest }) => rest);
              }}
              className={`rounded-full px-4 py-2 text-sm font-semibold transition ${audience === a ? "bg-primary text-primary-foreground shadow" : "text-foreground hover:bg-background"}`}
            >
              {tc(a)}
            </button>
          ))}
        </div>
      )}
      <div className={compact ? "mt-4 grid grid-cols-2 items-start gap-3" : "mt-5 space-y-4"}>
        {field("full_name", "Full name", <input className={inputCls} value={v.full_name} onChange={set("full_name")} autoComplete="name" />)}
        {field("work_email", "Email", <input type="email" className={inputCls} value={v.work_email} onChange={set("work_email")} autoComplete="email" />)}
        {field("phone", "Mobile or WhatsApp number", <input type="tel" className={inputCls} value={v.phone} onChange={set("phone")} autoComplete="tel" />)}
        {!individual && (
          <div className={compact ? "contents" : text.individualFirst ? "" : "grid gap-4 sm:grid-cols-2"}>
            {field("company", "Company name", <input className={inputCls} value={v.company} onChange={set("company")} autoComplete="organization" />)}
            {!text.individualFirst && field("company_size", "Company size", select("company_size", COMPANY_SIZES), true)}
          </div>
        )}
        {askTopic && field("training_topic", text.topicLabel ?? "Training topic", select("training_topic", text.topicOptions ?? TOPIC_OPTIONS))}
      </div>
      {submitError && <p role="alert" className="mt-4 rounded-lg bg-destructive/10 p-3 text-sm text-destructive">{submitError}</p>}
      <button
        type="submit"
        disabled={loading}
        className="mt-5 w-full rounded-full bg-primary px-6 py-3.5 text-base font-semibold text-primary-foreground transition hover:bg-primary/90 disabled:opacity-60"
      >
        {tc(loading ? "Sending…" : (text.submitLabel ?? "Request my proposal"))}
      </button>
      <p className="mt-3 text-center text-sm text-muted-foreground">We reply within minutes during working hours.</p>
    </form>
  );
}
