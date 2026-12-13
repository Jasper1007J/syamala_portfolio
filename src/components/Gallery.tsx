"use client";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { gallery, photos, two } from "../data/portfolio";

const { sequence, columns, focus, interval } = gallery;
const wrap = (step: number) => (step + sequence.length) % sequence.length;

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
  function choose(id: number) {
    setPlaying(false);
    if (id === selected) {
      setViewing(true);
      modal.current?.showModal();
    } else setStep(sequence.indexOf(id));
  }
  function arrows(event: React.KeyboardEvent) {
    if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
      event.preventDefault();
      move(event.key === "ArrowRight" ? 1 : -1);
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
            aria-label={grid ? "Show moving mosaic" : "Show still grid"}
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
              onClick={() => {
                setStep(n);
                setViewing(true);
                modal.current?.showModal();
              }}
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
        {columns.map((group, c) => {
          const active = group.includes(selected);
          return (
            <div
              className="portrait-stack"
              key={c}
              data-active={active}
              style={{
                flexGrow: active ? 6.6 : [0.93, 1.25, 1.18, 1.25, 0.93][c],
              }}
            >
              {group.map((id, row) => {
                const photo = photos[id],
                  large = id === selected;
                const [x, y] = focus[id];
                const weight = active
                  ? large
                    ? 9
                    : 1
                  : [1.35, 0.82, 1.15, 0.94, 1.12][(row + c + step) % 5];
                return (
                  <button
                    key={id}
                    className="tile"
                    style={{ flexGrow: weight }}
                    aria-current={large ? "true" : undefined}
                    aria-label={
                      (large ? "Open full portrait of " : "Feature ") +
                      photo.alt
                    }
                    onClick={() => choose(id)}
                  >
                    <Image
                      fill
                      loading="lazy"
                      src={photo.thumb}
                      alt={photo.alt}
                      style={{ objectPosition: x + "% " + y + "%" }}
                    />
                    {large && (
                      <Image
                        fill
                        loading="lazy"
                        alt=""
                        src={photo.src}
                        style={{ objectPosition: x + "% " + y + "%" }}
                      />
                    )}
                    {large && (
                      <span className="expand" aria-hidden="true">
                        <svg
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                        >
                          <path d="M4 10V4h6M14 4h6v6M20 14v6h-6M10 20H4v-6" />
                        </svg>
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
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
