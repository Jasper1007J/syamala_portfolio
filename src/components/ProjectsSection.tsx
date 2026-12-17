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
      <span>{book.subtitle}<small>{profile.years}</small></span>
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

// Follow wheel and touch input at the same rate on 60 Hz and 120 Hz displays.
function scrollFollower() {
  let current = -1;
  let lastFrame = 0;
  return (target: number, now: number, instant: boolean) => {
    const elapsed = Math.max(1, Math.min(40, now - lastFrame));
    lastFrame = now;
    const delta = target - current;
    if (instant || current < 0 || Math.abs(delta) < .0005) {
      current = target;
    } else {
      const lag = Math.max(-.55, Math.min(.55, delta));
      current = target - lag * Math.exp(-elapsed / 72);
    }
    return current;
  };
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
    const follow = scrollFollower();
    let previous = -1;

    function paint(now = performance.now()) {
      frame = 0;
      if (!node || !mobile.matches) return;
      const { top, distance } = scrollRange(node);
      const target = Math.max(0, Math.min(1, -top / distance)) * (cards.length - 1);
      const position = follow(target, now, previous < 0);
      if (position !== target) schedule();
      if (position === previous) return;
      if (Math.round(previous) !== Math.round(position)) setActive(Math.round(position));
      previous = position;
      cards.forEach((card, index) => {
        const offset = index - position;
        const depth = Math.abs(offset);
        if (depth > 3) {
          card.style.opacity = "0";
          return;
        }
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
  const intro = 1.65;
  useEffect(() => {
    const node = section.current;
    if (!node) return;
    const desktop = window.matchMedia("(min-width: 701px)");
    const stage = node.querySelector<HTMLElement>("."+styles.stage)!;
    const volume = node.querySelector<HTMLElement>("."+styles.volume)!;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const about = node.previousElementSibling;
    const backdrop = about instanceof HTMLElement && about.id === "about" ? about : null;
    const sheets = Array.from(node.querySelectorAll<HTMLElement>("[data-sheet]"));
    let frame = 0;
    const fractions: number[] = [];
    let currentPage = -1;
    let previousCircle = -1;
    const follow = scrollFollower();
    let previous = -1;
    function ease(value: number) {
      const t = Math.max(0, Math.min(1, value));
      return t * t * (3 - 2 * t);
    }

    const update = (now = performance.now()) => {
      frame = 0;
      if (!desktop.matches) {
        backdrop?.style.removeProperty("--about-offset");
        previous = -1;
        return;
      }
      const { top, distance } = scrollRange(node);
      const offset = Math.max(0, Math.min(distance, -top));
      const unit = distance / (intro + last);
      const still = reduced.matches;
      const target = offset / unit;
      const time = follow(target, now, still || previous < 0 || target === intro + last);
      if (time !== target) schedule();
      if (previous === time) return;
      previous = time;
      // Hold the end of About beneath the magazine until the circle fills the screen.
      if (backdrop && !still) {
        backdrop.style.setProperty("--about-offset", Math.min(offset, unit * 1.25) + "px");
      }
      const rise = still ? 1 : ease(time / .72);
      const circle = still ? 1 : ease((time - .56) / .61);
      const settle = still ? 1 : ease((time - .99) / .56);
      const position = Math.max(0, time - intro);
      const page = Math.min(last, Math.round(position));
      const turn = (index: number) => still ? Number(index < page) : ease((position - index - .035) / .93);
      const opening = turn(0);
      const end = pages.length % 2 ? turn(last - 1) : 0;
      const angle = 1 - settle;
      const phase = turn(Math.floor(position));
      const bend = phase === 1 ? 0 : Math.sin(Math.PI * phase);
      const flat = opening === 1 && bend === 0;
      if (stage.dataset.flat !== String(flat)) stage.dataset.flat = String(flat);
      // Project the moving sheet onto the background so only its outline glows.
      const left = Math.max(0, -Math.cos(Math.PI * opening));
      const right = Math.max(0, Math.cos(Math.PI * end));
      stage.style.setProperty("--glow-inset", (2 - left - right) * 25 + "%");
      const ready = String(settle > .05);
      if (node.dataset.ready !== ready) node.dataset.ready = ready;
      if (previousCircle !== circle) {
        node.style.setProperty("--radius", circle * 72 + "vmax");
        previousCircle = circle;
      }
      node.style.setProperty("--settled", String(settle));
      volume.style.setProperty("--shift", (end + opening - 1) * 25 + "%");
      stage.style.setProperty("--flight", `translate3d(${(1-rise)*34}vw, ${(1-rise)*108}svh, 0)
        scale(${1 - angle*.35 - bend*.17}) rotateZ(${angle*24 - 4 + opening*4 - bend}deg)
        rotateX(${angle*23 + 4*(1-opening) + 4*bend}deg) rotateY(${-angle*33}deg)`);
      // Keep only the exposed sheets and the moving leaf in the 3D scene.
      // Coplanar backs can otherwise paint over the last page after a turn.
      const moving = Math.floor(position);
      const leftSheet = moving - Number(phase < 1);
      const rightSheet = moving + Number(phase > 0);
      sheets.forEach((sheet, index) => {
        const exposed = index >= leftSheet && index <= rightSheet && index * 2 <= pages.length;
        if (sheet.hidden === exposed) sheet.hidden = !exposed;
        if (!exposed) return;
        const fraction = turn(index);
        if (fractions[index] === fraction) return;
        fractions[index] = fraction;
        const curl = fraction === 1 ? 0 : Math.sin(Math.PI * fraction);
        sheet.style.transform = `translateZ(${curl}px)
          rotateY(${-180*fraction}deg) skewY(${-3*curl}deg)`;
        sheet.style.setProperty("--curl", String(curl));
        sheet.style.zIndex = String(curl > .001 ? last + 2 : fraction === 1 ? index + 1 : last + 1 - index);
      });
      if (page !== currentPage) {
        currentPage = page;
        setStep(page);
      }
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    const reset = () => {
      previous = -1;
      schedule();
    };
    node.dataset.enhanced = "true";
    update();
    const resize = new ResizeObserver(reset);
    resize.observe(node);
    if (backdrop) resize.observe(backdrop);
    window.addEventListener("pageshow", reset);
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", reset);
    reduced.addEventListener("change", reset);
    return () => {
      cancelAnimationFrame(frame);
      resize.disconnect();
      window.removeEventListener("pageshow", reset);
      delete node.dataset.enhanced;
      backdrop?.style.removeProperty("--about-offset");
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", reset);
      reduced.removeEventListener("change", reset);
    };
  }, [last]);

  const first = step ? step * 2 - 1 : 0;
  const visible = first ? pages.slice(first - 1, first + 1) : [];
  function go(next: number) {
    const node = section.current;
    if (!node || next < 0 || next > last) return;
    const { top, distance } = scrollRange(node);
    window.scrollTo({
      top: window.scrollY + top + distance * (intro + next) / (intro + last),
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth",
    });
  }
  return (
    <section ref={section} id="projects" style={{ height: (100 + (intro + last) * 72) + "svh" }} className={styles.section} aria-label={book.subtitle}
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
                <div key={i} className={styles.leaf} data-sheet={i}
                >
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
