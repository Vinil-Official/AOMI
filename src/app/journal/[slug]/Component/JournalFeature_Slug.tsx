"use client";

import { useId, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Geist, Instrument_Serif } from "next/font/google";
import { motion, useReducedMotion } from "motion/react";
import {
  ArrowUp,
  ArrowDown,
  ArrowUpRight,
  Bookmark,
  Share2,
  Download,
} from "lucide-react";
import Section from "../../../../../Components/Section";
import type { JournalArticle } from "./JournalDB";

const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
});

const geist = Geist({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

type JournalFeatureProps = {
  article: JournalArticle;
  index: number;
  total: number;
  previousHref?: string;
  nextHref?: string;
};

// Local editorial grid uses the width supplied by the common Section.
// Container units preserve the reference proportions even on smaller laptops.
const editorialStyles = `
  .jh-editorial { container-type: inline-size; width: 100%; }
  .jh-grid { display: grid; position: relative; isolation: isolate; grid-template-columns: minmax(0,1fr); }
  .jh-panel { display: none; }
  .jh-nav { display: flex; gap: 10px; align-items: center; margin-bottom: 20px; }
  .jh-icon {
    display: inline-flex; align-items: center; justify-content: center;
    flex-shrink: 0; width: 34px; height: 34px; border: 1px solid #d6d4c8;
    border-radius: 50%; color: #16231c; background: transparent;
    cursor: pointer; text-decoration: none; transition: background-color .25s, color .25s;
  }
  .jh-icon:hover:not(:disabled) { color: #f7f6f0; background: #102018; }
  .jh-icon:disabled { opacity: .35; cursor: not-allowed; }
  .jh-icon:focus-visible, .jh-read:focus-visible { outline: 2px solid #a48754; outline-offset: 4px; }
  .jh-icon[aria-pressed="true"] { color: #a48754; border-color: #a48754; }
  .jh-counter { margin: 0; color: #777a6d; font-size: 10px; letter-spacing: .16em; white-space: nowrap; }
  .jh-cover {
    width: 100%; max-width: 320px; margin-inline: auto; align-self: start;
    position: relative; aspect-ratio: 3/4; overflow: hidden;
    background: #d6d4c8; box-shadow: 0 22px 36px -18px #16231c55;
  }
  .jh-cover img { object-fit: cover; }
  .jh-header { min-width: 0; padding: 26px 0 24px; }
  .jh-kicker { margin: 0 0 13px; font-size: 10px; font-weight: 500; letter-spacing: .22em; text-transform: uppercase; color: #a48754; }
  .jh-title { margin: 0; font-size: 39px; font-weight: 400; line-height: 1.03; overflow-wrap: anywhere; }
  .jh-author { margin: 16px 0 0; font-weight: 500; font-size: 13px; line-height: 1.5; }
  .jh-intro { margin: 11px 0 0; font-style: italic; font-size: 12px; line-height: 1.65; color: #62675d; }
  .jh-actions { min-width: 0; background: #f7f6f0; padding: 20px 20px 0; }
  .jh-action-row { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 12px; padding-bottom: 20px; border-bottom: 1px solid #d6d4c880; }
  .jh-action-icons { display: flex; gap: 8px; align-items: center; }
  .jh-action-icons .jh-icon { width: 32px; height: 32px; border-color: #deddd280; }
  .jh-read { background: #102018; color: #f5f2e8; padding: 11px 18px; border: 0; border-radius: 999px; font-size: 11px; font-weight: 600; display: inline-flex; align-items: center; gap: 10px; cursor: pointer; }
  .jh-read:hover { background: #34463a; }
  .jh-status { margin: 9px 0 0; font-size: 11px; color: #62675d; }
  .jh-status:empty { margin: 0; }
  .jh-body { min-width: 0; display: grid; gap: 32px; background: #f7f6f0; padding: 30px 20px 40px; }
  .jh-article { min-width: 0; scroll-margin-top: 104px; outline: none; }
  .jh-label { margin: 0 0 13px; font-size: 13px; font-weight: 600; line-height: 1.4; }
  .jh-copy { display: grid; gap: 15px; font-size: 12px; line-height: 1.85; color: #62675d; }
  .jh-copy p, .jh-meta p { margin: 0; }
  .jh-review { display: flex; align-items: flex-start; gap: 12px; margin-top: 28px; padding-top: 20px; border-top: 1px solid #d6d4c880; }
  .jh-avatar { display: flex; align-items: center; justify-content: center; width: 34px; height: 34px; flex-shrink: 0; border-radius: 50%; background: #102018; font-size: 10px; color: #d3af70; }
  .jh-review-name { margin: 0 0 6px; font-size: 12px; font-weight: 500; }
  .jh-quote { margin: 0; max-width: 420px; font-size: 11px; font-style: italic; line-height: 1.75; color: #62675d; }
  .jh-meta { display: grid; align-content: start; gap: 24px; min-width: 0; }
  .jh-meta .jh-label { margin-bottom: 8px; }
  .jh-meta p { font-size: 11px; line-height: 1.8; color: #62675d; white-space: pre-line; }

  @container (min-width: 580px) {
    .jh-grid {
      grid-template-columns: 11.8% 28.2% 5.6% minmax(0,1fr);
      grid-template-rows: minmax(28.3cqw,auto) minmax(10.2cqw,auto) auto;
      align-items: start;
    }
    .jh-panel { display: block; grid-column: 1 / -1; grid-row: 2 / 4; align-self: stretch; z-index: -1; background: #f7f6f0; pointer-events: none; }
    .jh-nav { grid-column: 1; grid-row: 1; flex-direction: column; justify-self: center; gap: 1.1cqw; margin: 5.2cqw 0 0; }
    .jh-icon { width: clamp(25px,3.6cqw,44px); height: clamp(25px,3.6cqw,44px); }
    .jh-counter { margin-top: .5cqw; font-size: clamp(8px,.95cqw,11px); }
    .jh-cover { grid-column: 2; grid-row: 1 / 3; max-width: none; }
    .jh-header { grid-column: 4; grid-row: 1; padding: 1.4cqw 4.5cqw 2cqw 0; }
    .jh-kicker { margin-bottom: 1.6cqw; font-size: clamp(8px,.95cqw,12px); }
    .jh-title { font-size: clamp(29px,5.15cqw,62px); }
    .jh-author { font-size: clamp(10px,1.32cqw,16px); margin-top: 2cqw; }
    .jh-intro { font-size: clamp(10px,1.22cqw,15px); margin-top: 1.3cqw; }
    .jh-actions { grid-column: 4; grid-row: 2; align-self: stretch; padding: 0 4.5cqw 0 0; background: transparent; display: flex; flex-direction: column; }
    .jh-action-row { flex: 1; padding: 3.1cqw 0 2.4cqw; gap: 8px; }
    .jh-action-icons { gap: .9cqw; }
    .jh-action-icons .jh-icon { width: clamp(23px,3.4cqw,41px); height: clamp(23px,3.4cqw,41px); }
    .jh-read { padding: 1.2cqw 2.4cqw; font-size: clamp(9px,1.1cqw,13px); }
    .jh-status { margin-top: .5cqw; }
    .jh-status:empty { margin: 0; }
    .jh-body { grid-column: 1 / -1; grid-row: 3; grid-template-columns: minmax(0,1.65fr) minmax(0,.88fr); gap: 12cqw; background: transparent; padding: 5.5cqw 4.5cqw 6.1cqw; }
    .jh-label { margin-bottom: 1.7cqw; font-size: clamp(11px,1.32cqw,16px); }
    .jh-copy { gap: 1.7cqw; font-size: clamp(10px,1.25cqw,15px); line-height: 1.85; }
    .jh-meta { gap: 3.3cqw; }
    .jh-meta .jh-label { margin-bottom: 1.15cqw; }
    .jh-meta p { font-size: clamp(10px,1.15cqw,14px); }
    .jh-review { gap: 1.5cqw; margin-top: 3.8cqw; padding-top: 2.7cqw; }
    .jh-avatar { width: clamp(28px,3.65cqw,44px); height: clamp(28px,3.65cqw,44px); }
    .jh-review-name { font-size: clamp(10px,1.2cqw,14px); }
    .jh-quote { font-size: clamp(10px,1.15cqw,14px); max-width: 39cqw; }
  }

  @media (prefers-reduced-motion: reduce) {
    .jh-icon, .jh-read { transition: none; }
  }
`;

export default function JournalFeature({
  article,
  index,
  total,
  previousHref,
  nextHref,
}: JournalFeatureProps) {
  const [bookmarked, setBookmarked] = useState(false);
  const [message, setMessage] = useState("");
  const descriptionRef = useRef<HTMLElement>(null);
  const descriptionId = useId();
  const reduceMotion = useReducedMotion();

  function toggleBookmark() {
    setBookmarked((old) => !old);
    setMessage(bookmarked ? "Bookmark removed" : "Article bookmarked");
  }

  async function shareArticle() {
    const url = window.location.href;
    try {
      if (navigator.share) {
        await navigator.share({ title: article.title, text: article.intro, url });
        setMessage("Shared");
      } else if (navigator.clipboard) {
        await navigator.clipboard.writeText(url);
        setMessage("Article link copied");
      } else {
        setMessage("Copy the article URL from your address bar.");
      }
    } catch (error) {
      if (error instanceof DOMException && error.name === "AbortError") return;
      setMessage("Unable to share. Copy the address bar link.");
    }
  }

  function downloadArticle() {
    const content = [
      article.title,
      "By " + article.author,
      article.intro,
      ...article.description,
      "Contributors: " + article.contributors,
    ].join("\n\n");
    const url = URL.createObjectURL(new Blob([content], { type: "text/plain;charset=utf-8" }));
    const link = document.createElement("a");
    link.href = url;
    link.download = article.slug + ".txt";
    document.body.appendChild(link);
    link.click();
    link.remove();
    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  const reveal = {
    initial: reduceMotion ? (false as const) : { opacity: 0.65, y: 8 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: reduceMotion ? 0 : 0.45, ease: "easeOut" as const },
  };

  return (
    <Section
      id="journal-feature"
      className={`${geist.className} bg-[#eeecdf] pt-28 pb-14 text-[#16231c] lg:pt-32 lg:pb-16`}
    >
      <style>{editorialStyles}</style>

      {/* Section supplies all outer width and horizontal margins. */}
      <div className="jh-editorial">
        <div className="jh-grid">
          <div className="jh-panel" aria-hidden="true" />

          {/* Left navigation */}
          <div className="jh-nav">
            {previousHref ? (
              <Link href={previousHref} className="jh-icon" aria-label="Previous article">
                <ArrowUp size={15} strokeWidth={1.4} />
              </Link>
            ) : (
              <button type="button" className="jh-icon" disabled aria-label="Previous article">
                <ArrowUp size={15} strokeWidth={1.4} />
              </button>
            )}
            {nextHref ? (
              <Link href={nextHref} className="jh-icon" aria-label="Next article">
                <ArrowDown size={15} strokeWidth={1.4} />
              </Link>
            ) : (
              <button type="button" className="jh-icon" disabled aria-label="Next article">
                <ArrowDown size={15} strokeWidth={1.4} />
              </button>
            )}
            <p className="jh-counter">
              {String(index + 1).padStart(2, "0")} / {String(total).padStart(2, "0")}
            </p>
          </div>

          {/* Cover overlaps the cream editorial panel */}
          <motion.div
  key={article.slug + "-cover"}
  {...reveal}
  className="jh-cover shadow-[2px_2px_0_#c4bbaa,4px_4px_0_#b3ab99,10px_15px_25px_-5px_rgba(22,35,28,0.25),5px_35px_45px_-18px_rgba(22,35,28,0.35)]!"
>
  <Image
    src={article.image}
    alt={article.title}
    fill
    sizes="(max-width: 699px) 320px, (max-width: 1023px) 180px, (max-width: 1279px) 260px, 340px"
    className="object-cover"
  />
</motion.div>

          {/* Right header */}
          <motion.header key={article.slug + "-heading"} {...reveal} className="jh-header">
            <p className="jh-kicker">{article.category} · Issue {article.issue}</p>
            <h1 className={`${instrumentSerif.className} jh-title`}>{article.title}</h1>
            <p className="jh-author">{article.author}</p>
            <p className="jh-intro">{article.intro}</p>
          </motion.header>

          {/* Action toolbar */}
          <div className="jh-actions">
            <div className="jh-action-row">
              <button
                type="button"
                className="jh-read"
                aria-controls={descriptionId}
                onClick={() => {
                  descriptionRef.current?.scrollIntoView({
                    behavior: reduceMotion ? "instant" : "smooth",
                    block: "start",
                  });
                  descriptionRef.current?.focus({ preventScroll: true });
                }}
              >
                Start reading <ArrowUpRight size={14} strokeWidth={1.5} />
              </button>

              <div className="jh-action-icons">
                <button type="button" className="jh-icon" aria-label={bookmarked ? "Remove bookmark" : "Bookmark article"} aria-pressed={bookmarked} onClick={toggleBookmark}>
                  <Bookmark size={14} strokeWidth={1.35} fill={bookmarked ? "currentColor" : "none"} />
                </button>
                <button type="button" className="jh-icon" aria-label="Share article" onClick={shareArticle}>
                  <Share2 size={14} strokeWidth={1.35} />
                </button>
                
              </div>
            </div>
            <p role="status" className="jh-status">{message}</p>
          </div>

          {/* Description and editorial details */}
          <motion.div key={article.slug + "-body"} {...reveal} className="jh-body">
            <article ref={descriptionRef} id={descriptionId} tabIndex={-1} className="jh-article">
              <h2 className="jh-label">Description</h2>

              <div className="jh-copy">
                {article.description.map((paragraph, paragraphIndex) => (
                  <p key={paragraphIndex}>{paragraph}</p>
                ))}
              </div>

              {article.review && (
                <div className="jh-review">
                  <div className={`${instrumentSerif.className} jh-avatar`}>{article.review.initials}</div>
                  <div>
                    <p className="jh-review-name">{article.review.name}</p>
                    <blockquote className="jh-quote">“{article.review.quote}”</blockquote>
                  </div>
                </div>
              )}
            </article>

          
          </motion.div>
        </div>
      </div>
    </Section>
  );
}
