"use client";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { gallery, photos, two } from "../data/portfolio";

const { sequence, focus, interval } = gallery;
const wrap = (step: number) => (step + sequence.length) % sequence.length;

// Clockwise offsets from the centre, in percentages of the stage.
const positions = [
  [35, -9], [39, 13], [25, 22], [14, 32], [-5, 29], [-23, 24],
  [-36, 12], [-39, -9], [-26, -21], [-12, -31], [6, -28], [23, -23],
];

export default function Gallery() {
  const [grid, setGrid] = useState(false);
  const touch = useRef<{ x: number; y: number } | null>(null);
  const suppress = useRef(false);
  const gestures = {
    onTouchStart(e: React.TouchEvent) {
      suppress.current = false;
      touch.current =
        e.touches.length === 1
          ? { x: e.touches[0].clientX, y: e.touches[0].clientY }
          : null;
    },
    onTouchEnd(e: React.TouchEvent) {
      if (!touch.current) return;
      const dx = e.changedTouches[0].clientX - touch.current.x;
      const dy = e.changedTouches[0].clientY - touch.current.y;
      touch.current = null;
      if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy) * 1.6) {
        suppress.current = true;
        move(dx < 0 ? 1 : -1);
      }
    },
    onClickCapture(e: React.MouseEvent) {
      if (suppress.current && e.detail) {
        e.stopPropagation();
        suppress.current = false;
      }
    },
  };
  const wall = useRef<HTMLDivElement>(null);
  const modal = useRef<HTMLDialogElement>(null);
  const [step, setStep] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [visible, setVisible] = useState(false);
  const [viewing, setViewing] = useState(false);
  const selected = sequence[step];

  useEffect(() => {
    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setPlaying(!motion.matches);
    sync();
    motion.addEventListener("change", sync);
    const observer = new IntersectionObserver(
      ([entry]) => setVisible(entry.intersectionRatio >= 0.35),
      { threshold: [0, 0.35] },
    );
    observer.observe(wall.current!);
    return () => {
      observer.disconnect();
      motion.removeEventListener("change", sync);
    };
  }, []);

  useEffect(() => {
    if (!playing || !visible || viewing) return;
    const timer = window.setInterval(() => {
      if (!document.hidden) setStep((n) => wrap(n + 1));
    }, interval);
    return () => clearInterval(timer);
  }, [playing, visible, viewing]);

  function move(direction: number) {
    setPlaying(false);
    setStep((n) => wrap(n + direction));
  }
  function openPortrait(index: number) {
    setPlaying(false);
    setStep(index);
    setViewing(true);
    modal.current?.showModal();
  }
  function arrows(event: React.KeyboardEvent) {
    if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
      event.preventDefault();
      move(event.key === "ArrowRight" ? 1 : -1);
      if (wall.current?.contains(event.target as Node)) {
        requestAnimationFrame(() => {
          wall.current?.querySelector<HTMLButtonElement>("[aria-current]")?.focus({ preventScroll: true });
        });
      }
    }
  }
  return (
    <section id="gallery" aria-labelledby="gallery-name" onKeyDown={arrows}>
      <div className="gallery-bar">
        <h2 id="gallery-name">
          <small>03 /</small> {gallery.title}
        </h2>
        <div className="gallery-tools">
          <button
            aria-label={grid ? "Show floating portraits" : "Show still grid"}
            onClick={() => {
              setGrid(!grid);
              setPlaying(false);
            }}
          >
            <svg viewBox="0 0 20 20" width="18" height="18" aria-hidden="true">
              <path
                d={
                  grid
                    ? "M1 1h5v18H1zM8 1h11v10H8zM8 13h11v6H8z"
                    : "M1 1h8v8H1zM11 1h8v8h-8zM1 11h8v8H1zM11 11h8v8h-8z"
                }
              />
            </svg>
          </button>
          {grid ? (
            <span>{sequence.length} portraits</span>
          ) : (
            <>
              <span aria-live={playing ? "off" : "polite"}>
                {two(step + 1)} / {sequence.length}
              </span>
              <button aria-label="Previous portrait" onClick={() => move(-1)}>
                ←
              </button>
              <button
                aria-label={playing ? "Pause slideshow" : "Play slideshow"}
                onClick={() => setPlaying(!playing)}
              >
                <svg
                  viewBox="0 0 24 24"
                  width="17"
                  height="17"
                  aria-hidden="true"
                  fill="currentColor"
                >
                  <path
                    d={
                      playing ? "M6 4h4v16H6zM14 4h4v16h-4z" : "M6 3l14 9-14 9z"
                    }
                  />
                </svg>
              </button>
              <button aria-label="Next portrait" onClick={() => move(1)}>
                →
              </button>
            </>
          )}
        </div>
      </div>
      {grid && (
        <div className="stills">
          {sequence.map((id, n) => (
            <button
              key={id}
              onClick={() => openPortrait(n)}
            >
              <Image
                fill
                src={photos[id].thumb}
                alt={photos[id].alt}
                style={{
                  objectPosition: focus[id][0] + "% " + focus[id][1] + "%",
                }}
              />
              <span>{two(n + 1)}</span>
            </button>
          ))}
        </div>
      )}
      <div
        {...gestures}
        hidden={grid}
        className="mosaic"
        ref={wall}
        onFocus={(event) => {
          if (event.target.matches(":focus-visible")) setPlaying(false);
        }}
      >
        <p className="gallery-caption">Beyond<br /><em>the frame</em></p>
        {positions.map(([x, y], slot) => {
          const index = wrap(step + slot);
          const id = sequence[index];
          const photo = photos[id];
          return (
            <button
              key={id}
              className="floating-photo"
              aria-label={"Open portrait of " + photo.alt}
              aria-current={slot === 0 || undefined}
              style={{
                transform: `translate(${x}cqw, ${y}cqh)`,
                zIndex: slot === 0 ? 4 : 1 + slot % 3,
              }}
              onClick={() => openPortrait(index)}
            >
              <Image
                fill
                src={photo.thumb}
                alt={photo.alt}
                style={{ objectPosition: focus[id].join("% ") + "%" }}
              />
            </button>
          );
        })}
      </div>
      <dialog
        ref={modal}
        {...gestures}
        aria-label="Portrait viewer"
        onClose={() => setViewing(false)}
        onClick={(e) => {
          if (e.target === modal.current) modal.current.close();
        }}
      >
        <button
          className="close"
          aria-label="Close image"
          onClick={() => modal.current?.close()}
        >
          ×
        </button>
        {viewing && (
          <Image
            key={selected}
            width={1440}
            height={1800}
            src={photos[selected].src}
            alt={photos[selected].alt}
          />
        )}
        <div>
          <button aria-label="Previous image" onClick={() => move(-1)}>
            ←
          </button>
          <span aria-live="polite">
            {two(step + 1)} / {sequence.length}
          </span>
          <button aria-label="Next image" onClick={() => move(1)}>
            →
          </button>
        </div>
      </dialog>
    </section>
  );
}
