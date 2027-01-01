import { afterEach, describe, expect, it, vi } from "vitest";
import { sendLeadEmail } from "@/lib/sps";

const URL = "https://sheet.test/exec";
const lead = { full_name: "Test Person", phone: "+971501234567" };
const answer = (data: unknown, ok = true) => ({ ok, status: ok ? 200 : 500, json: async () => data });

afterEach(() => vi.unstubAllGlobals());

describe("sendLeadEmail", () => {
  it("sends the lead once as plain text when the sheet saves it", async () => {
    const f = vi.fn().mockResolvedValue(answer({ success: true }));
    vi.stubGlobal("fetch", f);
    await sendLeadEmail(lead, URL);
    expect(f).toHaveBeenCalledTimes(1);
    const [url, init] = f.mock.calls[0]!;
    expect(url).toBe(URL);
    expect(init.headers["Content-Type"]).toMatch(/^text\/plain/);
    expect(JSON.parse(init.body)).toMatchObject(lead);
  });
  it("tries a second time with the same ID", async () => {
    const f = vi.fn().mockRejectedValueOnce(new Error("network")).mockResolvedValue(answer({ success: true }));
    vi.stubGlobal("fetch", f);
    await sendLeadEmail(lead, URL);
    const ids = f.mock.calls.map((c) => JSON.parse(c[1].body).lead_id);
    expect(ids).toHaveLength(2);
    expect(ids[0]).toBe(ids[1]);
  });
  it("fails when the sheet refuses twice, so Zoho decides", async () => {
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue(answer({ success: false, message: "no" })));
    await expect(sendLeadEmail(lead, URL)).rejects.toThrow("no");
  });
  it("fails without calling anything when no sheet is connected", async () => {
    const f = vi.fn();
    vi.stubGlobal("fetch", f);
    await expect(sendLeadEmail(lead, "")).rejects.toThrow("not connected");
    expect(f).not.toHaveBeenCalled();
  });
});
