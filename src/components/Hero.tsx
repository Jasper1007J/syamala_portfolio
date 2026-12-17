"use client";
import { type CSSProperties, useEffect, useRef } from "react";
import DownloadSeal from "./DownloadSeal";
import Image from "next/image";
import { profile as p, photos, work } from "../data/portfolio";
export default function Hero() {
  const disc = useRef<HTMLDivElement>(null);
  useEffect(() => {
    let dispose: undefined | (() => void),
      active = true,
      frame = 0;
    const hero = disc.current!.parentElement!;
    const header = document.querySelector("header");
    const media = matchMedia("(prefers-reduced-motion: reduce)");
    // Sample briefly on entry. Keep the CSS disc on devices with little frame headroom.
    let lightMotion = false;
    let sampleFrame = 0;
    let previous = 0;
    let samples = 0;
    let slow = 0;
    function sample(now: number) {
      if (previous && now - previous > 1000 / 30) slow++;
      previous = now;
      if (slow >= 3) {
        lightMotion = true;
        hero.classList.add("light-motion");
        resetPointer();
        dispose?.();
        dispose = undefined;
        update();
      } else if (++samples < 150) {
        sampleFrame = requestAnimationFrame(sample);
      }
    }
    if (!media.matches) sampleFrame = requestAnimationFrame(sample);
    function update() {
      frame = 0;
      const y = Math.min(
        1,
        Math.max(0, -hero.getBoundingClientRect().top / hero.offsetHeight),
      );
      hero.style.setProperty("--progress", String(media.matches || lightMotion ? 0 : y));
      header?.classList.toggle("paper", y > 0.82);
    }
    function scroll() {
      if (!frame) frame = requestAnimationFrame(update);
    }
    function openCredit() {
      if (!/^#credit-\d+$/.test(location.hash)) return;
      const entry = document.getElementById(location.hash.slice(1));
      if (entry instanceof HTMLDetailsElement) entry.open = true;
    }
    openCredit();
    addEventListener("hashchange", openCredit);
    function setOffset(x: number, y: number) {
      for (const layer of [hero, header]) {
        layer?.style.setProperty("--hero-x", x.toFixed(2) + "px");
        layer?.style.setProperty("--hero-y", y.toFixed(2) + "px");
      }
    }
    let pointerFrame = 0;
    function resetPointer() {
      cancelAnimationFrame(pointerFrame);
      pointerFrame = 0;
      setOffset(0, 0);
    }
    function followPointer(event: PointerEvent) {
      if (lightMotion || media.matches || event.pointerType !== "mouse") return;
      cancelAnimationFrame(pointerFrame);
      pointerFrame = requestAnimationFrame(() => movePointer(event));
    }
    function movePointer(event: PointerEvent) {
      pointerFrame = 0;
      const bounds = hero.getBoundingClientRect();
      if (event.clientY >= bounds.bottom) return resetPointer();
      const x = (event.clientX - bounds.left) / bounds.width - 0.5;
      const y = (event.clientY - bounds.top) / bounds.height - 0.5;
      setOffset(x * 32, y * 22);
    }
    window.addEventListener("pointermove", followPointer, { passive: true });
    document.documentElement.addEventListener("pointerleave", resetPointer);
    window.addEventListener("blur", resetPointer);
    media.addEventListener("change", resetPointer);
    update();
    if (!media.matches && matchMedia("(hover: hover) and (pointer: fine)").matches)
      import("./disc")
        .then(({ mountDisc }) => {
          if (active && !lightMotion && disc.current) dispose = mountDisc(disc.current);
        })
        .catch(() => {});
    addEventListener("scroll", scroll, { passive: true });
    addEventListener("resize", scroll);
    media.addEventListener("change", scroll);
    return () => {
      removeEventListener("hashchange", openCredit);
      window.removeEventListener("pointermove", followPointer);
      document.documentElement.removeEventListener(
        "pointerleave",
        resetPointer,
      );
      window.removeEventListener("blur", resetPointer);
      media.removeEventListener("change", resetPointer);
      resetPointer();
      active = false;
      cancelAnimationFrame(sampleFrame);
      hero.classList.remove("light-motion");
      cancelAnimationFrame(pointerFrame);
      dispose?.();
      cancelAnimationFrame(frame);
      removeEventListener("scroll", scroll);
      removeEventListener("resize", scroll);
      media.removeEventListener("change", scroll);
    };
  }, []);
  return (
    <section id="top" aria-label="Portfolio cover">
      <div className="disc" ref={disc} aria-hidden="true" />
      <div className="hero-atmosphere" aria-hidden="true">
        {Array.from({ length: 28 }, (_, i) => (
          <span
            key={i}
            style={
              {
                "--x": ((i * 37 + 11) % 97) + "%",
                "--y": ((i * 29 + 19) % 89) + "%",
                "--size": 2 + (i % 4) + "px",
                "--period": 6 + (i % 6) + "s",
                "--delay": -(i * 1.7) + "s",
              } as CSSProperties
            }
          />
        ))}
      </div>
      <div className="chips">
        {p.roles.map((role) => (
          <span key={role}>{role}</span>
        ))}
        <a href="#about">Scroll down ↓</a>
      </div>
      <div className="credits">
        {[0, 1, 3, 2].map((i) => (
          <a
            key={i}
            href={"#credit-" + i}
            onClick={() => {
              const group = document.getElementById(
                "credit-" + i,
              ) as HTMLDetailsElement | null;
              if (group) {
                group.open = true;
                group.querySelector("summary")?.focus({ preventScroll: true });
              }
            }}
          >
            {work[i][0]}
          </a>
        ))}
        <b aria-hidden="true">
          <svg viewBox="0 0 52 52">
            <path d="M26 0Q26 26 49 26Q26 26 26 52Q26 26 3 26Q26 26 26 0Z" />
          </svg>
        </b>
      </div>
      <h1>{p.first}</h1>
      <span className="year">[2026]</span>
      <div className="strip" />
      <div className="hero-figure">
        <Image
          width={1066}
          height={1600}
          className="portrait"
          src="/images/07-Syamala-Red-Profile.svg"
          alt={photos[2].alt}
          priority
        />
      </div>
      <div className="hero-haze" aria-hidden="true" />
      <div className="baseline">
        <div>
          <strong>
            <i className="star" /> Portfolio
          </strong>
          <p>
            Western &amp; Semi-Classical Dancer
            <br />
            Actor and Model
          </p>
        </div>
        <a className="pill" href="#projects">
          View projects <span className="arrow" aria-hidden="true" />
        </a>
        <DownloadSeal />
      </div>
    </section>
  );
}
