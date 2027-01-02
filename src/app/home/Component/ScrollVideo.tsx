"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

type ScrollVideoProps = {
  frameCount?: number;
  frameDirectory?: string;
  scrollDistance?: number;
  scrub?: number | true;
  /** Maximum source pixels used per decoded frame. */
  maxCanvasPixels?: number;
  /** Approximate memory limit for ALL decoded frames together, in MiB. */
  decodedMemoryMB?: number;
  /** Eager starts on mount; near starts within 1800px of the section. */
  preload?: "eager" | "near";
  className?: string;
};

type Frame = ImageBitmap | HTMLCanvasElement;
type Progress = {
  status: "loading" | "ready" | "error";
  loaded: number;
  failed: number[];
};

const MB = 1024 * 1024;
const CONCURRENCY = 4;

function releaseFrame(frame: Frame) {
  if ("close" in frame) frame.close();
  else {
    frame.width = 0;
    frame.height = 0;
  }
}

async function loadImage(blob: Blob): Promise<ImageBitmap | HTMLImageElement> {
  if (typeof createImageBitmap === "function") {
    try {
      return await createImageBitmap(blob);
    } catch {
      // Use the image decoder if ImageBitmap fails.
    }
  }

  const objectUrl = URL.createObjectURL(blob);
  try {
    const img = new Image();
    img.decoding = "async";
    img.src = objectUrl;
    await img.decode();
    return img;
  } finally {
    URL.revokeObjectURL(objectUrl);
  }
}

function dimensions(image: ImageBitmap | HTMLImageElement) {
  return {
    width: "naturalWidth" in image ? image.naturalWidth : image.width,
    height: "naturalHeight" in image ? image.naturalHeight : image.height,
  };
}

async function resizeSource(
  source: ImageBitmap | HTMLImageElement,
  width: number,
  height: number
): Promise<Frame> {
  const size = dimensions(source);
  if (
    "close" in source &&
    size.width === width &&
    size.height === height
  ) {
    return source;
  }

  // Render once into the final-sized image, not during scrolling.
  const buffer = document.createElement("canvas");
  buffer.width = width;
  buffer.height = height;
  try {
    const ctx = buffer.getContext("2d", { alpha: false });
    if (!ctx) throw new Error("Unable to create frame buffer");
    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = "high";
    ctx.drawImage(source, 0, 0, width, height);

    if (typeof createImageBitmap === "function") {
      try {
        const bitmap = await createImageBitmap(buffer);
        buffer.width = 0;
        buffer.height = 0;
        return bitmap;
      } catch {
        // Keep the already sized canvas if an ImageBitmap is not available.
      }
    }
    return buffer;
  } finally {
    if ("close" in source) source.close();
  }
}

async function decodeBlob(blob: Blob, width: number, height: number): Promise<Frame> {
  if (typeof createImageBitmap === "function") {
    try {
      return await createImageBitmap(blob, {
        resizeWidth: width,
        resizeHeight: height,
        resizeQuality: "high",
      });
    } catch {
      // Browser fallback also respects the memory-sized resolution.
    }
  }
  return resizeSource(await loadImage(blob), width, height);
}

export default function ScrollVideo({
  frameCount = 240,
  frameDirectory = "/frames",
  scrollDistance = 8000,
  scrub = 0.45,
  maxCanvasPixels = 1920 * 1080,
  decodedMemoryMB = 512,
  preload = "eager",
  className = "",
}: ScrollVideoProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [progress, setProgress] = useState<Progress>({
    status: "loading",
    loaded: 0,
    failed: [],
  });

  const total = Number.isFinite(frameCount) ? Math.max(1, Math.floor(frameCount)) : 240;

  useEffect(() => {
    const section = sectionRef.current;
    const canvas = canvasRef.current;
    if (!section || !canvas) return;
    const ctx = canvas.getContext("2d", { alpha: false });
    if (!ctx) {
      setProgress({ status: "error", loaded: 0, failed: [] });
      return;
    }

    gsap.registerPlugin(ScrollTrigger);
    setProgress({ status: "loading", loaded: 0, failed: [] });

    const controller = new AbortController();
    const frames: (Frame | undefined)[] = new Array(total);
    const failed: number[] = [];
    const base = frameDirectory.replace(/\/+$/, "");
    const distance = Number.isFinite(scrollDistance) ? Math.max(100, scrollDistance) : 8000;
    const pixelCap = Number.isFinite(maxCanvasPixels)
      ? Math.max(320 * 180, Math.min(3840 * 2160, maxCanvasPixels))
      : 1920 * 1080;

    // All 240 bitmaps stay resident once ready. Prevent a multi-GB allocation
    // by automatically choosing a size that fits the configured memory budget.
    const configuredMB = Number.isFinite(decodedMemoryMB)
      ? Math.max(64, decodedMemoryMB)
      : 512;
    const mobile = window.matchMedia("(max-width: 767px)").matches;
    const memoryMB = mobile ? Math.min(configuredMB, 160) : configuredMB;
    const memoryPixelsPerFrame = Math.floor((memoryMB * MB * 0.9) / (4 * total));
    const perFramePixelCap = Math.max(1, Math.min(pixelCap, memoryPixelsPerFrame));

    let disposed = false;
    let started = false;
    let ready = false;
    let loaded = 0;
    let nextIndex = 1;
    let target = 0;
    let lastDrawn = -1;
    let drawRequest = 0;
    let lastReportTime = 0;
    let frameWidth = 0;
    let frameHeight = 0;

    const frameUrl = (index: number) =>
      `${base}/frame-${String(index + 1).padStart(4, "0")}.webp`;

    function publish(force = false) {
      if (disposed) return;
      const now = performance.now();
      if (!force && now - lastReportTime < 100) return;
      lastReportTime = now;
      setProgress({ status: "loading", loaded, failed: [...failed] });
    }

    async function fetchBlob(index: number, retry = false) {
      // Retry a temporary network/decode problem once at the caller.
      const response = await fetch(frameUrl(index), {
        signal: controller.signal,
        cache: retry ? "reload" : "force-cache",
      });
      if (!response.ok) throw new Error(`HTTP ${response.status}: ${frameUrl(index)}`);
      return response.blob();
    }

    function saveFrame(index: number, frame: Frame) {
      if (disposed) {
        releaseFrame(frame);
        return;
      }
      frames[index] = frame;
      loaded++;
      publish();
    }

    function resizeCanvas() {
      if (disposed || !section || !canvas) return;
      const width = section.clientWidth;
      const height = section.clientHeight;
      if (!width || !height) return;

      // Canvas does not need more pixels than the retained animation frames.
      const budget = frameWidth && frameHeight
        ? Math.min(pixelCap, frameWidth * frameHeight * 1.2)
        : perFramePixelCap;
      const dpr = Math.min(window.devicePixelRatio || 1, 1.25, Math.sqrt(budget / (width * height)));
      const w = Math.max(1, Math.round(width * dpr));
      const h = Math.max(1, Math.round(height * dpr));
      if (canvas.width === w && canvas.height === h) return;
      canvas.width = w;
      canvas.height = h;
      lastDrawn = -1;
      requestDraw();
    }

    function draw() {
      if (disposed || !canvas || !ctx) return;
      // While loading, display the opening frame. Once ready, every target
      // index has its own decoded bitmap. There is no missing-frame fallback.
      const index = ready ? target : 0;
      const frame = frames[index];
      if (!frame || index === lastDrawn) return;

      const scale = Math.min(canvas.width / frame.width, canvas.height / frame.height);
      const w = frame.width * scale;
      const h = frame.height * scale;
      if (w < canvas.width - 0.5 || h < canvas.height - 0.5) {
        ctx.fillStyle = "#000";
        ctx.fillRect(0, 0, canvas.width, canvas.height);
      }
      ctx.drawImage(frame, (canvas.width - w) / 2, (canvas.height - h) / 2, w, h);
      lastDrawn = index;
      canvas.dataset.frame = String(index + 1);
    }

    function requestDraw() {
      if (disposed || drawRequest) return;
      drawRequest = requestAnimationFrame(() => {
        drawRequest = 0;
        draw();
      });
    }

    async function loadOne(index: number) {
      for (let attempt = 0; attempt < 2 && !disposed; attempt++) {
        try {
          const blob = await fetchBlob(index, attempt > 0);
          if (disposed) return;
          const frame = await decodeBlob(blob, frameWidth, frameHeight);
          saveFrame(index, frame);
          return;
        } catch (err) {
          if (disposed) return;
          if (attempt === 1) {
            failed.push(index + 1);
            console.warn("ScrollVideo: missing or unreadable frame", frameUrl(index), err);
            publish(true);
          }
        }
      }
    }

    async function worker() {
      while (!disposed) {
        const index = nextIndex++;
        if (index >= total) break;
        await loadOne(index);
      }
    }

    async function startPreload() {
      if (started || disposed) return;
      started = true;
      try {
        // Decode frame 1 to discover source dimensions, then compute a single
        // aspect-preserving size for the entire sequence.
        let first: ImageBitmap | HTMLImageElement | undefined;
        for (let attempt = 0; attempt < 2 && !disposed; attempt++) {
          try {
            first = await loadImage(await fetchBlob(0, attempt > 0));
            break;
          } catch {
            if (attempt === 1) throw new Error(`Missing opening frame: ${frameUrl(0)}`);
          }
        }
        if (!first) return;
        if (disposed) {
          if ("close" in first) first.close();
          return;
        }

        const size = dimensions(first);
        const scale = Math.min(1, Math.sqrt(perFramePixelCap / (size.width * size.height)));
        frameWidth = Math.max(1, Math.floor(size.width * scale));
        frameHeight = Math.max(1, Math.floor(size.height * scale));
        const firstFrame = await resizeSource(first, frameWidth, frameHeight);
        saveFrame(0, firstFrame);
        if (disposed) return;
        canvas!.dataset.decodeSize = `${frameWidth}x${frameHeight}`;
        resizeCanvas();
        requestDraw();

        // Bounded concurrency: every frame gets fetched and decoded in order.
        // Jobs may complete in different order, but frames are stored by index.
        await Promise.all(Array.from({ length: Math.min(CONCURRENCY, Math.max(0, total - 1)) }, worker));
        if (disposed) return;

        if (failed.length || loaded !== total) {
          setProgress({ status: "error", loaded, failed: [...failed].sort((a, b) => a - b) });
          return;
        }

        // No playhead animation is shown until EVERY numbered frame is ready.
        ready = true;
        lastDrawn = -1;
        draw();
        setProgress({ status: "ready", loaded, failed: [] });
      } catch (err) {
        if (!disposed) {
          console.error("ScrollVideo preload failed", err);
          setProgress({ status: "error", loaded, failed: failed.length ? failed : [1] });
        }
      }
    }

    resizeCanvas();
    const resizeObserver = new ResizeObserver(resizeCanvas);
    resizeObserver.observe(section);

    // Reserve pin space immediately, so loading completion cannot move the page.
    const playhead = { frame: 0 };
    const tween = gsap.to(playhead, {
      frame: total - 1,
      duration: 1,
      ease: "none",
      onUpdate: () => {
        const next = Math.min(total - 1, Math.max(0, Math.round(playhead.frame)));
        if (next === target) return;
        target = next;
        if (ready) requestDraw();
      },
      scrollTrigger: {
        trigger: section,
        start: "top top",
        end: () => `+=${distance}`,
        pin: true,
        scrub: scrub === true ? true : Number.isFinite(scrub) ? Math.max(0.05, scrub) : 0.45,
        invalidateOnRefresh: true,
        onEnter: () => { void startPreload(); },
        onEnterBack: () => { void startPreload(); },
      },
    });

    // Default: all frames load in the background while earlier sections display.
    // Small delay avoids stealing the first render.
    let timer = 0;
    let intersection: IntersectionObserver | null = null;
    if (preload === "near" && typeof IntersectionObserver !== "undefined") {
      intersection = new IntersectionObserver(([entry]) => {
        if (entry.isIntersecting) {
          intersection?.disconnect();
          void startPreload();
        }
      }, { rootMargin: "1800px 0px" });
      intersection.observe(section);
    } else {
      timer = window.setTimeout(() => { void startPreload(); }, 300);
    }

    return () => {
      disposed = true;
      controller.abort();
      window.clearTimeout(timer);
      intersection?.disconnect();
      resizeObserver.disconnect();
      tween.scrollTrigger?.kill();
      tween.kill();
      cancelAnimationFrame(drawRequest);
      frames.forEach((frame) => { if (frame) releaseFrame(frame); });
      frames.length = 0;
    };
  }, [total, frameDirectory, scrollDistance, scrub, maxCanvasPixels, decodedMemoryMB, preload]);

  const percent = Math.floor((progress.loaded / total) * 100);

  return (
    <section ref={sectionRef} className={`relative h-[100svh] w-full overflow-hidden bg-black ${className}`}>
      <canvas
        ref={canvasRef}
        role="img"
        aria-label="Scroll-controlled image sequence"
        className="absolute inset-0 block h-full w-full"
      />
      {progress.status !== "ready" && (
        <div
          role="status"
          className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center gap-4 bg-black/75 px-6 text-center text-sm text-white"
        >
          {progress.status === "error" ? (
            <>
              <p>Some animation frames could not be loaded.</p>
              <p className="text-xs text-white/70">Loaded {progress.loaded} / {total} frames.</p>
              {progress.failed.length > 0 && (
                <p className="max-w-md text-xs text-white/70">
                  Check frame numbers: {progress.failed.slice(0, 12).map((n) => String(n).padStart(4, "0")).join(", ")}
                  {progress.failed.length > 12 ? "…" : ""}
                </p>
              )}
            </>
          ) : (
            <>
              <p>Preparing animation</p>
              <div className="h-1 w-[min(260px,80vw)] overflow-hidden rounded-full bg-white/20">
                <div className="h-full bg-[#B49A65]" style={{ width: `${percent}%` }} />
              </div>
              <p className="tabular-nums text-xs text-white/75">{progress.loaded} / {total} · {percent}%</p>
            </>
          )}
        </div>
      )}
    </section>
  );
}
