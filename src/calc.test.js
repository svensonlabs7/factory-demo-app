import { describe, expect, it } from "vitest";
import { computeTip } from "./calc.js";

describe("computeTip", () => {
  it("rounds tip and total to the nearest cent", () => {
    expect(computeTip("10.555", "15")).toEqual({ ok: true, tip: 1.58, total: 12.14 });
  });

  it("treats a zero bill as zero tip and zero total", () => {
    expect(computeTip("0", "20")).toEqual({ ok: true, tip: 0, total: 0 });
  });

  it("treats empty inputs as zero", () => {
    expect(computeTip("", "")).toEqual({ ok: true, tip: 0, total: 0 });
  });

  it("treats an empty tip percent with a real bill as a zero tip", () => {
    expect(computeTip("50", "")).toEqual({ ok: true, tip: 0, total: 50 });
  });

  it("rejects a negative bill with a clear message", () => {
    expect(computeTip("-5", "15")).toEqual({
      ok: false,
      error: "Bill amount cannot be negative.",
    });
  });

  it("rejects a negative tip percent with a clear message", () => {
    expect(computeTip("20", "-10")).toEqual({
      ok: false,
      error: "Tip percent cannot be negative.",
    });
  });

  it("rejects a non-numeric bill with a clear message", () => {
    expect(computeTip("abc", "15")).toEqual({
      ok: false,
      error: "Enter a valid bill amount.",
    });
  });

  it("rejects a non-numeric tip percent with a clear message", () => {
    expect(computeTip("50", "abc")).toEqual({
      ok: false,
      error: "Enter a valid tip percent.",
    });
  });

  it("rejects a bill above the maximum allowed amount", () => {
    expect(computeTip("1e999", "10")).toEqual({
      ok: false,
      error: "Enter a valid bill amount.",
    });
  });

  it("rejects a bill that would overflow the cent-rounding math", () => {
    expect(computeTip("2e306", "10")).toEqual({
      ok: false,
      error: "Enter a valid bill amount.",
    });
  });

  it("rejects a tip percent above the maximum allowed amount", () => {
    expect(computeTip("50", "1e9")).toEqual({
      ok: false,
      error: "Enter a valid tip percent.",
    });
  });
});
