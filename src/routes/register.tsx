import { tc } from "@/lib/titleCase";
import { useEffect, useState } from "react";
import { Link, createFileRoute, useNavigate } from "@tanstack/react-router";
import { CalendarDays, Check, Plus, X } from "lucide-react";
import { Logo, PhoneLink, WhatsAppButton } from "@/components/sps/Shared";
import { StatusBadge } from "@/components/sps/StatusBadge";
import { DURATION, FEE, LANGUAGE, WORKSHOPS, workshopFor } from "@/lib/workshops";
import { ADDRESS, PHONE_DISPLAY, PHONE_ERROR, adSource, captureAttribution, clarityEvent, emailError, isValidPhone, nameError, noindexMeta, pushEvent, readAttribution, leadDelivered, sendLeadEmail, sendLeadToZoho } from "@/lib/sps";

// Registration for one public workshop date: who is booking, who is attending, where the invoice goes.
// No payment is taken here. SPS replies with the fee.

export const Route = createFileRoute("/register")({
  head: () => ({
    meta: [
      { title: "Register for a Workshop | Solomon People Solutions" },
      { name: "description", content: "Register for an SPS workshop in January and February 2027. For yourself or for several people from your company." },
      { property: "og:title", content: "Register for a Workshop | Solomon People Solutions" },
      { property: "og:description", content: "Register for an SPS workshop, for yourself or your team." },
      ...noindexMeta,
    ],
  }),
  validateSearch: (s: Record<string, unknown>): Record<string, unknown> & { workshop?: string | undefined } => ({
    ...s,
    workshop: typeof s["workshop"] === "string" ? s["workshop"] : undefined,
  }),
  component: Register,
});

const COUNTRIES: [string, string][] = [
  ["United Arab Emirates", "+971"],
  ["Saudi Arabia", "+966"],
  ["Oman", "+968"],
  ["Nigeria", "+234"],
  ["Kenya", "+254"],
  ["Ghana", "+233"],
  ["Seychelles", "+248"],
  ["Other country", "+"],
];
const CODES = COUNTRIES.map(([, c]) => c);
const MAX_PEOPLE = 20;
const SEND_WAIT_MS = 4000;

const inputCls =
  "w-full rounded-lg border border-input bg-card px-3 py-2.5 text-[15px] text-foreground outline-none focus:border-primary focus:ring-2 focus:ring-primary/20";

type Person = { id: number; name: string; email: string };

function Field({ label, error, children }: { label: string; error?: string | undefined; children: React.ReactNode }) {
  return (
    <label className="block">
      <span className="mb-1 block text-sm font-medium">{label}</span>
      {children}
      {error && <span className="mt-1 block text-sm text-destructive">{error}</span>}
    </label>
  );
}

function Step({ n, title, note, children }: { n: number; title: string; note: string; children: React.ReactNode }) {
  return (
    <section className="border-b border-border p-6 last:border-0 md:p-8">
      <div className="flex gap-3">
        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary text-sm font-bold text-primary-foreground" aria-hidden>{n}</span>
        <div>
          <h2 className="font-display text-xl leading-8">{tc(title)}</h2>
          <p className="text-sm text-muted-foreground">{note}</p>
        </div>
      </div>
      <div className="mt-5">{children}</div>
    </section>
  );
}

function Register() {
  const { workshop } = Route.useSearch();
  const [key, setKey] = useState(workshopFor(workshop)?.key ?? "");
  const w = workshopFor(key);
  const [v, setV] = useState({ full_name: "", email: "", country: "United Arab Emirates", phone: "+971 ", company: "" });
  const [attending, setAttending] = useState(true);
  const [people, setPeople] = useState<Person[]>([]);
  const [invoice, setInvoice] = useState<"company" | "me">("me");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitError, setSubmitError] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const seats = people.length + (attending ? 1 : 0);

  useEffect(() => {
    captureAttribution();
  }, []);

  const clear = (k: string) => {
    setErrors((p) => Object.fromEntries(Object.entries(p).filter(([x]) => x !== k)));
    setSubmitError("");
  };
  const set = (k: keyof typeof v) => (e: React.ChangeEvent<HTMLInputElement>) => {
    setV((p) => ({ ...p, [k]: e.target.value }));
    clear(k);
  };
  const setCountry = (country: string) => {
    const code = COUNTRIES.find(([c]) => c === country)?.[1] ?? "+";
    // Swap the country code only while no number has been typed after it.
    setV((p) => ({ ...p, country, phone: CODES.includes(p.phone.trim()) || !p.phone.trim() ? (code === "+" ? "+" : `${code} `) : p.phone }));
  };
  const addPerson = () => {
    setPeople((p) => (p.length < MAX_PEOPLE ? [...p, { id: Math.max(0, ...p.map((x) => x.id)) + 1, name: "", email: "" }] : p));
    clear("people");
  };
  const setPerson = (id: number, k: "name" | "email", value: string) => {
    setPeople((p) => p.map((x) => (x.id === id ? { ...x, [k]: value } : x)));
    clear(`${k}_${id}`);
  };

  function validate() {
    const e: Record<string, string> = {};
    if (!w) e["workshop"] = "Please choose a workshop";
    if (!v.full_name.trim()) e["full_name"] = "Required";
    else if (nameError(v.full_name)) e["full_name"] = nameError(v.full_name);
    if (!v.email.trim()) e["email"] = "Required";
    else if (emailError(v.email)) e["email"] = emailError(v.email);
    if (!isValidPhone(v.phone)) e["phone"] = CODES.includes(v.phone.trim()) || !v.phone.trim() ? "Required" : PHONE_ERROR;
    if (invoice === "company" && !v.company.trim()) e["company"] = "Required for a company invoice";
    if (seats === 0) e["people"] = "Please add at least one person";
    for (const p of people) {
      if (nameError(p.name)) e[`name_${p.id}`] = "Please enter the full name";
      if (p.email.trim() && emailError(p.email)) e[`email_${p.id}`] = emailError(p.email);
    }
    setErrors(e);
    const bad = Object.keys(e);
    if (bad.length) {
      setSubmitError(bad.length === 1 ? "Please fix the highlighted field." : "Please fix the highlighted fields.");
      for (const k of bad) clarityEvent(`register_error_${k.replace(/_\d+$/, "")}`);
    }
    return bad.length === 0;
  }

  async function onSubmit(ev: React.FormEvent) {
    ev.preventDefault();
    setSubmitError("");
    clarityEvent("register_submit_click");
    if (!validate() || !w) return;
    setLoading(true);
    // "course" and "topic" can be left over from an earlier page and would label this lead wrongly.
    const { course: _c, topic: _t, ...attr } = readAttribution();
    const company = v.company.trim() || "Individual";
    const lead: Record<string, string> = {
      ...attr,
      enquiry_type: `Workshop registration (${seats} ${seats === 1 ? "seat" : "seats"}): ${w.name}`,
      training_topic: w.name,
      workshop_dates: w.dates,
      seats: String(seats),
      full_name: v.full_name.trim(),
      work_email: v.email.trim(),
      phone: v.phone,
      country: v.country,
      company,
      company_size: "",
      attending: [...(attending ? [`${v.full_name.trim()} (booking contact)`] : []), ...people.map((p) => (p.email.trim() ? `${p.name.trim()} (${p.email.trim()})` : p.name.trim()))].join(", "),
      invoice_to: invoice === "company" ? "Company" : "Personal",
      lead_quality: "standard",
      ad_source: adSource(attr),
      page_url: window.location.href,
      submitted_at: new Date().toLocaleString("en-GB", { timeZone: "Asia/Dubai" }),
    };
    const sending = sendLeadEmail(lead);
    const saving = sendLeadToZoho(lead);
    sending.catch(() => {});
    const slow = new Promise<"slow">((r) => setTimeout(() => r("slow"), SEND_WAIT_MS));
    try {
      await Promise.race([leadDelivered(sending, saving), slow]);
      pushEvent({ event: "generate_lead", lead_quality: "standard", training_topic: w.name, company_size: "" });
      sessionStorage.setItem("sps_lead", JSON.stringify({ training_topic: w.name, company_size: "", lead_quality: "standard", email: v.email.trim(), phone: v.phone, download_url: "" }));
      navigate({ to: "/thankyou" });
    } catch {
      setSubmitError(`Sorry, we couldn't send your registration. Please try again, or call us on ${PHONE_DISPLAY}. Your details are still here.`);
      setLoading(false);
    }
  }

  const summary: [string, string][] = [
    ["Dates", w?.dates ?? "Choose a workshop"],
    ["Length", DURATION],
    ["Seats", String(seats)],
    ["Fee per person", FEE],
  ];

  return (
    <div className="min-h-screen bg-background text-foreground">
      <header className="border-b border-border bg-[oklch(0.86_0.02_82)]">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-3">
          <Logo />
          <PhoneLink className="text-sm font-semibold hover:text-primary" />
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-5 py-8 md:py-10">
        <Link to="/public-workshops" search={{ topic: w?.key }} className="text-sm font-semibold text-primary underline underline-offset-4">
          Back to the Workshop
        </Link>

        <div className="mt-4 rounded-2xl bg-primary p-6 text-primary-foreground md:p-8">
          <div className="flex flex-wrap items-center gap-3">
            <p className="text-sm text-primary-foreground/85">You are registering for</p>
            {w?.status && <StatusBadge status={w.status} />}
          </div>
          <h1 className="mt-2 font-display text-2xl leading-tight md:text-4xl">{tc(w?.name ?? "A training workshop")}</h1>
          {w && (
            <p className="mt-3 flex items-center gap-2 font-semibold">
              <CalendarDays className="h-5 w-5" aria-hidden /> {w.dates}, {DURATION}, {LANGUAGE}
            </p>
          )}
        </div>

        <form onSubmit={onSubmit} noValidate className="mt-6 grid items-start gap-6 lg:grid-cols-[minmax(0,1fr)_340px]">
          <div className="rounded-2xl border border-border bg-card">
            <Step n={1} title="Your details" note="We send the fee and the details to join to this email.">
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="sm:col-span-2">
                  <Field label="Workshop" error={errors["workshop"]}>
                    <select className={inputCls} value={key} onChange={(e) => { setKey(e.target.value); clear("workshop"); navigate({ to: "/register", search: (prev) => ({ ...prev, workshop: e.target.value || undefined }), replace: true, resetScroll: false }); }}>
                      <option value="">Select…</option>
                      {WORKSHOPS.map((x) => (
                        <option key={x.key} value={x.key}>{`${x.name}, ${x.dates}`}</option>
                      ))}
                    </select>
                  </Field>
                </div>
                <Field label="Full name" error={errors["full_name"]}>
                  <input className={inputCls} value={v.full_name} onChange={set("full_name")} autoComplete="name" />
                </Field>
                <Field label="Email" error={errors["email"]}>
                  <input type="email" className={inputCls} value={v.email} onChange={set("email")} autoComplete="email" />
                </Field>
                <Field label="Country">
                  <select className={inputCls} value={v.country} onChange={(e) => setCountry(e.target.value)}>
                    {COUNTRIES.map(([c]) => (
                      <option key={c}>{c}</option>
                    ))}
                  </select>
                </Field>
                <Field label="Mobile or WhatsApp number" error={errors["phone"]}>
                  <input type="tel" className={inputCls} value={v.phone} onChange={set("phone")} autoComplete="tel" />
                </Field>
              </div>
            </Step>

            <Step n={2} title="Who is attending?" note="Add everyone who is coming, one by one.">
              <label className="flex items-center gap-3 rounded-lg bg-muted px-4 py-3 font-medium">
                <input type="checkbox" className="h-5 w-5 accent-primary" checked={attending} onChange={(e) => { setAttending(e.target.checked); clear("people"); }} />
                I am attending
              </label>
              {people.map((p, i) => (
                <div key={p.id} className="mt-3 rounded-lg border border-border p-4">
                  <div className="mb-2 flex items-center justify-between">
                    <p className="text-sm font-semibold">Person {i + (attending ? 2 : 1)}</p>
                    <button type="button" onClick={() => setPeople((l) => l.filter((x) => x.id !== p.id))} className="inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-destructive">
                      <X className="h-4 w-4" aria-hidden /> Remove
                    </button>
                  </div>
                  <div className="grid gap-3 sm:grid-cols-2">
                    <Field label="Full name" error={errors[`name_${p.id}`]}>
                      <input className={inputCls} value={p.name} onChange={(e) => setPerson(p.id, "name", e.target.value)} />
                    </Field>
                    <Field label="Email (optional)" error={errors[`email_${p.id}`]}>
                      <input type="email" className={inputCls} value={p.email} onChange={(e) => setPerson(p.id, "email", e.target.value)} />
                    </Field>
                  </div>
                </div>
              ))}
              {people.length < MAX_PEOPLE && (
                <button type="button" onClick={addPerson} className="mt-4 inline-flex items-center gap-2 rounded-full border-2 border-primary px-5 py-2.5 text-sm font-semibold text-primary transition hover:bg-primary hover:text-primary-foreground">
                  <Plus className="h-4 w-4" aria-hidden /> Add Another Person
                </button>
              )}
              {errors["people"] && <p className="mt-2 text-sm text-destructive">{errors["people"]}</p>}
            </Step>

            <Step n={3} title="Who gets the invoice?" note="You don't pay on this page.">
              <div role="radiogroup" aria-label="Who gets the invoice?" className="grid gap-3 sm:grid-cols-2">
                {([["me", "Invoice me"], ["company", "Invoice my company"]] as const).map(([k, label]) => (
                  <button
                    key={k}
                    type="button"
                    role="radio"
                    aria-checked={invoice === k}
                    onClick={() => { setInvoice(k); clear("company"); }}
                    className={`flex items-center gap-3 rounded-xl border-2 px-4 py-3.5 text-left font-semibold ${invoice === k ? "border-primary bg-primary/5" : "border-border hover:border-primary/50"}`}
                  >
                    <span aria-hidden className={`flex h-5 w-5 items-center justify-center rounded-full border-2 ${invoice === k ? "border-primary" : "border-input"}`}>
                      {invoice === k && <span className="h-2.5 w-2.5 rounded-full bg-primary" />}
                    </span>
                    {tc(label)}
                  </button>
                ))}
              </div>
              {invoice === "company" && (
                <div className="mt-4">
                  <Field label="Company name" error={errors["company"]}>
                    <input className={inputCls} value={v.company} onChange={set("company")} autoComplete="organization" />
                  </Field>
                </div>
              )}
            </Step>
          </div>

          <aside className="rounded-2xl border border-border bg-card p-6 lg:sticky lg:top-6">
            <h2 className="font-display text-xl">Your Registration</h2>
            <dl className="mt-4 space-y-2 text-sm">
              {summary.map(([k, val]) => (
                <div key={k} className="flex justify-between gap-4">
                  <dt className="text-muted-foreground">{k}</dt>
                  <dd className="text-right font-semibold">{val}</dd>
                </div>
              ))}
            </dl>
            {submitError && <p role="alert" className="mt-4 rounded-lg bg-destructive/10 p-3 text-sm text-destructive">{submitError}</p>}
            <button type="submit" disabled={loading} className="mt-5 w-full rounded-full bg-primary px-6 py-3.5 font-semibold text-primary-foreground transition hover:bg-primary/90 disabled:opacity-60">
              {loading ? "Sending…" : seats > 1 ? `Register ${seats} People` : "Send My Registration"}
            </button>
            <ul className="mt-5 space-y-2 border-t border-border pt-5 text-sm">
              {["No payment on this page", "We reply with the fee and the details to join", "We reply within minutes during working hours"].map((t) => (
                <li key={t} className="flex gap-2">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden /> {t}
                </li>
              ))}
            </ul>
          </aside>
        </form>
      </main>

      <footer className="mx-auto max-w-6xl space-y-1 px-5 pb-24 pt-4 text-sm text-muted-foreground md:pb-10">
        <p className="font-semibold text-foreground">Solomon People Solutions</p>
        <p>{ADDRESS}</p>
        <p><a href="https://www.solomonpeoplesolutions.com/privacy-policy" className="underline hover:text-primary">Privacy policy</a></p>
      </footer>
      <WhatsAppButton floating />
    </div>
  );
}
