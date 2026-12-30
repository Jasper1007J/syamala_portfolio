"use client";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { gallery, photos, two } from "../data/portfolio";

const { sequence, focus } = gallery;
const wrap = (step: number) => (step + sequence.length) % sequence.length;

// Card centres on the reference's 648 × 400 canvas. Negative depth
// places a card on the far side of the rotating ellipsoid.
const anchors = [
  [136,147,1], [228,113,1], [311,97,1], [388,101,1], [518,156,1],
  [506,171,1], [516,270,1], [363,327,1], [173,274,1], [124,206,1],
  [325,207,1], [177,291,1], [477,235,-1], [348,303,-1], [306,237,-1],
  [394,211,-1], [240,173,-1], [370,153,-1], [200,229,-1], [459,149,-1],
  [264,286,-1], [315,124,-1], [423,278,-1],
].map(([x,y,side]) => {
  const u = (x - 324) / 225;
  const v = (y - 200) / 135;
  return [u, v, side * Math.sqrt(Math.max(0, 1 - u*u - v*v))];
});

function project(stage: HTMLElement, yaw: number, pitch: number) {
  const cos = Math.cos(yaw), sin = Math.sin(yaw);
  const tilt = Math.sin(pitch), level = Math.cos(pitch);
  anchors.forEach(([x,y,z], i) => {
    const horizontal = x*cos + z*sin;
    const depth = z*cos - x*sin;
    const vertical = y*level - depth*tilt;
    const front = depth*level + y*tilt;
    const style = (stage.children[i] as HTMLElement).style;
    style.transform = `translate3d(${horizontal*34.7}cqw, ${vertical*33.75}cqh, 0)`;
    style.zIndex = String(110 + Math.round(front*100));
    style.opacity = String(Math.min(1, Math.max(.09, .63 + front)));
    style.filter = front < -.25 ? "blur(1.5px)" : "none";
  });
}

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
  const orbit = useRef({ yaw: 0, pitch: 0, targetX: 0, targetY: 0 });
  const cards = useRef<HTMLDivElement>(null);
  const origin = useRef<DOMRect | null>(null);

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
    const layer = cards.current!;
    const pose = orbit.current;
    project(layer, pose.yaw, pose.pitch);
    if (!playing || !visible || viewing || grid) return;
    let frame: number;
    let last = performance.now();
    function animate(now: number) {
      const dt = Math.min(.05, (now - last) / 1000);
      last = now;
      pose.targetX -= dt * .58;
      const ease = 1 - Math.exp(-5 * dt);
      pose.yaw += (pose.targetX - pose.yaw) * ease;
      pose.pitch += (pose.targetY - pose.pitch) * ease;
      project(layer, pose.yaw, pose.pitch);
      frame = requestAnimationFrame(animate);
    }
    frame = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(frame);
  }, [playing, visible, viewing, grid]);

  function move(direction: number) {
    setPlaying(false);
    if (viewing) setStep((n) => wrap(n + direction));
    else if (!grid) openPortrait(wrap(step + direction));
  }
  function openPortrait(index: number, source?: HTMLElement) {
    origin.current = source?.getBoundingClientRect() ?? null;
    setStep(index);
    setViewing(true);
    modal.current?.showModal();
  }
  useEffect(() => {
    const image = modal.current?.querySelector("img");
    const from = origin.current;
    if (!viewing || !image || !from || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const to = image.getBoundingClientRect();
    const dx = from.x + from.width/2 - to.x - to.width/2;
    const dy = from.y + from.height/2 - to.y - to.height/2;
    image.animate([
      { transform: `translate(${dx}px,${dy}px) scale(${from.width/to.width})` },
      { transform: "none" },
    ], { duration: 420, easing: "cubic-bezier(.2,.8,.2,1)" });
  }, [viewing]);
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
          {gallery.title}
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
          {!grid && (
            <button aria-label={playing ? "Pause motion" : "Play motion"}
              onClick={() => setPlaying(!playing)}>
              {playing ? "Pause" : "Play"}
            </button>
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
        onPointerMove={(e) => {
          if (e.pointerType !== "mouse" || !playing) return;
          const pose = orbit.current;
          pose.targetX += e.movementX * .006;
          pose.targetY = Math.max(-1, Math.min(1, pose.targetY - e.movementY * .006));
        }}
      >
        <div className="gallery-caption">
          Beyond<br />the work
          <p>Field trips, workshops, and the in-between moments that keep us curious.</p>
        </div>
        <div ref={cards} className="orbit">
          {sequence.map((id, index) => (
            <button
              key={id}
              className="floating-photo"
              aria-label={"Open portrait of " + photos[id].alt}
              onClick={(event) => openPortrait(index, event.currentTarget)}
            >
              <Image fill src={photos[id].thumb} alt={photos[id].alt}
                style={{ objectPosition: focus[id].join("% ") + "%" }} />
            </button>
          ))}
        </div>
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
        {viewing && <p>{photos[selected].alt}</p>}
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
