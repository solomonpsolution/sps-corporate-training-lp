import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { COUNTED_KEY, COUNTED_MS, adsConversion, countLead } from "@/lib/sps";
import { earlyScript } from "@/server";

type Win = { gtag?: unknown; __spsReady?: boolean };
const win = window as unknown as Win;
let sent: string[] = [];

beforeEach(() => {
  localStorage.clear();
  sent = [];
  win.gtag = (_e: string, _n: string, p: { send_to: string }) => sent.push(p.send_to.split("/")[1] ?? "");
});
afterEach(() => {
  vi.restoreAllMocks();
  vi.useRealTimers();
});

describe("one person, one lead", () => {
  it("does not count WhatsApp or phone after a form", () => {
    adsConversion("form", "request");
    adsConversion("whatsapp", "contact");
    adsConversion("phone", "contact");
    expect(sent).toEqual(["form"]);
  });
  it("always counts the form after a WhatsApp click", () => {
    adsConversion("whatsapp", "contact");
    adsConversion("form", "request");
    expect(sent).toEqual(["whatsapp", "form"]);
  });
  it("counts WhatsApp and phone without a form as one", () => {
    adsConversion("phone", "contact");
    adsConversion("whatsapp", "contact");
    adsConversion("whatsapp", "contact");
    expect(sent).toEqual(["phone"]);
  });
  it("counts two requests (brochure, then form) as one", () => {
    adsConversion("brochure", "request");
    adsConversion("form", "request");
    expect(sent).toEqual(["brochure"]);
  });
  it("counts again after 30 days", () => {
    const t = 1_800_000_000_000;
    expect(countLead("request", t)).toBe(true);
    expect(countLead("contact", t + COUNTED_MS - 1)).toBe(false);
    expect(countLead("contact", t + COUNTED_MS)).toBe(true);
  });
  it("still counts when storage is blocked or damaged", () => {
    localStorage.setItem(COUNTED_KEY, "not json");
    expect(countLead("contact")).toBe(true);
    vi.spyOn(Storage.prototype, "getItem").mockImplementation(() => {
      throw new Error("blocked");
    });
    expect(countLead("request")).toBe(true);
  });
  it("does not remember a lead that could not be sent", () => {
    win.gtag = undefined;
    adsConversion("form", "request");
    expect(localStorage.getItem(COUNTED_KEY)).toBeNull();
  });
});

describe("clicks before the app is running", () => {
  it("follow the same rule and share the same memory", () => {
    vi.useFakeTimers();
    win.__spsReady = false;
    document.body.innerHTML = '<a id="w" href="https://wa.me/1">w</a><a id="p" href="tel:1">p</a>';
    document.body.addEventListener("click", (e) => e.preventDefault());
    new Function(earlyScript("/x.js"))();
    const click = (id: string) => document.getElementById(id)?.click();
    click("w");
    click("p");
    expect(sent).toHaveLength(1);
    adsConversion("phone", "contact"); // the app takes over
    expect(sent).toHaveLength(1);
    adsConversion("form", "request");
    expect(sent[1]).toBe("form");
    localStorage.clear();
    adsConversion("form", "request");
    click("w");
    expect(sent).toHaveLength(3);
  });
});
