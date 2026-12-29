import { tc } from "@/lib/titleCase";
import { useEffect, useState } from "react";
import { useNavigate } from "@tanstack/react-router";
import { COURSE_OPTIONS } from "@/lib/courses";
import { adSource, clarityEvent, emailError, nameError, isValidPhone, PHONE_DISPLAY, PHONE_ERROR, pushEvent, readAttribution, sendCourseLeadToZoho, leadDelivered, sendLeadEmail } from "@/lib/sps";

const empty = { full_name: "", email: "", phone: "+971 ", course: "", company: "" };
type Values = typeof empty;

const SEND_WAIT_MS = 4000;

const inputCls =
  "w-full rounded-lg border border-input bg-card px-3 py-2.5 text-[15px] text-foreground outline-none focus:border-primary focus:ring-2 focus:ring-primary/20";

export function CourseForm({ course, id = "enquiry-form", brochure = false, brochureUrl = "", startAs = "Individual" }: { course: string; id?: string; brochure?: boolean; brochureUrl?: string; startAs?: "Individual" | "Company" }) {
  const [v, setV] = useState<Values>(empty);
  const [errors, setErrors] = useState<Partial<Record<keyof Values, string>>>({});
  const [submitError, setSubmitError] = useState("");
  const [loading, setLoading] = useState(false);
  // Individual or Company, like Learners Point. Company asks for the company name.
  const [audience, setAudience] = useState<"Individual" | "Company">(startAs);
  const navigate = useNavigate();

  useEffect(() => {
    if (course) setV((p) => ({ ...p, course }));
  }, [course]);

  const set = (k: keyof Values) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setV((p) => ({ ...p, [k]: e.target.value }));
    setErrors((p) => ({ ...p, [k]: undefined }));
    setSubmitError("");
  };

  function validate() {
    const e: typeof errors = {};
    for (const k of audience === "Company" ? (["full_name", "email", "phone", "company", "course"] as const) : (["full_name", "email", "phone", "course"] as const)) if (!v[k].trim() || v[k].trim() === "+971") e[k] = "Required";
    if (!e.full_name && nameError(v.full_name)) e.full_name = nameError(v.full_name);
    if (!e.email && emailError(v.email)) e.email = emailError(v.email);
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
    const attr = readAttribution();
    const sending = sendLeadEmail({
      ...v,
      enquirer: audience,
      company: audience === "Company" ? v.company.trim() : "Individual",
      ...(brochure ? { request_type: "Brochure download" } : {}),
      email: v.email.trim(),
      ad_source: adSource(attr),
      ...attr,
      page_url: window.location.href,
      submitted_at: new Date().toLocaleString("en-GB", { timeZone: "Asia/Dubai" }),
    });
    sending.catch(() => {});
    // Also save the enquiry in Zoho. Its failure must not block the enquiry email.
    const saving = sendCourseLeadToZoho({ ...v, email: v.email.trim() }, brochure);
    const slow = new Promise<"slow">((r) => setTimeout(() => r("slow"), SEND_WAIT_MS));
    try {
      await Promise.race([leadDelivered(sending, saving), slow]);
      pushEvent({ event: "generate_lead", course: v.course });
      sessionStorage.setItem("sps_lead", JSON.stringify({ training_topic: v.course, email: v.email.trim(), phone: v.phone, request_type: brochure ? "brochure" : "", download_url: brochure ? brochureUrl : "" }));
      navigate({ to: "/courses-thankyou" });
    } catch {
      setSubmitError(`Sorry, we couldn't send your enquiry. Please try again, or call us on ${PHONE_DISPLAY}. Your details are still here.`);
      setLoading(false);
    }
  }

  const field = (k: keyof Values, label: string, el: React.ReactNode) => (
    <label className="block">
      <span className="mb-1 block text-sm font-medium text-foreground">{label}</span>
      {el}
      {errors[k] && <span className="mt-1 block text-sm text-destructive">{errors[k]}</span>}
    </label>
  );

  return (
    <form id={id} onSubmit={onSubmit} noValidate className="scroll-mt-6 rounded-2xl border border-border bg-card p-6 shadow-xl shadow-foreground/5 md:p-7">
      <h2 className="font-display text-2xl text-foreground">{tc(brochure ? "Download the brochure" : "Enquire about this course")}</h2>
      {brochure && <p className="mt-2 text-sm text-muted-foreground">Leave your details and download the brochure straight away: course outline and exam details.</p>}
      <div role="radiogroup" aria-label="Who is joining?" className="mt-4 grid grid-cols-2 gap-2 rounded-full bg-muted p-1">
        {(["Individual", "Company"] as const).map((a) => (
          <button
            key={a}
            type="button"
            role="radio"
            aria-checked={audience === a}
            onClick={() => {
              setAudience(a);
              setErrors(({ company: _c, ...rest }) => rest);
            }}
            className={`rounded-full px-4 py-2 text-sm font-semibold transition ${audience === a ? "bg-primary text-primary-foreground shadow" : "text-foreground hover:bg-background"}`}
          >
            {tc(a)}
          </button>
        ))}
      </div>
      <div className="mt-5 space-y-4">
        {field("full_name", "Full name", <input className={inputCls} value={v.full_name} onChange={set("full_name")} autoComplete="name" />)}
        {field("email", "Email", <input type="email" className={inputCls} value={v.email} onChange={set("email")} autoComplete="email" />)}
        {field("phone", "Mobile or WhatsApp number", <input type="tel" className={inputCls} value={v.phone} onChange={set("phone")} autoComplete="tel" />)}
        {audience === "Company" && field("company", "Company name", <input className={inputCls} value={v.company} onChange={set("company")} autoComplete="organization" />)}
        {field(
          "course",
          "Course",
          <select className={inputCls} value={v.course} onChange={set("course")} aria-invalid={!!errors.course}>
            <option value="">Select…</option>
            {COURSE_OPTIONS.map((o) => (
              <option key={o}>{o}</option>
            ))}
          </select>,
        )}
      </div>
      {submitError && <p role="alert" className="mt-4 rounded-lg bg-destructive/10 p-3 text-sm text-destructive">{submitError}</p>}
      <button
        type="submit"
        disabled={loading}
        className="mt-5 w-full rounded-full bg-primary px-6 py-3.5 text-base font-semibold text-primary-foreground transition hover:bg-primary/90 disabled:opacity-60"
      >
        {tc(loading ? "Sending…" : brochure ? "Download the brochure" : "Get course details")}
      </button>
      <p className="mt-3 text-center text-sm text-muted-foreground">We reply within minutes during working hours.</p>
    </form>
  );
}
