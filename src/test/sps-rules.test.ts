import { describe, expect, it } from "vitest";
import { adSource, headlineFor, leadQuality } from "@/lib/sps";

describe("lead qualification", () => {
  it("qualified when company has 51+ staff", () => {
    expect(leadQuality("51 to 200")).toBe("qualified");
    expect(leadQuality("1,000+")).toBe("qualified");
  });
  it("standard when company is 1 to 50", () => {
    expect(leadQuality("1 to 50")).toBe("standard");
  });
});

describe("headline", () => {
  it("matches topic", () => {
    expect(headlineFor("sales")).toBe("Sales and customer service training that lifts team performance");
    expect(headlineFor("employee")).toContain("Employee and staff training");
    expect(headlineFor("hr-training")).toContain("HR training");
    expect(headlineFor("communication")).toContain("Communication and soft skills");
    expect(headlineFor("other")).toBe("Corporate training programmes built around your team");
  });
});

describe("ad source", () => {
  it("labels where the lead came from", () => {
    expect(adSource({ gclid: "abc" })).toBe("Google Ads click");
    expect(adSource({ wbraid: "x" })).toBe("Google Ads click");
    expect(adSource({ referrer: "direct" })).toBe("Not from an ad (came from: direct)");
  });
});

import { emailError, nameError } from "@/lib/sps";
describe("junk lead checks", () => {
  it("rejects junk names and emails, keeps real ones", () => {
    expect(nameError("Hh")).not.toBe("");
    expect(nameError("aaaa")).not.toBe("");
    expect(nameError("Nahid Elias")).toBe("");
    expect(nameError("Li")).toBe("");
    expect(emailError("hhhh@gmail.vom")).not.toBe("");
    expect(emailError("ali@gmial.com")).not.toBe("");
    expect(emailError("Info@lawyerpoint.net")).toBe("");
    expect(emailError("sara@company.om")).toBe("");
    expect(emailError("hr@firm.co.uk")).toBe("");
  });
});

import { cleanPhone, isValidPhone } from "@/lib/sps";
import { REVIEWS, reviewsFor } from "@/lib/reviews";
describe("phone numbers", () => {
  it("accepts UAE numbers and other countries with a country code", () => {
    for (const ok of ["+971 50 123 4567", "0501234567", "00971501234567", "04 123 4567", "+91 98765 43210", "+966 55 123 4567", "00442079460958"]) expect(isValidPhone(ok), ok).toBe(true);
  });
  it("accepts a 0 typed after +971 and saves the number without it", () => {
    for (const ok of ["+971 0501234567", "+971 050 123 4567", "+971 (0)50 123 4567", "009710501234567", "+971 04 123 4567"]) expect(isValidPhone(ok), ok).toBe(true);
    expect(cleanPhone("+971 0501234567")).toBe("+971 501234567");
    expect(cleanPhone("+971 (0)50 123 4567")).toBe("+971 50 123 4567");
    for (const same of ["0501234567", "+971 50 123 4567", "+91 98765 43210", "+39 06 1234 5678"]) expect(cleanPhone(same)).toBe(same);
    for (const bad of ["+971 0", "+971 050123", "+971 005012345678"]) expect(isValidPhone(bad), bad).toBe(false);
  });
  it("rejects junk and broken numbers", () => {
    for (const bad of ["+971 ", "+971 123", "+971 1234567890", "12345", "9876543210", "+1111111111", "+0000000000", "abc", "+971 +91 98765 43210"]) expect(isValidPhone(bad), bad).toBe(false);
  });
});

describe("review order", () => {
  it("shows the project management review first on the PMP page and keeps every review", () => {
    const row = reviewsFor("pmp", true);
    expect(row[0]?.text).toMatch(/project management/i);
    expect(row[1]?.topic).toBe("general");
    expect(row).toHaveLength(REVIEWS.length);
  });
  it("shows sales reviews first for the sales ad", () => {
    expect(reviewsFor("sales")[0]?.topic).toBe("sales");
  });
});

import { COURSES } from "@/lib/courses";
describe("course details", () => {
  it("every course has a details section", () => {
    for (const c of COURSES) expect(c.details?.length, c.key).toBeGreaterThan(0);
  });
});

import { zohoChannel } from "@/lib/sps";
describe("Zoho channel", () => {
  it("labels each kind of request", () => {
    expect(zohoChannel({ callback: "yes" })).toBe("Call Back Request");
    expect(zohoChannel({}, true)).toBe("Brochure Request");
    expect(zohoChannel({ enquiry_type: "Course catalogue download" })).toBe("Catalogue Request");
    expect(zohoChannel({ enquiry_type: "HR consulting" })).toBe("Form");
    expect(zohoChannel({})).toBe("Form");
  });
});

import * as ads from "@/lib/sps";
describe("Google Ads conversion of a request", () => {
  const at = (path: string, stored: Record<string, unknown>) => {
    window.history.pushState({}, "", path);
    return ads.submitLabel(stored);
  };
  it("counts each request once, under its own name", () => {
    const course = "/corporate-training-lp/courses-thankyou";
    const corporate = "/corporate-training-lp/thankyou";
    expect(at(course, { lead_quality: "callback" })).toBe(ads.CERT_CALLBACK_LABEL);
    expect(at(corporate, { lead_quality: "callback" })).toBe(ads.GOOGLE_ADS_CALLBACK_LABEL);
    expect(at(course, { request_type: "brochure" })).toBe(ads.CERT_BROCHURE_LABEL);
    expect(at(course, { request_type: "" })).toBe(ads.CERT_LEAD_LABEL);
    expect(at(corporate, { lead_quality: "standard" })).toBe(ads.GOOGLE_ADS_LEAD_LABEL);
    expect(at(corporate, { lead_quality: "standard", enquiry_type: "Course catalogue download" })).toBe(ads.CATALOGUE_LABEL);
    expect(at(corporate, { lead_quality: "standard", enquiry_type: "HR consulting" })).toBe(ads.GOOGLE_ADS_LEAD_LABEL);
  });
});
