

"use client";

import Image, { type StaticImageData } from "next/image";
import { Geist, Instrument_Serif } from "next/font/google";
import { motion, useReducedMotion, type Variants } from "motion/react";
import { useState, type FormEvent } from "react";
import Section from "../../../../Components/Section";

const geist = Geist({ subsets: ["latin"] });
const instrumentSerif = Instrument_Serif({
  weight: "400",
  style: ["normal", "italic"],
  subsets: ["latin"],
});

type InquiryTopic = "Room Stay" | "Events" | "Transfer" | "General";

const topics: InquiryTopic[] = ["Room Stay", "Events", "Transfer", "General"];

type ConciergeContact = {
  address: string;
  phones: string[];
  email: string;
  checkIn?: string;
  deskLabel?: string;
  mapLabel?: string;
  mapHref?: string;
};

type ConciergeLocationSectionProps = {
  contact: ConciergeContact;
  mapImage?: string | StaticImageData;
  /** API endpoint accepting the form fields as JSON via POST. */
  inquiryEndpoint?: string;
  replyTime?: string;
};

type SubmitState = {
  kind: "idle" | "loading" | "success" | "error";
  message: string;
};

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 18 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease: "easeOut" },
  },
};

const inputClass =
  "w-full min-w-0 border border-[#dcd9d0] bg-[#faf9f6] px-3 py-3 text-[13px] text-[#102018] outline-none transition-colors placeholder:text-[#888c83] focus:border-[#a48754] focus:ring-1 focus:ring-[#a48754]";

const labelClass =
  "mb-2 block text-[10px] font-medium uppercase tracking-[0.16em] text-[#62675d]";

function PhoneLink({ phone }: { phone: string }) {
  const number = phone.replace(/[^\d+]/g, "");
  const valid = number.replace(/\D/g, "").length >= 7;

  return valid ? (
    <a href={`tel:${number}`} className="hover:text-[#94764b]">
      {phone}
    </a>
  ) : (
    <span>{phone}</span>
  );
}

function LocationPanel({
  contact,
  mapImage,
}: {
  contact: ConciergeContact;
  mapImage?: string | StaticImageData;
}) {
  const [zoom, setZoom] = useState(1);
  const [copyStatus, setCopyStatus] = useState("");
  const mapHref =
    contact.mapHref ??
    `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(contact.address)}`;

  async function copyAddress() {
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(contact.address);
      } else {
        
        const textarea = document.createElement("textarea");
        textarea.value = contact.address;
        textarea.style.position = "fixed";
        textarea.style.opacity = "0";
        document.body.appendChild(textarea);
        try {
          textarea.select();
          if (!document.execCommand("copy")) {
            throw new Error("Clipboard unavailable");
          }
        } finally {
          textarea.remove();
        }
      }
      setCopyStatus("ADDRESS COPIED");
    } catch {
      setCopyStatus("COPY ADDRESS MANUALLY");
    }
  }

  return (
    <div className="relative isolate flex min-h-[270px] flex-1 flex-col overflow-hidden border border-white/10 bg-[#102018] text-[#f2efe3]">
      {/* A supplied map image, or a clearly labeled illustrative location panel. */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div
          data-location-diagram
          className="absolute inset-0 transition-transform duration-500 ease-out motion-reduce:transition-none"
          style={{ transform: `scale(${zoom})` }}
        >
          {mapImage ? (
            <Image
              src={mapImage}
              alt=""
              fill
              sizes="(max-width: 1023px) 90vw, 480px"
              className="object-cover"
            />
          ) : (
            <>
              <div className="absolute inset-0 bg-[linear-gradient(rgba(220,235,220,0.055)_1px,transparent_1px),linear-gradient(90deg,rgba(220,235,220,0.055)_1px,transparent_1px)] [background-size:64px_64px]" />

              {/* Decorative roads: not real route or distance information. */}
              <div className="absolute left-[-12%] top-[46%] h-[52px] w-[125%] rotate-[-6deg] rounded-[50%] border-b border-[#667c6c]/70" />
              <div className="absolute left-[32%] top-[12%] h-[40%] w-px rotate-[-17deg] bg-[#667c6c]/55" />
              <div className="absolute right-[35%] top-[15%] h-[43%] w-px rotate-[14deg] bg-[#667c6c]/55" />
              <div className="absolute left-[-20%] top-[67%] h-[100px] w-[140%] rotate-[-5deg] rounded-[50%] border-t border-dashed border-[#a8b3a6]/25 bg-[#1b332a]/45" />

              <span className="absolute bottom-[15%] right-[8%] text-[9px] tracking-[0.2em] text-[#9aafa1]">
                COASTAL LOCATION
              </span>

              <div className="absolute left-1/2 top-1/2 flex -translate-x-1/2 -translate-y-1/2 flex-col items-center gap-2">
                <span className="max-w-[190px] border border-[#d1b27a]/45 bg-[#102018] px-2 py-1 text-center text-[9px] font-semibold tracking-[0.1em] text-[#dfc48c]">
                  {contact.mapLabel ?? "SAHANA CASTLE"}
                </span>
                <span className="flex size-8 items-center justify-center rounded-full bg-[#d1b27a]/20">
                  <span className="flex size-[18px] items-center justify-center rounded-full border border-[#d1b27a]/70 bg-[#d1b27a]/20">
                    <span className="size-2 rounded-full bg-[#dfc48c]" />
                  </span>
                </span>
              </div>
            </>
          )}
        </div>
        {mapImage && <div className="absolute inset-0 bg-[#102018]/25" />}
      </div>

      <div className="relative flex items-start justify-between gap-2 p-3">
        <span className="bg-[#102018]/90 px-2 py-1.5 text-[10px] font-semibold tracking-[0.14em] text-[#d1d8d2]">
          {mapImage ? "PROPERTY LOCATION" : "LOCATION SCHEMATIC"}
        </span>
        <div className="flex border border-white/15 bg-[#102018]/90">
          <button
            type="button"
            aria-label="Zoom in"
            disabled={zoom >= 1.75}
            onClick={() => setZoom((value) => Math.min(1.75, value + 0.25))}
            className="flex size-9 cursor-pointer items-center justify-center border-r border-white/15 text-lg hover:bg-white/10 disabled:cursor-default disabled:opacity-35 focus-visible:outline-2 focus-visible:outline-[#dfc48c]"
          >
            +
          </button>
          <button
            type="button"
            aria-label="Zoom out"
            disabled={zoom <= 1}
            onClick={() => setZoom((value) => Math.max(1, value - 0.25))}
            className="flex size-9 cursor-pointer items-center justify-center text-lg hover:bg-white/10 disabled:cursor-default disabled:opacity-35 focus-visible:outline-2 focus-visible:outline-[#dfc48c]"
          >
            −
          </button>
        </div>
      </div>

      <div className="relative mt-auto flex flex-wrap items-center justify-between gap-2 border-t border-white/10 bg-[#102018]/85 px-3 py-3">
        <a
          href={mapHref}
          target="_blank"
          rel="noreferrer"
          className="text-[10px] font-semibold tracking-[0.12em] text-[#dfc48c] hover:text-white"
        >
          OPEN MAP ↗
        </a>
        <button
          type="button"
          onClick={copyAddress}
          aria-live="polite"
          className="cursor-pointer border border-white/20 px-3 py-2 text-[10px] font-semibold tracking-[0.1em] text-[#f2efe3] transition-colors hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-[#dfc48c]"
        >
          {copyStatus || "COPY ADDRESS"}
        </button>
      </div>
    </div>
  );
}

function InquiryForm({
  endpoint,
  replyTime,
}: {
  endpoint?: string;
  replyTime?: string;
}) {
  const [topic, setTopic] = useState<InquiryTopic>("Room Stay");
  const [status, setStatus] = useState<SubmitState>({
    kind: "idle",
    message: "",
  });
  const isSending = status.kind === "loading";

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (isSending) return;

    const form = event.currentTarget;
    const formData = new FormData(form);
    const payload = {
      topic,
      fullName: String(formData.get("fullName") ?? "").trim(),
      email: String(formData.get("email") ?? "").trim(),
      phone: String(formData.get("phone") ?? "").trim(),
      preferredDates: String(formData.get("preferredDates") ?? "").trim(),
      message: String(formData.get("message") ?? "").trim(),
    };

    if (!payload.fullName || !payload.email || !payload.message) {
      setStatus({ kind: "error", message: "Please complete the required fields." });
      return;
    }

    if (!endpoint) {
      setStatus({
        kind: "error",
        message: "Online inquiries are not connected yet. Please contact the concierge desk.",
      });
      return;
    }

    setStatus({ kind: "loading", message: "Sending your inquiry…" });

    try {
      const response = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (!response.ok) {
        throw new Error("Inquiry request failed");
      }

      setStatus({
        kind: "success",
        message: "Your inquiry has been received. Thank you.",
      });
      form.reset();
    } catch {
      setStatus({
        kind: "error",
        message: "Unable to send your inquiry. Please try again or contact the concierge desk.",
      });
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="flex h-full min-w-0 flex-col border border-[#dedbd1] bg-white p-5 sm:p-6"
       id="enquiry-form"
    >
      <div className="mb-5 flex flex-wrap items-end justify-between gap-2 border-b border-[#dedbd1] pb-4">
        <div>
          <p className={labelClass}>DIRECT INQUIRY</p>
          <h3 className={`${instrumentSerif.className} text-[32px] leading-tight font-normal md:text-[35px]`}>
            How may we assist your stay?
          </h3>
        </div>
        {replyTime && (
          <p className="text-[11px] text-[#62675d]">{replyTime}</p>
        )}
      </div>

      <fieldset className="mb-5 min-w-0" disabled={isSending}>
        <legend className={labelClass}>INQUIRY TOPIC</legend>
        <div className="grid grid-cols-2 gap-1.5 sm:grid-cols-4">
          {topics.map((item) => (
            <button
              key={item}
              type="button"
              aria-pressed={topic === item}
              onClick={() => setTopic(item)}
              className={`cursor-pointer border px-1.5 py-2.5 text-[10px] font-semibold uppercase tracking-[0.1em] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#94764b] ${
                topic === item
                  ? "border-[#102018] bg-[#102018] text-white"
                  : "border-[#dedbd1] bg-white text-[#62675d] hover:bg-[#f2efe3]"
              }`}
            >
              {item}
            </button>
          ))}
        </div>
      </fieldset>

      <fieldset className="grid min-w-0 grid-cols-1 gap-x-4 gap-y-4 min-[520px]:grid-cols-2" disabled={isSending}>
        <label className="min-w-0">
          <span className={labelClass}>FULL NAME *</span>
          <input name="fullName" type="text" autoComplete="name" placeholder="Your full name" required maxLength={120} className={inputClass} />
        </label>
        <label className="min-w-0">
          <span className={labelClass}>EMAIL ADDRESS *</span>
          <input name="email" type="email" autoComplete="email" placeholder="name@example.com" required maxLength={254} className={inputClass} />
        </label>
        <label className="min-w-0">
          <span className={labelClass}>PHONE NUMBER</span>
          <input name="phone" type="tel" autoComplete="tel" placeholder="+91 00000 00000" maxLength={40} className={inputClass} />
        </label>
        <label className="min-w-0">
          <span className={labelClass}>PREFERRED DATES</span>
          <input name="preferredDates" type="text" placeholder="Check-in — Check-out" maxLength={120} className={inputClass} />
        </label>
        <label className="min-w-0 min-[520px]:col-span-2">
          <span className={labelClass}>MESSAGE *</span>
          <textarea
            name="message"
            rows={4}
            required
            maxLength={3000}
            placeholder="Share your suite preferences, arrival flight details, or special occasion requests…"
            className={`${inputClass} min-h-[110px] resize-y`}
          />
        </label>
      </fieldset>

      {status.message && (
        <p
          role="status"
          className={`mt-4 text-[12px] leading-relaxed ${
            status.kind === "error" ? "text-[#9c3636]" : "text-[#315f44]"
          }`}
        >
          {status.message}
        </p>
      )}

      <div className="mt-auto pt-5">
        <div className="flex flex-col gap-4 border-t border-[#dedbd1] pt-4 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-[11px] text-[#62675d]">Direct concierge inquiry</p>
          <button
            type="submit"
            disabled={isSending}
            className="inline-flex min-h-11 cursor-pointer items-center justify-center gap-3 bg-[#102018] px-6 py-3 text-[10px] font-semibold tracking-[0.16em] text-[#f2efe3] transition-colors hover:bg-[#B49A65] hover:text-[#102018] disabled:cursor-wait disabled:opacity-60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#94764b]"
          >
            {isSending ? "SENDING…" : "SEND INQUIRY"}
            <span aria-hidden="true">→</span>
          </button>
        </div>
      </div>
    </form>
  );
}

export default function ConciergeLocationSection({
  contact,
  mapImage,
  inquiryEndpoint,
  replyTime,
}: ConciergeLocationSectionProps) {
  const reducedMotion = useReducedMotion();
  const motionProps = {
    initial: reducedMotion ? (false as const) : "hidden",
    whileInView: "visible",
    viewport: { once: false, amount: 0.15 },
    variants: reducedMotion ? undefined : fadeUp,
  };

  return (
    <section
      aria-label="Concierge and location"
      className={`${geist.className} w-full bg-[#f2efe3] py-14 text-[#102018] sm:py-20 lg:py-24`}
    >
      <Section>
        {/* Editorial heading */}
        <motion.div
          {...motionProps}
          className="flex flex-col gap-5 border-b border-[#d7d2c4] pb-7 lg:flex-row lg:items-center lg:justify-between"
        >
          <div className="min-w-0">
            <p className="mb-3 text-[10px] font-medium tracking-[0.22em] text-[#62675d]">
              CONCIERGE &amp; LOCATION
            </p>
            <h2 className={`${instrumentSerif.className} text-[40px] leading-[1.06] font-normal sm:text-[48px] xl:text-[58px]`}>
              Plan your arrival <em>by the shore</em>
            </h2>
          </div>
          <p className="max-w-[365px] text-[14px] leading-[1.8] text-[#62675d] lg:max-w-[34%]">
            Our front desk and private concierge team can assist with suite
            reservations, airport transfer arrangements, and coastal celebrations.
          </p>
        </motion.div>

        <div className="mt-6 grid min-w-0 grid-cols-1 items-stretch gap-5 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-6">
          {/* Left: property information and location */}
          <motion.div {...motionProps} className="flex min-w-0 flex-col gap-5">
            <div className="border border-[#dedbd1] bg-white p-5 sm:p-6">
              <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
                <h3 className="text-[10px] font-medium tracking-[0.18em] text-[#62675d]">
                  PROPERTY ADDRESS
                </h3>
                {contact.deskLabel && (
                  <span className="bg-[#eeecdf] px-2 py-1 text-[9px] font-semibold tracking-[0.12em]">
                    {contact.deskLabel}
                  </span>
                )}
              </div>

              <p className="border-b border-[#dedbd1] pb-4 text-[13px] leading-relaxed">
                {contact.address}
              </p>

              <div className="grid min-w-0 grid-cols-1 gap-5 pt-4 min-[480px]:grid-cols-2">
                <div className="min-w-0">
                  <h4 className={labelClass}>RESERVATIONS</h4>
                  <div className="flex flex-col gap-1 text-[12px] leading-relaxed">
                    {contact.phones.map((phone, index) => (
                      <PhoneLink key={`${phone}-${index}`} phone={phone} />
                    ))}
                  </div>
                </div>
                <div className="min-w-0">
                  <h4 className={labelClass}>CONCIERGE DESK</h4>
                  <a
                    href={`mailto:${contact.email}`}
                    className="block break-all text-[12px] leading-relaxed hover:text-[#94764b]"
                  >
                    {contact.email}
                  </a>
                  {contact.checkIn && (
                    <p className="mt-1 text-[11px] leading-relaxed text-[#62675d]">
                      Check-in {contact.checkIn}
                    </p>
                  )}
                </div>
              </div>
            </div>
            <LocationPanel contact={contact} mapImage={mapImage} />
          </motion.div>

          {/* Right: inquiry form */}
          <motion.div {...motionProps} className="min-w-0">
            <InquiryForm endpoint={inquiryEndpoint} replyTime={replyTime} />
          </motion.div>
        </div>
      </Section>
    </section>
  );
}