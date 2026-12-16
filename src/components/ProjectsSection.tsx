"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { profile } from "../data/portfolio";
import { book, pages } from "../data/workBook";
import styles from "./WorkBook.module.css";

function Page({ number }: { number: number }) {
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
      <div className={styles.folio}>{book.title}<span>{String(number).padStart(2, "0")}</span></div>
      <Image src={image.src} alt={image.alt} width={860} height={540} sizes="(max-width: 700px) 88vw, 440px" />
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

export default function ProjectsSection() {
  const section = useRef<HTMLElement>(null);
  const [step, setStep] = useState(0);
  const [mobile, setMobile] = useState(false);
  useEffect(() => {
    const query = window.matchMedia("(max-width: 700px)");
    const sync = () => setMobile(query.matches);
    sync();
    query.addEventListener("change", sync);
    return () => query.removeEventListener("change", sync);
  }, []);

  const last = mobile ? pages.length : Math.ceil(pages.length / 2);
  useEffect(() => {
    const node = section.current;
    if (!node) return;
    let previousEntrance = -1;
    const update = () => {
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
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [last]);

  const first = mobile || !step ? step : step * 2 - 1;
  const visible = first && !mobile ? pages.slice(first - 1, first + 1) : pages.slice(first - 1, first);
  function go(next: number) {
    const node = section.current;
    if (!node || next < 0 || next > last) return;
    const { top, distance } = scrollRange(node);
    window.scrollTo({
      top: window.scrollY + top + distance * next / last,
      behavior: "instant",
    });
  }
  return (
    <section ref={section} id="projects" style={{ height: (100 + last * 65) + "svh" }} className={styles.section} aria-label={book.subtitle}
      onKeyDown={event => {
        if (event.key === "ArrowLeft") go(step - 1);
        if (event.key === "ArrowRight") go(step + 1);
      }}>
      <div className={styles.sticky}>
        <div className="rule"><span>02 / {book.subtitle}</span><span>{profile.years}</span></div>
        <div className={styles.stage}>
          <div className={styles.volume} data-closed={!step} data-last={step === last && pages.length % 2 === 1}>
            {mobile ? <div className={styles.single} key={step}><Page number={step} /></div> :
              Array.from({ length: last + 1 }, (_, i) => (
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
    </section>
  );
}
