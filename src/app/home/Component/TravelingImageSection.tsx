
// "use client";

// import Image, { type StaticImageData } from "next/image";
// import { Instrument_Serif } from "next/font/google";
// import { useEffect, useRef, useState, useSyncExternalStore } from "react";
// import {
//   motion,
//   useScroll,
//   useTransform,
//   useMotionValueEvent,
//   useReducedMotion,
//   type MotionValue,
// } from "motion/react";

// const instrumentSerif = Instrument_Serif({
//   weight: "400",
//   style: ["normal", "italic"],
//   subsets: ["latin"],
// });

// export type TravelingImageItem = {
//   id: string;
//   title: string;
//   description: string;
//   image: string | StaticImageData;
//   alt?: string;
// };

// type TravelingImageSectionProps = {
//   items: readonly TravelingImageItem[];
//   /** Distance between consecutive row centers, measured in viewport heights. */
//   scrollSpeed?: number;
// };

// const clamp = (value: number) => Math.min(1, Math.max(0, value));

// const ease = (value: number) => {
//   const t = clamp(value);
//   return t * t * (3 - 2 * t);
// };

// function imageSrc(image: TravelingImageItem["image"]) {
//   return typeof image === "string" ? image : image.src;
// }

// // Rows start with the image on the left, then alternate.
// function side(index: number) {
//   return index % 2 === 0 ? 25 : 75;
// }

// function getFrame(progress: number, count: number) {
//   const position = clamp(progress) * Math.max(0, count - 1);
//   const activeIndex = Math.min(count - 1, Math.floor(position + 0.5));

//   if (count < 2) {
//     return {
//       activeIndex: 0,
//       position: 0,
//       rowPosition: 0,
//       left: 25,
//       rotateY: 0,
//       rotateZ: 0,
//       scale: 1,
//       landing: 1,
//     };
//   }

//   const segment = Math.min(Math.floor(position), count - 2);
//   const local = clamp(position - segment);
//   const direction = segment % 2 === 0 ? 1 : -1;

//   // Hold the horizontal position near each destination.
//   const travel = ease((local - 0.14) / 0.72);
//   const left = side(segment) + direction * 50 * travel;
//   const turn = Math.sin(Math.PI * ease(local));

//   return {
//     activeIndex,
//     position,
//     // Ease vertically as well, while keeping the live card in the viewport.
//     rowPosition: segment + local + 0.15 * (travel - local),
//     left,
//     rotateY: direction * 58 * turn,
//     rotateZ: -direction * 5 * turn,
//     scale: 1 - 0.065 * turn,
//     landing: 1 - turn,
//   };
// }

// const desktopQuery = "(min-width: 768px) and (min-height: 480px)";

// function subscribeDesktop(callback: () => void) {
//   const media = window.matchMedia(desktopQuery);
//   media.addEventListener("change", callback);
//   return () => media.removeEventListener("change", callback);
// }

// function getDesktopSnapshot() {
//   return window.matchMedia(desktopQuery).matches;
// }

// function getServerSnapshot() {
//   return false;
// }

// export default function TravelingImageSection({
//   items,
//   scrollSpeed = 1,
// }: TravelingImageSectionProps) {
//   // No scroll target is mounted for an empty list.
//   if (!items.length) return null;

//   return <TravelingRows items={items} scrollSpeed={scrollSpeed} />;
// }

// function TravelingRows({
//   items,
//   scrollSpeed = 1,
// }: TravelingImageSectionProps) {
//   const sectionRef = useRef<HTMLElement>(null);
//   const reducedMotion = useReducedMotion() === true;
//   const desktop = useSyncExternalStore(
//     subscribeDesktop,
//     getDesktopSnapshot,
//     getServerSnapshot
//   );

//   const [activeIndex, setActiveIndex] = useState(0);
//   const [failedSrc, setFailedSrc] = useState<string | null>(null);

//   const count = items.length;
//   // One non-overlapping viewport-height row, with optional extra space between rows.
//   const spacing = Number.isFinite(scrollSpeed)
//     ? Math.max(1, scrollSpeed)
//     : 1;
//   const rowGap = (spacing - 1) * 100;

//   const { scrollYProgress } = useScroll({
//     target: sectionRef,
//     offset: ["start start", "end end"],
//   });

//   const left = useTransform(scrollYProgress, (p) =>
//     `${getFrame(p, count).left}%`
//   );

//   const top = useTransform(scrollYProgress, (p) => {
//     const frame = getFrame(p, count);
//     // Small screens keep the photo above the text; desktop follows the diagonal path.
//     const rowPosition = desktop && !reducedMotion
//       ? frame.rowPosition
//       : frame.position;
//     return `${(desktop ? 50 : 28) + 100 * spacing * rowPosition}svh`;
//   });

//   const rotateY = useTransform(scrollYProgress, (p) => getFrame(p, count).rotateY);
//   const rotateZ = useTransform(scrollYProgress, (p) => getFrame(p, count).rotateZ);
//   const scale = useTransform(scrollYProgress, (p) => getFrame(p, count).scale);

//   const outline = useTransform(scrollYProgress, (p) =>
//     `rgba(148, 118, 75, ${0.12 + 0.58 * getFrame(p, count).landing})`
//   );

//   const landingShadow = useTransform(scrollYProgress, (p) =>
//     `0 18px 48px rgba(22,35,28,${0.13 + 0.08 * getFrame(p, count).landing})`
//   );

//   useMotionValueEvent(scrollYProgress, "change", (p) => {
//     const next = getFrame(p, count).activeIndex;
//     setActiveIndex((previous) => previous === next ? previous : next);
//   });

//   useEffect(() => {
//     for (const item of items) {
//       const src = imageSrc(item.image);
//       if (!src) continue;
//       const preload = new window.Image();
//       preload.decoding = "async";
//       preload.src = src;
//     }
//   }, [items]);

//   const index = Math.min(activeIndex, count - 1);
//   const current = items[index];
//   const src = imageSrc(current.image);

//   const cardLeft = desktop
//     ? reducedMotion ? `${side(index)}%` : left
//     : "50%";

//   return (
//     <section
//       ref={sectionRef}
//       aria-label="Discover the hotel"
//       style={{
//         position: "relative",
//         isolation: "isolate",
//         width: "100%",
//         backgroundColor: "#eeecdf",
//         color: "#16231c",
//       }}
//     >
//       {/* The full, non-sticky vertical document track. */}
//       <div
//         data-traveling-track
//         style={{
//           position: "relative",
//           width: "100%",
//           maxWidth: 1440,
//           margin: "0 auto",
//         }}
//       >
//         {/* Each item now has its own actual row in normal document flow. */}
//         <div
//           style={{
//             display: "flex",
//             flexDirection: "column",
//             gap: `${rowGap}svh`,
//           }}
//         >
//           {items.map((item, rowIndex) => (
//             <TravelingRow
//               key={item.id}
//               item={item}
//               index={rowIndex}
//               count={count}
//               desktop={desktop}
//               reducedMotion={reducedMotion}
//               progress={scrollYProgress}
//             />
//           ))}
//         </div>

//         {/* ONE image card, absolute across all rows; NOT fixed or sticky. */}
//         <motion.div
//           data-traveling-anchor
//           style={{
//             position: "absolute",
//             zIndex: 20,
//             left: cardLeft,
//             top,
//             width: desktop ? "42%" : "86%",
//             height: desktop ? "min(62svh, 560px)" : "32svh",
//             transform: "translate(-50%, -50%)",
//             perspective: 1400,
//             pointerEvents: "none",
//           }}
//         >
//           <motion.div
//             data-traveling-card
//             style={{
//               position: "relative",
//               display: "block",
//               width: "100%",
//               height: "100%",
//               overflow: "hidden",
//               backgroundColor: "#d9d7cb",
//               rotateY: reducedMotion ? 0 : rotateY,
//               rotateZ: reducedMotion ? 0 : rotateZ,
//               scale: reducedMotion ? 1 : scale,
//               outline: "1px solid",
//               outlineColor: outline,
//               outlineOffset: 5,
//               boxShadow: landingShadow,
//               transformOrigin: "center",
//             }}
//           >
//             {src && (
//   <Image
//     src={src}
//     alt={current.alt ?? current.title}
//     fill
//     unoptimized
//     loading="eager"
//     sizes="(max-width: 767px) 86vw, (max-width: 1439px) 42vw, 605px"
//     onError={() => setFailedSrc(src)}
//     onLoad={() =>
//       setFailedSrc((old) => old === src ? null : old)
//     }
//     style={{
//       objectFit: "cover",
//       objectPosition: "center",
//     }}
//   />
// )}

//             {(!src || failedSrc === src) && (
//               <div
//                 style={{
//                   position: "absolute",
//                   inset: 0,
//                   display: "grid",
//                   placeItems: "center",
//                   backgroundColor: "#d9d7cb",
//                   color: "#62675d",
//                   padding: 24,
//                   textAlign: "center",
//                   fontSize: 14,
//                 }}
//               >
//                 Image unavailable. Check the image path.
//               </div>
//             )}
//           </motion.div>
//         </motion.div>
//       </div>
//     </section>
//   );
// }

// function TravelingRow({
//   item,
//   index,
//   count,
//   desktop,
//   reducedMotion,
//   progress,
// }: {
//   item: TravelingImageItem;
//   index: number;
//   count: number;
//   desktop: boolean;
//   reducedMotion: boolean;
//   progress: MotionValue<number>;
// }) {
//   // Row 1 => text right, Row 2 => text left, and so on.
//   const contentOnLeft = index % 2 === 1;

//   // A real content element for every row; visibility follows the card's landing.
//   const opacity = useTransform(progress, (p) => {
//     const distance = Math.abs(getFrame(p, count).position - index);
//     return 1 - ease((distance - 0.12) / 0.22);
//   });

//   const y = useTransform(opacity, (value) => (1 - value) * 16);

//   return (
//     <div
//       data-traveling-row={item.id}
//       style={{
//         position: "relative",
//         flexShrink: 0,
//         width: "100%",
//         height: "100svh",
//       }}
//     >
//       <motion.article
//         data-traveling-content={item.id}
//         style={{
//           position: "absolute",
//           zIndex: 10,
//           top: desktop ? 0 : "53%",
//           bottom: desktop ? 0 : "9%",
//           left: desktop ? contentOnLeft ? "5%" : "55%" : "7%",
//           width: desktop ? "40%" : "86%",
//           display: "flex",
//           flexDirection: "column",
//           justifyContent: "center",
//           opacity: reducedMotion ? 1 : opacity,
//           y: reducedMotion ? 0 : y,
//         }}
//       >
//         <p
//           style={{
//             margin: "0 0 16px",
//             fontSize: 11,
//             letterSpacing: "0.23em",
//             textTransform: "uppercase",
//             color: "#94764b",
//           }}
//         >
//           {String(index + 1).padStart(2, "0")} / {String(count).padStart(2, "0")}
//         </p>

//         <h2
//           className={instrumentSerif.className}
//           style={{
//             margin: 0,
//             fontWeight: 400,
//             fontSize: desktop ? "clamp(40px, 4.5vw, 72px)" : "clamp(30px, 8vw, 46px)",
//             lineHeight: 1.04,
//             letterSpacing: "-0.025em",
//           }}
//         >
//           {item.title}
//         </h2>

//         <p
//           style={{
//             marginTop: 20,
//             maxWidth: 460,
//             color: "#62675d",
//             fontSize: desktop ? 17 : 14,
//             lineHeight: 1.7,
//           }}
//         >
//           {item.description}
//         </p>
//       </motion.article>
//     </div>
//   );
// }
"use client";

import Image, { type StaticImageData } from "next/image";
import { Instrument_Serif } from "next/font/google";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import {
  motion,
  AnimatePresence,
  useScroll,
  useTransform,
  useMotionValueEvent,
  useReducedMotion,
  type MotionValue,
} from "motion/react";

const instrumentSerif = Instrument_Serif({
  weight: "400",
  style: ["normal", "italic"],
  subsets: ["latin"],
});

export type TravelingImageItem = {
  id: string;
  title: string;
  description: string;
  image: string | StaticImageData;
  alt?: string;
};

type TravelingImageSectionProps = {
  items: readonly TravelingImageItem[];
  /** Distance between consecutive row centers, measured in viewport heights. */
  scrollSpeed?: number;
};

const clamp = (value: number) => Math.min(1, Math.max(0, value));

const ease = (value: number) => {
  const t = clamp(value);
  return t * t * (3 - 2 * t);
};

function imageSrc(image: TravelingImageItem["image"]) {
  return typeof image === "string" ? image : image.src;
}

// Rows start with the image on the left, then alternate.
function side(index: number) {
  return index % 2 === 0 ? 25 : 75;
}

function getFrame(progress: number, count: number) {
  const position = clamp(progress) * Math.max(0, count - 1);
  const activeIndex = Math.min(count - 1, Math.floor(position + 0.5));

  if (count < 2) {
    return {
      activeIndex: 0,
      position: 0,
      rowPosition: 0,
      left: 25,
      rotateY: 0,
      rotateZ: 0,
      scale: 1,
      landing: 1,
    };
  }

  const segment = Math.min(Math.floor(position), count - 2);
  const local = clamp(position - segment);
  const direction = segment % 2 === 0 ? 1 : -1;

  // Hold the horizontal position near each destination.
  const travel = ease((local - 0.14) / 0.72);
  const left = side(segment) + direction * 50 * travel;
  const turn = Math.sin(Math.PI * ease(local));

  return {
    activeIndex,
    position,
    // Ease vertically as well, while keeping the live card in the viewport.
    rowPosition: segment + local + 0.15 * (travel - local),
    left,
    rotateY: direction * 58 * turn,
    rotateZ: -direction * 5 * turn,
    scale: 1 - 0.065 * turn,
    landing: 1 - turn,
  };
}

const desktopQuery = "(min-width: 768px) and (min-height: 480px)";

function subscribeDesktop(callback: () => void) {
  const media = window.matchMedia(desktopQuery);
  media.addEventListener("change", callback);
  return () => media.removeEventListener("change", callback);
}

function getDesktopSnapshot() {
  return window.matchMedia(desktopQuery).matches;
}

function getServerSnapshot() {
  return false;
}

export default function TravelingImageSection({
  items,
  scrollSpeed = 1,
}: TravelingImageSectionProps) {
  // No scroll target is mounted for an empty list.
  if (!items.length) return null;

  return <TravelingRows items={items} scrollSpeed={scrollSpeed} />;
}

function TravelingRows({
  items,
  scrollSpeed = 1,
}: TravelingImageSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const reducedMotion = useReducedMotion() === true;
  const desktop = useSyncExternalStore(
    subscribeDesktop,
    getDesktopSnapshot,
    getServerSnapshot
  );

  const [activeIndex, setActiveIndex] = useState(0);
  const [failedSrc, setFailedSrc] = useState<string | null>(null);

  const count = items.length;
  // One non-overlapping viewport-height row, with optional extra space between rows.
  const spacing = Number.isFinite(scrollSpeed)
    ? Math.max(1, scrollSpeed)
    : 1;
  const rowGap = (spacing - 1) * 100;

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"],
  });

  const left = useTransform(scrollYProgress, (p) =>
    `${getFrame(p, count).left}%`
  );

  const top = useTransform(scrollYProgress, (p) => {
    const frame = getFrame(p, count);
    // Small screens keep the photo above the text; desktop follows the diagonal path.
    const rowPosition = desktop && !reducedMotion
      ? frame.rowPosition
      : frame.position;
    return `${(desktop ? 50 : 28) + 100 * spacing * rowPosition}svh`;
  });

  const rotateY = useTransform(scrollYProgress, (p) => getFrame(p, count).rotateY);
  const rotateZ = useTransform(scrollYProgress, (p) => getFrame(p, count).rotateZ);
  const scale = useTransform(scrollYProgress, (p) => getFrame(p, count).scale);

  const outline = useTransform(scrollYProgress, (p) =>
    `rgba(148, 118, 75, ${0.12 + 0.58 * getFrame(p, count).landing})`
  );

  const landingShadow = useTransform(scrollYProgress, (p) =>
    `0 18px 48px rgba(22,35,28,${0.13 + 0.08 * getFrame(p, count).landing})`
  );

  useMotionValueEvent(scrollYProgress, "change", (p) => {
    const next = getFrame(p, count).activeIndex;
    setActiveIndex((previous) => previous === next ? previous : next);
  });

  useEffect(() => {
    for (const item of items) {
      const src = imageSrc(item.image);
      if (!src) continue;
      const preload = new window.Image();
      preload.decoding = "async";
      preload.src = src;
    }
  }, [items]);

  const index = Math.min(activeIndex, count - 1);
  const current = items[index];
  const src = imageSrc(current.image);

  const cardLeft = desktop
    ? reducedMotion ? `${side(index)}%` : left
    : "50%";

  return (
    <section
      ref={sectionRef}
      aria-label="Discover the hotel"
      style={{
        position: "relative",
        isolation: "isolate",
        width: "100%",
        backgroundColor: "#102018",
        color: "#f5f2e8",
      }}
    >
      {/* Bound the sticky background to this section, never the footer.
          Absolute positioning keeps it out of the scroll track's layout. */}
      <div
        aria-hidden="true"
        data-traveling-background-boundary
        className="pointer-events-none absolute inset-0 z-0 overflow-clip"
      >
        <div
          data-traveling-background
          className="sticky top-0 h-[100svh] w-full overflow-hidden bg-[#102018]"
        >
        <AnimatePresence initial={false} mode="sync">
          <motion.div
            key={current.id}
            data-traveling-bg-image={current.id}
            className="absolute inset-0 overflow-hidden"
            initial={{ opacity: reducedMotion ? 1 : 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: reducedMotion ? 0 : 0.75, ease: "easeInOut" }}
          >
            <div
              className="absolute inset-[-5%] bg-cover bg-center bg-no-repeat blur-[22px]"
              style={{
                backgroundImage: src ? `url(${JSON.stringify(src)})` : undefined,
              }}
            />
          </motion.div>
        </AnimatePresence>

        {/* Keep the background visible but dark enough for readable glass text. */}
        <div className="absolute inset-0 z-10 bg-[#081810]/40" />
        <div className="absolute inset-0 z-10 bg-gradient-to-b from-[#081810]/30 via-transparent to-[#081810]/45" />
        </div>
      </div>

      {/* The full, non-sticky vertical document track. */}
      <div
        data-traveling-track
        style={{
          position: "relative",
          width: "100%",
          maxWidth: 1440,
          margin: "0 auto",
          zIndex: 1,
        }}
      >
        {/* Each item now has its own actual row in normal document flow. */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: `${rowGap}svh`,
          }}
        >
          {items.map((item, rowIndex) => (
            <TravelingRow
              key={item.id}
              item={item}
              index={rowIndex}
              count={count}
              desktop={desktop}
              reducedMotion={reducedMotion}
              progress={scrollYProgress}
            />
          ))}
        </div>

        {/* ONE image card, absolute across all rows; NOT fixed or sticky. */}
        <motion.div
          data-traveling-anchor
          style={{
            position: "absolute",
            zIndex: 20,
            left: cardLeft,
            top,
            width: desktop ? "42%" : "86%",
            height: desktop ? "min(62svh, 560px)" : "32svh",
            transform: "translate(-50%, -50%)",
            perspective: 1400,
            pointerEvents: "none",
          }}
        >
          <motion.div
            data-traveling-card
            style={{
              position: "relative",
              display: "block",
              width: "100%",
              height: "100%",
              overflow: "hidden",
              backgroundColor: "#d9d7cb",
              rotateY: reducedMotion ? 0 : rotateY,
              rotateZ: reducedMotion ? 0 : rotateZ,
              scale: reducedMotion ? 1 : scale,
              outline: "1px solid",
              outlineColor: outline,
              outlineOffset: 5,
              boxShadow: landingShadow,
              transformOrigin: "center",
            }}
          >
            {src && (
              <Image
                src={src}
                alt={current.alt ?? current.title}
                fill
                unoptimized
                loading="eager"
                sizes="(max-width: 767px) 86vw, (max-width: 1439px) 42vw, 605px"
                onError={() => setFailedSrc(src)}
                onLoad={() =>
                  setFailedSrc((old) => old === src ? null : old)
                }
                style={{
                  objectFit: "cover",
                  objectPosition: "center",
                }}
              />
            )}

            {(!src || failedSrc === src) && (
              <div
                style={{
                  position: "absolute",
                  inset: 0,
                  display: "grid",
                  placeItems: "center",
                  backgroundColor: "#d9d7cb",
                  color: "#62675d",
                  padding: 24,
                  textAlign: "center",
                  fontSize: 14,
                }}
              >
                Image unavailable. Check the image path.
              </div>
            )}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

function TravelingRow({
  item,
  index,
  count,
  desktop,
  reducedMotion,
  progress,
}: {
  item: TravelingImageItem;
  index: number;
  count: number;
  desktop: boolean;
  reducedMotion: boolean;
  progress: MotionValue<number>;
}) {
  // Row 1 => text right, Row 2 => text left, and so on.
  const contentOnLeft = index % 2 === 1;

  // A real content element for every row; visibility follows the card's landing.
  const opacity = useTransform(progress, (p) => {
    const distance = Math.abs(getFrame(p, count).position - index);
    return 1 - ease((distance - 0.12) / 0.22);
  });

  const y = useTransform(opacity, (value) => (1 - value) * 16);

  return (
    <div
      data-traveling-row={item.id}
      style={{
        position: "relative",
        flexShrink: 0,
        width: "100%",
        height: "100svh",
      }}
    >
      <motion.article
        data-traveling-content={item.id}
        style={{
          position: "absolute",
          zIndex: 10,
          top: desktop ? 0 : "48%",
          bottom: desktop ? 0 : "5%",
          left: desktop ? contentOnLeft ? "5%" : "55%" : "7%",
          width: desktop ? "40%" : "86%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          opacity: reducedMotion ? 1 : opacity,
          y: reducedMotion ? 0 : y,
        }}
      >
        {/* Only the content panel receives the frosted-glass finish. */}
        <div
          data-traveling-glass={item.id}
          className="w-full rounded-2xl border border-white/25 bg-[#14251e]/35 shadow-[0_16px_44px_rgba(0,0,0,0.28)] backdrop-blur-xl"
          style={{
            padding: desktop
              ? "clamp(24px, 3vw, 42px)"
              : "clamp(12px, 4vw, 26px)",
          }}
        >
        <p
          style={{
            margin: desktop ? "0 0 16px" : "0 0 10px",
            fontSize: 11,
            letterSpacing: "0.23em",
            textTransform: "uppercase",
            color: "#e2c38c",
          }}
        >
          {String(index + 1).padStart(2, "0")} / {String(count).padStart(2, "0")}
        </p>

        <h2
          className={instrumentSerif.className}
          style={{
            margin: 0,
            fontWeight: 400,
            fontSize: desktop ? "clamp(36px, 4vw, 66px)" : "clamp(28px, 7vw, 42px)",
            color: "#f5f2e8",
            lineHeight: 1.04,
            letterSpacing: "-0.025em",
          }}
        >
          {item.title}
        </h2>

        <p
          style={{
            margin: desktop ? "20px 0 0" : "12px 0 0",
            maxWidth: 460,
            color: "#f0eee7",
            fontSize: desktop ? 16 : 13,
            lineHeight: desktop ? 1.7 : 1.5,
          }}
        >
          {item.description}
        </p>
        </div>
      </motion.article>
    </div>
  );
}
