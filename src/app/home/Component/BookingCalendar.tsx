"use client";

import { useState, useSyncExternalStore, type ReactNode } from "react";

const suites = ["Royal Suite", "Deluxe Room", "Executive Suite"];
const MAX_GUESTS = 8;
const DAY = 86_400_000;

function getToday() {
  const date = new Date();
  return [
    date.getFullYear(),
    String(date.getMonth() + 1).padStart(2, "0"),
    String(date.getDate()).padStart(2, "0"),
  ].join("-");
}

function subscribeDate(update: () => void) {
  window.addEventListener("focus", update);
  window.addEventListener("pageshow", update);
  return () => {
    window.removeEventListener("focus", update);
    window.removeEventListener("pageshow", update);
  };
}

const serverDate = () => "";

function addDays(date: string, days: number) {
  if (!date) return "";
  return new Date(Date.parse(date + "T00:00:00Z") + days * DAY)
    .toISOString()
    .slice(0, 10);
}

function formatDate(date: string) {
  return date ? date.split("-").reverse().join("-") : "Select date";
}

type IconName = "calendar" | "guests" | "bed" | "check" | "arrow" | "chevron";

function Icon({ name, className = "" }: { name: IconName; className?: string }) {
  const paths: Record<IconName, ReactNode> = {
    calendar: <><rect x="3" y="5" width="18" height="16" rx="2" /><path d="M16 3v4M8 3v4M3 10h18" /></>,
    guests: <><circle cx="9" cy="7" r="3" /><path d="M2 20v-2a5 5 0 0 1 5-5h4a5 5 0 0 1 5 5v2M17 4a3 3 0 0 1 0 6m1 4a5 5 0 0 1 4 5v1" /></>,
    bed: <><path d="M3 19v-9m18 9v-9M3 16h18M5 11V7h14v4" /><rect x="3" y="11" width="18" height="5" rx="1" /><path d="M8 8h3m2 0h3" /></>,
    check: <><circle cx="12" cy="12" r="9" /><path d="m8 12 3 3 5-6" /></>,
    arrow: <path d="M4 12h15m-6-6 6 6-6 6" />,
    chevron: <path d="m6 9 6 6 6-6" />,
  };

  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor"
      strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"
      className={`shrink-0 ${className}`}>
      {paths[name]}
    </svg>
  );
}

const labelClass = "flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.17em] text-[#d7dcd2]";
const fieldClass = "min-w-0 border-b border-white/10 px-3 py-3 sm:px-5 lg:border-b-0 lg:border-r lg:px-4 xl:px-5";

function DateField({
  label, name, value, min, onChange,
}: {
  label: string;
  name: string;
  value: string;
  min: string;
  onChange: (value: string) => void;
}) {
  return (
    <label className={`${fieldClass} border-r border-white/10 focus-within:bg-white/5`}>
      <span className={labelClass}>
        <Icon name="calendar" className="h-3 w-3 text-[#BFA16D]" />
        {label}
      </span>

      <span className="relative mt-1.5 flex min-w-0 items-center justify-between gap-2">
        <span aria-hidden="true" className="whitespace-nowrap text-[14px] font-medium tabular-nums text-white sm:text-base">
          {formatDate(value)}
        </span>
        <Icon name="calendar" className="h-4 w-4 text-white/70" />

        <input
          type="date"
          name={name}
          aria-label={label}
          value={value}
          min={min || undefined}
          required
          onChange={(event) => onChange(event.target.value)}
          onClick={(event) => {
            try {
              event.currentTarget.showPicker?.();
            } catch {
              // The native input still works if showPicker is unavailable.
            }
          }}
          className="absolute inset-0 h-full w-full cursor-pointer opacity-0 [color-scheme:dark]"
        />
      </span>
    </label>
  );
}

export default function BookingCalendar() {
  const today = useSyncExternalStore(subscribeDate, getToday, serverDate);
  const [selectedCheckIn, setSelectedCheckIn] = useState("");
  const [selectedCheckOut, setSelectedCheckOut] = useState("");
  const [guests, setGuests] = useState(2);
  const [suite, setSuite] = useState(suites[0]);

  const checkIn = selectedCheckIn || today;
  const checkOut = selectedCheckOut || addDays(checkIn, 4);
  const nights = checkIn && checkOut
    ? Math.max(0, Math.round((Date.parse(checkOut) - Date.parse(checkIn)) / DAY))
    : 0;

  function updateCheckIn(value: string) {
    if (!value || value < today) return;
    setSelectedCheckIn(value);
    setSelectedCheckOut(checkOut > value ? checkOut : addDays(value, 1));
  }

  function updateCheckOut(value: string) {
    if (value && value > checkIn) setSelectedCheckOut(value);
  }

  return (
    <div
      data-booking-calendar
      className="mx-auto w-full max-w-[1160px] min-w-0 border border-white/15 bg-[#102018]/35 text-white shadow-[0_12px_40px_rgba(0,0,0,0.12)] backdrop-blur-xl"
    >
      {/* Header strip */}
      <div className="flex min-h-8 flex-wrap items-center justify-between gap-x-4 gap-y-1 border-b border-white/10 bg-white/[0.04] px-3 py-2 sm:px-5">
        <span className="flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.18em] text-[#e2e8df]">
          <Icon name="check" className="h-3.5 w-3.5 text-[#D3B77E]" />
          Reserve your stay
        </span>

        <span aria-live="polite" className="text-[11px] font-medium text-[#D3B77E]">
          {nights} {nights === 1 ? "Night" : "Nights"} · Direct Rate
        </span>
      </div>

      {/* Booking fields */}
      <form
        action="/reserve"
        method="get"
        className="grid grid-cols-2 lg:grid-cols-[1.5fr_1.5fr_1.05fr_1fr_1fr]"
      >
        <DateField label="Check-in" name="checkIn" value={checkIn} min={today} onChange={updateCheckIn} />
        <DateField label="Check-out" name="checkOut" value={checkOut} min={addDays(checkIn, 1)} onChange={updateCheckOut} />

        {/* Guests */}
        <div className={`${fieldClass} border-r border-white/10`}>
          <span className={labelClass}>
            <Icon name="guests" className="h-3 w-3 text-[#BFA16D]" />
            Guests
          </span>
          <div className="mt-1.5 flex items-center justify-between gap-1.5">
            <span aria-live="polite" className="whitespace-nowrap text-[13px] font-medium sm:text-[14px]">
              {guests} {guests === 1 ? "Adult" : "Adults"}
            </span>
            <div className="flex shrink-0 gap-1">
              <button
                type="button"
                aria-label="Decrease guests"
                disabled={guests <= 1}
                onClick={() => setGuests((n) => Math.max(1, n - 1))}
                className="flex h-6 w-6 items-center justify-center border border-white/20 text-[15px] leading-none text-white transition-colors hover:bg-white/10 disabled:opacity-30"
              >
                −
              </button>
              <button
                type="button"
                aria-label="Increase guests"
                disabled={guests >= MAX_GUESTS}
                onClick={() => setGuests((n) => Math.min(MAX_GUESTS, n + 1))}
                className="flex h-6 w-6 items-center justify-center border border-white/20 text-[15px] leading-none text-white transition-colors hover:bg-white/10 disabled:opacity-30"
              >
                +
              </button>
            </div>
          </div>
          <input type="hidden" name="guests" value={guests} />
        </div>

        {/* Suite */}
        <label className={`${fieldClass} focus-within:bg-white/5`}>
          <span className={labelClass}>
            <Icon name="bed" className="h-3 w-3 text-[#BFA16D]" />
            Suite
          </span>
          <span className="relative mt-1.5 block">
            <select
              name="suite"
              aria-label="Suite"
              value={suite}
              onChange={(event) => setSuite(event.target.value)}
              className="w-full min-w-0 cursor-pointer appearance-none bg-transparent pr-5 text-[13px] font-medium text-white outline-none sm:text-[14px]"
            >
              {suites.map((option) => (
                <option key={option} value={option} className="bg-[#102018] text-white">
                  {option}
                </option>
              ))}
            </select>
            <Icon name="chevron" className="pointer-events-none absolute right-0 top-1/2 h-4 w-4 -translate-y-1/2 text-white/65" />
          </span>
        </label>

        {/* Reserve action */}
        <button
          type="submit"
          disabled={nights < 1}
          className="col-span-2 flex min-h-[64px] w-full items-center justify-center gap-2.5 bg-[#BFA16D] px-4 py-4 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#102018] transition-colors duration-300 hover:bg-[#D3B77E] disabled:cursor-not-allowed disabled:opacity-50 lg:col-span-1"
        >
          Book stay
          <Icon name="arrow" className="h-4 w-4" />
        </button>
      </form>
    </div>
  );
}
