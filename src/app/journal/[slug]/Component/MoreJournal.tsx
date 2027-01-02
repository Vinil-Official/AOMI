"use client";

import Image from "next/image";
import Link from "next/link";
import { Geist, Instrument_Serif } from "next/font/google";
import { useEffect, useRef, useState } from "react";
import Section from "../../../../../Components/Section";
import { journalData } from "./JournalDB";

const geist = Geist({ weight: ["400", "500"], subsets: ["latin"] });
const instrumentSerif = Instrument_Serif({
  weight: "400",
  style: ["normal", "italic"],
  subsets: ["latin"],
});

type MoreJournalProps = { currentSlug?: string };

const formatNumber = (n: number) => String(n).padStart(2, "0");

// Only this carousel uses these scoped rules. They protect card layout
// from any global flex/grid/width overrides in the existing project.
const railStyles = `
  .more-journal .mj-heading { display: flex; flex-wrap: wrap; align-items: flex-end; justify-content: space-between; column-gap: 24px; row-gap: 16px; margin-bottom: 32px; }
  .more-journal .mj-eyebrow { margin: 0 0 10px; color: #B49A65; font-size: 10px; letter-spacing: .25em; text-transform: uppercase; }
  .more-journal .mj-title { margin: 0; font-size: clamp(35px, 4vw, 48px); line-height: 1.04; font-weight: 400; }
  .more-journal .mj-controls { display:flex; align-items:center; gap: 16px; }
  .more-journal .mj-hint { font-size: 12px; color: #62675d; margin: 0; }
  .more-journal .mj-counter { font-size: 11px; letter-spacing: .16em; white-space: nowrap; margin: 0; color: #94764b; }
  .more-journal .mj-controls button { display: inline-flex; align-items: center; justify-content: center; width: 40px; height: 40px; flex: 0 0 40px; border: 0; border-left: 1px solid #d6d4c8; background: transparent; color: #94764b; font-size: 23px; cursor: pointer; }
  .more-journal .mj-controls button:disabled { opacity: .35; cursor: not-allowed; }
  .more-journal .mj-controls button:hover:not(:disabled) { background: #102018; color: #fff; }

  .more-journal .mj-track {
    --mj-gap: 20px;
    --mj-card-width: 100%;
    position: relative;
    display: flex !important;
    flex-direction: row !important;
    flex-wrap: nowrap !important;
    align-items: stretch;
    width: 100%;
    min-width: 0;
    gap: var(--mj-gap);
    overflow-x: auto !important;
    overflow-y: hidden;
    scroll-snap-type: x mandatory;
    scrollbar-width: none;
    padding: 0 0 8px !important;
    overscroll-behavior-inline: contain;
  }
  .more-journal .mj-track::-webkit-scrollbar { display: none; }

  .more-journal .mj-track > .mj-card {
    box-sizing: border-box !important;
    flex: 0 0 var(--mj-card-width) !important;
    width: var(--mj-card-width) !important;
    max-width: var(--mj-card-width) !important;
    min-width: 0 !important;
    border: 1px solid #d6d4c8 !important;
    background: #f7f6f0 !important;
    padding: 12px !important;
    scroll-snap-align: start;
  }
  .more-journal .mj-track > .mj-card[data-current="true"] { border-color: #B49A65 !important; }
  .more-journal .mj-card-link { display: block; width: 100%; height: 100%; color: inherit; text-decoration: none; }
  .more-journal .mj-photo { position: relative; width: 100%; aspect-ratio: 16/10; overflow: hidden; background: #d6d4c8; }
  .more-journal .mj-photo img { object-fit: cover; transition: transform .6s ease; }
  .more-journal .mj-card:hover .mj-photo img { transform: scale(1.04); }
  .more-journal .mj-card-copy { padding: 14px 0 4px !important; }
  .more-journal .mj-issue { margin: 0 0 7px; font-size: 10px; letter-spacing: .16em; color: #B49A65; text-transform: uppercase; }
  .more-journal .mj-card-title { margin: 0; color: #16231c; font-weight: 400; font-size: clamp(22px, 2vw, 28px); line-height: 1.16; overflow-wrap: anywhere; transition: color .25s; }
  .more-journal .mj-card:hover .mj-card-title { color: #94764b; }
  .more-journal .mj-progress { height: 1px; width: 100%; margin-top: 22px; background: #B49A6540; }
  .more-journal .mj-progress-fill { width: 100%; height: 100%; transform: scaleX(0); transform-origin: left; background: #B49A65; will-change: transform; }
  .more-journal .mj-card-link:focus-visible, .more-journal .mj-controls button:focus-visible, .more-journal .mj-track:focus-visible { outline: 2px solid #94764b; outline-offset: -2px; }

  @media (min-width: 768px) {
    .more-journal .mj-track { --mj-card-width: calc((100% - var(--mj-gap)) / 2); }
  }
  @media (min-width: 1024px) {
    .more-journal .mj-track { --mj-gap: 24px; --mj-card-width: calc((100% - 2 * var(--mj-gap)) / 3); }
    .more-journal .mj-heading { margin-bottom: 40px; }
  }
  @media (prefers-reduced-motion: reduce) {
    .more-journal .mj-photo img, .more-journal .mj-card-title { transition: none; }
    .more-journal .mj-card:hover .mj-photo img { transform: none; }
  }
`;

export default function MoreJournal({ currentSlug }: MoreJournalProps) {
  const viewportRef = useRef<HTMLDivElement>(null);
  const progressBarRef = useRef<HTMLDivElement>(null);

  const [activeIndex, setActiveIndex] = useState(0);
  const [visibleCount, setVisibleCount] = useState(1);
  const [atStart, setAtStart] = useState(true);
  const [atEnd, setAtEnd] = useState(true);
  const [hasOverflow, setHasOverflow] = useState(false);

  const total = journalData.length;

  useEffect(() => {
    const viewport = viewportRef.current;
    const progressBar = progressBarRef.current;
    if (!viewport || !progressBar) return;

    let frame = 0;

    function update() {
      frame = 0;
      if (!viewport || !progressBar) return;

      const first = viewport.children[0] as HTMLElement | undefined;
      const second = viewport.children[1] as HTMLElement | undefined;
      if (!first) return;

      const step = second
        ? second.offsetLeft - first.offsetLeft
        : first.offsetWidth;

      const maximum = Math.max(viewport.scrollWidth - viewport.clientWidth, 0);
      const position = Math.max(0, Math.min(viewport.scrollLeft, maximum));
      const maxSteps = step > 0 ? Math.round(maximum / step) : 0;
      const firstVisible = step > 0 ? Math.min(Math.round(position / step), maxSteps) : 0;
      const visible = Math.max(1, Math.min(total, total - maxSteps));
      const progress = maximum > 0 ? position / maximum : 1;
      const base = visible / Math.max(total, 1);

      progressBar.style.transform = `scaleX(${base + progress * (1 - base)})`;

      setActiveIndex(firstVisible);
      setVisibleCount(visible);
      setHasOverflow(maximum > 2);
      setAtStart(position <= 2);
      setAtEnd(position >= maximum - 2);
    }

    function schedule() {
      if (!frame) frame = requestAnimationFrame(update);
    }

    const observer = new ResizeObserver(schedule);
    observer.observe(viewport);
    Array.from(viewport.children).forEach((child) => observer.observe(child));
    viewport.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    schedule();

    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      viewport.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, [total]);

  function moveSlide(direction: number) {
    const viewport = viewportRef.current;
    if (!viewport) return;

    const first = viewport.children[0] as HTMLElement | undefined;
    const second = viewport.children[1] as HTMLElement | undefined;
    if (!first) return;

    const step = second
      ? second.offsetLeft - first.offsetLeft
      : first.offsetWidth;

    viewport.scrollBy({
      left: direction * step,
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
        ? "instant"
        : "smooth",
    });
  }

  if (total === 0) return null;

  return (
    <Section className={`${geist.className} bg-[#f5f2e8] py-12 text-[#16231c] lg:py-16`}>
      <style>{railStyles}</style>
      <div className="more-journal w-full min-w-0">
        <div className="mj-heading">
          <div>
            <p className="mj-eyebrow">THE BEACH BAY JOURNAL</p>
            <h2 className={`${instrumentSerif.className} mj-title`}>
              More coastal <span className="italic">dispatches</span>
            </h2>
          </div>

          {hasOverflow ? (
            <div className="mj-controls">
              <p className="mj-counter" aria-live="polite">
                {formatNumber(activeIndex + 1)}–{formatNumber(Math.min(total, activeIndex + visibleCount))} / {formatNumber(total)}
              </p>
              <button type="button" aria-label="Previous articles" onClick={() => moveSlide(-1)} disabled={atStart}>‹</button>
              <button type="button" aria-label="Next articles" onClick={() => moveSlide(1)} disabled={atEnd}>›</button>
            </div>
          ) : (
            <p className="mj-hint">Select an issue below to read.</p>
          )}
        </div>

        <div ref={viewportRef} className="mj-track" tabIndex={0} aria-label="More journal articles">
          {journalData.map((item) => (
            <article
              key={item.id}
              className="mj-card"
              data-current={currentSlug === item.slug}
            >
              <Link
                href={`/journal/${item.slug}`}
                aria-current={currentSlug === item.slug ? "page" : undefined}
                className="mj-card-link"
              >
                <div className="mj-photo">
                  <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    sizes="(max-width: 767px) 100vw, (max-width: 1023px) 50vw, 33vw"
                    className="object-cover"
                  />
                </div>
                <div className="mj-card-copy">
                  <p className="mj-issue">Issue {item.issue} · {item.category}</p>
                  <h3 className={`${instrumentSerif.className} mj-card-title`}>{item.title}</h3>
                </div>
              </Link>
            </article>
          ))}
        </div>

        <div className="mj-progress">
          <div ref={progressBarRef} className="mj-progress-fill" aria-hidden="true" />
        </div>
      </div>
    </Section>
  );
}
