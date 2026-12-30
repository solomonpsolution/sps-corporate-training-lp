import { afterEach, describe, expect, it, vi } from "vitest";
import { sendLeadToZoho } from "@/lib/sps";

/** Sends a lead with a fake fetch, so nothing reaches the real Zoho, and returns the Campaign value. */
async function campaignSent(lead: Record<string, string>) {
  const fake = vi.fn((_url: string, _init: RequestInit) => Promise.resolve(new Response()));
  vi.stubGlobal("fetch", fake);
  await sendLeadToZoho(lead);
  return (fake.mock.calls[0]![1].body as URLSearchParams).get("LEADCF31");
}

describe("Zoho campaign", () => {
  afterEach(() => vi.unstubAllGlobals());
  it("sends HR Consulting for the HR form and the HR callback", async () => {
    expect(await campaignSent({ enquiry_type: "HR Consulting" })).toBe("HR Consulting");
    expect(await campaignSent({ enquiry_type: "Callback request: HR Consulting" })).toBe("HR Consulting");
  });
  it("keeps Corporate Training for the other company leads", async () => {
    expect(await campaignSent({})).toBe("Corporate Training");
    expect(await campaignSent({ enquiry_type: "Course catalogue download" })).toBe("Corporate Training");
    expect(await campaignSent({ enquiry_type: "Callback request: Corporate Training" })).toBe("Corporate Training");
  });
});
