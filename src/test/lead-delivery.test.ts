import { describe, expect, it } from "vitest";
import { leadDelivered } from "@/lib/sps";

const ok = () => Promise.resolve();
const down = () => Promise.reject(new Error("status 521"));

describe("leadDelivered", () => {
  it("counts the lead when the email service is down but Zoho works", async () => {
    await expect(leadDelivered(down(), ok())).resolves.toBeUndefined();
  });
  it("counts the lead when Zoho is down but the email works", async () => {
    await expect(leadDelivered(ok(), down())).resolves.toBeUndefined();
  });
  it("shows the error only when both are down", async () => {
    await expect(leadDelivered(down(), down())).rejects.toThrow("status 521");
  });
});
