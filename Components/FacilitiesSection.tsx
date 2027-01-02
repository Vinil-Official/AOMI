"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "motion/react";
import { Geist, Instrument_Serif } from "next/font/google";
import {
  useEffect,
  useRef,
  useState,
  type CSSProperties,
} from "react";
// import PoolImg from "@/Resourse_Base/01_infinity_swimming_pool.webp";
// import SpaImg from "@/Resourse_Base/02_luxury_spa.webp";
// import RoomService from "@/Resourse_Base/03_room_service.webp";
// import ParkingImg from "@/Resourse_Base/04_secure_parking.webp";
// import DoctorImg from "@/Resourse_Base/05_doctor_on_call.webp";
// import CurrencyImg from "@/Resourse_Base/06_currency_exchange.webp";
// import TravelImg from "@/Resourse_Base/07_travel_desk.webp";
// import WheelchairImag from "@/Resourse_Base/08_wheelchair_access.webp";
// import AirportImg from "@/Resourse_Base/09_airport_shuttle.webp";
// import LuggageImg from "@/Resourse_Base/10_luggage_storage.webp";
// import HouseImg from "@/Resourse_Base/11_housekeeping.webp";
// import SectionHandle from "../Components/Section";


import SectionHandle from "../Components/Section";

const PoolImg = "/Resourse_Base/01_infinity_swimming_pool.webp";
const SpaImg = "/Resourse_Base/02_luxury_spa.webp";
const RoomService = "/Resourse_Base/03_room_service.webp";
const ParkingImg = "/Resourse_Base/04_secure_parking.webp";
const DoctorImg = "/Resourse_Base/05_doctor_on_call.webp";
const CurrencyImg = "/Resourse_Base/06_currency_exchange.webp";
const TravelImg = "/Resourse_Base/07_travel_desk.webp";
const WheelchairImag = "/Resourse_Base/08_wheelchair_access.webp";
const AirportImg = "/Resourse_Base/09_airport_shuttle.webp";
const LuggageImg = "/Resourse_Base/10_luggage_storage.webp";
const HouseImg = "/Resourse_Base/11_housekeeping.webp";

const instrumentSerif = Instrument_Serif({
  weight: "400",
  style: ["normal", "italic"],
  subsets: ["latin"],
});

const geist = Geist({
  weight: ["400", "500"],
  subsets: ["latin"],
});

const facilities = [
  {
    id: 1,
    name: "Infinity Swimming Pool",
    description: "Enjoy peaceful swims and panoramic coastal views.",
    image:PoolImg,
  },
  {
    id: 2,
    name: "Luxury Spa",
    description:
      "Relax with wellness treatments in a calm and comfortable environment.",
    image: SpaImg,
  },
  {
    id: 3,
    name: "Room Service",
    description:
      "Enjoy meals, refreshments and assistance from your room.",
    image: RoomService,
  },
  {
    id: 4,
    name: "Secure Parking",
    description:
      "Convenient and secure parking for guests arriving by vehicle.",
    image:  ParkingImg,
  },
  {
    id: 5,
    name: "Doctor on Call",
    description:
      "Access medical assistance when required during your stay.",
    image: DoctorImg,
  },
  {
    id: 6,
    name: "Currency Exchange",
    description:
      "Convenient currency exchange for international travellers.",
    image:CurrencyImg ,
  },
  {
    id: 7,
    name: "Travel Desk",
    description:
      "Assistance with sightseeing, transportation and local travel arrangements.",
    image: TravelImg ,
  },
  {
    id: 8,
    name: "Wheelchair Assistance",
    description:
      "Support for comfortable and accessible movement within the hotel.",
    image: WheelchairImag,
  },
  {
    id: 9,
    name: "Airport Shuttle",
    description: "Convenient airport pickup and drop-off services.",
    image: AirportImg ,
  },
  {
    id: 10,
    name: "Luggage Storage",
    description:
      "Safely store belongings before check-in or after departure.",
    image:LuggageImg ,
  },
  {
    id: 11,
    name: "Housekeeping",
    description:
      "Housekeeping assistance for a clean, fresh and comfortable room.",
    image: HouseImg,
  },
];

const formatNumber = (number: number) =>
  String(number).padStart(2, "0");

export default function FacilitiesSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const stickyRef = useRef<HTMLDivElement>(null);
  const viewportRef = useRef<HTMLDivElement>(null);
  const listRef = useRef<HTMLDivElement>(null);

  const [activeIndex, setActiveIndex] = useState(0);
  const [isPinned, setIsPinned] = useState(false);
  const [visibleCount, setVisibleCount] = useState(3);
  const pendingFocusRef = useRef<number | null>(null);
  const reduceMotion = useReducedMotion();

  // Navbar height and scrolling speed
  const topOffset = 80;
  const scrollStep = 350;
  const wheelCooldown = 350; // Milliseconds between wheel steps
  const total = facilities.length;

  // The active image and the single moving list share the same active index.
  // Clamp the track at the final visible row. No DOM scroll calculations.
  const firstVisibleIndex = isPinned
    ? Math.min(activeIndex, Math.max(total - visibleCount, 0))
    : 0;

  useEffect(() => {
    function updateVisibleCount() {
      if (window.innerWidth < 768) {
        setVisibleCount(window.innerHeight >= 750 ? 2 : 1);
      } else {
        setVisibleCount(window.innerHeight <= 650 ? 2 : 3);
      }
    }

    updateVisibleCount();
    window.addEventListener("resize", updateVisibleCount);
    return () => window.removeEventListener("resize", updateVisibleCount);
  }, []);

  useEffect(() => {
    if (pendingFocusRef.current !== activeIndex) return;
    const button = listRef.current?.querySelector<HTMLButtonElement>(
      `button[data-facility-index="${activeIndex}"]`
    );
    if (button) {
      button.focus({ preventScroll: true });
      pendingFocusRef.current = null;
    }
  }, [activeIndex]);

  useEffect(() => {
    const section = sectionRef.current;
    const sticky = stickyRef.current;
    const viewport = viewportRef.current;
    const list = listRef.current;

    if (!section || !sticky || !viewport || !list) return;

    let animationFrame = 0;
    let lastWheelTime = -Infinity;

    // Native page scroll updates the shared active index.
    function handleScroll() {
      animationFrame = 0;

      if (!section || !sticky) return;

      const scrollDistance = section.offsetHeight - sticky.offsetHeight;

      if (scrollDistance <= 0 || window.innerHeight <= 450) {
        setIsPinned(false);
        return;
      }

      setIsPinned(true);

      const progress = Math.min(
        Math.max(
          (topOffset - section.getBoundingClientRect().top) / scrollDistance,
          0
        ),
        1
      );

      const currentIndex = Math.min(Math.floor(progress * total), total - 1);
      setActiveIndex(currentIndex);
    }

    // One-by-One Wheel Scroll Handler

    function handleWheel(event: WheelEvent) {
      if (!section || !sticky) return;

      if (
        event.defaultPrevented ||
        event.ctrlKey ||
        event.deltaY === 0 ||
        Math.abs(event.deltaX) > Math.abs(event.deltaY) ||
        !event.cancelable
      ) {
        return;
      }

      const scrollDistance =
        section.offsetHeight - sticky.offsetHeight;

      if (scrollDistance <= 0 || window.innerHeight <= 450) return;

      const start =
        window.scrollY +
        section.getBoundingClientRect().top -
        topOffset;

      const end = start + scrollDistance;

      const currentY = window.scrollY;

      const delta =
        event.deltaY *
        (event.deltaMode === 1
          ? 16
          : event.deltaMode === 2
          ? window.innerHeight
          : 1);

      const direction = delta > 0 ? 1 : -1;

      const enteringFromTop =
        currentY < start &&
        currentY + delta >= start;

      const enteringFromBottom =
        currentY > end &&
        currentY + delta <= end;

      const insideSection =
        currentY >= start && currentY <= end;

      // Normal scrolling outside the section

      if (
        !insideSection &&
        !enteringFromTop &&
        !enteringFromBottom
      ) {
        return;
      }

      const progress = Math.min(
        Math.max(
          (currentY - start) / scrollDistance,
          0
        ),
        1
      );

      const currentIndex = Math.min(
        Math.floor(progress * total),
        total - 1
      );

      const now = performance.now();

      // Scroll cooldown

      if (now - lastWheelTime < wheelCooldown) {
        event.preventDefault();
        return;
      }

      // Release sticky section at first and last item

      if (
        insideSection &&
        (
          (currentIndex === total - 1 && direction === 1) ||
          (currentIndex === 0 && direction === -1)
        )
      ) {
        return;
      }

      event.preventDefault();

      lastWheelTime = now;

      const nextIndex = enteringFromTop
        ? 0
        : enteringFromBottom
        ? total - 1
        : Math.min(
            Math.max(currentIndex + direction, 0),
            total - 1
          );

      window.scrollTo({
        top:
          start +
          ((nextIndex + 0.5) / total) * scrollDistance,
        behavior: "instant",
      });
    }


    // Request Animation Frame

    function updateScroll() {
      if (!animationFrame) {
        animationFrame =
          requestAnimationFrame(handleScroll);
      }
    }

    handleScroll();


    // Resize Observer

    const observer = new ResizeObserver(updateScroll);

    observer.observe(section);
    observer.observe(sticky);
    observer.observe(viewport);
    observer.observe(list);


    // Event Listeners

    window.addEventListener("scroll", updateScroll, {
      passive: true,
    });

    window.addEventListener("resize", updateScroll);

    window.addEventListener("wheel", handleWheel, {
      passive: false,
    });


    // Cleanup

    return () => {
      cancelAnimationFrame(animationFrame);

      observer.disconnect();

      window.removeEventListener("scroll", updateScroll);
      window.removeEventListener("resize", updateScroll);
      window.removeEventListener("wheel", handleWheel);
    };

  }, [topOffset, total, wheelCooldown]);

  // Click facility name to update image and scroll position

  function scrollToFacility(index: number) {
    const section = sectionRef.current;
    const sticky = stickyRef.current;

    if (!section || !sticky) return;

    const scrollDistance =
      section.offsetHeight - sticky.offsetHeight;

    if (scrollDistance <= 0 || window.innerHeight <= 450) {
      setActiveIndex(index);
      return;
    }

    const sectionTop =
      window.scrollY +
      section.getBoundingClientRect().top -
      topOffset;

    window.scrollTo({
      top:
        sectionTop +
        ((index + 0.5) / total) * scrollDistance,
      behavior: window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches
        ? "instant"
        : "smooth",
    });
  }

  return (
    <section
      id="facilities"
      ref={sectionRef}
      style={
        {
          "--navbar-height": `${topOffset}px`,
          "--scroll-distance": `${total * scrollStep}px`,
        } as CSSProperties
      }
      className="relative h-[calc(100svh_-_var(--navbar-height)_+_var(--scroll-distance))] scroll-mt-[var(--navbar-height)] bg-[#eeecdf] text-[#16231c] [@media(max-height:450px)]:h-auto"
    >
      {/* Sticky Section */}
      <div
        ref={stickyRef}
        className="sticky top-[var(--navbar-height)] flex h-[calc(100svh_-_var(--navbar-height))] flex-col py-8 lg:py-12 [@media(max-height:650px)]:py-3 [@media(max-height:450px)]:static [@media(max-height:450px)]:h-auto"
      >
        <SectionHandle
          width="wide"
          className="min-h-0 flex-1 [&>div]:flex [&>div]:min-h-0 [&>div]:flex-col [&>div]:w-full"
        >
        {/* Section Heading */}

        <div className="mb-8 grid items-end gap-5 md:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)] md:gap-16 lg:mb-12 [@media(max-height:650px)]:mb-4">
          <div>
            <p
              className={`${geist.className} mb-3 text-[10px] uppercase tracking-[0.25em] text-[#78866a]`}
            >
              CURATED EXPERIENCES
            </p>

            <h2
              className={`${instrumentSerif.className} text-[48px] leading-none md:text-[65px] lg:text-[76px] [@media(max-height:650px)]:text-[40px]`}
            >
              Our <span className="italic">Facilities</span>
            </h2>
          </div>

          <p
            className={`${geist.className} max-w-[380px] text-sm leading-relaxed text-[#62675d] lg:text-base [@media(max-height:650px)]:hidden`}
          >
            Eleven signature facilities tailored for
            restoration, seamless arrivals and unhurried
            coastal living.
          </p>
        </div>

        {/* Main Grid */}

        <div className="grid min-h-0 flex-1 grid-rows-[45%_minmax(0,1fr)] gap-6 md:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)] md:grid-rows-1 lg:gap-16 [@media(max-height:450px)]:grid-rows-[auto_auto]">
          {/* Left Side - Fixed Image */}

          <div className="flex min-h-0 min-w-0 flex-col">
            <div className="relative min-h-0 w-full flex-1 overflow-hidden bg-[#d6d4c8] [@media(max-height:450px)]:aspect-[4/3] [@media(max-height:450px)]:flex-none">
              {facilities.map((item, index) => (
                <Image
                  key={item.id}
                  src={item.image}
                  alt={item.name}
                  aria-hidden={activeIndex !== index}
                  fill
                  sizes="(max-width: 767px) 100vw, 50vw"
                  className={`absolute inset-0 object-cover transition-[opacity,transform] duration-300 ease-in-out motion-reduce:transform-none motion-reduce:transition-none ${
                    activeIndex === index
                      ? "z-10 scale-100 opacity-100"
                      : "z-0 scale-105 opacity-0"
                  }`}
                />
              ))}
            </div>

            {/* Image Caption */}

            <div
              className={`${geist.className} mt-4 flex items-center justify-between gap-3 text-[10px] uppercase tracking-[0.14em] text-[#78866a]`}
            >
              <span>
                {formatNumber(activeIndex + 1)} —{" "}
                {facilities[activeIndex].name}
              </span>

              <span className="shrink-0">
                {formatNumber(activeIndex + 1)} /{" "}
                {formatNumber(total)}
              </span>
            </div>
          </div>

          {/* Right Side - Single Vertical Track (no enter/exit overlap) */}
          <div
            ref={viewportRef}
            className="relative h-full min-h-0 min-w-0 overflow-hidden [@media(max-height:450px)]:h-auto [@media(max-height:450px)]:overflow-visible"
          >
            <motion.div
              ref={listRef}
              initial={false}
              animate={{
                y: isPinned ? `${-(firstVisibleIndex * 100) / total}%` : "0%",
              }}
              transition={{
                type: "tween",
                duration: reduceMotion ? 0 : 0.3,
                ease: "easeOut",
              }}
              style={{
                height: isPinned ? `${(total * 100) / visibleCount}%` : "auto",
              }}
              className={`flex min-h-0 w-full flex-col ${
                isPinned ? "absolute inset-x-0 top-0 will-change-transform" : "relative"
              }`}
            >
              {facilities.map((item, index) => (
                <button
                  key={item.id}
                  type="button"
                  data-facility-index={index}
                  aria-current={activeIndex === index ? "step" : undefined}
                  tabIndex={!isPinned || activeIndex === index ? 0 : -1}
                  style={{
                    flex: isPinned ? `0 0 ${100 / total}%` : "0 0 auto",
                  }}
                  onClick={() => scrollToFacility(index)}
                  onKeyDown={(event) => {
                    let nextIndex = index;

                    if (event.key === "ArrowDown") {
                      nextIndex = Math.min(index + 1, total - 1);
                    } else if (event.key === "ArrowUp") {
                      nextIndex = Math.max(index - 1, 0);
                    } else if (event.key === "Home") {
                      nextIndex = 0;
                    } else if (event.key === "End") {
                      nextIndex = total - 1;
                    } else {
                      return;
                    }

                    event.preventDefault();
                    if (nextIndex !== index) {
                      pendingFocusRef.current = nextIndex;
                      scrollToFacility(nextIndex);
                    }
                  }}
                  className="group box-border flex min-h-0 w-full shrink-0 cursor-pointer flex-col justify-center overflow-hidden border-b border-[#d6d4c8] py-2 text-left focus-visible:outline-2 focus-visible:outline-[#b49a65] md:py-4 lg:py-5 [@media(max-height:650px)]:py-2 [@media(max-height:450px)]:py-4"
                >
                  <span className="flex w-full items-center justify-between gap-4">
                    <span
                      className={`${instrumentSerif.className} text-[24px] leading-tight transition-colors duration-300 md:text-[36px] lg:text-[42px] [@media(max-height:650px)]:text-[24px] ${
                        activeIndex === index
                          ? "text-[#a48754]"
                          : "text-[#16231c] group-hover:text-[#a48754]"
                      }`}
                    >
                      {item.name}
                    </span>

                    <span className={`${geist.className} shrink-0 text-[10px] tracking-widest text-[#78866a]`}>
                      {formatNumber(item.id)}
                    </span>
                  </span>

                  <span className={`${geist.className} mt-2 block max-w-[440px] text-xs leading-relaxed text-[#62675d] md:text-sm lg:text-base`}>
                    {item.description}
                  </span>
                </button>
              ))}
            </motion.div>
          </div>
        </div>
        </SectionHandle>
      </div>
    </section>
  );
}
