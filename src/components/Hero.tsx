"use client";
import { useEffect, useRef } from "react";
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
      <Image
        width={1066}
        height={1600}
        className="portrait"
        src="/images/Syamala-Avatar.svg"
        alt={photos[2].alt}
        priority
      />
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
