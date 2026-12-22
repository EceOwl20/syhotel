"use client";

import { Suspense, use, useState } from "react";
import { io } from "next/cache";
import { useTranslations } from "next-intl";
import { FiBell, FiMinus, FiPlus } from "react-icons/fi";
import { pushAnalyticsEvent } from "@/lib/analytics";
import {
  getFollowingDate,
  getHotelToday,
} from "@/lib/reservationDates";

type ReservationWidgetProps = {
  locale: string;
};

type GuestCounterProps = {
  label: string;
  value: number;
  minimum: number;
  maximum: number;
  decreaseLabel: string;
  increaseLabel: string;
  onChange: (value: number) => void;
};

function GuestCounter({
  label,
  value,
  minimum,
  maximum,
  decreaseLabel,
  increaseLabel,
  onChange,
}: GuestCounterProps) {
  return (
    <div className="flex min-h-14 min-w-0 items-center justify-between gap-2 px-2 sm:gap-4 sm:px-4 lg:min-h-0 lg:px-7">
      <span className="min-w-0 text-[11px] font-medium uppercase tracking-[0.12em] text-[#332d29]">
        {label}
      </span>

      <div className="flex shrink-0 items-center gap-3">
        <button
          type="button"
          aria-label={decreaseLabel}
          disabled={value <= minimum}
          onClick={() => onChange(Math.max(minimum, value - 1))}
          className="grid size-7 place-items-center text-[#9b9189] transition-colors hover:text-[#745444] disabled:cursor-not-allowed disabled:opacity-30"
        >
          <FiMinus aria-hidden="true" size={14} />
        </button>

        <output
          aria-live="polite"
          className="min-w-4 text-center text-[14px] font-medium text-[#2f2925]"
        >
          {value}
        </output>

        <button
          type="button"
          aria-label={increaseLabel}
          disabled={value >= maximum}
          onClick={() => onChange(Math.min(maximum, value + 1))}
          className="grid size-7 place-items-center text-[#9b9189] transition-colors hover:text-[#745444] disabled:cursor-not-allowed disabled:opacity-30"
        >
          <FiPlus aria-hidden="true" size={14} />
        </button>
      </div>
    </div>
  );
}

function ReservationWidgetForm({
  locale,
}: ReservationWidgetProps) {
  use(io());

  const t = useTranslations("ReservationWidget");
  const [checkIn, setCheckIn] = useState("");
  const [checkOut, setCheckOut] = useState("");
  const [adults, setAdults] = useState(2);
  const [childAges, setChildAges] = useState<number[]>([]);
  const minimumCheckIn = getHotelToday();
  const minimumCheckOut = checkIn
    ? getFollowingDate(checkIn)
    : getFollowingDate(minimumCheckIn);

  function updateChildCount(count: number) {
    setChildAges((current) => {
      if (count <= current.length) return current.slice(0, count);

      return [
        ...current,
        ...Array.from({ length: count - current.length }, () => 0),
      ];
    });
  }

  function updateChildAge(index: number, age: number) {
    setChildAges((current) =>
      current.map((currentAge, currentIndex) =>
        currentIndex === index ? age : currentAge,
      ),
    );
  }

  return (
    <section
      aria-label={t("ariaLabel")}
      className="relative z-30 w-full border-y border-[#ded8d2] bg-[#fbfaf8] shadow-[0_12px_35px_rgba(61,48,38,0.06)]"
    >
      <form
        action="/api/reservation"
        method="get"
        onSubmit={() => {
          pushAnalyticsEvent({
            event: "booking_click",
            adults,
            booking_engine: "reservation_router",
            check_in: checkIn,
            check_out: checkOut,
            children: childAges.length,
            destination_url: "/api/reservation",
            locale,
            page_path: window.location.pathname,
            placement: "reservation_widget",
          });
        }}
        className="mx-auto grid w-full max-w-[1280px] grid-cols-2 px-4 py-4 md:px-8 lg:grid-cols-[1.2fr_1.2fr_0.8fr_0.8fr_1.15fr] lg:px-0 lg:py-5"
      >
        <input type="hidden" name="locale" value={locale} />

        <label className="flex min-w-0 flex-col gap-1 border-b border-r border-[#ded8d2] px-3 py-2.5 lg:border-b-0 lg:px-7 lg:py-0">
          <span className="text-[10px] font-medium uppercase tracking-[0.13em] text-[#332d29]">
            {t("checkIn")}
          </span>
          <input
            type="date"
            name="checkIn"
            required
            min={minimumCheckIn || undefined}
            disabled={!minimumCheckIn}
            value={checkIn}
            onChange={(event) => {
              const nextCheckIn = event.target.value;
              setCheckIn(nextCheckIn);

              if (!nextCheckIn) {
                setCheckOut("");
                return;
              }

              if (
                checkOut &&
                checkOut < getFollowingDate(nextCheckIn)
              ) {
                setCheckOut("");
              }
            }}
            className="min-w-0 bg-transparent text-[13px] font-normal text-[#6f655e] outline-none [color-scheme:light]"
          />
        </label>

        <label className="flex min-w-0 flex-col gap-1 border-b border-[#ded8d2] px-3 py-2.5 lg:border-b-0 lg:border-r lg:px-7 lg:py-0">
          <span className="text-[10px] font-medium uppercase tracking-[0.13em] text-[#332d29]">
            {t("checkOut")}
          </span>
          <input
            type="date"
            name="checkOut"
            required
            min={minimumCheckOut || undefined}
            disabled={!checkIn}
            value={checkOut}
            onChange={(event) => setCheckOut(event.target.value)}
            className="min-w-0 bg-transparent text-[13px] font-normal text-[#6f655e] outline-none [color-scheme:light]"
          />
        </label>

        <input type="hidden" name="adults" value={adults} />
        <div className="border-r border-[#ded8d2] lg:border-r">
          <GuestCounter
            label={t("adults")}
            value={adults}
            minimum={1}
            maximum={6}
            decreaseLabel={t("decreaseAdults")}
            increaseLabel={t("increaseAdults")}
            onChange={setAdults}
          />
        </div>

        <div className="lg:border-r lg:border-[#ded8d2]">
          <GuestCounter
            label={t("children")}
            value={childAges.length}
            minimum={0}
            maximum={6}
            decreaseLabel={t("decreaseChildren")}
            increaseLabel={t("increaseChildren")}
            onChange={updateChildCount}
          />
        </div>

        <div className="col-span-2 mt-4 flex items-center justify-center lg:col-span-1 lg:mt-0 lg:pl-8">
          <button
            type="submit"
            disabled={!minimumCheckIn}
            className="group flex min-h-12 w-full items-center justify-center gap-3 border border-[#c9a47b] px-5 text-[12px] font-medium uppercase tracking-[0.16em] text-[#a77b4e] transition-colors duration-300 hover:bg-[#a77b4e] hover:text-white disabled:cursor-wait disabled:opacity-60 lg:min-h-11"
          >
            {t("bookNow")}
            <FiBell
              aria-hidden="true"
              size={15}
              className="transition-transform duration-300 group-hover:-rotate-12"
            />
          </button>
        </div>

        {childAges.length > 0 && (
          <fieldset className="col-span-2 mt-4 border-t border-[#ded8d2] pt-4 lg:col-span-5">
            <legend className="px-2 text-[10px] font-medium uppercase tracking-[0.13em] text-[#6f655e]">
              {t("childAges")}
            </legend>
            <div className="flex flex-wrap justify-center gap-3">
              {childAges.map((age, index) => (
                <label
                  key={index}
                  className="flex items-center gap-2 border border-[#ded8d2] bg-white px-3 py-2"
                >
                  <span className="text-[11px] text-[#6f655e]">
                    {t("childAge", { number: index + 1 })}
                  </span>
                  <select
                    name="childAge"
                    value={age}
                    onChange={(event) =>
                      updateChildAge(index, Number(event.target.value))
                    }
                    className="bg-transparent text-[12px] font-medium text-[#332d29] outline-none"
                    aria-label={t("childAge", { number: index + 1 })}
                  >
                    {Array.from({ length: 18 }, (_, childAge) => (
                      <option key={childAge} value={childAge}>
                        {t("age", { age: childAge })}
                      </option>
                    ))}
                  </select>
                </label>
              ))}
            </div>
          </fieldset>
        )}
      </form>
    </section>
  );
}

export default function ReservationWidget(props: ReservationWidgetProps) {
  const t = useTranslations("ReservationWidget");

  return (
    <Suspense
      fallback={
        <section
          aria-label={t("ariaLabel")}
          className="relative z-30 min-h-24 w-full border-y border-[#ded8d2] bg-[#fbfaf8] shadow-[0_12px_35px_rgba(61,48,38,0.06)]"
        />
      }
    >
      <ReservationWidgetForm {...props} />
    </Suspense>
  );
}
