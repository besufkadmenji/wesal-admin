import { formatContractMoney } from "@/components/app/admin-lifecycle/contract-detail-helpers";
import { formatReportMoney } from "@/components/app/admin-lifecycle/financial-report-helpers";
import { describe, expect, it } from "vitest";

// 1amdj41mquv: amounts use Latin digits in both languages, like the dates
// and counts next to them.
describe.each([
  ["formatReportMoney", formatReportMoney],
  ["formatContractMoney", formatContractMoney],
])("%s", (_name, format) => {
  it.each(["ar", "en"])("uses Latin digits in %s", (lang) => {
    expect(format(11303.61, lang)).toBe("11,303.61");
    expect(format(90, lang)).toBe("90");
    expect(format(0, lang)).toBe("0");
    expect(format(1.5, lang)).not.toMatch(/[٠-٩]/);
  });
});
