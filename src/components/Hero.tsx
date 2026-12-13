"use client";
import { useEffect, useRef } from "react";
import Image from "next/image";
import { profile as p, photos } from "../data/portfolio";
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
        <span>Movies</span>
        <span>Web series</span>
        <b aria-hidden="true">III</b>
        <span>Short films</span>
        <span>Music videos</span>
      </div>
      <h1>{p.first}</h1>
      <span className="year">[2026]</span>
      <div className="strip" />
      <Image
        width={1066}
        height={1600}
        className="portrait"
        src="/images/07-Syamala-Red-Profile.svg"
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
        <a
          className="badge"
          href={p.pdf}
          download
          aria-label="Download portfolio PDF"
        >
          PDF ↓
        </a>
      </div>
    </section>
  );
}
