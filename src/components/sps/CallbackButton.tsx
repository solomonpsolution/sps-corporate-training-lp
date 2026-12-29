import { tc } from "@/lib/titleCase";
import { useEffect, useState } from "react";
import { useNavigate } from "@tanstack/react-router";
import { Phone } from "lucide-react";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import {
  adSource,
  clarityEvent,
  isValidPhone,
  nameError,
  PHONE_DISPLAY,
  PHONE_ERROR,
  pushEvent,
  readAttribution,
  sendCourseLeadToZoho,
  leadDelivered, sendLeadEmail,
  sendLeadToZoho,
} from "@/lib/sps";

const SEND_WAIT_MS = 4000;
const inputCls =
  "w-full rounded-lg border border-input bg-card px-3 py-2.5 text-[15px] text-foreground outline-none focus:border-primary focus:ring-2 focus:ring-primary/20";

/**
 * "Get a callback in 1 minute": a short form (name, mobile, topic) in a pop up.
 * It replaces the old "Call now" button, so every callback is a lead we can count.
 * kind "course" sends the lead to the course Zoho form and the course thank-you page.
 */
export function CallbackButton({
  topics,
  defaultTopic = "",
  topicLabel = "Topic",
  enquiryType,
  kind = "corporate",
  className = "",
}: {
  topics: string[];
  defaultTopic?: string;
  topicLabel?: string;
  enquiryType: string;
  kind?: "corporate" | "course";
  className?: string;
}) {
  const [open, setOpen] = useState(false);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("+971 ");
  const [topic, setTopic] = useState(defaultTopic);
  const [errors, setErrors] = useState<{ name?: string; phone?: string; topic?: string }>({});
  const [submitError, setSubmitError] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    if (defaultTopic) setTopic(defaultTopic);
  }, [defaultTopic]);

  async function onSubmit(ev: React.FormEvent) {
    ev.preventDefault();
    setSubmitError("");
    clarityEvent("callback_submit_click");
    const e: typeof errors = {};
    if (!name.trim()) e.name = "Required";
    else if (nameError(name)) e.name = nameError(name);
    if (!phone.trim() || phone.trim() === "+971") e.phone = "Required";
    else if (!isValidPhone(phone)) e.phone = PHONE_ERROR;
    if (!topic) e.topic = "Required";
    setErrors(e);
    if (Object.keys(e).length) return;
    setLoading(true);
    const attr = readAttribution();
    const lead: Record<string, string> = {
      callback: "yes",
      full_name: name.trim(),
      phone,
      ...(kind === "course" ? { course: topic } : { training_topic: topic }),
      enquiry_type: `Callback request: ${enquiryType}`,
      ad_source: adSource(attr),
      ...attr,
      page_url: window.location.href,
      submitted_at: new Date().toLocaleString("en-GB", { timeZone: "Asia/Dubai" }),
    };
    const sending = sendLeadEmail(lead);
    sending.catch(() => {});
    // Also save it in Zoho. A failure there must not block the email.
    const saving = (kind === "course" ? sendCourseLeadToZoho({ ...lead, course: topic }, false) : sendLeadToZoho(lead));
    const slow = new Promise<"slow">((r) => setTimeout(() => r("slow"), SEND_WAIT_MS));
    try {
      await Promise.race([leadDelivered(sending, saving), slow]);
      pushEvent({ event: "generate_lead", lead_type: "callback", training_topic: topic });
      sessionStorage.setItem("sps_lead", JSON.stringify({ training_topic: topic, phone, lead_quality: "callback" }));
      navigate({ to: kind === "course" ? "/courses-thankyou" : "/thankyou" });
    } catch {
      setSubmitError(`Sorry, we couldn't send your request. Please try again, or call us on ${PHONE_DISPLAY}.`);
      setLoading(false);
    }
  }

  return (
    <>
      <button
        type="button"
        onClick={() => {
          pushEvent({ event: "callback_open" });
          setOpen(true);
        }}
        className={`inline-flex items-center justify-center gap-2 rounded-full border-2 border-white/80 px-8 py-4 text-base font-semibold text-white hover:bg-white hover:text-foreground ${className}`}
      >
        <Phone className="h-5 w-5" />
        Get a Callback in 1 Minute
      </button>
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="max-w-md">
          <DialogTitle className="font-serif text-2xl">Get a Callback in 1 Minute</DialogTitle>
          <p className="text-sm text-muted-foreground">
            Leave your name and mobile. We call you back within 1 minute during working hours.
          </p>
          <form onSubmit={onSubmit} noValidate className="mt-2 space-y-4">
            <label className="block">
              <span className="mb-1 block text-sm font-medium">Full name</span>
              <input className={inputCls} value={name} autoComplete="name" onChange={(e) => { setName(e.target.value); setErrors((p) => ({ ...p, name: "" })); }} />
              {errors.name && <span className="mt-1 block text-sm text-destructive">{errors.name}</span>}
            </label>
            <label className="block">
              <span className="mb-1 block text-sm font-medium">Mobile number</span>
              <input className={inputCls} type="tel" inputMode="tel" value={phone} autoComplete="tel" onChange={(e) => { setPhone(e.target.value); setErrors((p) => ({ ...p, phone: "" })); }} />
              {errors.phone && <span className="mt-1 block text-sm text-destructive">{errors.phone}</span>}
            </label>
            <label className="block">
              <span className="mb-1 block text-sm font-medium">{topicLabel}</span>
              <select className={inputCls} value={topic} onChange={(e) => { setTopic(e.target.value); setErrors((p) => ({ ...p, topic: "" })); }}>
                <option value="">Select...</option>
                {topics.map((t) => (
                  <option key={t} value={t}>{t}</option>
                ))}
              </select>
              {errors.topic && <span className="mt-1 block text-sm text-destructive">{errors.topic}</span>}
            </label>
            <button type="submit" disabled={loading} className="w-full rounded-full bg-primary px-6 py-3.5 text-base font-semibold text-primary-foreground hover:bg-primary/90 disabled:opacity-60">
              {tc(loading ? "Sending..." : "Call me back")}
            </button>
            {submitError && <p className="text-sm text-destructive">{submitError}</p>}
          </form>
        </DialogContent>
      </Dialog>
    </>
  );
}
