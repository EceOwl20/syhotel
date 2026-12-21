import { describe, expect, it } from "vitest";

import {
  getHotelToday,
  isBookableStay,
} from "@/lib/reservationDates";

describe("reservation dates", () => {
  it("uses the hotel timezone when calculating today", () => {
    expect(getHotelToday(new Date("2026-01-01T21:30:00Z"))).toBe(
      "2026-01-02",
    );
  });

  it("allows today as check-in and requires a later check-out", () => {
    expect(isBookableStay("2026-06-10", "2026-06-11", "2026-06-10")).toBe(
      true,
    );
    expect(isBookableStay("2026-06-09", "2026-06-11", "2026-06-10")).toBe(
      false,
    );
    expect(isBookableStay("2026-06-10", "2026-06-10", "2026-06-10")).toBe(
      false,
    );
  });
});
