"use client";

import { useState } from "react";
import { motion } from "motion/react";
import { Geist, Instrument_Serif } from "next/font/google";
import Image from "next/image";
import Logo from "../../../Resourse_Base/LOGO.webp"

const instrumentSerif = Instrument_Serif({
  weight: "400",
  subsets: ["latin"],
});

const geist = Geist({
  weight: ["400", "500"],
  subsets: ["latin"],
});

const labelClass =
  "mb-2 block text-xs font-medium uppercase tracking-[0.18em] text-[#62675d]";

const inputClass =
  "h-12 w-full rounded-md border border-[#deded0] bg-[#faf9f2] px-4 text-base text-[#26352b] outline-none transition-colors focus:border-[#94764b]";

export default function ReserveSection() {
  const [status, setStatus] = useState("");

  return (
    <section
      className={`${geist.className} bg-[#eeecdf] px-6 py-20 text-[#26352b] md:px-12 lg:px-[72px] lg:py-28`}
    >
      <div className="mx-auto grid max-w-6xl items-start gap-12 lg:grid-cols-[1.15fr_0.85fr] lg:gap-20">

        {/* Reservation Form */}

        <motion.form
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.15 }}
          transition={{ duration: 0.5 }}
          onSubmit={(e) => {
            e.preventDefault();
            setStatus("Form validated. Reservation API is not connected yet.");
          }}
          className="space-y-6"
        >

          <h2 className={`${instrumentSerif.className} text-5xl`}>
            Reserve your visit
          </h2>

          {/* Reservation Type */}

          <div>
            <label htmlFor="reservation" className={labelClass}>
              I would like to reserve
            </label>

            <select
              id="reservation"
              name="reservation"
              className={inputClass}
              required
            >
              <option value="table">A table</option>
              <option value="private-dinner">Private dinner</option>
              <option value="event">An event</option>
              <option value="class">A class</option>
            </select>
          </div>


          {/* Guests and Date */}

          <div className="grid gap-5 sm:grid-cols-2">

            <div>
              <label htmlFor="guests" className={labelClass}>
                Guests
              </label>

              <select
                id="guests"
                name="guests"
                className={inputClass}
              >
                {Array.from({ length: 20 }, (_, index) => (
                  <option key={index} value={index + 1}>
                    {index + 1} {index === 0 ? "guest" : "guests"}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="date" className={labelClass}>
                Preferred date
              </label>

              <input
                id="date"
                name="date"
                type="date"
                className={inputClass}
                required
              />
            </div>

          </div>


          {/* Name */}

          <div>
            <label htmlFor="name" className={labelClass}>
              Your name
            </label>

            <input
              id="name"
              name="name"
              type="text"
              placeholder="Jane Doe"
              className={inputClass}
              required
            />
          </div>


          {/* Email */}

          <div>
            <label htmlFor="email" className={labelClass}>
              Email
            </label>

            <input
              id="email"
              name="email"
              type="email"
              placeholder="you@email.com"
              className={inputClass}
              required
            />
          </div>


          {/* Phone */}

          <div>
            <label htmlFor="phone" className={labelClass}>
              Phone
            </label>

            <input
              id="phone"
              name="phone"
              type="tel"
              placeholder="Optional"
              className={inputClass}
            />
          </div>


          {/* Additional Notes */}

          <div>
            <label htmlFor="notes" className={labelClass}>
              Anything we should know
            </label>

            <textarea
              id="notes"
              name="notes"
              placeholder="Occasion, timing, dietary notes..."
              className={`${inputClass} h-24 resize-none py-3`}
            />
          </div>


          {/* Submit Button */}

          <motion.button
            type="submit"
            whileTap={{ scale: 0.98 }}
            className="group flex h-14 w-full items-center justify-center gap-4 rounded-md bg-[#C4A46A] text-sm font-medium tracking-[0.18em] transition-colors duration-300 hover:bg-[#78946E]"
          >
            SEND REQUEST

            <span className="transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1">
              ↗
            </span>
          </motion.button>

          <p className="text-sm leading-relaxed text-[#62675d]">
            Please read our{" "}
            <a href="/privacy" className="underline">
              privacy notice
            </a>
            .
          </p>

          {status && (
            <p role="status" className="text-sm text-[#62675d]">
              {status}
            </p>
          )}

        </motion.form>


        {/* Right Side Information */}

        <motion.aside
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.2 }}
          transition={{
          duration: 0.6,
          delay: 0.15,
          ease: "easeOut",
          }}
        >

          {/* Branding Card */}

          <div className="relative aspect-[4/3] w-full overflow-hidden rounded-md bg-[#354A3D]">

         <Image
         src={Logo}
         alt="Brand logo"
         fill
         sizes="(max-width: 1023px) 100vw, 50vw"
        className="object-cover" />
        </div>


          {/* Visit Details */}

          <div className="mt-8 space-y-5">

            <h3 className="text-xs font-medium tracking-[0.25em] text-[#94764b]">
              VISIT
            </h3>

            <p className="text-lg">
              Open daily 8.00 – 23.00
            </p>

            <p className="text-base text-[#62675d]">
              Your venue address
            </p>

            <a
              href="mailto:hello@example.com"
              className="block text-base underline decoration-[#C4A46A] underline-offset-4"
            >
              hello@example.com
            </a>

            <p className="max-w-sm text-sm leading-relaxed text-[#62675d]">
              For large groups and private events, please contact
              our reservation team.
            </p>

          </div>

        </motion.aside>

      </div>
    </section>
  );
}