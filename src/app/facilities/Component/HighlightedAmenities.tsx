"use client";

import Image from "next/image";
import { Geist, Instrument_Serif } from "next/font/google";
import { useEffect, useRef, useState } from "react";
import Section from "../../../../Components/Section";
import Gym from "@/Resourse_Base/gym.jpeg"
import Room_service from "@/Resourse_Base/room_service.jpeg"
import  shared_lounge from "@/Resourse_Base/shared_lounge.jpeg"
import rooftop_bar from "@/Resourse_Base/rooftop_bar.jpeg"
import Restaurent from "@/Resourse_Base/restaurant.jpeg"
import Pool from "@/Resourse_Base/01_infinity_swimming_pool.webp"
import Acom from "@/Resourse_Base/11_housekeeping.webp"


const instrumentSerif = Instrument_Serif({
  weight: "400",
  style: ["normal", "italic"],
  subsets: ["latin"],
});

const geist = Geist({
  weight: ["400", "500"],
  subsets: ["latin"],
});

const amenities = [
  {
    id: 1,
    name: "Gym",
    description: "Maintain your fitness routine.",
    image: Gym,
  },
  {
    id: 2,
    name: "Restaurant",
    description: "Discover local and international flavours.",
    image: Room_service,
  },
  {
    id: 3,
    name: "Room Service",
    description: "Enjoy convenient service from your room.",
    image: shared_lounge,
  },
  {
    id: 4,
    name: "Shared Lounge",
    description: "A welcoming space to relax and unwind.",
    image: rooftop_bar,
  },
  {
    id: 5,
    name: "Rooftop Bar",
    description: "Enjoy refreshing drinks with coastal views.",
    image: Restaurent,
  },
  {
    id: 6,
    name: "Panoramic Pool",
    description: "Discover a peaceful poolside retreat.",
    image: Pool,
  },
  {
    id: 7,
    name: "Canine-Friendly Accommodation",
    description: "Designed to make you and your dog feel at home.",
    image: Acom,
  },
];

const formatNumber = (number: number) =>
  String(number).padStart(2, "0");

export default function HighlightedAmenities() {
  const sectionRef = useRef<HTMLElement>(null);
  const viewportRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const progressBarRef = useRef<HTMLDivElement>(null);
  const stickyRef = useRef<HTMLDivElement>(null); // Add this

  const horizontalDistance = useRef(0);
  const verticalDistance = useRef(0);
  const progressRef = useRef(0);
  const cardWidthRef = useRef(0);
const maxStepsRef = useRef(0);

const [visibleCount, setVisibleCount] = useState(3);
  const [activeIndex, setActiveIndex] = useState(0);
  const [atStart, setAtStart] = useState(true);
  const [atEnd, setAtEnd] = useState(false);

  // Fixed navbar height: 80px
  const topOffset = 80;

  // Increase for slower horizontal scrolling
  const scrollFactor = 1;

  const total = amenities.length;

  useEffect(() => {
    const section = sectionRef.current;
    const viewport = viewportRef.current;
    const track = trackRef.current;
    const progressBar = progressBarRef.current;

    if (!section || !viewport || !track || !progressBar) {
      return;
    }

    let animationFrame = 0;

    function handleScroll() {
  animationFrame = 0;

  if (!section || !track || !progressBar) return;

  const rect = section.getBoundingClientRect();

  const progress =
    verticalDistance.current > 0
      ? Math.min(
          Math.max(
            (topOffset - rect.top) /
              verticalDistance.current,
            0
          ),
          1
        )
      : 0;

  progressRef.current = progress;

  // Snap to complete card position

  const currentStep = Math.round(
    progress * maxStepsRef.current
  );

  const translateX =
    currentStep === maxStepsRef.current
      ? horizontalDistance.current
      : Math.min(
          currentStep * cardWidthRef.current,
          horizontalDistance.current
        );

  track.style.setProperty(
    "--track-x",
    `-${translateX}px`
  );

  progressBar.style.transform = `scaleX(${
    1 / total + progress * (1 - 1 / total)
  })`;

  setActiveIndex(currentStep);

  setAtStart(progress <= 0.001);

  setAtEnd(
    progress >= 0.999 ||
    horizontalDistance.current === 0
  );
}

   function calculateDistance() {
  if (!section || !viewport || !track || !stickyRef.current) {
    return;
  }

  const firstCard = track.children[0] as HTMLElement;
  const secondCard = track.children[1] as HTMLElement;

  if (!firstCard || !secondCard) return;

  // Actual card width including gap

  cardWidthRef.current =
    secondCard.getBoundingClientRect().left -
    firstCard.getBoundingClientRect().left;

  horizontalDistance.current = Math.max(
    track.scrollWidth - viewport.clientWidth,
    0
  );

  maxStepsRef.current = Math.round(
    horizontalDistance.current / cardWidthRef.current
  );

  setVisibleCount(
    Math.max(1, total - maxStepsRef.current)
  );

  verticalDistance.current =
    horizontalDistance.current * scrollFactor;

  section.style.setProperty(
    "--sticky-height",
    `${stickyRef.current.offsetHeight}px`
  );

  section.style.setProperty(
    "--scroll-distance",
    `${verticalDistance.current}px`
  );

  handleScroll();
}

    function requestScrollUpdate() {
      if (!animationFrame) {
        animationFrame =
          requestAnimationFrame(handleScroll);
      }
    }

    calculateDistance();

    const observer = new ResizeObserver(calculateDistance);

    observer.observe(viewport);
observer.observe(track);

// Add this

if (stickyRef.current) {
  observer.observe(stickyRef.current);
}

    window.addEventListener("scroll", requestScrollUpdate, {
      passive: true,
    });

    window.addEventListener("resize", calculateDistance);

    return () => {
      cancelAnimationFrame(animationFrame);
      observer.disconnect();

      window.removeEventListener(
        "scroll",
        requestScrollUpdate
      );

      window.removeEventListener(
        "resize",
        calculateDistance
      );
    };
  }, [topOffset, scrollFactor, total]);

  // Previous and Next buttons

  function moveSlide(direction: number) {
  const section = sectionRef.current;

  if (!section || maxStepsRef.current === 0) return;

  const currentStep = Math.round(
    progressRef.current * maxStepsRef.current
  );

  const nextStep = Math.min(
    Math.max(currentStep + direction, 0),
    maxStepsRef.current
  );

  const sectionTop =
    window.scrollY +
    section.getBoundingClientRect().top -
    topOffset;

  window.scrollTo({
    top:
      sectionTop +
      (nextStep / maxStepsRef.current) *
        verticalDistance.current,
    behavior: "smooth",
  });
}

  return (
   <section
  ref={sectionRef}
  className="relative h-[calc(var(--sticky-height,100svh)_+_var(--scroll-distance,0px))] bg-[#102018] text-[#f5f2e8]"
>
      {/* Sticky Section */}

      <div
  ref={stickyRef}
  className="sticky top-[80px] flex min-h-[calc(100svh-80px)] items-start bg-[#102018]"
>
       <Section className="my-auto w-full py-8">
  <div className="flex w-full flex-col">

          {/* Section Header */}

          <div className="mb-20 flex flex-wrap items-end justify-between gap-6 lg:mb-16 [@media(max-height:500px)]:mb-4">
            <div>
              <p
                className={`${geist.className} mb-4 text-[10px] uppercase tracking-[0.25em] text-[#B49A65] [@media(max-height:500px)]:mb-1`}
              >
                SIGNATURE HIGHLIGHTS
              </p>

              <h2
                className={`${instrumentSerif.className} text-[44px] leading-none md:text-[65px] lg:text-[76px] [@media(max-height:500px)]:text-[32px]`}
              >
                Highlighted{" "}
                <span className="italic">Amenities</span>
              </h2>
            </div>

            {/* Counter and Navigation */}

            <div className="flex items-center gap-5">
              <p
                className={`${geist.className} text-xs tracking-[0.2em] text-[#B49A65]`}
              >
                {formatNumber(activeIndex + 1)} /{" "}
                {formatNumber(total)}
              </p>

              <div className="flex items-center">
                <button
                  type="button"
                  onClick={() => moveSlide(-1)}
                  disabled={atStart}
                  aria-label="Previous amenity"
                  className="flex h-12 w-12 items-center justify-center border-l border-[#f5f2e8]/15 text-2xl text-[#B49A65] transition-colors duration-300 hover:bg-white/5 hover:text-white disabled:cursor-not-allowed disabled:opacity-30"
                >
                  ‹
                </button>

                <button
                  type="button"
                  onClick={() => moveSlide(1)}
                  disabled={atEnd}
                  aria-label="Next amenity"
                  className="flex h-12 w-12 items-center justify-center border-l border-[#f5f2e8]/15 text-2xl text-[#B49A65] transition-colors duration-300 hover:bg-white/5 hover:text-white disabled:cursor-not-allowed disabled:opacity-30"
                >
                  ›
                </button>
              </div>
            </div>
          </div>

          {/* Horizontal Slider Viewport */}

          <div
            ref={viewportRef}
            className="w-full overflow-hidden"
          >
            {/* Horizontal Moving Track */}

             <div
    ref={trackRef}
    className="flex w-full translate-x-[var(--track-x,0px)] gap-5 transition-transform duration-300 ease-out will-change-transform lg:gap-8 motion-reduce:transition-none"
  >
              {amenities.map((item) => (
                <article
                  key={item.id}
                 className="group w-full shrink-0 sm:w-[calc((100%_-_20px)/2)] lg:w-[calc((100%_-_64px)/3)]"
                >
                  {/* Image */}

                  <div className="relative h-[clamp(100px,35svh,340px)] w-full overflow-hidden bg-[#d6d4c8]">
                    <Image
                      src={item.image}
                      alt={item.name}
                      fill
                      sizes="(max-width: 639px) 85vw, (max-width: 1023px) 55vw, 36vw"
                      className="object-cover transition-transform duration-700 ease-out group-hover:scale-105 motion-reduce:transform-none"
                    />
                  </div>

                  {/* Content */}

                  <div className="mt-5 [@media(max-height:500px)]:mt-2">
                    <p
                      className={`${geist.className} mb-2 text-[11px] tracking-[0.2em] text-[#B49A65]`}
                    >
                      {formatNumber(item.id)}
                    </p>

                    <h3
                      className={`${instrumentSerif.className} text-[30px] leading-tight transition-colors duration-500 group-hover:text-[#B49A65] md:text-[36px] lg:text-[40px] [@media(max-height:500px)]:text-[25px]`}
                    >
                      {item.name}
                    </h3>

                    <p
                      className={`${geist.className} mt-2 text-sm leading-relaxed text-[#b8c2b5]`}
                    >
                      {item.description}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </div>

          {/* Horizontal Scroll Progress Bar */}

          <div className="mt-10 h-[1px] w-full bg-[#B49A65]/25 lg:mt-14 [@media(max-height:500px)]:mt-4">
            <div
              ref={progressBarRef}
              aria-hidden="true"
              className="h-full w-full origin-left scale-x-[0.142857] bg-[#B49A65] will-change-transform"
            />
          </div>
               </div>
      </Section>
    </div>
  </section>
  );
}