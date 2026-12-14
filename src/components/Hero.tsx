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
    const media = matchMedia("(prefers-reduced-motion: reduce)");
    function update() {
      frame = 0;
      const y = Math.min(
        1,
        Math.max(0, -hero.getBoundingClientRect().top / hero.offsetHeight),
      );
      hero.style.setProperty("--progress", String(media.matches ? 0 : y));
      document.querySelector("header")?.classList.toggle("paper", y > 0.82);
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
    function resetPointer() {
      hero.style.removeProperty("--hero-x");
      hero.style.removeProperty("--hero-y");
    }
    function followPointer(event: PointerEvent) {
      if (media.matches || event.pointerType !== "mouse") return;
      const bounds = hero.getBoundingClientRect();
      const x = (event.clientX - bounds.left) / bounds.width - 0.5;
      const y = (event.clientY - bounds.top) / bounds.height - 0.5;
      hero.style.setProperty("--hero-x", (x * 26).toFixed(2) + "px");
      hero.style.setProperty("--hero-y", (y * 18).toFixed(2) + "px");
    }
    hero.addEventListener("pointermove", followPointer, { passive: true });
    hero.addEventListener("pointerleave", resetPointer);
    update();
    if (!media.matches)
      import("./disc")
        .then(({ mountDisc }) => {
          if (active && disc.current) dispose = mountDisc(disc.current);
        })
        .catch(() => {});
    addEventListener("scroll", scroll, { passive: true });
    addEventListener("resize", scroll);
    media.addEventListener("change", scroll);
    return () => {
      removeEventListener("hashchange", openCredit);
      hero.removeEventListener("pointermove", followPointer);
      hero.removeEventListener("pointerleave", resetPointer);
      active = false;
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
        {Array.from({ length: 20 }, (_, i) => (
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
          width={1200}
          height={1800}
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
            Actor &amp; Model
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