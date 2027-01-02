
// "use client";

// import Image, { type StaticImageData } from "next/image";
// import { useLayoutEffect, useRef, useState, type ReactNode } from "react";
// import gsap from "gsap";
// import { ScrollTrigger } from "gsap/ScrollTrigger";

// type Props = {
//   children: ReactNode;
//   nextSection: ReactNode;
//   image: string | StaticImageData;
//   sourceSelector?: string;
//   navbarHeight?: number;
//   scrollDistance?: number;
//   holdDistance?: number;
// };

// const desktopQuery =
//   "(min-width: 1024px) and (min-height: 600px) and (prefers-reduced-motion: no-preference)";

// function findScrollRoot(element: HTMLElement): Window | HTMLElement {
//   for (
//     let parent = element.parentElement;
//     parent && parent !== document.body && parent !== document.documentElement;
//     parent = parent.parentElement
//   ) {
//     if (
//       /^(auto|scroll|overlay)$/.test(getComputedStyle(parent).overflowY) &&
//       parent.scrollHeight > parent.clientHeight + 1
//     ) {
//       return parent;
//     }
//   }

//   return window;
// }

// function findSource(
//   container: HTMLElement | null,
//   selector: string
// ): HTMLElement | null {
//   try {
//     return container?.querySelector<HTMLElement>(selector) ?? null;
//   } catch {
//     return null;
//   }
// }

// export default function CinematicImageExpand({
//   children,
//   nextSection,
//   image,
//   sourceSelector = '[data-reveal-image="right"]',
//   navbarHeight = 80,
//   scrollDistance = 1100,
//   holdDistance = 1000,
// }: Props) {
//   const trackRef = useRef<HTMLDivElement>(null);
//   const stageRef = useRef<HTMLDivElement>(null);
//   const previousRef = useRef<HTMLDivElement>(null);
//   const overlayRef = useRef<HTMLDivElement>(null);

//   const [enabled, setEnabled] = useState(false);

//   const nav = Number.isFinite(navbarHeight) ? Math.max(0, navbarHeight) : 80;
//   const hold = Number.isFinite(holdDistance) ? Math.max(0, holdDistance) : 1000;
//   const distance = Number.isFinite(scrollDistance)
//     ? Math.max(300, scrollDistance)
//     : 1100;

//   // Mobile, reduced motion, or missing source: normal page flow.
//   useLayoutEffect(() => {
//     const media = window.matchMedia(desktopQuery);

//     const update = () => {
//       setEnabled(media.matches && !!findSource(previousRef.current, sourceSelector));
//     };

//     update();
//     media.addEventListener("change", update);

//     return () => media.removeEventListener("change", update);
//   }, [sourceSelector]);

//   useLayoutEffect(() => {
//     if (!enabled) return;

//     const track = trackRef.current;
//     const stage = stageRef.current;
//     const overlay = overlayRef.current;
//     const source = findSource(previousRef.current, sourceSelector);

//     if (!track || !stage || !overlay || !source) return;

//     gsap.registerPlugin(ScrollTrigger);

//     const root = findScrollRoot(track);
//     const viewportHeight = () =>
//       root instanceof HTMLElement ? root.clientHeight : window.innerHeight;

//     // Read dimensions from the stable figure, not its animated inner image.
//     function measure() {
//       const vh = viewportHeight();
//       const top = Math.min(nav, Math.max(0, vh - 240));
//       const pinTop = Math.min(top, vh - stage!.offsetHeight);
//       const a = stage!.getBoundingClientRect();
//       const b = source!.getBoundingClientRect();

//       return {
//         pinTop,
//         from: {
//           left: b.left - a.left,
//           top: b.top - a.top,
//           width: b.width,
//           height: b.height,
//         },
//         to: {
//           left: 0,
//           top: top - pinTop,
//           width: stage!.clientWidth,
//           height: vh - top,
//         },
//         visible:
//           b.width > 0 &&
//           b.height > 0 &&
//           b.top - a.top + pinTop < vh &&
//           b.bottom - a.top + pinTop > top,
//       };
//     }

//     let bounds = measure();

//     // Never pin an empty track or animate an offscreen source.
//     if (!bounds.visible || bounds.to.width <= 0 || bounds.to.height <= 0) {
//       setEnabled(false);
//       return;
//     }

//     const ctx = gsap.context(() => {
//       gsap.set(overlay, {
//         ...bounds.from,
//         autoAlpha: 0,
//       });

//       // Timeline units are relative scroll weights because scrub is enabled.
//       const growDuration = distance * 0.88;
//       const finalHold = distance - growDuration;
//       const clock = { progress: 0 };

//       const tl = gsap.timeline({
//         scrollTrigger: {
//           trigger: stage,
//           scroller: root === window ? undefined : root as HTMLElement,

//           // Tall sections scroll naturally to their lower image before pinning.
//           start: () => {
//             bounds = measure();
//             return `top ${bounds.pinTop}px`;
//           },

//           end: () => `+=${hold + distance}`,

//           pin: true,
//           pinSpacing: true,
//           scrub: true,
//           invalidateOnRefresh: true,
//         },
//       });

//       // Phase 1: keep the complete second section unchanged.
//       if (hold > 0) {
//         tl.to(clock, {
//           progress: 1,
//           duration: hold,
//           ease: "none",
//         });
//       }

//       // Phase 2: reveal the matching photo as its frame expands.
//       tl.fromTo(
//         overlay,
//         { autoAlpha: 0 },
//         {
//           autoAlpha: 1,
//           duration: distance * 0.015,
//           ease: "none",
//           immediateRender: true,
//         },
//         hold
//       );

//       tl.fromTo(
//         overlay,
//         {
//           left: () => bounds.from.left,
//           top: () => bounds.from.top,
//           width: () => bounds.from.width,
//           height: () => bounds.from.height,
//         },
//         {
//           left: () => bounds.to.left,
//           top: () => bounds.to.top,
//           width: () => bounds.to.width,
//           height: () => bounds.to.height,
//           duration: growDuration,
//           ease: "power2.inOut",
//           immediateRender: true,
//         },
//         hold
//       );

//       // Phase 3: hold the full image briefly, then release the GSAP pin.
//       tl.to(
//         clock,
//         { progress: 2, duration: finalHold, ease: "none" },
//         hold + growDuration
//       );

//       tl.scrollTrigger?.refresh();
//     }, track);

//     // GSAP handles window scroll/resize. Observe actual card size changes too.
//     let frame = 0;
//     let lastSize = [
//       stage.offsetWidth,
//       stage.offsetHeight,
//       source.offsetWidth,
//       source.offsetHeight,
//     ].join(":");

//     const observer = new ResizeObserver(() => {
//       const size = [
//         stage.offsetWidth,
//         stage.offsetHeight,
//         source.offsetWidth,
//         source.offsetHeight,
//       ].join(":");

//       if (size === lastSize) return;
//       lastSize = size;

//       if (!frame) {
//         frame = requestAnimationFrame(() => {
//           frame = 0;
//           ScrollTrigger.refresh();
//         });
//       }
//     });

//     observer.observe(stage);
//     observer.observe(source);

//     return () => {
//       observer.disconnect();
//       if (frame) cancelAnimationFrame(frame);
//       ctx.revert(); // Revert only this component's timeline, styles and pin.
//     };
//   }, [enabled, sourceSelector, nav, hold, distance]);

//   return (
//     <div className="relative w-full min-w-0">
//       <div
//         ref={trackRef}
//         data-cinematic-track
//         className="relative w-full"
//       >
//         <div
//           ref={stageRef}
//           data-cinematic-stage
//           className="relative isolate w-full"
//           style={
//             enabled
//               ? { minHeight: `max(240px, calc(100svh - ${nav}px))` }
//               : undefined
//           }
//         >
//           <div ref={previousRef} className="relative w-full">
//             {children}
//           </div>

//           {enabled && (
//             <div
//               ref={overlayRef}
//               aria-hidden="true"
//               data-cinematic-expand
//               className="pointer-events-none invisible absolute z-20 overflow-hidden bg-[#eeecdf] opacity-0"
//               style={{ top: 0, left: 0, width: 0, height: 0 }}
//             >
//               <Image
//                 src={image}
//                 alt=""
//                 fill
//                 sizes="(min-width: 1024px) 100vw, 1px"
//                 loading="eager"
//                 className="object-cover object-center"
//               />
//             </div>
//           )}
//         </div>
//       </div>

//       {/* GSAP pinSpacing creates the scroll space automatically.
//           TravelingImageSection remains outside the pinned stage. */}
//       <div
//         data-cinematic-next
//         className="relative z-10 w-full min-w-0 bg-[#eeecdf]"
//       >
//         {nextSection}
//       </div>
//     </div>
//   );
// }
"use client";

import Image, { type StaticImageData } from "next/image";
import { useLayoutEffect, useRef, useState, type ReactNode } from "react";
import { Geist, Instrument_Serif } from "next/font/google";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

const instrumentSerif = Instrument_Serif({ weight: "400", subsets: ["latin"] });
const geist = Geist({ weight: ["400", "500"], subsets: ["latin"] });

type Props = {
  children: ReactNode;
  nextSection: ReactNode;
  image: string | StaticImageData;
  sourceSelector?: string;
  navbarHeight?: number;
  scrollDistance?: number;
  holdDistance?: number;
  /** Extra scroll space to read the content after full-screen expansion. */
  contentHoldDistance?: number;
  contentTitle?: string;
  contentDescription?: string;
};

const desktopQuery =
  "(min-width: 1024px) and (min-height: 600px) and (prefers-reduced-motion: no-preference)";

function findScrollRoot(element: HTMLElement): Window | HTMLElement {
  for (
    let parent = element.parentElement;
    parent && parent !== document.body && parent !== document.documentElement;
    parent = parent.parentElement
  ) {
    if (
      /^(auto|scroll|overlay)$/.test(getComputedStyle(parent).overflowY) &&
      parent.scrollHeight > parent.clientHeight + 1
    ) {
      return parent;
    }
  }

  return window;
}

function findSource(
  container: HTMLElement | null,
  selector: string
): HTMLElement | null {
  try {
    return container?.querySelector<HTMLElement>(selector) ?? null;
  } catch {
    return null;
  }
}

export default function CinematicImageExpand({
  children,
  nextSection,
  image,
  sourceSelector = '[data-reveal-image="right"]',
  navbarHeight = 80,
  scrollDistance = 1100,
  holdDistance = 1000,
  contentHoldDistance = 650,
  contentTitle = "Discover the art of slowing down.",
  contentDescription = "Thoughtfully designed spaces, memorable dining and the quieter details of a stay at Sahana Castle.",
}: Props) {
  const trackRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const previousRef = useRef<HTMLDivElement>(null);
  const overlayRef = useRef<HTMLDivElement>(null);
  const shadeRef = useRef<HTMLDivElement>(null);
  const copyRef = useRef<HTMLDivElement>(null);

  const [enabled, setEnabled] = useState(false);

  const nav = Number.isFinite(navbarHeight) ? Math.max(0, navbarHeight) : 80;
  const hold = Number.isFinite(holdDistance) ? Math.max(0, holdDistance) : 1000;
  const distance = Number.isFinite(scrollDistance)
    ? Math.max(300, scrollDistance)
    : 1100;

  const contentHold = Number.isFinite(contentHoldDistance)
    ? Math.max(200, contentHoldDistance)
    : 650;

  // Mobile, reduced motion, or missing source: normal page flow.
  useLayoutEffect(() => {
    const media = window.matchMedia(desktopQuery);

    const update = () => {
      setEnabled(media.matches && !!findSource(previousRef.current, sourceSelector));
    };

    update();
    media.addEventListener("change", update);

    return () => media.removeEventListener("change", update);
  }, [sourceSelector]);

  useLayoutEffect(() => {
    if (!enabled) return;

    const track = trackRef.current;
    const stage = stageRef.current;
    const overlay = overlayRef.current;
    const shade = shadeRef.current;
    const copy = copyRef.current;
    const source = findSource(previousRef.current, sourceSelector);

    if (!track || !stage || !overlay || !source || !shade || !copy) return;

    gsap.registerPlugin(ScrollTrigger);

    const root = findScrollRoot(track);
    const viewportHeight = () =>
      root instanceof HTMLElement ? root.clientHeight : window.innerHeight;

    // Read dimensions from the stable figure, not its animated inner image.
    function measure() {
      const vh = viewportHeight();
      const top = Math.min(nav, Math.max(0, vh - 240));
      const pinTop = Math.min(top, vh - stage!.offsetHeight);
      const a = stage!.getBoundingClientRect();
      const b = source!.getBoundingClientRect();

      return {
        pinTop,
        from: {
          left: b.left - a.left,
          top: b.top - a.top,
          width: b.width,
          height: b.height,
        },
        to: {
          left: 0,
          top: top - pinTop,
          width: stage!.clientWidth,
          height: vh - top,
        },
        visible:
          b.width > 0 &&
          b.height > 0 &&
          b.top - a.top + pinTop < vh &&
          b.bottom - a.top + pinTop > top,
      };
    }

    let bounds = measure();

    // Never pin an empty track or animate an offscreen source.
    if (!bounds.visible || bounds.to.width <= 0 || bounds.to.height <= 0) {
      setEnabled(false);
      return;
    }

    const ctx = gsap.context(() => {
      gsap.set(overlay, {
        ...bounds.from,
        autoAlpha: 0,
      });

      // Timeline units are relative scroll weights because scrub is enabled.
      const growDuration = distance * 0.88;
      const contentStart = hold + growDuration;
      const revealDuration = Math.min(240, contentHold * 0.55);
      const timelineEnd = hold + distance + contentHold;
      const clock = { progress: 0 };

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: stage,
          scroller: root === window ? undefined : root as HTMLElement,

          // Tall sections scroll naturally to their lower image before pinning.
          start: () => {
            bounds = measure();
            return `top ${bounds.pinTop}px`;
          },

          end: () => `+=${hold + distance + contentHold}`,

          pin: true,
          pinSpacing: true,
          scrub: true,
          invalidateOnRefresh: true,
        },
      });

      // Phase 1: keep the complete second section unchanged.
      if (hold > 0) {
        tl.to(clock, {
          progress: 1,
          duration: hold,
          ease: "none",
        });
      }

      // Phase 2: reveal the matching photo as its frame expands.
      tl.fromTo(
        overlay,
        { autoAlpha: 0 },
        {
          autoAlpha: 1,
          duration: distance * 0.015,
          ease: "none",
          immediateRender: true,
        },
        hold
      );

      tl.fromTo(
        overlay,
        {
          left: () => bounds.from.left,
          top: () => bounds.from.top,
          width: () => bounds.from.width,
          height: () => bounds.from.height,
        },
        {
          left: () => bounds.to.left,
          top: () => bounds.to.top,
          width: () => bounds.to.width,
          height: () => bounds.to.height,
          duration: growDuration,
          ease: "power2.inOut",
          immediateRender: true,
        },
        hold
      );

      // Phase 3: only when the image is fully expanded, reveal the copy.
      tl.fromTo(
        shade,
        { autoAlpha: 0 },
        {
          autoAlpha: 1,
          duration: revealDuration,
          ease: "power1.out",
          immediateRender: true,
        },
        contentStart
      );

      tl.fromTo(
        copy,
        { autoAlpha: 0, y: 26 },
        {
          autoAlpha: 1,
          y: 0,
          duration: revealDuration,
          ease: "power2.out",
          immediateRender: true,
        },
        contentStart
      );

      // Phase 4: leave the copy readable before releasing the pin.
      tl.to(
        clock,
        {
          progress: 2,
          duration: timelineEnd - contentStart - revealDuration,
          ease: "none",
        },
        contentStart + revealDuration
      );

      tl.scrollTrigger?.refresh();
    }, track);

    // GSAP handles window scroll/resize. Observe actual card size changes too.
    let frame = 0;
    let lastSize = [
      stage.offsetWidth,
      stage.offsetHeight,
      source.offsetWidth,
      source.offsetHeight,
    ].join(":");

    const observer = new ResizeObserver(() => {
      const size = [
        stage.offsetWidth,
        stage.offsetHeight,
        source.offsetWidth,
        source.offsetHeight,
      ].join(":");

      if (size === lastSize) return;
      lastSize = size;

      if (!frame) {
        frame = requestAnimationFrame(() => {
          frame = 0;
          ScrollTrigger.refresh();
        });
      }
    });

    observer.observe(stage);
    observer.observe(source);

    return () => {
      observer.disconnect();
      if (frame) cancelAnimationFrame(frame);
      ctx.revert(); // Revert only this component's timeline, styles and pin.
    };
  }, [enabled, sourceSelector, nav, hold, distance, contentHold, contentTitle, contentDescription]);

  return (
    <div className="relative w-full min-w-0">
      <div
        ref={trackRef}
        data-cinematic-track
        className="relative w-full"
      >
        <div
          ref={stageRef}
          data-cinematic-stage
          className="relative isolate w-full"
          style={
            enabled
              ? { minHeight: `max(240px, calc(100svh - ${nav}px))` }
              : undefined
          }
        >
          <div ref={previousRef} className="relative w-full">
            {children}
          </div>

          {enabled && (
            <div
              ref={overlayRef}
              data-cinematic-expand
              className="pointer-events-none invisible absolute z-20 overflow-hidden bg-[#eeecdf] opacity-0"
              style={{ top: 0, left: 0, width: 0, height: 0 }}
            >
              <Image
                src={image}
                alt=""
                fill
                sizes="(min-width: 1024px) 100vw, 1px"
                loading="eager"
                className="object-cover object-center"
              />

              {/* A soft dark gradient fades in AFTER the image expands. */}
              <div
                ref={shadeRef}
                aria-hidden="true"
                data-cinematic-shade
                className="invisible absolute inset-0 bg-gradient-to-t from-[#071810]/95 via-[#071810]/35 to-transparent opacity-0"
              />

              {/* Brand copy follows the same reversible scroll timeline. */}
              <div
                ref={copyRef}
                data-cinematic-copy
                className={`${geist.className} invisible absolute inset-x-0 bottom-0 z-10 px-8 pb-10 text-[#f5f2e8] opacity-0 lg:px-[7vw] lg:pb-[7vh]`}
              >
                <h2 className={`${instrumentSerif.className} max-w-[780px] text-balance text-[48px] leading-[0.98] lg:text-[64px] xl:text-[80px] [@media(min-width:1024px)_and_(max-height:720px)]:text-[64px]`}>
                  {contentTitle}
                </h2>
                <p className="mt-5 max-w-[540px] text-sm leading-relaxed text-[#f1eee4] lg:text-base xl:text-lg">
                  {contentDescription}
                </p>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* GSAP pinSpacing creates the scroll space automatically.
          TravelingImageSection remains outside the pinned stage. */}
      <div
        data-cinematic-next
        className="relative z-10 w-full min-w-0 bg-[#eeecdf]"
      >
        {nextSection}
      </div>
    </div>
  );
}
