"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { profile } from "../data/portfolio";
import { book, pages } from "../data/workBook";
import styles from "./WorkBook.module.css";

function Page({ number, card = false, caption = false }: { number: number; card?: boolean; caption?: boolean }) {
  if (number === 0) return (
    <div className={styles.cover}>
      <span>{profile.first} {profile.last}</span>
      <h2>{book.title}</h2>
      <Image src={book.cover.src} alt={book.cover.alt} width={510} height={600} />
      <span>{book.subtitle}</span>
    </div>
  );
  const page = pages[number - 1];
  if (!page) return null;
  const { image, title, category, description, credits, trailer } = page;
  return (
    <div className={styles.page}>
      {!card && <div className={styles.folio}>{book.title}<span>{String(number).padStart(2, "0")}</span></div>}
      {!caption && <Image src={image.src} alt={image.alt} width={860} height={540} sizes="(max-width: 700px) 88vw, 440px" />}
      {category !== title && <span>{category}</span>}
      <h3>{title}</h3>
      {description && <p>{description}</p>}
      {credits.length > 0 && <ul>{credits.map(credit => <li key={credit}>{credit}</li>)}</ul>}
      {trailer && (trailer.startsWith("https://example.com/")
        ? <small>{book.pending}</small>
        : <a href={trailer} target="_blank" rel="noopener noreferrer">{book.trailer} ↗</a>)}
    </div>
  );
}

function scrollRange(node: HTMLElement) {
  const { top, height } = node.getBoundingClientRect();
  return { top, distance: Math.max(1, height - node.children[0].getBoundingClientRect().height) };
}

function MobileDeck() {
  const track = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);

  useEffect(() => {
    const node = track.current;
    if (!node) return;
    const cards = Array.from(node.querySelectorAll<HTMLElement>("[data-photo]"));
    const mobile = window.matchMedia("(max-width: 700px) and (min-height: 600px) and (prefers-reduced-motion: no-preference)");
    let frame = 0;
    let previous = -1;

    function paint() {
      frame = 0;
      if (!node || !mobile.matches) return;
      const { top, distance } = scrollRange(node);
      const position = Math.max(0, Math.min(1, -top / distance)) * (cards.length - 1);
      if (position === previous) return;
      previous = position;
      setActive(Math.round(position));
      cards.forEach((card, index) => {
        const offset = index - position;
        const depth = Math.abs(offset);
        const tilt = Math.min(1, depth);
        const direction = Math.sign(offset);
        // Leave space for the full-size photo and compress the outer cards.
        const y = direction * (tilt * 78 + Math.max(0, depth - 1) * 43);
        card.style.transform = `translateY(${y}%) perspective(700px) rotateX(${direction * tilt * 63}deg) scale(${1 - Math.min(depth, 3) * .055})`;
        card.style.opacity = String(Math.max(0, 1 - depth * .17 - Math.max(0, depth - 2)));
        card.style.zIndex = String(30 - Math.round(depth * 10));
      });
    }

    function schedule() {
      if (mobile.matches && !frame) frame = requestAnimationFrame(paint);
    }
    paint();
    mobile.addEventListener("change", schedule);
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      cancelAnimationFrame(frame);
      mobile.removeEventListener("change", schedule);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, []);

  function move(delta: number) {
    if (!track.current) return;
    const { top, distance } = scrollRange(track.current);
    window.scrollTo({
      top: window.scrollY + top + distance * (active + delta) / (pages.length - 1),
      behavior: "smooth",
    });
  }

  return (
    <div className={styles.track} ref={track} style={{ height: (100 + 48 * (pages.length - 1)) + "svh" }}>
      <div className={styles.panel}>
        <div className={styles.bar}>
          <h2>{book.subtitle}</h2>
          <span>{String(active + 1).padStart(2, "0")} / {pages.length}</span>
        </div>
        <div className={styles.stack} aria-hidden="true">
          {pages.map(({ image, title }, index) => (
            <div data-photo key={title} className={styles.photo}>
              <Image src={image.src} alt="" fill sizes="80vw" loading={index < 3 ? "eager" : "lazy"} />
            </div>
          ))}
        </div>
        <div className={styles.caption} aria-live="polite" aria-atomic="true">
          <Page number={active + 1} card caption key={active} />
        </div>
        <div className={styles.arrows}>
          <button disabled={!active} aria-label={book.previous} onClick={() => move(-1)}>↑</button>
          <button disabled={active === pages.length - 1} aria-label={book.next} onClick={() => move(1)}>↓</button>
        </div>
      </div>
    </div>
  );
}

export default function ProjectsSection() {
  const section = useRef<HTMLElement>(null);
  const [step, setStep] = useState(0);
  const last = Math.ceil(pages.length / 2);
  useEffect(() => {
    const node = section.current;
    if (!node) return;
    const desktop = window.matchMedia("(width > 700px)");
    let frame = 0;
    let previousEntrance = -1;
    const update = () => {
      frame = 0;
      if (!desktop.matches) return;
      const { top, distance } = scrollRange(node);
      // Finish the entrance before the sticky page-turn sequence starts.
      const entrance = Math.min(1, Math.max(0, 1 - top / (window.innerHeight * 0.86)));
      if (entrance !== previousEntrance) {
        node.style.setProperty("--entrance", String(entrance));
        previousEntrance = entrance;
      }
      const progress = Math.min(1, Math.max(0, -top / distance));
      setStep(Math.round(progress * last));
    };
    const schedule = () => {
      if (desktop.matches && !frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, [last]);

  const first = step ? step * 2 - 1 : 0;
  const visible = first ? pages.slice(first - 1, first + 1) : [];
  function go(next: number) {
    const node = section.current;
    if (!node || next < 0 || next > last) return;
    const { top, distance } = scrollRange(node);
    window.scrollTo({
      top: window.scrollY + top + distance * next / last,
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth",
    });
  }
  return (
    <section ref={section} id="projects" style={{ height: (100 + last * 65) + "svh" }} className={styles.section} aria-label={book.subtitle}
      onKeyDown={event => {
        if (window.innerWidth <= 700) return;
        if (event.key === "ArrowLeft") go(step - 1);
        if (event.key === "ArrowRight") go(step + 1);
      }}>
      <div className={styles.sticky}>
        <div className="rule"><span>02 / {book.subtitle}</span><span>{profile.years}</span></div>
        <div className={styles.stage}>
          <div className={styles.volume} data-closed={!step} data-last={step === last && pages.length % 2 === 1}>
            {Array.from({ length: last + 1 }, (_, i) => (
                <div key={i} className={styles.leaf} data-turned={i < step}
                  style={{ zIndex: i < step ? i + 1 : last + 1 - i }}>
                  {[2 * i, 2 * i + 1].map(number => number <= pages.length &&
                    <div key={number} className={number % 2 ? styles.back : styles.front}
                      inert={number !== first && !(first && number === first + 1)}>
                      <Page number={number} />
                    </div>)}
                </div>
              ))}
          </div>
        </div>
        <div className={styles.controls}>
          {step > 0 && <button onClick={() => go(step - 1)}>{step === 1 ? book.close : book.previous}</button>}
          <span aria-live="polite" aria-atomic="true">
            {step > 0 && <>{step} / {last}</>}
            <span className="sr-only">{visible.map(p => p.title).join(", ")}</span>
          </span>
          <button onClick={() => go(step === last ? 0 : step + 1)}>
            {!step ? book.open : step === last ? book.close : book.next}
          </button>
        </div>
      </div>
      <MobileDeck />
      <div className={styles.mobileCards}>
        <h2>{book.subtitle}</h2>
        {pages.map(({ title }, index) => (
          <article className={styles.cardSlot} key={title}>
            <Page number={index + 1} card />
          </article>
        ))}
      </div>
    </section>
  );
}
